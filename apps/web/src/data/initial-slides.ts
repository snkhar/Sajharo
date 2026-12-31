import { cacheLife } from "next/cache";
import { store } from "./client";
import type { Slide } from "./types";

/** The slides as last seen by the server, so the first photo is in the page before any script runs. */
export async function initialSlides(): Promise<Slide[]> {
  "use cache";
  cacheLife("minutes");
  try {
    return await store.slides();
  } catch (error) {
    console.error(error);
    return [];
  }
}
