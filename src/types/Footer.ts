// --- Types ---
export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterNavigationGroups {
  [category: string]: FooterLink[];
}
