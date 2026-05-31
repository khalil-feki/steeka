import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = Number(searchParams.get("limit") ?? "0");
  const collection = searchParams.get("collection");

  const products = await prisma.product.findMany({
    where: collection ? { collection: { slug: collection } } : undefined,
    take: limit > 0 ? limit : undefined,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(products);
}
