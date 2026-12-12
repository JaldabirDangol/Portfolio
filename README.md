# Portfolio

Personal site of Babu Jaldabir Dangol: [babujaldabirdangol.com.np](https://www.babujaldabirdangol.com.np/)

Built with React 19, TypeScript, Vite, Tailwind CSS v4 and Motion. The contact form sends mail through EmailJS.

## Run it

```bash
npm install
npm run dev
```

The contact form needs these variables in `.env`:

```
VITE_EMAILJS_SERVICE_ID=
VITE_EMAILJS_TEMPLATE_ID=
VITE_EMAILJS_PUBLIC_KEY=
```

## Edit the content

All content lives in `src/data/`:

- `experience.ts`: jobs and studies, newest first. Dates are `YYYY-MM`; set `to: null` for a current role.
- `projects.ts`: projects. Add screenshots to `src/assets/` and list them in `images`.
- `skills.ts`: skills, grouped by category.

`npm run build` type-checks and builds to `dist/`.
