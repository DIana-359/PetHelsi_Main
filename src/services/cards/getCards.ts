import { apiFetch } from "@/lib/apiFetch.client";
import { extractErrorMessage } from "@/lib/handleApiError";
import { ICard } from "@/types/card";

export async function getCards(): Promise<ICard[]> {
  const res = await apiFetch(`/api/cards/get-cards`, {
    method: "GET",
  });

  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to get cards"));
  }

  if (res.status === 204) {
    return [];
  }

  const data = await res.json();

  if (!Array.isArray(data)) {
    throw new Error("Invalid cards response format");
  }

  return data;
}
