import { getCountryCallingCode } from "libphonenumber-js";

export const COUNTRIES = [
  {
    flagKey: "np",
    name: "Nepal",
    code: "+977",
    flagSrc: "https://flagcdn.com/w20/np.png",
  },
  {
    flagKey: "in",
    name: "India",
    code: "+91",
    flagSrc: "https://flagcdn.com/w20/in.png",
  },
  {
    flagKey: "us",
    name: "United States",
    code: "+1",
    flagSrc: "https://flagcdn.com/w20/us.png",
  },
  {
    flagKey: "gb",
    name: "United Kingdom",
    code: "+44",
    flagSrc: "https://flagcdn.com/w20/gb.png",
  },
  {
    flagKey: "au",
    name: "Australia",
    code: "+61",
    flagSrc: "https://flagcdn.com/w20/au.png",
  },
];

export const DEFAULT_COUNTRY = COUNTRIES[0];

const FLAG_KEY_TO_DIAL_ISO: Record<string, string> = {
  "gb-eng": "GB",
  "gb-nir": "GB",
  "gb-sct": "GB",
  "gb-wls": "GB",
  eu: "",
  um: "US",
};

export const getDialIso = (flagKey: string) => {
  const iso = FLAG_KEY_TO_DIAL_ISO[flagKey] ?? flagKey.toUpperCase();
  return iso || null;
};

const getDialCode = (flagKey: string) => {
  const dialIso = FLAG_KEY_TO_DIAL_ISO[flagKey] ?? flagKey.toUpperCase();
  if (!dialIso) return "+";
  try {
    return `+${getCountryCallingCode(dialIso as import("libphonenumber-js").CountryCode)}`;
  } catch {
    return "+";
  }
};

export const getSearchText = (name: string, code: string, flagKey: string) =>
  [name, code, code.replace("+", ""), flagKey.replace(/-/g, " ")].join(" ").toLowerCase();

export const RECAPTCHA_SITE_KEY = "6LcA8EAtAAAAAPGSFR7BloX6BBwkZbpsoNHzcUyN";

// Route -> Service Type preselected in the quote form. Values must match PRODUCTS exactly.
// ponytail: explicit map, not slug matching — usa-based-vps-hosting, g-suite, crm-in-nepal,
// microsoft-office-ltsc and window-vps don't slugify to their PRODUCTS label. Routes with no
// single matching product (partner pages, /vps-hosting, /domains tools, unlisted Zoho apps)
// are left out on purpose so nothing wrong gets preselected.
const PATH_PRODUCT = {
  "/": "Web Hosting",
  "/aws": "AWS Services",
  "/aws-partner-in-nepal": "AWS Services",
  "/business": "360° Business Toolkit",
  "/cloud-hosting": "Cloud Hosting",
  "/crm-in-nepal": "Zoho CRM",
  "/django-hosting-in-nepal": "Django Hosting",
  "/domains": "Domain Registration",
  "/ecommerce-hosting-in-nepal": "eCommerce Hosting",
  "/europe-based-vps-hosting": "Europe Based VPS Hosting",
  "/g-suite": "Google Workspace",
  "/google-cloud": "Google Cloud Console",
  "/microsoft-azure": "Microsoft Azure",
  "/microsoft-copilot-in-nepal": "Microsoft Copilot",
  "/microsoft-defender-in-nepal": "Microsoft Defender",
  "/microsoft-office-365": "Microsoft Office 365",
  "/microsoft-office-ltsc": "Microsoft LTSC",
  "/microsoft-power-bi-in-nepal": "Microsoft Power BI",
  "/nepal-based-vps-hosting": "Nepal Based VPS Hosting",
  "/nodejs-hosting-in-nepal": "NodeJS Hosting",
  "/nord-vpn-in-nepal": "NordVPN",
  "/nord-vpn-partner-in-nepal": "NordVPN",
  "/python-hosting-in-nepal": "Python Hosting",
  "/reseller-hosting": "Reseller Hosting",
  "/tomcat-hosting-in-nepal": "Tomcat Hosting",
  "/usa-based-vps-hosting": "US Based VPS Hosting",
  "/web-hosting": "Web Hosting",
  "/window-vps": "Windows VPS Hosting",
  "/wordpress-hosting-in-nepal": "Wordpress Hosting",
  "/zoho": "Zoho Workplace",
  "/zoho-bigin": "Bigin by Zoho",
  "/zoho-crm": "Zoho CRM",
  "/zoho-mail": "Zoho Mail",
  "/zoom": "Zoom",
  "/zoom-partner-in-nepal": "Zoom",
};

export const PRODUCTS = Array.from(new Set(Object.values(PATH_PRODUCT)));

// next.config sets trailingSlash: true, so usePathname() gives "/web-hosting/" — and "/" for
// the home page, which must survive the trailing-slash strip.
export const getProductForPath = (pathname: string | null) =>
  PATH_PRODUCT[
    ((pathname || "/").replace(/\/+$/, "").toLowerCase() as keyof typeof PATH_PRODUCT) || "/"
  ] ?? "";

export const formatPhone = (rawInput: string, country: { code: string; flagKey: string }) => {
  const prefix = country.code + " ";
  let local = rawInput.startsWith(prefix)
    ? rawInput.slice(prefix.length)
    : rawInput.replace(/^\+\d+\s*/, "");
  local = local.replace(/[^0-9]/g, "");
  if (country.flagKey === "np") {
    local = local.slice(0, 10);
    return prefix + (local.length > 3 ? local.slice(0, 3) + "-" + local.slice(3) : local);
  }
  return prefix + local;
};
