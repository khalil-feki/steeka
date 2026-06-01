import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    const { brand, contact, email, phoneNumber, overview } = await request.json();

    if (!brand || !email || !overview) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const message = await (prisma as any).contactMessage.create({
      data: {
        userId: user?.id || null,
        brand,
        contact: contact || null,
        email,
        phoneNumber: phoneNumber || null,
        overview,
      },
    });

    console.log("[Contact Brief Saved]", message);

    return NextResponse.json({ success: true, message });
  } catch (error) {
    console.error("[Contact API Error]", error);
    return NextResponse.json({ error: "Invalid request or server error" }, { status: 400 });
  }
}
