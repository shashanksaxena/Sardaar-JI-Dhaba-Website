import { Router } from "express";
import { getBlogImageBytes, type BlogImageBytes, type ManagedBlogPost } from "../lib/blog";
import { getMongoDatabase } from "../lib/mongo";

type BlogAsset = { id: string; contentType: string; bytes: BlogImageBytes };
const router = Router();
const allowedBlogImageTypes = new Set(["image/jpeg", "image/png", "image/webp"]);

router.get("/blogs", async (_req, res) => {
    try {
        const posts = await (await getMongoDatabase()).collection<ManagedBlogPost>("blog_posts")
            .find({ status: "published" }, { projection: { _id: 0, status: 0 } })
            .sort({ publishedAt: -1 })
            .limit(200)
            .toArray();
        res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300");
        res.json({ posts });
    } catch (error) {
        _req.log.error({ error }, "Could not load published blog posts");
        res.status(503).json({ message: "Published blog posts are temporarily unavailable." });
    }
});

router.get("/blogs/:slug", async (req, res) => {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(req.params.slug)) {
        res.status(404).json({ message: "Blog post not found." });
        return;
    }
    try {
        const post = await (await getMongoDatabase()).collection<ManagedBlogPost>("blog_posts").findOne(
            { id: req.params.slug, status: "published" },
            { projection: { _id: 0, status: 0 } },
        );
        if (!post) {
            res.status(404).json({ message: "Blog post not found." });
            return;
        }
        res.setHeader("Cache-Control", "public, max-age=60, s-maxage=300");
        res.json({ post });
    } catch (error) {
        req.log.error({ error }, "Could not load published blog post");
        res.status(503).json({ message: "The blog post is temporarily unavailable." });
    }
});

router.get("/blog-images/:id", async (req, res) => {
    if (!/^[0-9a-f-]{36}$/i.test(req.params.id)) {
        res.status(404).send("Not found");
        return;
    }
    try {
        const asset = await (await getMongoDatabase()).collection<BlogAsset>("blog_assets").findOne(
            { id: req.params.id },
            { projection: { _id: 0 } },
        );
        if (!asset || !allowedBlogImageTypes.has(asset.contentType)) {
            res.status(404).send("Not found");
            return;
        }
        res.setHeader("Content-Type", asset.contentType);
        res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.send(Buffer.from(getBlogImageBytes(asset.bytes)));
    } catch (error) {
        req.log.error({ error }, "Could not load blog image");
        res.status(503).send("Image temporarily unavailable");
    }
});

export default router;
