import { withAuth, backendFetch, forwardJson } from "@/lib/proxyHandler";

export const POST = withAuth(async ({ token, req }) => {
  const formData = await req.formData();
  const res = await backendFetch(`/v1/owners/avatars`, token, {
    method: "POST",
    body: formData,
  });
  return forwardJson(res);
});
