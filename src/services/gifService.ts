import { GIPHY_API_KEY, GIPHY_BASE_URL } from "@/lib/config";
import { GiphyResponse } from "@/types/gif";

export async function searchGifs(
  query: string,
  limit: number = 25,
  offset: number = 0
): Promise<GiphyResponse> {
  const params = new URLSearchParams({
    api_key: GIPHY_API_KEY,
    q: query,
    limit: limit.toString(),
    offset: offset.toString(),
    rating: "g",
  });

  const response = await fetch(`${GIPHY_BASE_URL}/search?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch GIFs");
  }

  return response.json();
}

export async function getTrendingGifs(
  limit: number = 25
): Promise<GiphyResponse> {
  const params = new URLSearchParams({
    api_key: GIPHY_API_KEY,
    limit: limit.toString(),
    rating: "g",
  });

  const response = await fetch(`${GIPHY_BASE_URL}/trending?${params}`);

  if (!response.ok) {
    throw new Error("Failed to fetch trending GIFs");
  }

  return response.json();
}
