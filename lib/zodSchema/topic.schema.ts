import { z } from "zod"

export const topicSchema = z.object({
  name: z.string().min(2, "Name is required"),
  slug: z.string().min(2, "Slug must be unique and descriptive"),
  description: z.string().optional(),
})
