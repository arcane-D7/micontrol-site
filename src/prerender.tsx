import { renderToStaticMarkup } from "react-dom/server";
import App from "./App";

// Prerender entry: executed at build time by vite-prerender-plugin to inject
// the app's static HTML into dist/index.html (SEO + no-JS visibility).
export async function prerender() {
  const html = renderToStaticMarkup(<App />);
  return { html };
}
