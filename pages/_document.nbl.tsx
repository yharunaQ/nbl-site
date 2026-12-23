// pages/_document.tsx
import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
  return (
    <Html lang="ja" data-scroll-behavior="smooth">
      <Head>
        <link rel="icon" href="/images/nbl-domino-44-small.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png?v=20261126b" sizes="180x180" />
        <link rel="manifest" href="/site.webmanifest?v=20261126b" />
        <meta name="theme-color" content="#f8f4ea" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
