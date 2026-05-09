import { prisma } from "@/lib/prisma";

export async function getProducts() {
  return prisma.product.findMany();
}

export async function createProduct() {
  return prisma.product.create({
    data: {
      title: "Gaming Keyboard",
      description: "Mechanical RGB keyboard",
      price: 150,
    },
  });
}