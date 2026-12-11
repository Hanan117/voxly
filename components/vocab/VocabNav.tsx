import Link from "next/link";

const TABS = [
  { key: "vocab", href: "/vocab", label: "Vocab", icon: "menu_book" },
  { key: "kesalahan", href: "/vocab/kesalahan", label: "Kesalahan", icon: "history" },
] as const;

const PILL =
  "inline-flex h-10 md:h-9 items-center gap-gutter-xs rounded-full px-gutter-md font-label text-label-lg transition-colors duration-state-change";

export default function VocabNav({
  active,
  mistakes,
}: {
  active: (typeof TABS)[number]["key"];
  mistakes: number;
}) {
  return (
    <nav
      className="flex w-full flex-wrap items-center justify-between gap-gutter-sm"
      aria-label="Navigasi Vocab"
    >
      <Link
        href="/library"
        className={`${PILL} border border-outline text-ink hover:bg-surface-muted`}
      >
        <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
          arrow_back
        </span>
        Library
      </Link>
      <div className="flex items-center gap-gutter-sm">
        {TABS.map((tab) => {
          const current = tab.key === active;
          const body = (
            <>
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                {tab.icon}
              </span>
              {tab.label}
              {tab.key === "kesalahan" && mistakes > 0 ? (
                <span
                  className={`rounded-full px-gutter-xs text-label-sm tabular-nums ${
                    current ? "bg-on-primary/20" : "bg-surface-muted"
                  }`}
                >
                  {mistakes}
                </span>
              ) : null}
            </>
          );
          return current ? (
            <span key={tab.key} aria-current="page" className={`${PILL} bg-primary text-on-primary`}>
              {body}
            </span>
          ) : (
            <Link
              key={tab.key}
              href={tab.href}
              className={`${PILL} border border-outline text-ink hover:bg-surface-muted`}
            >
              {body}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
