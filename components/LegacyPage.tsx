import Script from "next/script";

type Props = {
  html: string;
  bodyClass: string;
  script: string;
};

// Renders a design prototype page verbatim and boots its original script.
export default function LegacyPage({ html, bodyClass, script }: Props) {
  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.body.className=${JSON.stringify(bodyClass)}`,
        }}
      />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script src={script} strategy="afterInteractive" />
    </>
  );
}
