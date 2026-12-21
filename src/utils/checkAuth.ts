"use server";

import { getServerToken } from "@/lib/getServerToken";

export async function checkAuth() {
  return Boolean(await getServerToken());
}
