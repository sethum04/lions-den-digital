# Lions Den Digital

Sesethu Matyolo's personal portfolio. The site distinguishes three current services from past academic work and leadership: websites with HTML5, CSS3, JavaScript, and PHP; SQL and MySQL database work; and Excel reporting (with Tableau and Power BI).

## Run locally

1. Install dependencies with `npm install`.
2. Start the development server with `npm run dev`.
3. Check types with `npx tsc --noEmit` and create a production build with `npm run build`.
4. Deploy the entire `dist/` directory, including the fonts, images, and CV. `npm run preview` previews the production build locally.

## The folder to download

Download **`lions-den-digital.zip`** from the root of this project. It contains everything except `node_modules/` and `dist/`. Unzip it, open it in **VS Code**, and push it to a new repository with **GitHub Desktop** or the VS Code source-control panel.

## Make it yours

- `src/data/portfolio.ts`: education, contact details, roles, the NathiSiConnected project, and the three service offerings.
- `src/App.tsx`: page sections and dialogs.
- `src/components/Hero.tsx`: the Lions Den Digital banner and replayable jumping letter.
- `src/components/FlowingSkills.tsx`: the moving toolkit strip (nine skills). Each tool opens its related service.
- `src/components/Contact.tsx`: validated enquiry drafts sent through the visitor's own email app to `matyolosesethu@outlook.com`.
- `src/index.css`: the warm paper, charcoal, and copper visual system, responsive layouts, and motion.
- `public/Sesethu-Matyolo-CV.pdf`: the two-page professional profile. Review the public CV and reference details before publishing.

## Add your own photo (in VS Code / GitHub)

No photo is bundled with this starter. To add yours:

1. Put your photo at `src/assets/sesethu-portrait.png` (create the `assets` folder if needed).
2. In `src/components/About.tsx`, add an `<img src={portrait} alt="Sesethu Matyolo" />` inside the About section and import it with `import portrait from "../assets/sesethu-portrait.png";`.
3. Commit and push from VS Code or GitHub Desktop.

## Deploy for free

### Vercel (recommended — easiest)

1. Push this folder to a new **public GitHub repository** (GitHub → *New repository* → upload files, or GitHub Desktop / VS Code source control).
2. Go to **vercel.com**, sign in with GitHub, click **Add New → Project**, and import your repository.
3. Set **Build Command** to `npm run build` and **Output Directory** to `dist`, then deploy.
4. You get a free `*.vercel.app` URL with HTTPS, and every `git push` automatically rebuilds and redeploys the site. A custom domain can be added later in Vercel's domain settings.

### HubSpot

HubSpot CMS can host the built site, but you upload the production files rather than running npm there:

1. Run `npm run build` locally, then open the `dist/` folder.
2. In HubSpot, go to **Marketing → Files** and upload everything in `dist/` (images, CV, fonts). Copy each file's URL.
3. Create a **Landing Page**, add a **Custom HTML module** (or edit the page's advanced HTML), and paste the contents of `dist/index.html`. Update the asset paths (e.g. `/images/makhanda2.webp`) to the HubSpot file-manager URLs.
4. Publish the page. Note: HubSpot CMS **Starter** and above support custom HTML modules; the free CMS tier is limited, so Vercel/Netlify/Cloudflare Pages are simpler for a React build.

### Alternatives

**Netlify** (netlify.com) and **Cloudflare Pages** (pages.cloudflare.com) work exactly like Vercel: import the GitHub repo, build command `npm run build`, publish directory `dist`. **GitHub Pages** also works by enabling Pages on the repo and deploying the `dist` folder.

## Visual sources

The lion engraving is a generated graphic. The Grahamstown (Makhanda) project photograph is from the supplied [NathiSiConnected repository](https://github.com/sethum04/NathiSiConnected/blob/main/makhanda2.jpeg). Fonts are served locally, with their open-font licences in `public/fonts/`.
