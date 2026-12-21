import { apiFetch } from "@/lib/apiFetch.client";
import { extractErrorMessage } from "@/lib/handleApiError";

export interface UpdateOwnerAvatarResult {
  publicUrl?: string | null;
}

export async function updateOwnerAvatar(
  file: File,
): Promise<UpdateOwnerAvatarResult> {
  const formData = new FormData();
  formData.append("file", file);

  const res = await apiFetch("/api/ownerProfile/avatar", {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    const message = await extractErrorMessage(res, "Failed to update avatar");
    throw new Error(`${res.status} ${message}`);
  }

  const data = await res.json().catch(() => ({}));
  return { publicUrl: data.publicUrl ?? null };
}
