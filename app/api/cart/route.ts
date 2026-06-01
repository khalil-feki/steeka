import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/session";
import prisma from "@/lib/prisma";

// GET: Retrieve user's cart items
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const cartItems = await (prisma as any).cartItem.findMany({
      where: { userId: user.id },
      include: {
        product: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ cartItems });
  } catch (error) {
    console.error("GET /api/cart error:", error);
    return NextResponse.json({ error: "Failed to retrieve cart" }, { status: 500 });
  }
}

// POST: Add an item, or merge guest cart items on login
export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();

    // 1. Check if it's a batch merge (useful when logging in)
    if (body.items && Array.isArray(body.items)) {
      for (const item of body.items) {
        const productId = Number(item.productId);
        const quantity = Number(item.quantity) || 1;

        if (isNaN(productId)) continue;

        // Upsert cart item
        await (prisma as any).cartItem.upsert({
          where: {
            userId_productId: {
              userId: user.id,
              productId,
            },
          },
          update: {
            quantity: {
              increment: quantity,
            },
          },
          create: {
            userId: user.id,
            productId,
            quantity,
          },
        });
      }

      return NextResponse.json({ success: true, message: "Cart merged successfully" });
    }

    // 2. Otherwise it's a single item add
    const productId = Number(body.productId);
    const quantity = Number(body.quantity) || 1;

    if (isNaN(productId)) {
      return NextResponse.json({ error: "Invalid product ID" }, { status: 400 });
    }

    // Check if product exists
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    const cartItem = await (prisma as any).cartItem.upsert({
      where: {
        userId_productId: {
          userId: user.id,
          productId,
        },
      },
      update: {
        quantity: {
          increment: quantity,
        },
      },
      create: {
        userId: user.id,
        productId,
        quantity,
      },
      include: {
        product: true,
      },
    });

    return NextResponse.json({ success: true, cartItem });
  } catch (error) {
    console.error("POST /api/cart error:", error);
    return NextResponse.json({ error: "Failed to add to cart" }, { status: 500 });
  }
}

// PUT: Update quantity of a product in cart
export async function PUT(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { productId, quantity } = await request.json();
    const prodId = Number(productId);
    const qty = Number(quantity);

    if (isNaN(prodId) || isNaN(qty) || qty < 1) {
      return NextResponse.json({ error: "Invalid product ID or quantity" }, { status: 400 });
    }

    const cartItem = await (prisma as any).cartItem.update({
      where: {
        userId_productId: {
          userId: user.id,
          productId: prodId,
        },
      },
      data: {
        quantity: qty,
      },
      include: {
        product: true,
      },
    });

    return NextResponse.json({ success: true, cartItem });
  } catch (error) {
    console.error("PUT /api/cart error:", error);
    return NextResponse.json({ error: "Failed to update quantity" }, { status: 500 });
  }
}

// DELETE: Remove item(s) from cart
export async function DELETE(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const clearAll = searchParams.get("clear") === "true";
    const productId = searchParams.get("productId");

    if (clearAll) {
      await prisma.cartItem.deleteMany({
        where: { userId: user.id },
      });
      return NextResponse.json({ success: true, message: "Cart cleared" });
    }

    if (!productId) {
      return NextResponse.json({ error: "Product ID required" }, { status: 400 });
    }

    const prodId = Number(productId);
    if (isNaN(prodId)) {
      return NextResponse.json({ error: "Invalid product ID" }, { status: 400 });
    }

    await prisma.cartItem.delete({
      where: {
        userId_productId: {
          userId: user.id,
          productId: prodId,
        },
      },
    });

    return NextResponse.json({ success: true, message: "Item removed from cart" });
  } catch (error) {
    console.error("DELETE /api/cart error:", error);
    return NextResponse.json({ error: "Failed to remove item" }, { status: 500 });
  }
}
export const dynamic = "force-dynamic";
