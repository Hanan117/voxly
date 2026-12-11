import AppSidebar, { MobileHeader } from "@/components/shell/AppSidebar";

const BLOCK = "rounded bg-surface-muted";

export default function Loading() {
  return (
    <div
      className="w-full bg-surface text-ink"
      style={{ minHeight: "100dvh", fontFamily: "'Lexend', 'Inter', sans-serif" }}
    >
      <div className="min-h-[100dvh] w-full flex flex-col md:flex-row">
        <MobileHeader active="pengaturan" />
        <AppSidebar active="pengaturan" />

        <main
          className="flex-1 min-w-0 px-gutter-md py-gutter-md sm:px-gutter-lg md:py-gutter-lg lg:px-gutter-xl"
          aria-busy="true"
        >
          <span className="sr-only" role="status">
            Memuat pengaturan…
          </span>

          <div className="mx-auto w-full max-w-5xl flex flex-col gap-gutter-lg animate-pulse">
            <header className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <div className={`${BLOCK} h-3 w-28`} />
                <div className={`${BLOCK} h-10 w-52`} />
              </div>
              <div className="h-9 w-24 rounded-full bg-surface-muted" />
            </header>

            <div className="grid gap-gutter-lg lg:grid-cols-2 lg:items-start">
              <section className="rounded-lg border border-outline bg-paper p-gutter-lg">
                <div className={`${BLOCK} h-3 w-16`} />
                <div className="mt-gutter-md flex flex-col gap-gutter-sm">
                  <div className={`${BLOCK} h-5 w-full`} />
                  <div className={`${BLOCK} h-5 w-3/4`} />
                </div>

                <div className="mt-gutter-md flex flex-col gap-gutter-sm border-t border-outline pt-gutter-md">
                  <div className={`${BLOCK} h-6 w-40`} />
                  <div className={`${BLOCK} h-11 w-full`} />
                  <div className={`${BLOCK} h-11 w-full`} />
                  <div className={`${BLOCK} h-11 w-full`} />
                  <div className="h-11 w-48 rounded-full bg-surface-muted" />
                </div>
              </section>

              <div className="flex flex-col gap-gutter-lg">
                <section className="rounded-lg border border-outline bg-paper p-gutter-lg">
                  <div className={`${BLOCK} h-3 w-28`} />
                  <div className="mt-gutter-md flex flex-col gap-gutter-sm">
                    <div className={`${BLOCK} h-9 w-full`} />
                    <div className={`${BLOCK} h-9 w-full`} />
                  </div>
                </section>

                <section className="rounded-lg border border-outline bg-paper p-gutter-lg">
                  <div className={`${BLOCK} h-3 w-14`} />
                  <div className="mt-gutter-md flex flex-col gap-gutter-sm">
                    <div className={`${BLOCK} h-10 w-full`} />
                    <div className={`${BLOCK} h-10 w-full`} />
                  </div>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
