import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const products = await (prisma as any).product.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      collection: { select: { name: true } },
      user: { select: { name: true, email: true, phoneNumber: true } },
    } as any,
  });
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      name, slug, description, category, badge,
      imageUrl, rating, priceCents, originalPriceCents, collectionId,
    } = body;

    if (!name || !slug || !description || !category || !imageUrl || !priceCents) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        category,
        badge: badge || null,
        imageUrl,
        rating: rating ?? 5,
        priceCents: Number(priceCents),
        originalPriceCents: originalPriceCents ? Number(originalPriceCents) : null,
        collectionId: collectionId ? Number(collectionId) : null,
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
