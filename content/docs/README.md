# NestSMS Documentation

This directory contains the MDX documentation files for NestSMS.

## Structure

```
content/docs/
├── _meta.js                 # Root navigation configuration
├── index.mdx               # Homepage (/docs)
├── api-keys.mdx            # API Keys guide
├── local-development.mdx   # Local development setup
├── migrating-api-keys.mdx  # Migration guide
└── frameworks/
    ├── _meta.js            # Framework navigation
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

### 2. Update _meta.js

Add your page to the navigation in `_meta.js`:

```js
export default {
  "your-page": "Your Page Title",
  // ... other pages
};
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

The `_meta.js` files control the sidebar navigation:

```js
export default {
  index: "Home", // Maps to index.mdx
  "api-keys": "API Keys", // Maps to api-keys.mdx

  frameworks: {
    // Folder with nested pages
    title: "Frameworks",
  },

  "---": {
    // Separator
    type: "separator",
  },
};
```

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
3. Index content with Pagefind for search

## Search

Search is powered by Pagefind and automatically indexes all built documentation pages. No configuration needed!

## Best Practices

1. **Keep it simple**: Write clear, concise documentation
2. **Use headings**: Proper heading hierarchy (h2, h3, h4)
3. **Add examples**: Show code examples for complex concepts
4. **Link related pages**: Use internal links to guide users
5. **Update \_meta.js**: Keep navigation organized
6. **Test locally**: Run `npm run dev` to preview changes

## Styling

Documentation styles are in `src/app/(docs)/docs/styles/docs.css`. The system uses CSS custom properties for theming:

```css
:root {
  --docs-bg: #ffffff;
  --docs-text: #1a1a1a;
  --docs-active: #0066ff;
  /* ... more variables */
}
```

## Deployment

The documentation is deployed as part of the main NestSMS website. After building, the static files are served from the Next.js server.

For optimal performance:

- Documentation pages are statically generated at build time
- Search index is generated post-build with Pagefind
- All assets are optimized and cached

## Need Help?

- Check existing pages for examples
- Review the component source in `src/app/(docs)/docs/_components/`
- Refer to [Nextra documentation](https://nextra.site/)
