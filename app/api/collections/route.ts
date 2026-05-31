import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  const collections = await prisma.collection.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { id: "asc" },
  });

  return NextResponse.json(collections);
}
