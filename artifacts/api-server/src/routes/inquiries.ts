import { Router, type IRouter } from "express";
import { getMongoDatabase } from "../lib/mongo";

const router: IRouter = Router();

const allowedFormats = new Set(["Express Dhaba", "Classic Dhaba", "Premium Dhaba", "Need guidance choosing"]);
const allowedPropertyOptions = new Set(["Yes", "No", "In the process of identifying"]);
const allowedTimelines = new Set(["Within 3 months", "3–6 months", "6–12 months", "More than 12 months", "Not decided"]);

function cleanPhone(value: unknown): string {
    if (typeof value !== "string") return "";
    return value.replace(/[\s\-().]/g, "");
}

function isValidPhone(value: unknown): boolean {
    const digits = cleanPhone(value);
    if (!/^\+?\d{7,15}$/.test(digits)) return false;
    const indian = digits.replace(/^(?:\+91|91|0)/, "");
    if (digits.startsWith("+91") || (digits.length === 10 && !digits.startsWith("+"))) {
        return /^[6-9]\d{9}$/.test(indian);
    }
    return true;
}

function sanitizeUtm(raw: unknown): Record<string, string> | undefined {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
    const allowedKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "landingPage", "referrer"];
    const out: Record<string, string> = {};
    for (const key of allowedKeys) {
        const val = (raw as Record<string, unknown>)[key];
        if (typeof val === "string" && val.trim().length > 0) {
            out[key] = val.trim().slice(0, 200);
        }
    }
    return Object.keys(out).length > 0 ? out : undefined;
}

type Inquiry = {
    kind: "contact" | "franchise" | "consulting";
    name: string;
    email: string;
    phone?: string;
    whatsappNumber?: string;
    city?: string;
    message?: string;
    restaurantName?: string;
    service?: string;
    source?: string;
    consent?: boolean;
    investmentRange?: string;
    experience?: string;
    profession?: string;
    supervisionTime?: string;
    state?: string;
    franchiseFormat?: string;
    ownsCommercialProperty?: string;
    openingTimeline?: string;
    website?: string;
    utm?: Record<string, unknown>;
};

function isInquiry(value: unknown): value is Inquiry {
    if (!value || typeof value !== "object") return false;
    const inquiry = value as Record<string, unknown>;
    if (inquiry.website !== undefined && typeof inquiry.website !== "string") return false;
    if (typeof inquiry.website === "string" && inquiry.website.trim().length > 0) return false;
    if (inquiry.source !== undefined && (typeof inquiry.source !== "string" || inquiry.source.length > 100)) return false;

    const validBase =
        (inquiry.kind === "contact" || inquiry.kind === "franchise" || inquiry.kind === "consulting") &&
        typeof inquiry.name === "string" && inquiry.name.trim().length >= 2 && inquiry.name.length <= 100 &&
        typeof inquiry.email === "string" && inquiry.email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email.trim());

    if (!validBase) return false;
    if (inquiry.phone !== undefined && !isValidPhone(inquiry.phone)) return false;
    if (inquiry.whatsappNumber !== undefined && inquiry.whatsappNumber !== "" && !isValidPhone(inquiry.whatsappNumber)) return false;
    if (inquiry.city !== undefined && (typeof inquiry.city !== "string" || inquiry.city.length > 100)) return false;
    if (inquiry.state !== undefined && (typeof inquiry.state !== "string" || inquiry.state.trim().length < 2 || inquiry.state.length > 100)) return false;
    if (inquiry.franchiseFormat !== undefined && (typeof inquiry.franchiseFormat !== "string" || inquiry.franchiseFormat.length > 80)) return false;
    if (inquiry.ownsCommercialProperty !== undefined && (typeof inquiry.ownsCommercialProperty !== "string" || inquiry.ownsCommercialProperty.length > 60)) return false;
    if (inquiry.openingTimeline !== undefined && (typeof inquiry.openingTimeline !== "string" || inquiry.openingTimeline.length > 60)) return false;
    if (inquiry.profession !== undefined && (typeof inquiry.profession !== "string" || inquiry.profession.length > 100)) return false;
    if (inquiry.supervisionTime !== undefined && (typeof inquiry.supervisionTime !== "string" || inquiry.supervisionTime.length > 100)) return false;

    if (inquiry.kind === "contact") {
        return typeof inquiry.message === "string" && inquiry.message.trim().length >= 4 && inquiry.message.length <= 2000 && inquiry.consent === true;
    }

    if (inquiry.kind === "consulting") {
        return isValidPhone(inquiry.phone) &&
            typeof inquiry.restaurantName === "string" && inquiry.restaurantName.trim().length >= 2 && inquiry.restaurantName.length <= 120 &&
            typeof inquiry.city === "string" && inquiry.city.trim().length >= 2 &&
            typeof inquiry.service === "string" && inquiry.service.trim().length >= 2 && inquiry.service.length <= 100 &&
            typeof inquiry.message === "string" && inquiry.message.trim().length >= 4 && inquiry.message.length <= 2000 &&
            inquiry.consent === true;
    }

    if (inquiry.kind === "franchise") {
        const isFullApplication = inquiry.source === "franchise-application" || inquiry.source === "franchise-page-form";
        const validFranchiseDetails = !isFullApplication || (
            typeof inquiry.state === "string" && inquiry.state.trim().length >= 2 &&
            allowedFormats.has(String(inquiry.franchiseFormat)) &&
            allowedPropertyOptions.has(String(inquiry.ownsCommercialProperty)) &&
            allowedTimelines.has(String(inquiry.openingTimeline))
        );
        const messageOk = inquiry.message === undefined || (typeof inquiry.message === "string" && inquiry.message.length <= 2000);
        return validFranchiseDetails &&
            messageOk &&
            isValidPhone(inquiry.phone) &&
            typeof inquiry.city === "string" && inquiry.city.trim().length >= 2 &&
            typeof inquiry.investmentRange === "string" && inquiry.investmentRange.trim().length >= 2 && inquiry.investmentRange.length <= 100 &&
            (inquiry.experience === undefined || (typeof inquiry.experience === "string" && inquiry.experience.length <= 120)) &&
            inquiry.consent === true;
    }
    return false;
}

router.post("/inquiries", async (req, res) => {
    if (!isInquiry(req.body)) {
        res.status(400).json({ message: "Please check your name, Indian mobile number, email and required fields." });
        return;
    }

    const email = req.body.email.trim().toLowerCase();
    const kind = req.body.kind;
    const utm = sanitizeUtm(req.body.utm);

    try {
        const db = await getMongoDatabase();
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
        const duplicate = await db.collection("inquiries").findOne({
            email,
            kind,
            createdAt: { $gte: fiveMinutesAgo },
        });
        if (duplicate) {
            res.status(409).json({ message: "We already received your enquiry recently. Our team will reach out shortly, or you can message us on WhatsApp." });
            return;
        }

        const inquiryToSave: Record<string, unknown> = { ...req.body };
        delete inquiryToSave.website;
        delete inquiryToSave.utm;
        const trimmedMessage = typeof req.body.message === "string" && req.body.message.trim().length > 0
            ? req.body.message.trim()
            : `Franchise application for ${req.body.franchiseFormat || "Sardaar Ji Dhaba"} in ${req.body.city?.trim() || "India"}.`;

        await db.collection("inquiries").insertOne({
            ...inquiryToSave,
            name: req.body.name.trim(),
            email,
            phone: req.body.phone?.trim(),
            whatsappNumber: req.body.whatsappNumber?.trim() || undefined,
            city: req.body.city?.trim(),
            state: req.body.state?.trim(),
            message: trimmedMessage,
            ...(utm ? { utm } : {}),
            createdAt: new Date(),
            consentGivenAt: new Date(),
            consentNoticeVersion: "2026-12-12-v2",
        });
    } catch (error) {
        req.log.error({ error }, "Could not persist inquiry");
        res.status(503).json({ message: "The enquiry could not be saved. Please call or WhatsApp the dhaba directly." });
        return;
    }

    res.status(201).json({ status: "saved" });
});

export default router;
