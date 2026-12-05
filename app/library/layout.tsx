export default function LibraryLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Root body is locked to 1024px for the legacy pages; library must fit the viewport. */}
      <style>{`body{min-height:100dvh!important}`}</style>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Lexend:wght@300;500;600&display=swap"
        rel="stylesheet"
      />
      {children}
    </>
  );
}
