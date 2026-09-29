import { apiFetch } from "@/lib/apiFetch.client";
import { extractErrorMessage } from "@/lib/handleApiError";

export async function deleteCard(id: string) {
  const res = await apiFetch(`/api/cards/${id}/delete-card`, {
    method: "DELETE",
  });

  if (!res.ok) {
    throw new Error(await extractErrorMessage(res, "Failed to delete card"));
  }

  if (res.status === 204) return { message: "Card deleted" };

  return res.json();
}
