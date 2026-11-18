# Architecture rules

- Case study routes stay registered in App.tsx as thin page modules.
- Place full-width decorative elements, such as the section separator line, inside the same padded container wrapper the surrounding section content uses, so their edges land on the content gutter at every breakpoint instead of a hardcoded width.
- Case study pages render through src/components/case-study/CaseStudyLayout with content in src/content/case-studies/, so every study keeps the same eight-section order. Unmigrated pages stay standalone until moved.
- Keep richer case study fields optional and tool icon imports named in the shared layout modules, so existing content remains compatible without page-level changes.
- Identify gallery recordings with an optional media kind and render native video controls without autoplay, so existing image entries remain unchanged.
