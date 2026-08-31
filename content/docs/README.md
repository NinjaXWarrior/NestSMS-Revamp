# NestSMS Documentation

This directory contains the MDX documentation files for NestSMS.

## Structure

```
content/docs/
├── meta.json                # Root navigation configuration
├── index.mdx               # Homepage (/docs)
├── api-keys.mdx            # API Keys guide
├── local-development.mdx   # Local development setup
├── migrating-api-keys.mdx  # Migration guide
└── frameworks/
    ├── meta.json           # Framework navigation
    ├── nextjs.mdx          # Next.js integration
    ├── react.mdx           # React integration
    ├── vue.mdx             # Vue integration
    └── ...                 # Other frameworks
```

## Adding New Pages

### 1. Create the MDX file

Create a new `.mdx` file in the appropriate directory:

```mdx
---
title: Your Page Title
description: Brief description for SEO
---

import { Callout } from "@/app/(docs)/docs/_components/callout";

# Your Page Title

Your content here...
```

### 2. Update meta.json

List your page in `meta.json` where you want it to appear. The title comes from
the page's own frontmatter, so it is not repeated here:

```json
{
  "pages": ["index", "your-page", "..."]
}
```

### 3. File naming

- Use kebab-case for file names: `api-keys.mdx`, `local-development.mdx`
- The file name becomes the URL slug: `/docs/api-keys`, `/docs/local-development`

## Available Components

### Callout

Information boxes with different variants:

```mdx
<Callout type="info" title="Optional Title">
  Your message here
</Callout>
```

Types: `info`, `warning`, `error`, `success`

### CodeTabs

Tabbed code snippets for different package managers:

```mdx
<CodeTabs
  npm="npm install package"
  yarn="yarn add package"
  pnpm="pnpm add package"
  bun="bun add package"
/>
```

### CodeBlock

Code blocks with syntax highlighting:

````mdx
```typescript
const example = "code";
```
````

### CopyButton

Standalone copy button:

```mdx
<CopyButton text="Text to copy" />
```

## Navigation Structure

The `meta.json` files control the sidebar navigation:

```json
{
  "title": "Frameworks",
  "pages": ["index", "api-keys", "frameworks", "---", "..."]
}
```

- `"index"` maps to `index.mdx`, `"api-keys"` to `api-keys.mdx`, and so on.
- `"frameworks"` is a folder; its heading comes from the `title` in
  `frameworks/meta.json`.
- `"---"` draws a separator. `"---Section---"` draws a titled one.
- `"..."` appends every page not listed above it.

## Frontmatter

Each MDX file should include frontmatter:

```yaml
---
title: Page Title # Required: Browser title and h1
description: Description # Required: Meta description for SEO
---
```

## Building

The documentation is built as part of the Next.js build process:

```bash
npm run build
```

This will:

1. Build the Next.js application
2. Generate static HTML for all docs pages
3. Build the search index from the same pages

## Search

Search is served by `/api/search`, which fumadocs builds from the same pages
the sidebar lists. A new page becomes searchable as soon as its MDX lands here
— there is no separate index step.

## Best Practices

1. **Keep it simple**: Write clear, concise documentation
2. **Use headings**: Proper heading hierarchy (h2, h3, h4)
3. **Add examples**: Show code examples for complex concepts
4. **Link related pages**: Use internal links to guide users
5. **Update meta.json**: Keep navigation organized
6. **Test locally**: Run `npm run dev` to preview changes

## Styling

Prose styling lives in `src/app/(docs)/docs/_components/mdx.tsx`, which maps
each MDX element onto the site's design vocabulary. Change it there rather than
reaching for classes inside a page.

## Deployment

The documentation is deployed as part of the main NestSMS website. After building, the static files are served from the Next.js server.

For optimal performance:

- Documentation pages are statically generated at build time
- The search index is built from the page tree, not from the rendered HTML
- All assets are optimized and cached

## Need Help?

- Check existing pages for examples
- Review the component source in `src/app/(docs)/docs/_components/`
- Refer to [Fumadocs documentation](https://fumadocs.dev/)
