"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { parsePhoneNumberFromString } from "libphonenumber-js";
import { DEFAULT_COUNTRY, getDialIso, getProductForPath, RECAPTCHA_SITE_KEY } from "./constants";

const EMPTY_ERRORS = {
  firstName: "",
  lastName: "",
  phoneNumber: "",
  email: "",
  productInterested: "",
  message: "",
  recaptcha: "",
};

const emptyQuote = (country: { code: string; flagKey: string }, product = "") => ({
  firstName: "",
  lastName: "",
  phoneNumber: `${country.code} `,
  email: "",
  productInterested: product,
  message: "",
});

function validatePhone(phoneNumber: string, flagKey: string) {
  const dialIso = getDialIso(flagKey);
  const parsed = dialIso
    ? parsePhoneNumberFromString(phoneNumber)
    : parsePhoneNumberFromString(phoneNumber);
  if (!parsed) return { valid: false, reason: "invalid" };
  if (!parsed.isPossible()) return { valid: false, reason: "length" };
  if (!parsed.isValid()) return { valid: false, reason: "invalid" };
  return { valid: true };
}

function validateEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export const MIN_TEXT_LENGTH = 2;

// ponytail: required + min-length in one place so the two checks can't overwrite each other's message
function validateText(value: string, label: string) {
  const trimmed = value.trim();
  if (!trimmed) return `Please enter your ${label}.`;
  if (trimmed.length < MIN_TEXT_LENGTH)
    return `${label[0].toUpperCase()}${label.slice(1)} must be at least ${MIN_TEXT_LENGTH} characters long.`;
  return "";
}

export function useQuoteForm({ onClose }: { onClose: () => void }) {
  const pageProduct = getProductForPath(usePathname());
  const [quoteData, setQuoteData] = useState(() => emptyQuote(DEFAULT_COUNTRY, pageProduct));
  const [errors, setErrors] = useState(EMPTY_ERRORS);
  const [selectedProducts, setSelectedProducts] = useState(() =>
    pageProduct ? [pageProduct] : [],
  );
  const [selectedCountry, setSelectedCountry] = useState(DEFAULT_COUNTRY);
  const [phoneValue, setPhoneValue] = useState(DEFAULT_COUNTRY.code + " ");
  const [loading, setLoading] = useState(false);
  const [reCaptchaToken, setReCaptchaToken] = useState<string | null>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const recaptchaRef = useRef<any>(null);
  const [statusModal, setStatusModal] = useState({ open: false, type: "success", message: "" });

  // The modal is mounted in the Header, so it survives client-side navigation — re-seed the
  // service type when the route changes. ponytail: this overwrites a manual pick on navigation,
  // same as a fresh page load would.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSelectedProducts(pageProduct ? [pageProduct] : []);

    setQuoteData((prev) => ({ ...prev, productInterested: pageProduct }));
  }, [pageProduct]);

  const clearError = useCallback((field: keyof typeof EMPTY_ERRORS) => {
    setErrors((prev) => (prev[field] ? { ...prev, [field]: "" } : prev));
  }, []);

  const setTextField = useCallback(
    (field: keyof typeof EMPTY_ERRORS, value: string) => {
      setQuoteData((prev) => ({ ...prev, [field]: value }));
      // ponytail: only clear once the min is met, otherwise a 1-char value hides the error until submit
      if (value.trim().length >= MIN_TEXT_LENGTH) clearError(field);
    },
    [clearError],
  );

  const handlePhoneChange = useCallback(
    (formatted: string) => {
      setPhoneValue(formatted);
      setQuoteData((prev) => ({ ...prev, phoneNumber: formatted.trim() }));
      clearError("phoneNumber");
    },
    [clearError],
  );

  const handleCountryChange = useCallback(
    (country: { code: string; flagKey: string; name: string; flagSrc: string }) => {
      setSelectedCountry(country);
      const newPhone = `${country.code} `;
      setPhoneValue(newPhone);
      setQuoteData((prev) => ({ ...prev, phoneNumber: newPhone.trim() }));
    },
    [],
  );

  const handleProductToggle = useCallback(
    (product: string) => {
      setSelectedProducts((prev) => {
        const next = prev.includes(product)
          ? prev.filter((p) => p !== product)
          : [...prev, product];
        setQuoteData((prevQ) => ({ ...prevQ, productInterested: next.join(", ") }));
        if (next.length) clearError("productInterested");
        return next;
      });
    },
    [clearError],
  );

  const handleProductRemove = useCallback((product: string) => {
    setSelectedProducts((prev) => {
      const next = prev.filter((p) => p !== product);
      setQuoteData((prevQ) => ({ ...prevQ, productInterested: next.join(", ") }));
      return next;
    });
  }, []);

  const handleCaptcha = useCallback(
    (token: string) => {
      if (token) {
        setReCaptchaToken(token);
        clearError("recaptcha");
      }
    },
    [clearError],
  );

  const openStatusModal = useCallback(
    (type: string, message: string) => {
      setStatusModal({ open: true, type, message });
      onClose();
    },
    [onClose],
  );

  const closeStatusModal = useCallback(() => {
    setStatusModal((prev) => ({ ...prev, open: false }));
  }, []);

  const handleSubmit = useCallback(async () => {
    const nextErrors = { ...EMPTY_ERRORS };

    nextErrors.firstName = validateText(quoteData.firstName, "first name");
    nextErrors.lastName = validateText(quoteData.lastName, "last name");

    if (!quoteData.phoneNumber.trim()) {
      nextErrors.phoneNumber = "Please enter your phone number.";
    } else {
      const result = validatePhone(
        quoteData.phoneNumber.replace(/-/g, ""),
        selectedCountry.flagKey,
      );
      if (!result.valid) {
        nextErrors.phoneNumber =
          result.reason === "length"
            ? "Phone number length does not match the selected country."
            : "Please enter a valid phone number for the selected country.";
      }
    }

    if (!quoteData.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!validateEmail(quoteData.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!quoteData.productInterested.trim())
      nextErrors.productInterested = "Please select a service type.";
    nextErrors.message = validateText(quoteData.message, "requirements");

    if (!RECAPTCHA_SITE_KEY) {
      nextErrors.recaptcha = "Captcha is not configured. Please contact support.";
    } else if (!reCaptchaToken) {
      nextErrors.recaptcha = "Please verify that you are not a robot.";
    }

    if (Object.values(nextErrors).some(Boolean)) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body: JSON.stringify({
          fullName: `${quoteData.firstName.trim()} ${quoteData.lastName.trim()}`,
          phoneNumber: quoteData.phoneNumber.trim().replace(/-/g, ""),
          email: quoteData.email.trim(),
          productInterested: quoteData.productInterested.trim(),
          message: quoteData.message.trim(),
          agreeTerms: true,
          recaptcha: reCaptchaToken,
        }),
      });

      let json: Record<string, string> = {};
      try {
        json = await response.json();
      } catch {
        /* empty */
      }

      if (!response.ok) {
        return openStatusModal("error", json.error || json.message || "Something went wrong.");
      }

      setQuoteData(emptyQuote(selectedCountry, pageProduct));
      setErrors(EMPTY_ERRORS);
      setReCaptchaToken(null);
      recaptchaRef.current?.reset();
      setSelectedProducts(pageProduct ? [pageProduct] : []);
      setPhoneValue(`${selectedCountry.code} `);
      openStatusModal(
        "success",
        json.message ||
          "Your request has been sent successfully. Our team will contact you shortly.",
      );
    } catch {
      openStatusModal("error", "Something went wrong. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  }, [quoteData, selectedCountry, reCaptchaToken, openStatusModal, pageProduct]);

  return {
    quoteData,
    errors,
    selectedProducts,
    selectedCountry,
    phoneValue,
    loading,
    recaptchaRef,
    statusModal,
    setTextField,
    handlePhoneChange,
    handleCountryChange,
    handleProductToggle,
    handleProductRemove,
    handleCaptcha,
    handleSubmit,
    closeStatusModal,
  };
}
