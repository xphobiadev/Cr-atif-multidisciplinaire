import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "@/lib/prisma";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
// Increase the limit if you are sending large JSON files (e.g. long blog posts)
app.use(express.json({ limit: "10mb" }));

app.get("/api/health", async (req, res) => {
    try {
        res.json({ status: "ok", backend: "active" });
    } catch (e: any) {
        res.status(500).json({ status: "error", error: e.message });
    }
});

// RPC Endpoint to seamlessly accept Prisma invocations from the frontend Next.js app
app.post("/api/rpc", async (req, res) => {
    try {
        const { model, operation, args } = req.body;

        if (!model || !operation) {
            return res.status(400).json({ success: false, error: "Invalid RPC request structure." });
        }

        const modelDelegate = (prisma as any)[model];
        if (!modelDelegate || typeof modelDelegate[operation] !== "function") {
            return res.status(400).json({ success: false, error: `Prisma Model or Operation not found: ${model}.${operation}` });
        }

        const result = await modelDelegate[operation](...(args || []));
        res.json({ success: true, data: result });
    } catch (e: any) {
        console.error(`[RPC Error: ${req.body.model}.${req.body.operation}]`, e);
        res.status(500).json({ success: false, error: e.message });
    }
});

if (process.env.NODE_ENV !== "production" && process.env.VERCEL !== "1") {
    app.listen(PORT, () => {
        console.log(`🚀 API backend listening on http://127.0.0.1:${PORT}`);
    });
}

export default app;
