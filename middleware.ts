import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const PROTECTED = ["/library", "/vocab", "/pengaturan"];

function isProtected(pathname: string) {
  return PROTECTED.some((base) => pathname === base || pathname.startsWith(`${base}/`));
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Halaman publik tidak perlu auth; jangan bayar round-trip Supabase.
  if (!isProtected(pathname)) return NextResponse.next({ request });

  // Skip until Supabase env is configured so the app can run without it.
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return NextResponse.next({ request });

  const refreshedCookies = new Map<string, { value: string; options?: any }>();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: any }[]) {
          cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
          cookiesToSet.forEach(({ name, value, options }) =>
            refreshedCookies.set(name, { value, options }),
          );
        },
      },
    },
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // Identitas diteruskan ke Server Component agar tidak memanggil getUser() lagi.
  // Header dibuat setelah auth agar cookie sesi yang baru di-refresh ikut terbawa.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-voxly-user-id", user.id);
  requestHeaders.set("x-voxly-user-email", encodeURIComponent(user.email ?? ""));
  const fullName =
    typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : "";
  requestHeaders.set("x-voxly-user-name", encodeURIComponent(fullName));

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  refreshedCookies.forEach(({ value, options }, name) => response.cookies.set(name, value, options));
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|legacy|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
