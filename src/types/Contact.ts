export interface Contact {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: Date;
  updatedAt: Date;
}

/** Fields collected by the contact page's "Get a Quote" form. */
export interface ContactFormValues {
  fullName: string;
  organisation: string;
  email: string;
  phone: string;
  message: string;
  /** Id of the selected pricing plan, or "custom". */
  tier: string;
  /** Google reCAPTCHA v2 token — set when the user checks the CAPTCHA box. */
  captchaToken: string;
}
