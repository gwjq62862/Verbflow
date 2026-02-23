"use server"

import { auth } from '@/lib/auth/server';
import { db } from "@/db" 

import { revalidatePath } from "next/cache"
import { topics } from '../dbSchema/schema';

type NewTopic = typeof topics.$inferInsert;

export async function createTopic(values: NewTopic) {

  const { data: session } = await auth.getSession(); 
  
  if (!session) {
    return { success: false, error: "You must be signed in to do this." };
  }

  try {
    const { name, slug, description } = values;

    await db.insert(topics).values({
      name,
      slug,
      description,
    });
    revalidatePath("/dashboard/topics");
    return { success: true };
  } catch (error: any) {
    console.error("Action Error:", error);
    return { success: false, error: "Database error or duplicate slug." };
  }
}
