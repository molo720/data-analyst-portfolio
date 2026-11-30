# Mololuwa Ajiteru — Data Analyst portfolio

Next.js (App Router), TypeScript, and Tailwind CSS portfolio for Mololuwa Ajiteru (Molo).

No phone number is published. Project numbers stay as `[add result]` until you have a real measurement.

## Scripts

```bash
npm install
npm run dev
npm run build
npm start
```

`npm run dev` serves the site locally. `npm run build` must pass before you deploy.

## Where to edit

| What | File |
| --- | --- |
| Projects, tools, findings, GitHub and demo links | `data/projects.ts` |
| Bio, education, experience, skill groups, email | `data/profile.ts` |
| Formspree form id | `data/profile.ts` → `formspreeId` |

Replace `YOUR_FORMSPREE_FORM_ID` with the id from [Formspree](https://formspree.io). The form posts to `https://formspree.io/f/<id>`.

## Deploy on Vercel

1. Push this folder to GitHub (see below).
2. On [vercel.com/new](https://vercel.com/new), import the repository.
3. Framework preset: **Next.js**. Root directory: repository root. Build command: `npm run build`. Output: leave the default.
4. Deploy. Vercel prints the live `*.vercel.app` URL.

### Push to GitHub

```bash
git init
git add .
git commit -m "Add data analyst portfolio"
git branch -M main
git remote add origin https://github.com/molo720/data-analyst-portfolio.git
git push -u origin main
```

Create the empty public repository on GitHub first if it does not exist.

### Custom domain later

1. Vercel project → **Settings** → **Domains** → add your domain.
2. At your registrar, add the DNS records Vercel shows (usually an A record for the apex and a CNAME for `www`).
3. Wait for DNS, then confirm the domain shows **Valid** in Vercel.
