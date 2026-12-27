# Portfolio 2027

Repository for my [portfolio website](https://emilcarlsson.se), built with [Astro](https://astro.build/).

## Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Check types and build for production, into dist/
npm run build

# Preview the production build
npm run preview
```

## Changing projects

Projects are listed in `src/data/projects.ts`. The first highlighted app gets the full width.

Each screenshot needs a light and a dark version in `src/assets/screens`, named `<name>-light.png` and `<name>-dark.png`, at 780×1688 pixels. An app that is best on a big screen can have a `window` instead: one full picture for big screens and one close-up for phones and small tablets. Smaller sizes are made during the build.

## Deploying

Upload everything in `dist/` to the web root, including the hidden `.htaccess` files.

Only add and replace files. The same web root holds other things that must stay:

- `assets/`, with its own `.htaccess` that lets CodePen and other sites load files from it
- Folders used by other projects, such as `nebula/`, `interstellar/` and `orion/`
- Subdomain folders, such as `lyrics/`

Subfolders and subdomains inherit the root `.htaccess`, so keep any new rule limited to this site.
