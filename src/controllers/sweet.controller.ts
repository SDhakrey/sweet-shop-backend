import { Request, Response } from "express";
import prisma from "../prisma";

/*
  ============================
  ADD A NEW SWEET
  ============================
  POST /api/sweets
  Only logged-in users can add sweets
*/
export const addSweet = async (req: Request, res: Response) => {
  try {
    // Extract data from request body
    const { name, category, price, quantity } = req.body;

    // Validate input
    if (!name || !category || price == null || quantity == null) {
      return res.status(400).json({
        message: "All fields (name, category, price, quantity) are required",
      });
    }

    // Create sweet in database
    const sweet = await prisma.sweet.create({
      data: {
        name,
        category,
        price,
        quantity,
      },
    });

    // Return created sweet
    return res.status(201).json(sweet);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

/*
  ============================
  GET ALL SWEETS
  ============================
  GET /api/sweets
  Returns list of all sweets
*/
export const getAllSweets = async (_req: Request, res: Response) => {
  try {
    // Fetch all sweets from DB
    const sweets = await prisma.sweet.findMany();

    return res.status(200).json(sweets);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

/*
  ============================
  SEARCH SWEETS
  ============================
  GET /api/sweets/search
  ?name=&category=&minPrice=&maxPrice=
*/
export const searchSweets = async (req: Request, res: Response) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;

    const sweets = await prisma.sweet.findMany({
      where: {
        name: name
          ? { contains: String(name), mode: "insensitive" }
          : undefined,
        category: category
          ? { contains: String(category), mode: "insensitive" }
          : undefined,
        price: {
          gte: minPrice ? Number(minPrice) : undefined,
          lte: maxPrice ? Number(maxPrice) : undefined,
        },
      },
    });

    return res.status(200).json(sweets);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};


/*
  ============================
  UPDATE SWEET
  ============================
  PUT /api/sweets/:id
*/
export const updateSweet = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { name, category, price, quantity } = req.body;

    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid sweet ID" });
    }

    const updatedSweet = await prisma.sweet.update({
      where: { id },
      data: {
        name,
        category,
        price,
        quantity,
      },
    });

    return res.status(200).json(updatedSweet);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};

/*
  ============================
  DELETE SWEET (ADMIN)
  ============================
  DELETE /api/sweets/:id
*/
export const deleteSweet = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid sweet ID" });
    }

    await prisma.sweet.delete({
      where: { id },
    });

    return res.status(200).json({ message: "Sweet deleted successfully" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};


/*
  ============================
  PURCHASE SWEET
  ============================
  POST /api/sweets/:id/purchase
  Decreases quantity by 1
*/
export const purchaseSweet = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json({ message: "Invalid sweet ID" });
    }

    // Find sweet
    const sweet = await prisma.sweet.findUnique({
      where: { id },
    });

    if (!sweet) {
      return res.status(404).json({ message: "Sweet not found" });
    }

    if (sweet.quantity <= 0) {
      return res.status(400).json({ message: "Sweet out of stock" });
    }

    // Decrease quantity
    const updatedSweet = await prisma.sweet.update({
      where: { id },
      data: {
        quantity: sweet.quantity - 1,
      },
    });

    return res.status(200).json(updatedSweet);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};


/*
  ============================
  RESTOCK SWEET (ADMIN)
  ============================
  POST /api/sweets/:id/restock
  Increases quantity
*/
export const restockSweet = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { quantity } = req.body;

    if (isNaN(id) || quantity == null || quantity <= 0) {
      return res.status(400).json({ message: "Invalid input" });
    }

    const updatedSweet = await prisma.sweet.update({
      where: { id },
      data: {
        quantity: {
          increment: quantity,
        },
      },
    });

    return res.status(200).json(updatedSweet);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Server error" });
  }
};


