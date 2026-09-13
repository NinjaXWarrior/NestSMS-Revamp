export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  rating: number;
  companyLogo: string;
  videoThumbnail?: string;
  imageClassName?: string;
}
