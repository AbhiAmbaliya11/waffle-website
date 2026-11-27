import crypto from "node:crypto";
import { revalidateTag } from "next/cache";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const sig = req.headers.get("x-venner-signature") ?? ""; // "t=...,v1=..."
    const t = sig.match(/t=(\d+)/)?.[1];
    const v1 = sig.match(/v1=([a-f0-9]+)/)?.[1];
    const secret =
      process.env.VENNER_WEBHOOK_SECRET || "whsec_hYagprRRAt8tqxcumpmBVSdV24IwQ54f";

    if (!t || !v1) {
      return new Response("bad signature", { status: 401 });
    }

    const expected = crypto
      .createHmac("sha256", secret)
      .update(`${t}.${body}`)
      .digest("hex");

    if (
      v1.length !== expected.length ||
      !crypto.timingSafeEqual(Buffer.from(v1), Buffer.from(expected))
    ) {
      return new Response("bad signature", { status: 401 });
    }

    const parsed = JSON.parse(body);
    const { article } = parsed;

    // Invalidate Next.js cache for Venner articles
    // @ts-expect-error Next.js revalidateTag signature
    revalidateTag("venner");

    return Response.json({ url: article?.url });
  } catch (err: any) {
    console.error("Venner webhook error:", err);
    return new Response(err.message || "Webhook error", { status: 400 });
  }
}
