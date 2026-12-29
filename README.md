# Trần Văn Đan Trường's portfolio

The source of my personal site, [trantruongmmcii.vercel.app](https://trantruongmmcii.vercel.app/). It covers what I work with, where I've worked, and what I've studied.

Built with React, TypeScript, Vite, MUI, and SCSS, and hosted on Vercel.

## Run it locally

You need [Node.js](https://nodejs.org/) 22.12 or later and [pnpm](https://pnpm.io/).

```bash
pnpm install
pnpm dev
```

Vite prints the local address when it starts, usually <http://localhost:5173>.

`pnpm build` writes the production site to `dist/`, and `pnpm preview` serves that build locally.

## Where to change things

- Page text: `src/components/`, one file per section
- Papers: the `publications` list at the top of `src/components/Publications.tsx`
- Contact links: `src/components/SocialLinks.tsx`
- Styles: `src/index.scss` and `src/assets/styles/`
- Page title, description, and link preview: `index.html`, with the preview image in `public/og-image.jpg`

## Credits

Based on [react-portfolio-template](https://github.com/yujisatojr/react-portfolio-template) by Yuji Sato, under the [MIT License](LICENSE).
