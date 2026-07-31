import * as React from "react";

// Theme colors live in globals.css under [data-theme="<name>"] — this only
// stamps the attribute so the CSS cascade (incl. .dark variants) does the rest.
export type ThemeName = "ocean";

export interface ThemeProps extends React.HTMLAttributes<HTMLDivElement> {
  name: ThemeName;
}

export default function Theme({ name, ...props }: ThemeProps) {
  return <div data-theme={name} {...props} />;
}
