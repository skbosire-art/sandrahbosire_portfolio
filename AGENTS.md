# Architecture rules

- Keep case study pages as standalone React page modules registered in App.tsx, matching the existing SportX structure to preserve independently editable portfolio content.
- Place full-width decorative elements, such as the section separator line, inside the same padded container wrapper the surrounding section content uses, so their edges land on the content gutter at every breakpoint instead of a hardcoded width.