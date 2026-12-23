# Mimi Bakery

Responsive bakery storefront built with React, TypeScript, and Vite.

## Local development

Requires Node.js 20.19 or newer.

```sh
npm install
npm run dev
```

Run the production checks and preview the built site:

```sh
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this project to a Git provider such as GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel and leave the project root set to the repository root.
3. Use `npm run build` as the build command and `dist` as the output directory. `vercel.json` already configures both.
4. Deploy. The rewrite in `vercel.json` serves the SPA for direct visits and refreshes on routes such as `/product/21` and `/admin`.

No environment variables are required by the app currently. If you add any later, configure them in Vercel Project Settings and keep local `.env` files out of Git.

You can also deploy from the Vercel CLI after authenticating with `npx vercel`, then publish to production with `npx vercel --prod`.
