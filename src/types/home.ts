export interface AdvancedFeature {
  id: string;
  title: string;
  description: string;
  theme: "blue" | "light";
  layout: "text-top" | "image-top";
  pills?: string[];
  image: string;
}
