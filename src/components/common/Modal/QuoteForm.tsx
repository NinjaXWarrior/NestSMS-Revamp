"use client";

import { memo, Suspense } from "react";
import { Loader2, X } from "lucide-react";
import ReCAPTCHA from "react-google-recaptcha";
import { RECAPTCHA_SITE_KEY } from "./constants";
import CountrySelector from "./CountrySelector";

function QuoteForm({
  quoteData,
  errors,
  selectedCountry,
  phoneValue,
  loading,
  recaptchaRef,
  setTextField,
  handlePhoneChange,
  handleCountryChange,

  handleCaptcha,
  handleSubmit,
  onClose,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
}: any) {
  return (
    <div className="col-span-1 w-full bg-white p-5 text-left shadow-inner sm:p-6 md:p-8 lg:min-w-[37.5rem] lg:shrink-0 lg:basis-1/2">
      <div className="mb-2 flex items-center justify-between gap-4 border-gray-200 pb-2 2xl:mb-4 2xl:pb-4">
        <h3 className="text-2xl font-medium">Enter Your Details</h3>
        <button
          onClick={onClose}
          className="cursor-pointer rounded-full text-gray-500 transition-all duration-300 hover:scale-110 hover:text-red-500"
        >
          <X size={25} strokeWidth={1.5} />
        </button>
      </div>
      <form
        className="space-y-3 2xl:space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!loading) handleSubmit();
        }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-base font-bold text-gray-700">
              First Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={30}
              placeholder="First Name"
              value={quoteData.firstName}
              onChange={(e) => setTextField("firstName", e.target.value)}
              className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-base transition-all outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            {errors.firstName && <p className="mt-0.5 text-xs text-red-600">{errors.firstName}</p>}
          </div>

          <div>
            <label className="mb-1 block text-base font-bold text-gray-700">
              Last Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              maxLength={30}
              placeholder="Last Name"
              value={quoteData.lastName}
              onChange={(e) => setTextField("lastName", e.target.value)}
              className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-base transition-all outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            {errors.lastName && <p className="mt-0.5 text-xs text-red-600">{errors.lastName}</p>}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <CountrySelector
            selectedCountry={selectedCountry}
            onCountryChange={handleCountryChange}
            phoneValue={phoneValue}
            onPhoneChange={handlePhoneChange}
            error={errors.phoneNumber}
          />

          <div>
            <label className="mb-1 block text-base font-bold text-gray-700">
              Email Address <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              placeholder="Email Address"
              value={quoteData.email}
              onChange={(e) => setTextField("email", e.target.value)}
              className="w-full rounded-md border border-gray-200 bg-white px-3 py-2 text-base transition-all outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
            {errors.email && <p className="mt-0.5 text-xs text-red-600">{errors.email}</p>}
          </div>
        </div>

        {/* <ProductSelector
          selectedProducts={selectedProducts}
          onToggle={handleProductToggle}
          onRemove={handleProductRemove}
          error={errors.productInterested}
        /> */}

        <div>
          <label className="mb-1 block text-base font-bold text-gray-700">
            Requirements <span className="text-red-500">*</span>
          </label>
          <textarea
            rows={3}
            placeholder="Enter your requirements"
            value={quoteData.message}
            onChange={(e) => setTextField("message", e.target.value)}
            className="w-full resize-none rounded-md border border-gray-200 px-3 py-2 text-base transition-all outline-none placeholder:text-gray-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          />
          {errors.message && <p className="mt-0.5 text-xs text-red-600">{errors.message}</p>}
        </div>

        <Suspense fallback={<div className="w-20"></div>}>
          <div className="py-1">
            {RECAPTCHA_SITE_KEY ? (
              <div className="w-full max-w-76 overflow-hidden">
                <ReCAPTCHA
                  ref={recaptchaRef}
                  sitekey={RECAPTCHA_SITE_KEY}
                  onChange={handleCaptcha}
                  className="origin-left scale-90"
                />
              </div>
            ) : (
              <p className="text-xs text-red-600">Captcha is not configured.</p>
            )}
            {errors.recaptcha && <p className="mt-1 text-xs text-red-600">{errors.recaptcha}</p>}
          </div>
        </Suspense>

        <div className="0 mt-4 flex flex-wrap items-center gap-4 pt-4 sm:flex-nowrap xl:gap-6 2xl:mt-4">
          <button
            onClick={onClose}
            className="w-full rounded-lg border border-gray-200 px-8 py-3 text-zinc-700 transition-all duration-100! hover:scale-110 hover:border-red-500 hover:text-red-500 sm:w-auto"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[linear-gradient(116deg,#1A326D_28.88%,#045DC3_98.12%)] px-4 py-3 text-white shadow-[0_1px_2px_0_rgba(16,24,40,0.04),0_1px_2px_0_rgba(16,24,40,0.04)] transition-all duration-200 hover:scale-110 sm:w-auto"
          >
            {loading ? (
              <>
                <Loader2 className="size-4 animate-spin" />
                Processing ...
              </>
            ) : (
              <>
                Request a Quote
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.3333 1.66602V4.99935M6.66667 1.66602V4.99935M2.5 8.33268H17.5M4.16667 3.33268H15.8333C16.7538 3.33268 17.5 4.07887 17.5 4.99935V16.666C17.5 17.5865 16.7538 18.3327 15.8333 18.3327H4.16667C3.24619 18.3327 2.5 17.5865 2.5 16.666V4.99935C2.5 4.07887 3.24619 3.33268 4.16667 3.33268Z"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default memo(QuoteForm);
