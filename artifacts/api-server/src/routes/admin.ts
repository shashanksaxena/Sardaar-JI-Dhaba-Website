import { createHash, randomBytes, randomUUID, scryptSync, timingSafeEqual } from "node:crypto";
import express, { Router, type Request, type Response } from "express";
import { parseBlogPost, type ManagedBlogPost } from "../lib/blog";
import { getMongoDatabase } from "../lib/mongo";

const router = Router();
const sessionCookie = "sardaar_admin_session";

type AdminSession = { tokenHash: string; username: string; createdAt: Date; expiresAt: Date };
type BlogAsset = { id: string; contentType: string; bytes: Buffer; filename: string; createdAt: Date };

const maxBlogImageBytes = 5 * 1024 * 1024;
const allowedBlogImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

function hashToken(token: string) {
    return createHash("sha256").update(token).digest("hex");
}

function validPassword(password: string, stored: string) {
    const [salt, expected] = stored.split(":");
    if (!salt || !expected) return false;
    const actual = scryptSync(password, salt, 64).toString("hex");
    return timingSafeEqual(Buffer.from(actual, "hex"), Buffer.from(expected, "hex"));
}

async function requireAdmin(req: Request, res: Response, next: () => void): Promise<void> {
    const token = req.cookies?.[sessionCookie];
    if (!token) { res.status(401).json({ message: "Admin authentication required." }); return; }
    try {
        const db = await getMongoDatabase();
        const session = await db.collection<AdminSession>("admin_sessions").findOne({ tokenHash: hashToken(token), expiresAt: { $gt: new Date() } });
        if (!session) { res.status(401).json({ message: "Admin session expired." }); return; }
        next();
    } catch (error) {
        req.log.error({ error }, "Could not verify admin session");
        res.status(503).json({ message: "Admin data is temporarily unavailable. Check the database connection." });
    }
}

router.post("/admin/login", async (req, res): Promise<void> => {
    const username = process.env.ADMIN_USERNAME;
    const passwordHash = process.env.ADMIN_PASSWORD_HASH;
    if (!username || !passwordHash) { res.status(503).json({ message: "Admin authentication is not configured." }); return; }
    if (req.body?.username !== username || typeof req.body?.password !== "string" || !validPassword(req.body.password, passwordHash)) {
        res.status(401).json({ message: "Invalid admin credentials." });
        return;
    }
    try {
        const token = randomBytes(32).toString("base64url");
        const db = await getMongoDatabase();
        await db.collection<AdminSession>("admin_sessions").insertOne({ tokenHash: hashToken(token), username, createdAt: new Date(), expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000) });
        res.cookie(sessionCookie, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", maxAge: 8 * 60 * 60 * 1000, path: "/api" });
        res.json({ status: "authenticated" });
    } catch (error) {
        req.log.error({ error }, "Could not create admin session");
        res.status(503).json({ message: "Admin sign-in is temporarily unavailable. Check the database connection." });
    }
});

router.post("/admin/logout", async (req, res) => {
    const token = req.cookies?.[sessionCookie];
    if (token) (await getMongoDatabase()).collection<AdminSession>("admin_sessions").deleteOne({ tokenHash: hashToken(token) }).catch(() => undefined);
    res.clearCookie(sessionCookie, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict", path: "/api" });
    res.status(204).send();
});

router.get("/admin/summary", requireAdmin, async (_req, res) => {
    try {
        const db = await getMongoDatabase();
        const [inquiries, events, recentInquiries] = await Promise.all([
            db.collection("inquiries").countDocuments(),
            db.collection("analytics_events").countDocuments(),
            db.collection("inquiries").find({}, { projection: { _id: 0 } }).sort({ createdAt: -1 }).limit(50).toArray(),
        ]);
        const eventCounts = await db.collection("analytics_events").aggregate([{ $group: { _id: "$name", count: { $sum: 1 } } }, { $sort: { count: -1 } }]).toArray();
        res.json({ inquiries, events, eventCounts, recentInquiries });
    } catch (error) {
        _req.log.error({ error }, "Could not load admin summary");
        res.status(503).json({ message: "Admin data is temporarily unavailable. Check the database connection." });
    }
});

router.get("/admin/blogs", requireAdmin, async (req, res) => {
    try {
        const posts = await (await getMongoDatabase()).collection<ManagedBlogPost>("blog_posts")
            .find({}, { projection: { _id: 0 } })
            .sort({ modifiedAt: -1, publishedAt: -1 })
            .limit(200)
            .toArray();
        res.json({ posts });
    } catch (error) {
        req.log.error({ error }, "Could not load admin blog posts");
        res.status(503).json({ message: "Blog posts are temporarily unavailable." });
    }
});

router.post("/admin/blogs", requireAdmin, async (req, res) => {
    const post = parseBlogPost(req.body);
    if (!post) {
        res.status(400).json({ message: "Check the required blog fields and their lengths." });
        return;
    }
    const today = new Date().toISOString().slice(0, 10);
    if (post.status === "published" && !post.publishedAt) post.publishedAt = today;
    if (post.status === "published") post.modifiedAt = today;
    const unset = Object.fromEntries(
        ["seoTitle", "seoDescription", "canonicalUrl", "primaryKeyword", "schemaType", "faqs", "author", "indexable", "publishedAt", "modifiedAt"]
            .filter((key) => !(key in post))
            .map((key) => [key, true] as const),
    );
    try {
        await (await getMongoDatabase()).collection<ManagedBlogPost>("blog_posts").updateOne(
            { id: post.id },
            { $set: post, $unset: unset, $setOnInsert: { createdAt: new Date() } },
            { upsert: true },
        );
        res.json({ post });
    } catch (error) {
        req.log.error({ error }, "Could not save admin blog post");
        res.status(503).json({ message: "The blog post could not be saved. Check the database connection." });
    }
});

router.post("/admin/blog-images", requireAdmin, express.raw({ type: "multipart/form-data", limit: "6mb" }), async (req, res) => {
    const contentType = req.headers["content-type"] ?? "";
    const boundary = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType)?.slice(1).find(Boolean)?.trim();
    const body = req.body;
    if (!boundary || !Buffer.isBuffer(body)) {
        res.status(400).json({ message: "Upload an image using a multipart form." });
        return;
    }
    const delimiter = Buffer.from(`--${boundary}`);
    const headerSeparator = Buffer.from("\r\n\r\n");
    const start = body.indexOf(delimiter);
    const headerEnd = start < 0 ? -1 : body.indexOf(headerSeparator, start);
    const nextPart = headerEnd < 0 ? -1 : body.indexOf(delimiter, headerEnd + headerSeparator.length);
    if (start < 0 || headerEnd < 0 || nextPart < 0) {
        res.status(400).json({ message: "The image form data could not be read." });
        return;
    }
    const headers = body.subarray(start + delimiter.length, headerEnd).toString("utf8");
    if (!/content-disposition:\s*form-data;[^\r\n]*name="image"/i.test(headers)) {
        res.status(400).json({ message: "Choose an image to upload." });
        return;
    }
    const uploadedType = /^content-type:\s*([^\r\n]+)/im.exec(headers)?.[1]?.trim().toLowerCase();
    const content = body.subarray(headerEnd + headerSeparator.length, nextPart - 2);
    const isPng = content.length >= 8 && content[0] === 0x89 && content[1] === 0x50 && content[2] === 0x4e && content[3] === 0x47;
    const isJpeg = content.length >= 3 && content[0] === 0xff && content[1] === 0xd8 && content[2] === 0xff;
    const isWebp = content.length >= 12 && content.toString("ascii", 0, 4) === "RIFF" && content.toString("ascii", 8, 12) === "WEBP";
    const detectedType = isPng ? "image/png" : isJpeg ? "image/jpeg" : isWebp ? "image/webp" : undefined;
    if (content.length === 0 || content.length > maxBlogImageBytes) {
        res.status(413).json({ message: "Images must be between 1 byte and 5 MB." });
        return;
    }
    if (!uploadedType || !allowedBlogImageTypes.has(uploadedType) || detectedType !== uploadedType) {
        res.status(415).json({ message: "Use a valid JPG, PNG or WebP image." });
        return;
    }
    try {
        const id = randomUUID();
        await (await getMongoDatabase()).collection<BlogAsset>("blog_assets").insertOne({
            id,
            contentType: uploadedType,
            bytes: Buffer.from(content),
            filename: /filename="([^"]*)"/i.exec(headers)?.[1]?.slice(0, 200) ?? "blog-image",
            createdAt: new Date(),
        });
        res.json({ id, url: `/api/blog-images/${id}` });
    } catch (error) {
        req.log.error({ error }, "Could not upload blog image");
        res.status(503).json({ message: "The image could not be uploaded. Check the database connection." });
    }
});

export default router;
