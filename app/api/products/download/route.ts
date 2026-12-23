import { NextRequest, NextResponse } from "next/server";
import { renderToBuffer } from "@react-pdf/renderer";
import { ProductPdf } from "@/lib/ProductPdf";
import { PRODUCTS } from "@/lib/products";
import { verifyProductToken } from "@/lib/product-token";

export const runtime = "nodejs";
export const maxDuration = 30;

// GET /api/products/download?t=<token> — renders the purchased product PDF.
// The token is issued by /api/payment/verify after a signature-checked
// Razorpay payment and is valid for 30 days.
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("t") ?? "";
  const result = verifyProductToken(token);
  if (!result.valid) {
    return NextResponse.json(
      {
        error: result.reason,
        message:
          result.reason === "expired"
            ? "This download link has expired. Email us with your payment ID and we'll send a new one."
            : "This download link isn't valid.",
      },
      { status: 401 },
    );
  }
  const product = PRODUCTS.find((p) => p.slug === result.slug);
  if (!product) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  try {
    const buffer = await renderToBuffer(
      ProductPdf({ product, buyerEmail: result.email }),
    );
    const filename = `KnowUrPolicy - ${product.name}.pdf`;
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${filename.replace(/[^\w .-]/g, "")}"; filename*=UTF-8''${encodeURIComponent(filename)}`,
        "Cache-Control": "private, no-store",
      },
    });
  } catch (e) {
    console.error(`[products/download] render failed: ${e instanceof Error ? e.message : e}`);
    return NextResponse.json(
      { error: "render_failed", message: "Couldn't generate the PDF. Please try again." },
      { status: 500 },
    );
  }
}
