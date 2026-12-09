# ayodeleart

Art gallery web app: a three.js walk-through gallery with the Liquid Glass UI kit (bilalgursen/liquid-glass).
`index.html` + `src/` build with Vite; `public/admin.html` is the private upload page (Google sign-in).
Data: Supabase tables `gallery_works`, `gallery_about`, public bucket `gallery-works`.

    npm install
    npm run dev      # local
    npm run build    # dist/ (Vercel runs this)

The earlier single-file and Next.js versions live in git history and on the `legacy-next-app` branch.
