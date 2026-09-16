export interface UrlShortenerFormData {
  mainUrl: string;
  destinationUrl: string;
  domain: string;
  alias: string;
}

export interface ShortenedUrlData {
  originalUrl: string;
  shortenedUrl: string;
  domain: string;
  alias: string;
  createdAt: Date;
}

export interface UrlShortenerConfig {
  header: {
    title: string;
    description: string;
  };
  form: {
    mainPlaceholder: string;
    buttonText: string;
    cardTitle: string;
    destinationLabel: string;
    destinationPlaceholder: string;
    domainLabel: string;
    domainOptions: string[];
    aliasLabel: string;
    aliasPlaceholder: string;
    termsText: string;
    legalLinks: Array<{
      label: string;
      href: string;
    }>;
  };
}
