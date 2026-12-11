import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type CurrentUser = { id: string; email: string; name: string };

function decode(value: string | null) {
  if (!value) return "";
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

export function displayName(user: Pick<CurrentUser, "name" | "email">) {
  return user.name.trim() || user.email.split("@")[0] || "Pengguna";
}

export async function getCurrentUser(): Promise<CurrentUser> {
  const headerStore = headers();
  const id = headerStore.get("x-voxly-user-id");

  if (id) {
    return {
      id,
      email: decode(headerStore.get("x-voxly-user-email")),
      name: decode(headerStore.get("x-voxly-user-name")),
    };
  }

  // Fallback bila middleware tidak menyertakan header (mis. daftar route berubah).
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  return {
    id: user.id,
    email: user.email ?? "",
    name: String(user.user_metadata?.full_name ?? "").trim(),
  };
}
