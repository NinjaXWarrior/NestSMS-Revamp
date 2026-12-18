"use client";

import { useId, useState, type ReactNode } from "react";
import {
  Building2,
  Check,
  ChevronRight,
  Copy,
  CreditCard,
  Eye,
  EyeOff,
  FileCheck2,
  FileText,
  Mail,
  MapPin,
  Pencil,
  Phone,
  RotateCcw,
  Shuffle,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

type WizardStep = 1 | 2 | 3 | 4;

interface ResellerFormState {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  password: string;
  orgName: string;
  address: string;
  companyPhone: string;
  companyEmail: string;
  city: string;
  postalCode: string;
  citizenshipNo: string;
  nationalIdNo: string;
  panVatNo: string;
  businessRegNo: string;
  smsRate: string;
  initialBalance: string;
  smsRoute: string;
  portalMode: string;
}

const INITIAL_FORM_STATE: ResellerFormState = {
  firstName: "Aarav",
  lastName: "Shrestha",
  mobile: "9858415158",
  email: "hello@himalayasms.com",
  password: "Nest#84kP2m!",
  orgName: "Himalaya Connect Pvt. Ltd.",
  address: "New Baneshwor",
  companyPhone: "01-4123456",
  companyEmail: "info@himalayasms.com",
  city: "Kathmandu",
  postalCode: "44600",
  citizenshipNo: "12-34-56-23789",
  nationalIdNo: "3457892349",
  panVatNo: "593345678",
  businessRegNo: "REG-770412",
  smsRate: "0.65",
  initialBalance: "5000",
  smsRoute: "NTC & Ncell Priority",
  portalMode: "White-Label Reseller",
};

const WIZARD_STEPS: Array<{ step: WizardStep; label: string }> = [
  { step: 1, label: "Credentials" },
  { step: 2, label: "Business" },
  { step: 3, label: "KYC Docs" },
  { step: 4, label: "Credit & Route" },
];

const KYC_PREVIEW_DOCS = [
  { id: "citizenship", title: "Citizenship (Front & Back)", fileName: "verified.jpg" },
  { id: "pan-reg", title: "PAN / VAT & Reg. Cert", fileName: "business-kyc.pdf" },
];

const SMS_ROUTES = ["NTC & Ncell Priority", "NTC Direct", "Ncell Direct"];
const PORTAL_MODES = ["White-Label Reseller", "Sub-Reseller", "Enterprise"];

function generateStrongPassword() {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghijkmnopqrstuvwxyz";
  const digits = "23456789";
  const symbols = "!@#$%&*";
  const all = upper + lower + digits + symbols;
  const pick = (pool: string) => pool[Math.floor(Math.random() * pool.length)];

  const chars = [pick(upper), pick(lower), pick(digits), pick(symbols)];
  while (chars.length < 12) {
    chars.push(pick(all));
  }
  return chars.sort(() => Math.random() - 0.5).join("");
}

function renderStepIcon(step: WizardStep) {
  switch (step) {
    case 2:
      return <Building2 className="size-3.5 shrink-0" aria-hidden="true" />;
    case 3:
      return <FileText className="size-3.5 shrink-0" aria-hidden="true" />;
    case 4:
      return <CreditCard className="size-3.5 shrink-0" aria-hidden="true" />;
    case 1:
    default:
      return <User className="size-3.5 shrink-0" aria-hidden="true" />;
  }
}

function EditableField({
  label,
  value,
  onChange,
  required = false,
  type = "text",
  placeholder,
  icon,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  type?: "text" | "email" | "tel" | "number";
  placeholder?: string;
  icon?: ReactNode;
}) {
  const inputId = useId();

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-xs font-medium text-slate-700">
        {label}
        {required && <span className="ml-1 text-rose-500">*</span>}
      </label>
      <div className="focus-within:border-primary focus-within:ring-primary/15 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus-within:ring-2">
        <input
          id={inputId}
          type={type}
          value={value}
          placeholder={placeholder}
          spellCheck={false}
          onChange={(event) => onChange(event.target.value)}
          className="min-w-0 flex-1 bg-transparent font-medium text-slate-900 outline-none placeholder:text-slate-400 focus-visible:outline-none!"
        />
        {icon && <span className="shrink-0 text-slate-400">{icon}</span>}
      </div>
    </div>
  );
}

export function AccountAccessStage() {
  const [wizardStep, setWizardStep] = useState<WizardStep>(1);
  const [form, setForm] = useState<ResellerFormState>(INITIAL_FORM_STATE);
  const [showPassword, setShowPassword] = useState(false);
  const [copiedPassword, setCopiedPassword] = useState(false);
  const [removedDocs, setRemovedDocs] = useState<string[]>([]);
  const [isCreated, setIsCreated] = useState(false);

  const passwordInputId = useId();
  const routeSelectId = useId();
  const portalSelectId = useId();

  const updateField = (key: keyof ResellerFormState, value: string) => {
    setIsCreated(false);
    setForm((previous) => ({ ...previous, [key]: value }));
  };

  const handleStepSelect = (step: WizardStep) => {
    setIsCreated(false);
    setWizardStep(step);
  };

  const handleRandomize = () => {
    updateField("password", generateStrongPassword());
    setShowPassword(true);
  };

  const handleCopyPassword = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(form.password);
    }
    setCopiedPassword(true);
    window.setTimeout(() => {
      setCopiedPassword(false);
    }, 1400);
  };

  const handleRemoveDoc = (id: string) => {
    setIsCreated(false);
    setRemovedDocs((previous) => (previous.includes(id) ? previous : [...previous, id]));
  };

  const handleRestoreDocs = () => {
    setIsCreated(false);
    setRemovedDocs([]);
  };

  const handleBack = () => {
    setIsCreated(false);
    setWizardStep((previous) => (previous > 1 ? ((previous - 1) as WizardStep) : previous));
  };

  const handleNext = () => {
    if (wizardStep < 4) {
      setIsCreated(false);
      setWizardStep((previous) => (previous + 1) as WizardStep);
    } else {
      setIsCreated(true);
    }
  };

  const handleReset = () => {
    setIsCreated(false);
    setWizardStep(1);
  };

  const numericRate = Number.parseFloat(form.smsRate);
  const numericBalance = Number.parseFloat(form.initialBalance);
  const estimatedCredits =
    Number.isFinite(numericRate) &&
    numericRate > 0 &&
    Number.isFinite(numericBalance) &&
    numericBalance > 0
      ? Math.floor(numericBalance / numericRate)
      : 0;
  const visibleDocs = KYC_PREVIEW_DOCS.filter((doc) => !removedDocs.includes(doc.id));
  const doneDocsCount = Math.max(0, 6 - removedDocs.length * 3);
  const resellerDisplayName =
    form.orgName.trim() || `${form.firstName} ${form.lastName}`.trim() || "New Reseller";

  return (
    <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white font-sans shadow-[0_24px_60px_-24px_rgba(15,23,42,0.12)]">
      {/* Modal Header & Connected Pill Stepper */}
      <div className="border-b border-slate-100 px-7 pt-6 pb-5">
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-bold text-slate-900">Add New Reseller</p>
          <X className="size-4.5 text-slate-400" aria-hidden="true" />
        </div>

        <div className="reseller-tablist-scroll mt-4 flex items-center gap-2 overflow-x-auto pb-0.5">
          {WIZARD_STEPS.map((item, index) => {
            const isActive = item.step === wizardStep;
            const isDone = item.step < wizardStep;
            return (
              <div key={item.step} className="contents">
                <button
                  type="button"
                  onClick={() => handleStepSelect(item.step)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors",
                    isActive
                      ? "bg-primary text-white shadow-xs"
                      : isDone
                        ? "bg-emerald-100 text-emerald-700 hover:bg-emerald-200/70"
                        : "bg-slate-100 text-slate-400 hover:text-slate-600",
                  )}
                >
                  {renderStepIcon(item.step)}
                  <span>{item.label}</span>
                </button>
                {index < WIZARD_STEPS.length - 1 && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-px min-w-3 flex-1 transition-colors",
                      isDone ? "bg-emerald-200" : "bg-slate-200",
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Modal Body */}
      <div className="px-7 py-6">
        {wizardStep === 1 && (
          <div className="space-y-4">
            <div>
              <p className="text-base font-bold text-slate-900">Login Credentials</p>
              <p className="mt-0.5 text-[13px] text-slate-500">
                These details will be used to log in to the system.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <EditableField
                label="First Name"
                value={form.firstName}
                onChange={(value) => updateField("firstName", value)}
                required
                placeholder="First Name"
                icon={<User className="size-4" aria-hidden="true" />}
              />
              <EditableField
                label="Last Name"
                value={form.lastName}
                onChange={(value) => updateField("lastName", value)}
                required
                placeholder="Last Name"
                icon={<User className="size-4" aria-hidden="true" />}
              />
              <EditableField
                label="Mobile Number"
                type="tel"
                value={form.mobile}
                onChange={(value) => updateField("mobile", value)}
                required
                placeholder="e.g. 9858415158"
                icon={<Phone className="size-4" aria-hidden="true" />}
              />
              <EditableField
                label="Email"
                type="email"
                value={form.email}
                onChange={(value) => updateField("email", value)}
                required
                placeholder="e.g. xyz@example.com"
                icon={<Mail className="size-4" aria-hidden="true" />}
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor={passwordInputId} className="font-medium text-slate-700">
                  Password<span className="ml-1 text-rose-500">*</span>
                </label>
                <button
                  type="button"
                  onClick={handleRandomize}
                  className="text-primary inline-flex items-center gap-1 font-semibold hover:underline"
                >
                  <Shuffle className="size-3.5" aria-hidden="true" />
                  Randomize
                </button>
              </div>
              <div className="focus-within:border-primary focus-within:ring-primary/15 flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 transition focus-within:ring-2">
                <input
                  id={passwordInputId}
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  spellCheck={false}
                  onChange={(event) => updateField("password", event.target.value)}
                  placeholder="Enter password"
                  className="min-w-0 flex-1 bg-transparent font-medium text-slate-900 outline-none placeholder:text-slate-400 focus-visible:outline-none!"
                />
                <div className="flex shrink-0 items-center gap-2.5 text-slate-400">
                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" aria-hidden="true" />
                    ) : (
                      <Eye className="size-4" aria-hidden="true" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyPassword}
                    aria-label="Copy password"
                    className="hover:text-slate-700"
                  >
                    {copiedPassword ? (
                      <Check className="size-4 text-emerald-600" aria-hidden="true" />
                    ) : (
                      <Copy className="size-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {wizardStep === 2 && (
          <div className="space-y-4">
            <div>
              <p className="text-base font-bold text-slate-900">Business Information</p>
              <p className="mt-0.5 text-[13px] text-slate-500">
                Provide your company contact details as in official records.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <EditableField
                label="Organization Name"
                value={form.orgName}
                onChange={(value) => updateField("orgName", value)}
                icon={<Building2 className="size-4" aria-hidden="true" />}
              />
              <EditableField
                label="Company Address"
                value={form.address}
                onChange={(value) => updateField("address", value)}
                icon={<MapPin className="size-4" aria-hidden="true" />}
              />
              <EditableField
                label="Company Phone"
                type="tel"
                value={form.companyPhone}
                onChange={(value) => updateField("companyPhone", value)}
                icon={<Phone className="size-4" aria-hidden="true" />}
              />
              <EditableField
                label="Company Email"
                type="email"
                value={form.companyEmail}
                onChange={(value) => updateField("companyEmail", value)}
                icon={<Mail className="size-4" aria-hidden="true" />}
              />
              <EditableField
                label="City"
                value={form.city}
                onChange={(value) => updateField("city", value)}
                icon={<MapPin className="size-4" aria-hidden="true" />}
              />
              <EditableField
                label="Postal Code"
                value={form.postalCode}
                onChange={(value) => updateField("postalCode", value)}
                icon={<Pencil className="size-4" aria-hidden="true" />}
              />
            </div>
          </div>
        )}

        {wizardStep === 3 && (
          <div className="space-y-4">
            <div>
              <p className="text-base font-bold text-slate-900">Document numbers</p>
              <p className="mt-0.5 text-[13px] text-slate-500">
                Enter numbers exactly as on official documents.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <EditableField
                label="Citizenship No."
                value={form.citizenshipNo}
                onChange={(value) => updateField("citizenshipNo", value)}
              />
              <EditableField
                label="National ID No."
                value={form.nationalIdNo}
                onChange={(value) => updateField("nationalIdNo", value)}
              />
              <EditableField
                label="PAN / VAT No."
                value={form.panVatNo}
                onChange={(value) => updateField("panVatNo", value)}
              />
              <EditableField
                label="Business Reg. No."
                value={form.businessRegNo}
                onChange={(value) => updateField("businessRegNo", value)}
              />
            </div>

            <div className="space-y-2.5 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-slate-900">KYC Documents</p>
                  <p className="text-xs text-slate-500">JPEG, PNG, WEBP, or PDF · max 10MB</p>
                </div>
                <div className="flex items-center gap-2">
                  {removedDocs.length > 0 && (
                    <button
                      type="button"
                      onClick={handleRestoreDocs}
                      className="text-primary inline-flex items-center gap-1 text-xs font-semibold hover:underline"
                    >
                      <RotateCcw className="size-3" aria-hidden="true" />
                      Restore
                    </button>
                  )}
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 tabular-nums">
                    {doneDocsCount} of 6 Done
                  </span>
                </div>
              </div>

              {visibleDocs.length > 0 ? (
                <div className="grid grid-cols-2 gap-3">
                  {visibleDocs.map((doc) => (
                    <div
                      key={doc.id}
                      className="relative rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5"
                    >
                      <button
                        type="button"
                        onClick={() => handleRemoveDoc(doc.id)}
                        aria-label={`Remove ${doc.title}`}
                        className="absolute -top-1.5 -right-1.5 flex size-5 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-rose-600"
                      >
                        <X className="size-3" aria-hidden="true" />
                      </button>
                      <div className="flex items-center gap-2.5 rounded-lg border border-emerald-100 bg-white px-3 py-2">
                        <FileCheck2
                          className="size-4 shrink-0 text-emerald-600"
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-slate-900">
                            {doc.title}
                          </p>
                          <p className="truncate text-[11px] text-slate-500">{doc.fileName}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center justify-between rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs text-slate-600">
                  <span>All preview documents removed.</span>
                  <button
                    type="button"
                    onClick={handleRestoreDocs}
                    className="text-primary font-semibold hover:underline"
                  >
                    Restore files
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {wizardStep === 4 && (
          <div className="space-y-4">
            <div>
              <p className="text-base font-bold text-slate-900">Credit &amp; Route</p>
              <p className="mt-0.5 text-[13px] text-slate-500">
                Configure starting SMS rate, balance, and operator route.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <EditableField
                label="Reseller SMS Rate (NPR)"
                type="number"
                value={form.smsRate}
                onChange={(value) => updateField("smsRate", value)}
              />
              <EditableField
                label="Initial Balance (NPR)"
                type="number"
                value={form.initialBalance}
                onChange={(value) => updateField("initialBalance", value)}
              />

              <div className="space-y-1.5">
                <label htmlFor={routeSelectId} className="block text-xs font-medium text-slate-700">
                  SMS Route
                </label>
                <select
                  id={routeSelectId}
                  value={form.smsRoute}
                  onChange={(event) => updateField("smsRoute", event.target.value)}
                  className="focus:border-primary focus:ring-primary/15 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 transition outline-none focus:ring-2 focus-visible:outline-none!"
                >
                  {SMS_ROUTES.map((route) => (
                    <option key={route} value={route}>
                      {route}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor={portalSelectId}
                  className="block text-xs font-medium text-slate-700"
                >
                  Portal Mode
                </label>
                <select
                  id={portalSelectId}
                  value={form.portalMode}
                  onChange={(event) => updateField("portalMode", event.target.value)}
                  className="focus:border-primary focus:ring-primary/15 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-900 transition outline-none focus:ring-2 focus-visible:outline-none!"
                >
                  {PORTAL_MODES.map((mode) => (
                    <option key={mode} value={mode}>
                      {mode}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {isCreated ? (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-medium text-emerald-900">
                <span className="inline-flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  Reseller &ldquo;{resellerDisplayName}&rdquo; created ({form.smsRoute}).
                </span>
                <button
                  type="button"
                  onClick={handleReset}
                  className="font-semibold text-emerald-800 underline"
                >
                  Reset
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-xs text-slate-700">
                <span>
                  Account: <strong className="text-slate-900">{resellerDisplayName}</strong> (
                  {form.portalMode})
                </span>
                <span className="font-semibold text-slate-900 tabular-nums">
                  {estimatedCredits.toLocaleString("en-IN")} est. SMS credits
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modal Footer */}
      <div className="flex items-center justify-between border-t border-slate-100 px-7 py-4">
        <button
          type="button"
          onClick={handleBack}
          disabled={wizardStep === 1}
          className="rounded-xl border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-45"
        >
          Back
        </button>

        <span className="text-xs font-medium text-slate-400 tabular-nums">
          Step {wizardStep} of 4
        </span>

        <button
          type="button"
          onClick={handleNext}
          className="bg-primary hover:bg-primary/90 inline-flex items-center gap-1 rounded-xl px-5 py-2 text-sm font-semibold text-white transition"
        >
          {wizardStep < 4 ? (
            <>
              Next
              <ChevronRight className="size-4" aria-hidden="true" />
            </>
          ) : (
            "Create Reseller"
          )}
        </button>
      </div>
    </div>
  );
}
