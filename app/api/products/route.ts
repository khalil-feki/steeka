import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit") ?? "0");
  const collection = searchParams.get("collection");

  const products = await prisma.product.findMany({
    where: collection ? { collection: { slug: collection } } : undefined,
    take: limit > 0 ? limit : undefined,
    orderBy: { createdAt: "desc" },
    include: { user: { select: { name: true, email: true } } },
  });

  return NextResponse.json(products);
}

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { name, slug, description, category, imageUrl, priceCents, collectionId } = body;

    if (!name || !slug || !description || !category || !imageUrl || !priceCents) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        description,
        category,
        imageUrl,
        priceCents: Number(priceCents),
        collectionId: collectionId ? Number(collectionId) : null,
        userId: user.id, // Link to the user who added it
      },
    });

    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    console.error("[Products POST API Error]", error);
    return NextResponse.json({ error: "Failed to create product" }, { status: 500 });
  }
}
