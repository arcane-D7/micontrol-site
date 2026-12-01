# miControl site

Marketing/documentation landing page for [miControl](https://github.com/arcane-D7/micontrol), a Windows hardware manager for Xiaomi laptops.

Built with Vite + React + TypeScript, no UI framework. Design tokens are ported from the app's Silken Hardware design system (OKLCH, pastel glass, Outfit / JetBrains Mono).

## Development

```sh
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
```

## Deployment

Cloudflare Pages (or a Worker with static assets): deploy the `dist/` folder. Custom domain: `micontrol.arcane-d7.com`.

## License

MIT, like miControl. Part of [Arcane-D7](https://www.arcane-d7.com).
