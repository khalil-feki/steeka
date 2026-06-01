import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getCurrentUser } from "@/lib/session";

export async function PUT(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, phoneNumber, email } = await request.json();

    // Basic validation
    if (email && email !== user.email) {
      const existingUser = await (prisma as any).user.findUnique({ where: { email } });
      if (existingUser) {
        return NextResponse.json({ error: "Email already in use" }, { status: 400 });
      }
    }

    const updatedUser = await (prisma as any).user.update({
      where: { id: user.id },
      data: {
        name: name !== undefined ? name : user.name,
        phoneNumber: phoneNumber !== undefined ? phoneNumber : (user as any).phoneNumber,
        email: email !== undefined ? email : user.email,
      } as any,
      select: {
        id: true,
        email: true,
        name: true,
        phoneNumber: true,
        role: true,
        createdAt: true,
      } as any,
    });

    return NextResponse.json({ user: updatedUser });
  } catch (error) {
    console.error("Profile update error:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
