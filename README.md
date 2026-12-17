# Sam Creative Portfolio

A dark, responsive React + Tailwind CSS portfolio with blue/cyan gradients, scroll reveals, project filters, project detail routes, service pages, FAQ accordion, contact enquiry form and a fixed frosted-glass bottom blur.

## Run locally

```bash
npm install
npm run dev
```

## Build for production

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a new GitHub repository (for example `sam-portfolio`).
2. Upload the contents of this folder to the repository root.
3. Push the files to the `main` branch.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, choose **GitHub Actions** as the source.
6. Open the **Actions** tab and wait for the deployment workflow to finish.
7. Your site will be available at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

The included workflow builds the React app and publishes the `dist` folder. Vite uses relative asset paths and the app uses hash-based routing to work with GitHub Pages project URLs.

## Before publishing

Search the project for these placeholders and replace them:

- `Sam` / `samcreative` with your preferred brand name.
- `hello@example.com` with your real contact email.
- The sample portrait and project images with your own assets.
- Sample testimonials with approved client feedback.
- Project descriptions and results with accurate case-study details.
- Social profile URLs with your actual accounts.

The contact form currently opens the visitor's email application using a `mailto:` link. For a form that submits directly on the website, connect Formspree, Web3Forms, EmailJS or your own backend.

## Main files

- `src/App.jsx` — page layouts, components, interactions and routes.
- `src/data.js` — editable project, service and testimonial content.
- `src/styles.css` — design system, responsive styling and bottom blur effect.
- `.github/workflows/deploy.yml` — automatic GitHub Pages deployment.
