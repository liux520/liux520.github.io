# Academic Personal Website

A modern, visually striking personal academic website built with Next.js, Tailwind CSS, and Framer Motion.

![Academic Website](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18.3-blue?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?style=flat-square&logo=typescript)

## Features

- **Modern Design**: Gradient backgrounds, glass morphism effects, smooth animations
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Interactive Elements**: Scroll spy navigation, hover effects, animated cards
- **SEO Friendly**: Proper meta tags and semantic HTML
- **Fast Performance**: Built with Next.js 14 App Router for optimal performance
- **Dark Mode Support**: Automatic theme adaptation

## Sections

1. **Hero** - Eye-catching introduction with animated background
2. **Profile** - Personal bio, research interests, and technical skills
3. **News** - Latest updates categorized by type (publication, talk, award, grant)
4. **Publications** - Filterable list of research papers with download links
5. **Honors & Awards** - Recognition and achievements
6. **Education** - Academic background with timeline visualization
7. **Academic Service** - Professional activities and community contributions

## Quick Start

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Static Production

```bash
# Create the static export used by GitHub Pages
npm run build
```

### Prepare Images Locally

Install Pillow in your local Python environment, then run these commands from
the repository root. No image processing runs in the browser or during the
Next.js build.

```bash
python -m pip install Pillow

# Paper preset is the default: widths 320/640, quality 80.
python script/img_process.py -i public/papers

# Background preset: widths 640/1280/1920, quality 80.
python script/img_process.py -i public/background --preset background

# Avatar preset: widths 160/320, quality 80; preserves aspect ratio.
python script/img_process.py -i public/avatar --preset avatar

# Preview every output name without writing files.
python script/img_process.py -i public/papers --dry-run

# Process a single file, or send its outputs to another directory.
python script/img_process.py -i figure.png -o converted --widths 320 640

# Explicit values override the selected preset.
python script/img_process.py -i avatar.png --preset avatar --widths 200 400 -q 85
```

The `-wN` suffix means **maximum width N**, preserving aspect ratio without
enlarging small images. Directory scans ignore existing WebP files and generated
`-wN` inputs, so rerunning the command does not convert its own output. A legacy
WebP can be processed explicitly to generate variants while keeping its original
bytes unchanged:

```bash
python script/img_process.py -i "public/papers/TMM-2026-Xiao Liu.webp"
```

PNG transparency is preserved in WebP. Two sources with the same filename stem
(for example `paper.png` and `paper.jpg`) cause a conflict error before outputs
are written; rename them or process into separate directories. Commit the
generated WebP files so GitHub Pages can serve them directly. Replacing an image
requires regenerating its variants; use a new versioned filename when a new URL
is needed to avoid stale caches.

The pages use `app/components/ResponsiveImage.tsx` to select the `-wN.webp` files
through `<picture>` media conditions. Because small images are not enlarged,
these suffixes are width limits rather than guaranteed pixel widths in
`320w`/`640w` descriptors. Keep the readable original WebP path in publication
records; the component derives the variant paths. Generate and commit the
required variants before publishing. Missing thumbnails show a placeholder when
the publication has no `image` value.

Homepage backgrounds use the 320-width variant below 768 CSS pixels and the
640-width variant on larger screens, including high-density displays. Generate
the 320-width backgrounds explicitly with `--widths 320` when adding images. The
1920-width variants can still be generated, but the carousel does not request
them.

The carousel automatically advances on both desktop and mobile after a 3-second
delay, plus image loading and transition time. Autoplay pauses while the page
is hidden or the hero is offscreen, and stays disabled with reduced-motion or
Save-Data preferences. Manual image selection remains available.

Local PNG/JPG/JPEG sources, Python caches, virtual environments, and local
verification artifacts are ignored by Git. WebP originals and variants remain
versioned. Source images that were already tracked remain tracked.

Run the image utility tests with:

```bash
python -B -m unittest discover -s script -p test_img_process.py -v
```

## Deployment

This project is configured for static export and deployment to `https://<username>.github.io/`.

### GitHub Pages Setup

1. Push this repository to GitHub.
2. Make sure the default branch is `main`, or update [deploy-pages.yml](./.github/workflows/deploy-pages.yml) to match your branch.
3. In GitHub, open `Settings -> Pages`.
4. Set `Source` to `GitHub Actions`.
5. Push to the default branch. The workflow will build the site and publish the generated `out/` directory.

### Local Verification

```bash
# Generate the static site into out/
npm run build
```

### Alternative Deployment

For Alibaba Cloud or PM2-based server deployment details, see [Tutorial.md](./Tutorial.md).

## Customization

### Personal Information

Edit `app/page.tsx` to update:
- Your name and title
- Contact information
- Social media links
- News items
- Publications
- Honors and awards
- Education history
- Academic service

Content lists are maintained independently. Update the curated homepage arrays
in `app/page.tsx`, and update each full detail list separately:

| Content | Homepage array | Detail file and array |
| --- | --- | --- |
| News | `news` | `app/news/page.tsx`: `allNews` |
| Honors | `honors` | `app/honors/page.tsx`: `allHonors` |
| Publications | `publications` | `app/publications/page.tsx`: `allPublications` |
| Academic service | `communications` | `app/service/page.tsx`: `allServices` |

Changing one list does not update the other. The homepage selection is manual;
it is not automatically derived from the detail lists. Citation text used by
both publication views currently comes from `app/publicationCitations.ts`.

### Styling

Modify `tailwind.config.ts` to customize:
- Color scheme
- Fonts
- Animations
- Breakpoints

### Components

Homepage data, configuration, and static sections remain in `app/page.tsx`.
Interactive navigation, the background carousel, filtering, citation controls,
and shared image/publication rendering live in `app/components/`. Shared
publication types live in `app/types/publication.ts`; each page still owns its
content arrays independently.

## Project Structure

```
PersonalWeb/
├── app/
│   ├── globals.css       # Global styles and Tailwind directives
│   ├── layout.tsx         # Root layout with metadata
│   └── page.tsx           # Main page with all sections
├── public/               # Static assets (images, etc.)
├── components/           # Reusable components (optional)
├── package.json          # Dependencies and scripts
├── tailwind.config.ts    # Tailwind CSS configuration
├── tsconfig.json         # TypeScript configuration
├── next.config.js        # Next.js configuration
├── Tutorial.md           # Deployment tutorial
└── README.md            # This file
```

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Next.js 14 | React framework with App Router and static export |
| React 18 | UI library |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Framer Motion | Animation library |
| Lucide React | Icon library |
| Geist Font | Modern typography |

## License

This project is open source and available for personal and academic use.

## Support

For deployment issues, refer to [Tutorial.md](./Tutorial.md) for detailed troubleshooting steps.
