# ayodeleart — portfolio

Static web app. `index.html` is the 3D walk-through gallery, `admin.html` is the private upload page.
Both talk to Supabase (project "Commission works"): table `gallery_works`, public bucket `gallery-works`.
Only emails listed in `gallery_admins` can write; everyone can read.
The previous Next.js version is preserved on the `legacy-next-app` branch.
