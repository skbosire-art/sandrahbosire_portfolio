# Architecture rules

- Case study routes stay registered in App.tsx as thin page modules.
- Place full-width decorative elements, such as the section separator line, inside the same padded container wrapper the surrounding section content uses, so their edges land on the content gutter at every breakpoint instead of a hardcoded width.
- Case study pages render through src/components/case-study/CaseStudyLayout with content in src/content/case-studies/, using the standard section order with optional per-study section visibility and media placement. Unmigrated pages stay standalone until moved.
- Keep richer case study fields optional and tool icon imports named in the shared layout modules, so existing content remains compatible without page-level changes.
- Identify gallery recordings with an optional media kind and optional looping, retaining native video controls without autoplay, so playback remains visitor-controlled.
- Use an optional per-image unframed flag to remove media surrounds without changing other case study images.
- Per-route tab titles and share tags are set by src/components/RouteMeta from src/lib/pageMeta, so index.html keeps only the sitewide fallback.
- Shared case study section navigation derives entries from marked rendered headings and stays outside the unchanged content column, so optional sections and standalone pages remain independent.
- Brownie keeps case study text snapshots within its function directory and renders internal Markdown links through the router, so all projects are available to the deployed assistant and page recommendations are navigable.
- Theme colors are RGB channel triplets in src/index.css (ink, espresso, surface, cream, muted-text, orange) mapped to semantic names in tailwind.config.ts, dark only, so components keep using semantic classes and no light theme exists to maintain.
