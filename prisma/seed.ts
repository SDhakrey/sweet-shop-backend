import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  /* ============================
     CREATE ADMIN USER
  ============================ */
  const hashedPassword = await bcrypt.hash("admin123", 10);

  await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      username: "admin",
      password: hashedPassword,
      role: "ADMIN",
    },
  });

  console.log("✅ Admin user created");

  /* ============================
     SEED SWEETS
  ============================ */
  await prisma.sweet.createMany({
    data: [
      {
        name: "Kaju Katli Premium",
        category: "Dry Fruit",
        price: 900,
        quantity: 25,
        imageUrl: "/sweets/kaju-katli.jpg",
      },
      {
        name: "Gulab Jamun",
        category: "Milk Sweet",
        price: 450,
        quantity: 40,
        imageUrl: "/sweets/gulab-jamun.jpg",
      },
      {
        name: "Rasgulla",
        category: "Milk Sweet",
        price: 420,
        quantity: 35,
        imageUrl: "/sweets/rasgulla.jpg",
      },
      {
        name: "Motichoor Laddu",
        category: "Laddu",
        price: 500,
        quantity: 30,
        imageUrl: "/sweets/motichoor-laddu.jpg",
      },
      {
        name: "Soan Papdi",
        category: "Festival Sweet",
        price: 380,
        quantity: 50,
        imageUrl: "/sweets/soan-papdi.jpg",
      },
      {
        name: "Milk Cake",
        category: "Milk Sweet",
        price: 520,
        quantity: 20,
        imageUrl: "/sweets/milk-cake.jpg",
      },
      {
        name: "Peda",
        category: "Milk Sweet",
        price: 480,
        quantity: 28,
        imageUrl: "/sweets/peda.jpg",
      },
      {
        name: "Kalakand",
        category: "Milk Sweet",
        price: 550,
        quantity: 22,
        imageUrl: "/sweets/kalakand.jpg",
      },
      {
        name: "Besan Laddu",
        category: "Laddu",
        price: 420,
        quantity: 45,
        imageUrl: "/sweets/besan-laddu.jpg",
      },
      {
        name: "Dry Fruit Halwa",
        category: "Dry Fruit",
        price: 1100,
        quantity: 15,
        imageUrl: "/sweets/dry-fruit-halwa.jpg",
      },
    ],
  });

  console.log("✅ Sweets seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
