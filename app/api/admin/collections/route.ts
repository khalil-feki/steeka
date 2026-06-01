import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const collections = await prisma.collection.findMany({
    orderBy: { id: "asc" },
    include: { _count: { select: { products: true } } },
  });
  return NextResponse.json(collections);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, slug, description, imageUrl } = body;

    if (!name || !slug || !description || !imageUrl) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const collection = await prisma.collection.create({
      data: { name, slug, description, imageUrl },
    });

    return NextResponse.json(collection, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Server error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
