const { PrismaClient } = require("@prisma/client");
const crypto = require("crypto");

const prisma = new PrismaClient();

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password, salt, 1000, 64, "sha512").toString("hex");
  return `${salt}:${hash}`;
}

async function main() {
  await prisma.session.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();
  await prisma.collection.deleteMany();

  const adminPasswordHash = hashPassword("adminsteeka");
  const userPasswordHash = hashPassword("usersteeka");

  await prisma.user.createMany({
    data: [
      {
        email: "admin@steeka.com",
        passwordHash: adminPasswordHash,
        name: "Steeka Admin",
        role: "ADMIN",
      },
      {
        email: "user@steeka.com",
        passwordHash: userPasswordHash,
        name: "Luxe Client",
        role: "USER",
      },
    ],
  });
  console.log("Seeded default users.");

  const collections = await prisma.collection.createMany({
    data: [
      {
        name: "Resort 2026",
        slug: "resort-2026",
        description: "High-summer silhouettes with tactile intelligence.",
        imageUrl:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Noir Atelier",
        slug: "noir-atelier",
        description: "Monochrome tailoring and architectural drape.",
        imageUrl:
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80",
      },
      {
        name: "Linen Stories",
        slug: "linen-stories",
        description: "Soft structure and warm, editorial light.",
        imageUrl:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=80",
      },
    ],
  });

  const [resort, noir, linen] = await prisma.collection.findMany({
    orderBy: { id: "asc" },
  });

  await prisma.product.createMany({
    data: [
      {
        name: "Silk Evening Dress",
        slug: "silk-evening-dress",
        description: "Fluid silk for late-evening editorial moments.",
        category: "Dresses",
        badge: "New",
        imageUrl:
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 24000,
        collectionId: resort?.id,
      },
      {
        name: "Rose Gold Earrings",
        slug: "rose-gold-earrings",
        description: "Rose gold accents with softened light.",
        category: "Jewellery",
        badge: "Sale",
        imageUrl:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 11200,
        originalPriceCents: 16000,
        collectionId: noir?.id,
      },
      {
        name: "Tailored Jacket",
        slug: "tailored-jacket",
        description: "Precision tailoring for decisive silhouettes.",
        category: "Outerwear",
        badge: "New",
        imageUrl:
          "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 19800,
        collectionId: noir?.id,
      },
      {
        name: "Floral Eau de Parfum",
        slug: "floral-eau-de-parfum",
        description: "A modern floral with warm amber finish.",
        category: "Perfume",
        badge: "New",
        imageUrl:
          "https://images.unsplash.com/photo-1469321461812-afeb94496b27?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 8600,
        collectionId: linen?.id,
      },
      {
        name: "Baby Fabric Shoes",
        slug: "baby-fabric-shoes",
        description: "Soft fabrication with luxe comfort.",
        category: "Footwear",
        badge: "New",
        imageUrl:
          "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 6800,
        collectionId: linen?.id,
      },
      {
        name: "Men's Hoodie",
        slug: "mens-hoodie",
        description: "Minimal hoodie with sculpted seams.",
        category: "Menswear",
        badge: "New",
        imageUrl:
          "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 10400,
        collectionId: resort?.id,
      },
      {
        name: "Girls T-Shirt",
        slug: "girls-t-shirt",
        description: "Soft jersey with refined printwork.",
        category: "Kids",
        badge: "New",
        imageUrl:
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 5200,
        collectionId: linen?.id,
      },
      {
        name: "Leather Tote Bag",
        slug: "leather-tote-bag",
        description: "Structured tote with balanced capacity.",
        category: "Bags",
        badge: "New",
        imageUrl:
          "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 18800,
        collectionId: noir?.id,
      },
      {
        name: "Designer Sunglasses",
        slug: "designer-sunglasses",
        description: "Angular frames for bold editorial looks.",
        category: "Eyewear",
        badge: "New",
        imageUrl:
          "https://images.unsplash.com/photo-1514996937319-344454492b37?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 9800,
        collectionId: resort?.id,
      },
      {
        name: "Classic Smart Watch",
        slug: "classic-smart-watch",
        description: "Luxury tech with minimalist face.",
        category: "Accessories",
        badge: "Sale",
        imageUrl:
          "https://images.unsplash.com/photo-1469321461812-afeb94496b27?auto=format&fit=crop&w=900&q=80",
        rating: 5,
        priceCents: 16800,
        originalPriceCents: 21000,
        collectionId: resort?.id,
      },
    ],
  });

  console.log("Seeded collections and products.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
