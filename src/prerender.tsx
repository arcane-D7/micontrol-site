import { renderToString } from "react-dom/server";
import App from "./App";

// Prerender entry: executed at build time by vite-prerender-plugin to inject
// the app's static HTML into dist/index.html (SEO + no-JS visibility).
// renderToString (not renderToStaticMarkup) keeps the markers React needs to
// hydrate this markup instead of mounting a second copy over it.
export async function prerender() {
  const html = renderToString(<App />);
  return { html };
}
