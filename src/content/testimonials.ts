export interface Testimonial {
  quote: string;
  role: string;
  organization: string;
  project?: string;
  name?: string;
  placeholder?: boolean;
}

const entries: Testimonial[] = [
  // Add approved testimonials here. Mark any sample entry as a placeholder.
  ...(__TESTIMONIAL_PREVIEW__
    ? [
        { quote: "Quote goes here", role: "Role", organization: "Organization", placeholder: true },
        { quote: "Quote goes here", role: "Role", organization: "Organization", project: "Project", placeholder: true },
      ]
    : []),
];

export const testimonials = __TESTIMONIAL_PREVIEW__ ? entries : entries.filter(({ placeholder }) => !placeholder);
