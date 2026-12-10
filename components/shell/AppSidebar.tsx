import Link from "next/link";

const NAV = [
  { key: "library", href: "/library", label: "Library", icon: "local_library" },
  { key: "pengaturan", href: "/pengaturan", label: "Pengaturan", icon: "settings" },
] as const;

type Active = (typeof NAV)[number]["key"];

export function MobileHeader({ active }: { active: Active }) {
  return (
    <header className="md:hidden flex items-center justify-between px-gutter-md py-gutter-sm bg-paper border-b border-outline">
      <Link href="/" className="font-title text-title-md text-ink">
        Voxly
      </Link>
      <nav aria-label="Navigasi utama" className="flex items-center gap-gutter-xs">
        {NAV.map((item) => {
          const current = item.key === active;
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-label={item.label}
              aria-current={current ? "page" : undefined}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-state-change ${
                current
                  ? "bg-primary text-on-primary"
                  : "border border-outline text-ink hover:bg-surface-muted"
              }`}
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                {item.icon}
              </span>
            </Link>
          );
        })}
      </nav>
    </header>
  );
}

export default function AppSidebar({ active }: { active: Active }) {
  return (
    <aside className="hidden md:flex md:w-60 md:shrink-0 md:min-h-[100dvh] flex-col justify-between bg-paper border-r border-outline p-gutter-lg">
      <div className="flex flex-col gap-gutter-xl">
        <Link href="/" className="flex flex-col gap-gutter-xs">
          <span className="font-title text-title-lg text-ink">Voxly</span>
          <span className="font-label text-label-sm text-mute">Hear it. Say it. Own it.</span>
        </Link>

        <nav aria-label="Navigasi utama" className="flex flex-col gap-gutter-xs">
          {NAV.map((item) => {
            const current = item.key === active;
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={current ? "page" : undefined}
                className={`inline-flex items-center gap-gutter-sm w-full px-gutter-md h-11 rounded-full font-label text-label-lg transition-colors duration-state-change ${
                  current
                    ? "bg-primary text-on-primary"
                    : "text-ink hover:bg-surface-muted"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="pt-gutter-lg border-t border-outline flex items-center justify-between text-mute">
        <Link href="/" className="font-label text-label-sm hover:text-ink transition-colors">
          Ruang Latihan
        </Link>
        <form action="/auth/signout" method="post">
          <button
            type="submit"
            className="font-label text-label-sm hover:text-ink transition-colors cursor-pointer"
          >
            Keluar
          </button>
        </form>
      </div>
    </aside>
  );
}
