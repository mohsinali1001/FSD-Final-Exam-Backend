import { z } from "zod";

export const createRecordSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().optional().default(""),
  status: z.enum(["active", "inactive"]).optional().default("active"),
});

export const updateRecordSchema = z.object({
  title: z.string().trim().min(1).optional(),
  description: z.string().trim().optional(),
  status: z.enum(["active", "inactive"]).optional(),
}).refine((data) => Object.keys(data).length > 0, {
  message: "At least one field is required",
});