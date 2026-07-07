import {createClient} from "@sanity/client";
import {createImageUrlBuilder} from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "p6m48afz";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion: "2026-07-01",
  useCdn: false,
});

const builder = createImageUrlBuilder(sanityClient);

export function urlForImage(source: Parameters<(typeof builder)["image"]>[0]) {
  return builder.image(source);
}