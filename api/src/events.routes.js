import express from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();
const router = express.Router();

// Validation schema
const EventSchema = z.object({
  title: z.string().min(2),
  description: z.string().optional(),
  provinceSlug: z.string().min(2),
  city: z.string().optional(),
  venue: z.string().optional(),
  imageUrl: z.string().url(),
  ticketLink: z.string().url().optional(),
  lat: z.number().optional().nullable(),
  lng: z.number().optional().nullable(),
  startTime: z.string(),     // ISO string
  endTime: z.string(),       // ISO string
  displayStart: z.string(),  // ISO string
  displayEnd: z.string(),    // ISO string
  featured: z.boolean().optional(),
  published: z.boolean().optional()
});

// Create
router.post("/", async (req, res) => {
  try {
    const data = EventSchema.parse(req.body);
    const created = await prisma.event.create({
      data: {
        ...data,
        startTime: new Date(data.startTime),
        endTime: new Date(data.endTime),
        displayStart: new Date(data.displayStart),
        displayEnd: new Date(data.displayEnd),
      },
    });
    res.status(201).json(created);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err?.message || "Invalid payload" });
  }
});

// List (active by default)
// /api/events?province=eastern-cape&activeOnly=true
router.get("/", async (req, res) => {
  try {
    const { province, activeOnly = "true", featured, limit } = req.query;
    const now = new Date();

    const where = {
      published: true,
      ...(province ? { provinceSlug: province.toString().toLowerCase() } : {}),
      ...(activeOnly === "true"
        ? {
            displayStart: { lte: now },
            displayEnd: { gte: now },
          }
        : {}),
      ...(featured ? { featured: featured === "true" } : {}),
    };

    const events = await prisma.event.findMany({
      where,
      orderBy: [{ featured: "desc" }, { startTime: "asc" }],
      take: limit ? Number(limit) : undefined,
    });

    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch events" });
  }
});

// Get by id
router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);
  const ev = await prisma.event.findUnique({ where: { id } });
  if (!ev) return res.status(404).json({ error: "Not found" });
  res.json(ev);
});

// Update
router.put("/:id", async (req, res) => {
  const id = Number(req.params.id);
  try {
    const data = EventSchema.partial().parse(req.body);
    const updated = await prisma.event.update({
      where: { id },
      data: {
        ...data,
        ...(data.startTime ? { startTime: new Date(data.startTime) } : {}),
        ...(data.endTime ? { endTime: new Date(data.endTime) } : {}),
        ...(data.displayStart ? { displayStart: new Date(data.displayStart) } : {}),
        ...(data.displayEnd ? { displayEnd: new Date(data.displayEnd) } : {}),
      },
    });
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err?.message || "Invalid payload" });
  }
});

// Delete
router.delete("/:id", async (req, res) => {
  const id = Number(req.params.id);
  await prisma.event.delete({ where: { id } });
  res.json({ ok: true });
});

export default router;
