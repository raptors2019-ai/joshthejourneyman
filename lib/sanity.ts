// lib/sanity.ts
import { createClient } from "next-sanity";
import imageUrlBuilder from "@sanity/image-url";
import { SanityImageSource } from "@sanity/image-url/lib/types/types";

export const client =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID &&
  process.env.NEXT_PUBLIC_SANITY_DATASET
    ? createClient({
        projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
        dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
        apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01",
        useCdn: true, // Set to false for real-time updates during dev
      })
    : null;

// Helper for generating image URLs (useful for thumbnails)
const builder = client && imageUrlBuilder(client);
export function urlFor(source: SanityImageSource) {
  if (!builder) throw new Error("Missing Sanity configuration");
  return builder.image(source);
}
