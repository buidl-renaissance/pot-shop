import { Fraunces, Source_Sans_3 } from "next/font/google";
import { createGlobalStyle } from "styled-components";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

const Global = createGlobalStyle`
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    background: #f3efe6;
    color: #1c1410;
    font-family: var(--font-body), "Source Sans 3", sans-serif;
  }
  a { color: inherit; }
  img { max-width: 100%; }
`;

export default function App({ Component, pageProps }) {
  return (
    <div className={`${display.variable} ${body.variable}`}>
      <Global />
      <Component {...pageProps} />
    </div>
  );
}
