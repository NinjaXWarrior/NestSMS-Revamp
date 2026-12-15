"use client";

import { useId, useState } from "react";
import {
  ArrowDown,
  ArrowLeftRight,
  ArrowUpDown,
  ArrowUpRight,
  Ban,
  Bell,
  Bookmark,
  Braces,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  Clock,
  CloudUpload,
  Contact,
  Copy,
  FileText,
  IdCard,
  Languages,
  LayoutGrid,
  LayoutTemplate,
  Plus,
  Send,
  UserRound,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  CLIENT_CONTACT_INDIVIDUALS,
  CLIENT_SENDER_IDS,
  CLIENT_TEMPLATES,
  CLIENT_WALLET_SUMMARY,
  type ClientDashboardView,
  type ClientSenderIdItem,
  type ClientTemplateItem,
} from "./data";
import { CARD_VARIANTS, HighlightMatch, SlidingSegmentGroup } from "./MotionPrimitives";

interface RecipientChip {
  id: string;
  label: string;
  count: number;
}

const CREDIT_USAGE_EXAMPLES = [
  { range: "1-160", encoding: "GSM-7 (English)", parts: 1, credits: 1 },
  { range: "161-306", encoding: "GSM-7 (English)", parts: 2, credits: 2 },
  { range: "1-70", encoding: "Unicode (Nepali)", parts: 1, credits: 1 },
  { range: "71-134", encoding: "Unicode (Nepali)", parts: 2, credits: 2 },
];

const RATE_PER_CREDIT = 0.5;
const CURRENT_CREDITS_COUNT = 707963;

export function ClientSendSmsView({
  initialMessage,
  isDark,
  onShowToast,
}: {
  initialMessage?: string;
  isDark: boolean;
  onShowToast: (message: string) => void;
}) {
  const defaultSender =
    CLIENT_SENDER_IDS.find((sender) => sender.status === "Active") ?? CLIENT_SENDER_IDS[0]!;
  const [selectedSender, setSelectedSender] = useState(defaultSender.senderId);
  const [recipients, setRecipients] = useState<RecipientChip[]>([]);
  const [phoneInput, setPhoneInput] = useState("");
  const [messageText, setMessageText] = useState(initialMessage ?? "");
  const [isPersonalized, setIsPersonalized] = useState(true);
  const [isNepali, setIsNepali] = useState(false);
  const [templateCycleIdx, setTemplateCycleIdx] = useState(0);
  const [contactCycleIdx, setContactCycleIdx] = useState(0);
  const [sendingMode, setSendingMode] = useState<"now" | "schedule" | "reminder">("now");
  const [campaignName, setCampaignName] = useState("");
  const [rightTab, setRightTab] = useState<"preview" | "calculation">("preview");

  const senderFieldId = useId();
  const phoneFieldId = useId();
  const messageFieldId = useId();
  const campaignFieldId = useId();

  const activeSenderObj =
    CLIENT_SENDER_IDS.find((s) => s.senderId === selectedSender) ?? defaultSender;

  const isUnicode = /[^\u0000-\u007F]/.test(messageText);
  const singleLimit = isUnicode ? 70 : 160;
  const multiLimit = isUnicode ? 67 : 153;
  const charCount = messageText.length;
  const smsParts =
    charCount === 0 ? 0 : charCount <= singleLimit ? 1 : Math.ceil(charCount / multiLimit);

  const totalRecipients = recipients.reduce((sum, chip) => sum + chip.count, 0);
  const totalSmsCredits = totalRecipients * smsParts;
  const estimatedCost = totalSmsCredits * RATE_PER_CREDIT;
  const remainingWalletBalance = Math.max(0, CLIENT_WALLET_SUMMARY.walletBalance - estimatedCost);
  const remainingCredits = Math.max(0, CURRENT_CREDITS_COUNT - totalSmsCredits);

  const handleAddPhone = () => {
    const trimmed = phoneInput.trim();
    if (!trimmed) return;
    setRecipients((prev) => [
      ...prev,
      { id: `num-${Date.now()}-${prev.length}`, label: trimmed, count: 1 },
    ]);
    setPhoneInput("");
  };

  const handleAddContact = () => {
    const contact =
      CLIENT_CONTACT_INDIVIDUALS[contactCycleIdx % CLIENT_CONTACT_INDIVIDUALS.length]!;
    setContactCycleIdx((prev) => prev + 1);
    setRecipients((prev) => {
      if (prev.some((chip) => chip.id === contact.id)) return prev;
      return [...prev, { id: contact.id, label: `${contact.name} (${contact.phone})`, count: 1 }];
    });
  };

  const handleAddGroup = () => {
    setRecipients((prev) => {
      if (prev.some((chip) => chip.id === "grp-vip")) return prev;
      return [...prev, { id: "grp-vip", label: "VIP Customers (4)", count: 4 }];
    });
  };

  const handleInsertTemplate = () => {
    const tpl = CLIENT_TEMPLATES[templateCycleIdx % CLIENT_TEMPLATES.length]!;
    setTemplateCycleIdx((prev) => prev + 1);
    setMessageText(tpl.content);
    setIsNepali(false);
    onShowToast(`Inserted "${tpl.name}" template`);
  };

  const handleInsertVariable = () => {
    setMessageText((prev) => (prev ? `${prev} {{first_name}}` : "Hello {{first_name}}, "));
  };

  const handleToggleNepali = () => {
    if (!isNepali) {
      setMessageText("नमस्ते! तपाईंको अर्डर सफलतापूर्वक पुष्टि भएको छ। धन्यवाद।");
      setIsNepali(true);
    } else {
      setMessageText(
        "Hello! Your order has been confirmed successfully. Thank you for choosing Nest SMS.",
      );
      setIsNepali(false);
    }
  };

  const cardSurface = cn(
    "rounded-xl border p-3.5 transition-colors",
    isDark
      ? "border-white/10 bg-[#191919] text-[#efefef]"
      : "border-slate-200/90 bg-white text-slate-900",
  );

  const subtleBtn = cn(
    "inline-flex h-7 items-center gap-1.5 rounded-md border px-2 text-[11px] font-medium transition-colors",
    isDark
      ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#cccccc] hover:bg-[#2d2d30]"
      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
  );

  return (
    <div className="grid grid-cols-1 gap-3 @[1024px]:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
      {/* Left Column: Composer */}
      <div className="space-y-3">
        {/* 1. Sender ID */}
        <motion.section variants={CARD_VARIANTS} aria-label="Sender ID" className={cardSurface}>
          <label
            htmlFor={senderFieldId}
            className="mb-2 block text-xs font-semibold tracking-tight"
          >
            Sender ID
          </label>
          <div className="relative flex items-center">
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute left-2.5 grid size-5 place-items-center rounded text-[9px] font-bold text-white",
                activeSenderObj.badgeColor,
              )}
            >
              {activeSenderObj.senderId.slice(0, 2)}
            </span>
            <select
              id={senderFieldId}
              value={selectedSender}
              onChange={(event) => setSelectedSender(event.target.value)}
              className={cn(
                "focus-visible:border-primary h-9 w-full appearance-none rounded-lg border pr-8 pl-9 text-xs font-medium outline-none",
                isDark
                  ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#efefef]"
                  : "border-slate-200 bg-white text-slate-900",
              )}
            >
              {CLIENT_SENDER_IDS.map((sender) => (
                <option key={sender.id} value={sender.senderId}>
                  {sender.senderId} ({sender.type} · {sender.status})
                </option>
              ))}
            </select>
            <ChevronDown
              className={cn(
                "pointer-events-none absolute right-2.5 size-3.5",
                isDark ? "text-[#a1a1aa]" : "text-slate-500",
              )}
              aria-hidden="true"
            />
          </div>
        </motion.section>

        {/* 2. Recipient */}
        <motion.section variants={CARD_VARIANTS} aria-label="Recipient" className={cardSurface}>
          <p className="mb-2 text-xs font-semibold tracking-tight">Recipient</p>
          <div
            className={cn(
              "overflow-hidden rounded-lg border",
              isDark ? "border-[#3c3c3c] bg-[#121212]" : "border-slate-200/90 bg-white",
            )}
          >
            <div
              className={cn(
                "flex flex-wrap items-center justify-between gap-2 border-b px-2.5 py-2",
                isDark ? "border-[#2d2d30]" : "border-slate-100",
              )}
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <button type="button" onClick={handleAddContact} className={subtleBtn}>
                  <span>Contacts</span>
                  <ChevronDown className="size-3 opacity-60" aria-hidden="true" />
                </button>
                <button type="button" onClick={handleAddGroup} className={subtleBtn}>
                  <span>Groups</span>
                  <ChevronDown className="size-3 opacity-60" aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onShowToast("Deduplicate & carrier sort applied")}
                  aria-label="Deduplicate recipients"
                  className={cn(subtleBtn, "w-7 justify-center px-0")}
                >
                  <ArrowLeftRight className="size-3" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onShowToast("Bulk CSV/Excel contact import opens in live portal")}
                  aria-label="Import recipients CSV"
                  className={cn(subtleBtn, "w-7 justify-center px-0")}
                >
                  <CloudUpload className="size-3" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="min-h-22 p-2.5">
              {recipients.length === 0 ? (
                <div className="flex h-17 items-center justify-center">
                  <p className={cn("text-xs", isDark ? "text-[#a1a1aa]" : "text-slate-400")}>
                    No recipients added yet.
                  </p>
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {recipients.map((chip) => (
                    <span
                      key={chip.id}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium",
                        isDark
                          ? "border-[#4a94ec]/30 bg-[#4a94ec]/15 text-[#4a94ec]"
                          : "border-primary/25 bg-primary/10 text-primary",
                      )}
                    >
                      <span>{chip.label}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setRecipients((prev) => prev.filter((item) => item.id !== chip.id))
                        }
                        aria-label={`Remove ${chip.label}`}
                        className="rounded-full p-0.5 hover:bg-black/10"
                      >
                        <X className="size-2.5" aria-hidden="true" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div
              className={cn(
                "flex items-center border-t px-2.5",
                isDark ? "border-[#2d2d30]" : "border-slate-100",
              )}
            >
              <label htmlFor={phoneFieldId} className="sr-only">
                Receiver&apos;s Phone Number
              </label>
              <input
                id={phoneFieldId}
                type="text"
                value={phoneInput}
                onChange={(event) => setPhoneInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleAddPhone();
                  }
                }}
                placeholder="Receiver's Phone Number - e.g. 98XXXXXXXX"
                className={cn(
                  "h-8.5 w-full bg-transparent text-xs outline-none",
                  isDark
                    ? "text-[#efefef] placeholder:text-[#a1a1aa]"
                    : "text-slate-900 placeholder:text-slate-400",
                )}
              />
              {phoneInput.trim() ? (
                <button
                  type="button"
                  onClick={handleAddPhone}
                  className={cn(
                    "shrink-0 rounded px-2 py-0.5 text-[11px] font-semibold",
                    isDark ? "text-[#4a94ec] hover:bg-[#2d2d30]" : "text-primary hover:bg-sky-50",
                  )}
                >
                  Add
                </button>
              ) : null}
            </div>
          </div>
        </motion.section>

        {/* 3. Message */}
        <motion.section variants={CARD_VARIANTS} aria-label="Message" className={cardSurface}>
          <label
            htmlFor={messageFieldId}
            className="mb-2 block text-xs font-semibold tracking-tight"
          >
            Message
          </label>
          <div
            className={cn(
              "overflow-hidden rounded-lg border",
              isDark ? "border-[#3c3c3c] bg-[#121212]" : "border-slate-200/90 bg-white",
            )}
          >
            <div
              className={cn(
                "flex flex-wrap items-center justify-between gap-2 border-b px-2.5 py-2",
                isDark ? "border-[#2d2d30]" : "border-slate-100",
              )}
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <button type="button" onClick={handleInsertTemplate} className={subtleBtn}>
                  <span>Template</span>
                  <LayoutTemplate className="size-3 opacity-70" aria-hidden="true" />
                </button>
                <button type="button" onClick={handleInsertVariable} className={subtleBtn}>
                  <span>Variable</span>
                  <Braces className="size-3 opacity-70" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPersonalized((prev) => !prev);
                    onShowToast(
                      isPersonalized
                        ? "Personalized merge tags disabled"
                        : "Personalized merge tags enabled",
                    );
                  }}
                  aria-pressed={isPersonalized}
                  className={cn(
                    subtleBtn,
                    isPersonalized &&
                      (isDark
                        ? "border-[#3c3c3c] bg-[#2d2d30] text-[#efefef]"
                        : "border-slate-300 bg-slate-50 text-slate-900"),
                  )}
                >
                  <span>Personalized</span>
                  <UserRound className="size-3 opacity-70" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleNepali}
                className={cn(
                  "inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors",
                  isDark ? "text-[#4a94ec] hover:bg-[#2d2d30]" : "text-primary hover:bg-primary/10",
                )}
              >
                <Languages className="size-3" aria-hidden="true" />
                <span>{isNepali ? "Switch to English" : "Translate to Nepali"}</span>
              </button>
            </div>

            <textarea
              id={messageFieldId}
              rows={5}
              value={messageText}
              onChange={(event) => setMessageText(event.target.value)}
              placeholder="What would you like to send today?"
              className={cn(
                "w-full resize-none bg-transparent p-3 text-xs leading-relaxed outline-none",
                isDark
                  ? "text-[#efefef] placeholder:text-[#a1a1aa]"
                  : "text-slate-900 placeholder:text-slate-400",
              )}
            />

            <div className="flex justify-end px-2.5 pb-2">
              <button
                type="button"
                onClick={() =>
                  onShowToast(
                    messageText.trim()
                      ? "Message saved as reusable template draft"
                      : "Enter message text before saving a template",
                  )
                }
                className={cn(
                  "inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-medium transition-colors",
                  isDark
                    ? "text-[#a1a1aa] hover:bg-[#2d2d30] hover:text-[#efefef]"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-800",
                )}
              >
                <Bookmark className="size-3" aria-hidden="true" />
                <span>Save Template</span>
              </button>
            </div>
          </div>
        </motion.section>

        {/* 4. Sending Options */}
        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Sending Options"
          className={cardSurface}
        >
          <p className="mb-2.5 text-xs font-semibold tracking-tight">Sending Options</p>
          <div className="grid grid-cols-1 gap-2 @[640px]:grid-cols-3">
            {[
              { id: "now" as const, title: "Send Now", subtitle: "Send immediately", icon: Send },
              {
                id: "schedule" as const,
                title: "Schedule for later",
                subtitle: "Choose date and time",
                icon: Calendar,
              },
              {
                id: "reminder" as const,
                title: "Set a Reminder",
                subtitle: "Send on an interval",
                icon: Bell,
              },
            ].map((opt) => {
              const OptIcon = opt.icon;
              const isSelected = sendingMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSendingMode(opt.id)}
                  className={cn(
                    "flex items-start gap-2 rounded-lg border p-2.5 text-left transition-colors",
                    isSelected
                      ? isDark
                        ? "border-[#4a94ec] bg-[#4a94ec]/12 text-[#efefef]"
                        : "border-primary bg-primary/8 text-slate-900"
                      : isDark
                        ? "border-[#3c3c3c] bg-[#121212] text-[#cccccc] hover:border-[#52525b]"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300",
                  )}
                >
                  <OptIcon
                    className={cn(
                      "mt-0.5 size-3.5 shrink-0",
                      isSelected ? (isDark ? "text-[#4a94ec]" : "text-primary") : "opacity-70",
                    )}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[11.5px] font-semibold">{opt.title}</p>
                    <p
                      className={cn(
                        "truncate text-[10px]",
                        isDark ? "text-[#a1a1aa]" : "text-slate-500",
                      )}
                    >
                      {opt.subtitle}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3">
            <div className="mb-1 flex items-center justify-between text-[11px]">
              <label htmlFor={campaignFieldId} className="font-semibold">
                Campaign
              </label>
              <span className={isDark ? "text-[#a1a1aa]" : "text-slate-500"}>Optional</span>
            </div>
            <input
              id={campaignFieldId}
              type="text"
              value={campaignName}
              onChange={(event) => setCampaignName(event.target.value)}
              placeholder="Add to an existing campaign or name a new one"
              className={cn(
                "focus-visible:border-primary h-8.5 w-full rounded-lg border px-2.5 text-xs outline-none",
                isDark
                  ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#efefef] placeholder:text-[#a1a1aa]"
                  : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400",
              )}
            />
            <p className={cn("mt-1 text-[10px]", isDark ? "text-[#a1a1aa]" : "text-slate-400")}>
              Find this send under SMS Reports → Campaigns. If left blank, a name is generated
              automatically.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (!messageText.trim()) {
                onShowToast("Type a message or insert a template first");
                return;
              }
              const targetCount = Math.max(totalRecipients, 1);
              onShowToast(
                `${sendingMode === "now" ? "Queued" : sendingMode === "schedule" ? "Scheduled" : "Reminder set"} via ${selectedSender} for ${targetCount} recipient${targetCount === 1 ? "" : "s"}`,
              );
            }}
            className="bg-primary-gradient hover:bg-primary-gradient-hover mt-3 flex h-9 w-full items-center justify-center rounded-lg text-xs font-semibold text-white shadow-xs transition-colors"
          >
            Send SMS (Rs {estimatedCost.toFixed(2)})
          </button>
        </motion.section>
      </div>

      {/* Right Column: Preview, Cost Calculator & Wallet Projection */}
      <div className="space-y-3">
        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Message Preview and Cost Calculator"
          className={cardSurface}
        >
          <p className="mb-2.5 text-xs font-semibold tracking-tight">
            Message Preview &amp; Cost Calculator
          </p>

          <SlidingSegmentGroup<"preview" | "calculation">
            groupId="client-send-preview-tab"
            ariaLabel="Switch preview or calculation"
            value={rightTab}
            onChange={setRightTab}
            trackClassName={isDark ? "bg-[#2d2d30]" : "bg-slate-100"}
            activePillClassName={isDark ? "bg-[#4a94ec]/25 shadow-xs" : "bg-white shadow-xs"}
            activeTextClassName={isDark ? "text-[#4a94ec]" : "text-primary"}
            idleTextClassName={
              isDark ? "text-[#a1a1aa] hover:text-[#efefef]" : "text-slate-600 hover:text-slate-900"
            }
            options={[
              { value: "preview", label: "Preview" },
              { value: "calculation", label: "Calculation" },
            ]}
          />

          {rightTab === "preview" ? (
            <div className="mt-3 grid grid-cols-1 gap-3 @[640px]:grid-cols-[148px_minmax(0,1fr)]">
              {/* Phone Mockup */}
              <div
                className={cn(
                  "mx-auto flex h-60 w-37 flex-col overflow-hidden rounded-[22px] border-[3px] p-2",
                  isDark ? "border-[#3c3c3c] bg-[#0a0a0a]" : "border-slate-900 bg-white",
                )}
              >
                <div className="flex items-center justify-between px-1 text-[8.5px] font-semibold">
                  <span>10:08</span>
                  <span
                    aria-hidden="true"
                    className={cn("h-2 w-8 rounded-full", isDark ? "bg-[#2d2d30]" : "bg-slate-900")}
                  />
                  <span aria-hidden="true" className="text-[8px]">
                    5G
                  </span>
                </div>

                <div className="mt-2 flex flex-col items-center">
                  <div className="flex w-full items-center">
                    <ChevronLeft className="size-3 opacity-60" aria-hidden="true" />
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mx-auto grid size-7 place-items-center rounded-full",
                        isDark ? "bg-[#2d2d30] text-[#cccccc]" : "bg-slate-200 text-slate-600",
                      )}
                    >
                      <UserRound className="size-4" />
                    </span>
                    <span className="w-3" />
                  </div>
                  <p className="mt-1 text-[9px] font-bold tracking-tight">{selectedSender}</p>
                </div>

                <p
                  className={cn(
                    "mt-3 text-center text-[8px]",
                    isDark ? "text-[#a1a1aa]" : "text-slate-400",
                  )}
                >
                  Today at 10:08
                </p>

                <div
                  className={cn(
                    "mt-1.5 max-h-24 overflow-y-auto rounded-xl rounded-tl-xs px-2.5 py-2 text-[9px] leading-snug break-words",
                    isDark ? "bg-[#2d2d30] text-[#efefef]" : "bg-slate-200/80 text-slate-800",
                  )}
                >
                  {messageText.trim() || "Your message will appear here..."}
                </div>
              </div>

              {/* Message Details */}
              <div className="min-w-0 space-y-1.5 text-[11px]">
                <p className="font-semibold">Message Details</p>
                {[
                  { label: "Characters", value: String(charCount) },
                  { label: "Encoding", value: isUnicode ? "Unicode (Nepali)" : "GSM-7" },
                  { label: "SMS Parts", value: String(smsParts) },
                  { label: "Credits per Number", value: String(smsParts) },
                  { label: "Total Recipients", value: String(totalRecipients) },
                  { label: "Total SMS Credits", value: String(totalSmsCredits) },
                  { label: "Rate (per credit)", value: `Rs ${RATE_PER_CREDIT.toFixed(2)}` },
                ].map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-2">
                    <span className={isDark ? "text-[#a1a1aa]" : "text-slate-500"}>
                      {row.label}
                    </span>
                    <span className="font-medium tabular-nums">{row.value}</span>
                  </div>
                ))}

                <div
                  className={cn(
                    "mt-1 flex items-center justify-between rounded-md px-2 py-1.5 font-semibold",
                    isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-slate-900",
                  )}
                >
                  <span>Estimated Cost</span>
                  <span className="tabular-nums">Rs {estimatedCost.toFixed(2)}</span>
                </div>
              </div>
            </div>
          ) : (
            <div
              className={cn(
                "mt-3 space-y-2 rounded-lg border p-3 text-xs",
                isDark ? "border-[#3c3c3c] bg-[#121212]" : "border-slate-200/80 bg-slate-50/70",
              )}
            >
              <p className="font-semibold">Live Cost Formula</p>
              <div className="space-y-1 text-[11px] tabular-nums">
                <p className="flex justify-between">
                  <span className={isDark ? "text-[#a1a1aa]" : "text-slate-500"}>
                    Recipients × SMS Parts
                  </span>
                  <span>
                    {totalRecipients} × {smsParts} = {totalSmsCredits} credits
                  </span>
                </p>
                <p className="flex justify-between">
                  <span className={isDark ? "text-[#a1a1aa]" : "text-slate-500"}>
                    Total Credits × Rate
                  </span>
                  <span>
                    {totalSmsCredits} × Rs {RATE_PER_CREDIT.toFixed(2)}
                  </span>
                </p>
                <p className="flex justify-between border-t pt-1 font-semibold">
                  <span>Estimated Total</span>
                  <span>Rs {estimatedCost.toFixed(2)}</span>
                </p>
              </div>
            </div>
          )}

          {/* Credit Usage Example Table */}
          <div className="mt-4">
            <p className="mb-1.5 text-xs font-semibold">Credit Usage Example</p>
            <div
              className={cn(
                "overflow-hidden rounded-lg border",
                isDark ? "border-[#3c3c3c]" : "border-slate-200/80",
              )}
            >
              <table className="w-full border-collapse text-left text-[10.5px]">
                <thead>
                  <tr
                    className={cn(
                      "border-b",
                      isDark
                        ? "border-[#3c3c3c] bg-[#2d2d30]/70 text-[#a1a1aa]"
                        : "border-slate-200 bg-slate-50 text-slate-500",
                    )}
                  >
                    <th scope="col" className="px-2.5 py-1.5 font-medium">
                      Characters
                    </th>
                    <th scope="col" className="px-2.5 py-1.5 font-medium">
                      Encoding
                    </th>
                    <th scope="col" className="px-2.5 py-1.5 font-medium">
                      SMS Parts
                    </th>
                    <th scope="col" className="px-2.5 py-1.5 font-medium">
                      Credits
                    </th>
                  </tr>
                </thead>
                <tbody className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
                  {CREDIT_USAGE_EXAMPLES.map((row) => (
                    <tr key={`${row.encoding}-${row.range}`}>
                      <td className="px-2.5 py-1.5 tabular-nums">{row.range}</td>
                      <td className="px-2.5 py-1.5">{row.encoding}</td>
                      <td className="px-2.5 py-1.5 tabular-nums">{row.parts}</td>
                      <td className="px-2.5 py-1.5 tabular-nums">{row.credits}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.section>

        {/* Wallet & Credits after sending */}
        <motion.section
          variants={CARD_VARIANTS}
          aria-label="Wallet and Credits after sending"
          className={cardSurface}
        >
          <p className="mb-2.5 text-xs font-semibold tracking-tight">
            Wallet &amp; Credits after sending
          </p>

          <div className="space-y-1.5 text-[11px]">
            <div className="flex items-center justify-between gap-2">
              <span className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>
                Current Wallet Balance
              </span>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10.5px] font-semibold tabular-nums",
                  isDark ? "bg-emerald-500/15 text-emerald-300" : "bg-emerald-50 text-emerald-700",
                )}
              >
                Rs {CLIENT_WALLET_SUMMARY.walletBalance.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>Estimated Cost</span>
              <span className="font-medium tabular-nums">-Rs {estimatedCost.toFixed(2)}</span>
            </div>

            <div
              className={cn(
                "flex items-center justify-between rounded-md px-2.5 py-1.5 font-semibold",
                isDark ? "bg-emerald-500/15 text-emerald-300" : "bg-emerald-50 text-emerald-800",
              )}
            >
              <span>Remaining Wallet Balance</span>
              <span className="tabular-nums">Rs {remainingWalletBalance.toFixed(2)}</span>
            </div>

            <div
              className={cn("my-2 border-t", isDark ? "border-[#2d2d30]" : "border-slate-100")}
            />

            <div className="flex items-center justify-between gap-2">
              <span className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>
                Current SMS Credits
              </span>
              <span className="font-semibold tabular-nums">
                {CURRENT_CREDITS_COUNT.toLocaleString("en-US")}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className={isDark ? "text-[#a1a1aa]" : "text-slate-600"}>Credits Used</span>
              <span className="font-medium tabular-nums">-{totalSmsCredits}</span>
            </div>

            <div
              className={cn(
                "flex items-center justify-between rounded-md px-2.5 py-1.5 font-semibold",
                isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
              )}
            >
              <span>Remaining SMS Credits</span>
              <span className="tabular-nums">{remainingCredits.toLocaleString("en-US")}</span>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

type RouteStatusFilter = "all" | ClientSenderIdItem["status"];

export function ClientRoutesView({
  searchQuery,
  isDark,
  onShowToast,
}: {
  searchQuery: string;
  isDark: boolean;
  onShowToast: (message: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<RouteStatusFilter>("all");
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const totalCount = CLIENT_SENDER_IDS.length;
  const activeCount = CLIENT_SENDER_IDS.filter((s) => s.status === "Active").length;
  const pendingCount = CLIENT_SENDER_IDS.filter((s) => s.status === "Pending").length;
  const rejectedCount = CLIENT_SENDER_IDS.filter((s) => s.status === "Rejected").length;

  const filteredRoutes = CLIENT_SENDER_IDS.filter((sender) => {
    if (activeTab !== "all" && sender.status !== activeTab) return false;
    if (!normalizedQuery) return true;
    return (
      sender.senderId.toLowerCase().includes(normalizedQuery) ||
      sender.type.toLowerCase().includes(normalizedQuery) ||
      sender.status.toLowerCase().includes(normalizedQuery)
    );
  });

  const statCards: {
    key: RouteStatusFilter;
    label: string;
    count: number;
    icon: typeof LayoutGrid;
    surface: string;
    iconClass: string;
    countClass: string;
    arrowClass: string;
  }[] = [
    {
      key: "all",
      label: "Total Sender IDs",
      count: totalCount,
      icon: LayoutGrid,
      surface: isDark
        ? "border-blue-400/20 bg-linear-to-br from-blue-950/65 to-sky-950/35"
        : "border-blue-200/80 bg-linear-to-br from-blue-50 via-sky-50/70 to-indigo-50/40",
      iconClass: isDark ? "text-[#4a94ec]" : "text-primary",
      countClass: isDark ? "text-[#4a94ec]" : "text-primary",
      arrowClass: isDark ? "bg-blue-500/20 text-blue-300" : "bg-blue-100 text-blue-700",
    },
    {
      key: "Active",
      label: "Active Sender IDs",
      count: activeCount,
      icon: CheckCircle2,
      surface: isDark
        ? "border-emerald-400/20 bg-linear-to-br from-emerald-950/65 to-teal-950/35"
        : "border-emerald-200/80 bg-linear-to-br from-emerald-50 via-emerald-50/70 to-teal-50/40",
      iconClass: isDark ? "text-emerald-400" : "text-emerald-600",
      countClass: isDark ? "text-emerald-400" : "text-emerald-600",
      arrowClass: isDark ? "bg-emerald-500/20 text-emerald-300" : "bg-emerald-100 text-emerald-700",
    },
    {
      key: "Pending",
      label: "Pending Sender IDs",
      count: pendingCount,
      icon: Clock,
      surface: isDark
        ? "border-amber-400/20 bg-linear-to-br from-amber-950/65 to-orange-950/35"
        : "border-amber-200/80 bg-linear-to-br from-amber-50 via-amber-50/70 to-orange-50/40",
      iconClass: isDark ? "text-amber-400" : "text-amber-600",
      countClass: isDark ? "text-amber-400" : "text-amber-600",
      arrowClass: isDark ? "bg-amber-500/20 text-amber-300" : "bg-amber-100 text-amber-700",
    },
    {
      key: "Rejected",
      label: "Rejected Sender IDs",
      count: rejectedCount,
      icon: Ban,
      surface: isDark
        ? "border-rose-400/20 bg-linear-to-br from-rose-950/65 to-pink-950/35"
        : "border-rose-200/80 bg-linear-to-br from-rose-50 via-rose-50/70 to-pink-50/40",
      iconClass: isDark ? "text-rose-400" : "text-rose-600",
      countClass: isDark ? "text-rose-400" : "text-rose-600",
      arrowClass: isDark ? "bg-rose-500/20 text-rose-300" : "bg-rose-100 text-rose-700",
    },
  ];

  const tabs: { key: RouteStatusFilter; label: string }[] = [
    { key: "all", label: `All Sender IDs (${totalCount})` },
    { key: "Active", label: `Active (${activeCount})` },
    { key: "Pending", label: `Pending (${pendingCount})` },
    { key: "Rejected", label: `Rejected (${rejectedCount})` },
  ];

  return (
    <div className="space-y-3">
      {/* Row 1: 4 Pastel Stat Cards */}
      <div className="grid grid-cols-2 gap-2.5 @[1280px]:grid-cols-4">
        {statCards.map((card) => {
          const CardIcon = card.icon;
          return (
            <motion.button
              key={card.key}
              type="button"
              variants={CARD_VARIANTS}
              onClick={() => setActiveTab(card.key)}
              className={cn(
                "flex flex-col justify-between rounded-xl border p-3.5 text-left transition-shadow hover:shadow-xs",
                card.surface,
                activeTab === card.key && "ring-primary/35 ring-1",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <CardIcon className={cn("size-4 shrink-0", card.iconClass)} aria-hidden="true" />
                  <span className="truncate text-xs font-medium">{card.label}</span>
                </div>
                <span
                  className={cn(
                    "grid size-6.5 shrink-0 place-items-center rounded-full",
                    card.arrowClass,
                  )}
                >
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </div>
              <p className={cn("mt-3 text-xl font-bold tabular-nums", card.countClass)}>
                {card.count}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Row 2 & 3: Underline Tabs + Request New + 7-Column Table */}
      <motion.section
        variants={CARD_VARIANTS}
        aria-label="Client Sender IDs and Routes"
        className={cn(
          "rounded-xl border p-3.5",
          isDark
            ? "border-white/10 bg-[#191919] text-[#efefef]"
            : "border-slate-200/90 bg-white text-slate-900",
        )}
      >
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b pb-2",
            isDark ? "border-[#3c3c3c]" : "border-slate-200/80",
          )}
        >
          <div className="flex flex-wrap items-center gap-4">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "relative pb-1.5 text-xs font-medium transition-colors",
                    isSelected
                      ? isDark
                        ? "text-[#4a94ec]"
                        : "text-primary"
                      : isDark
                        ? "text-[#a1a1aa] hover:text-[#efefef]"
                        : "text-slate-500 hover:text-slate-900",
                  )}
                >
                  {tab.label}
                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -bottom-2 h-0.5 rounded-full",
                        isDark ? "bg-[#4a94ec]" : "bg-primary",
                      )}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onShowToast("Sender ID request form opens in the live portal")}
            className="bg-primary-gradient hover:bg-primary-gradient-hover inline-flex h-8 items-center gap-1 rounded-lg px-3 text-xs font-semibold text-white shadow-xs transition-colors"
          >
            <Plus className="size-3.5" aria-hidden="true" />
            <span>Request New</span>
          </button>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[700px] border-collapse text-left text-xs">
            <caption className="sr-only">Registered client sender IDs and status</caption>
            <thead>
              <tr
                className={cn(
                  "border-b",
                  isDark
                    ? "border-[#3c3c3c] bg-[#2d2d30]/70 text-[#a1a1aa]"
                    : "border-slate-200 bg-slate-50 text-slate-500",
                )}
              >
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  ID
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Sender ID
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Ownership
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Provider
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Status
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Created At <ArrowDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Last Updated
                </th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
              {filteredRoutes.map((sender) => (
                <tr
                  key={sender.id}
                  className={isDark ? "hover:bg-[#2d2d30]/50" : "hover:bg-slate-50/80"}
                >
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] opacity-75">
                      <span>{sender.shortId}</span>
                      <button
                        type="button"
                        onClick={() => onShowToast(`Copied ID ${sender.shortId}`)}
                        aria-label={`Copy ID ${sender.shortId}`}
                        className="rounded p-0.5 hover:bg-black/10"
                      >
                        <Copy className="size-3" aria-hidden="true" />
                      </button>
                    </span>
                  </td>
                  <td className="px-3 py-2.5 font-semibold whitespace-nowrap">
                    <HighlightMatch text={sender.senderId} query={searchQuery} isDark={isDark} />
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">{sender.type}</td>
                  <td
                    className={cn(
                      "px-3 py-2.5 whitespace-nowrap",
                      isDark ? "text-[#a1a1aa]" : "text-slate-600",
                    )}
                  >
                    {sender.provider}
                  </td>
                  <td className="px-3 py-2.5 whitespace-nowrap">
                    <span
                      className={cn(
                        "inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-medium",
                        sender.status === "Active"
                          ? isDark
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-emerald-50 text-emerald-700"
                          : sender.status === "Pending"
                            ? isDark
                              ? "bg-amber-500/20 text-amber-300"
                              : "bg-amber-50 text-amber-700"
                            : isDark
                              ? "bg-rose-500/20 text-rose-300"
                              : "bg-rose-50 text-rose-700",
                      )}
                    >
                      {sender.status}
                    </span>
                  </td>
                  <td
                    className={cn(
                      "px-3 py-2.5 whitespace-nowrap tabular-nums",
                      isDark ? "text-[#cccccc]" : "text-slate-700",
                    )}
                  >
                    {sender.createdAt}
                  </td>
                  <td
                    className={cn(
                      "px-3 py-2.5 whitespace-nowrap tabular-nums",
                      isDark ? "text-[#cccccc]" : "text-slate-700",
                    )}
                  >
                    {sender.lastUpdated}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredRoutes.length === 0 ? (
            <div className="flex flex-col items-center justify-center gap-2 py-10 text-center">
              <IdCard
                className={cn("size-7", isDark ? "text-[#a1a1aa]/50" : "text-slate-300")}
                aria-hidden="true"
              />
              <p className={cn("text-xs", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
                No sender IDs match this filter.
              </p>
            </div>
          ) : null}
        </div>
      </motion.section>
    </div>
  );
}

type TemplateStatusFilter = "all" | ClientTemplateItem["status"];
type TemplateCategoryFilter = "all" | ClientTemplateItem["category"];

export function ClientTemplatesView({
  searchQuery,
  isDark,
  onUseTemplate,
  onShowToast,
}: {
  searchQuery: string;
  isDark: boolean;
  onUseTemplate: (content: string) => void;
  onShowToast?: (message: string) => void;
}) {
  const [activeTab, setActiveTab] = useState<TemplateStatusFilter>("all");
  const [categoryFilter, setCategoryFilter] = useState<TemplateCategoryFilter>("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const totalCount = CLIENT_TEMPLATES.length;
  const activeCount = CLIENT_TEMPLATES.filter((t) => t.status === "Active").length;
  const pendingCount = CLIENT_TEMPLATES.filter((t) => t.status === "Pending").length;
  const inactiveCount = CLIENT_TEMPLATES.filter((t) => t.status === "Inactive").length;
  const rejectedCount = CLIENT_TEMPLATES.filter((t) => t.status === "Rejected").length;

  const filteredTemplates = CLIENT_TEMPLATES.filter((template) => {
    if (activeTab !== "all" && template.status !== activeTab) return false;
    if (categoryFilter !== "all" && template.category !== categoryFilter) return false;
    if (!normalizedQuery) return true;
    return (
      template.name.toLowerCase().includes(normalizedQuery) ||
      template.category.toLowerCase().includes(normalizedQuery) ||
      template.content.toLowerCase().includes(normalizedQuery) ||
      template.status.toLowerCase().includes(normalizedQuery)
    );
  });

  const cycleCategory = () => {
    setCategoryFilter((prev) =>
      prev === "all"
        ? "Promotional"
        : prev === "Promotional"
          ? "Transactional"
          : prev === "Transactional"
            ? "OTP"
            : "all",
    );
  };

  const visibleIds = filteredTemplates.map((t) => t.id);
  const allVisibleSelected =
    visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

  const toggleAllVisible = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const statCards: {
    key: TemplateStatusFilter;
    label: string;
    count: number;
    icon: typeof FileText;
    surface: string;
    iconClass: string;
    countClass: string;
    arrowClass: string;
  }[] = [
    {
      key: "all",
      label: "Total Templates",
      count: totalCount,
      icon: FileText,
      surface: isDark
        ? "border-blue-400/20 bg-linear-to-br from-blue-950/65 to-sky-950/35"
        : "border-blue-200/80 bg-linear-to-br from-blue-50 via-sky-50/70 to-indigo-50/40",
      iconClass: isDark ? "text-[#4a94ec]" : "text-primary",
      countClass: isDark ? "text-[#4a94ec]" : "text-primary",
      arrowClass: isDark ? "bg-blue-500/20 text-blue-300" : "bg-blue-100 text-blue-700",
    },
    {
      key: "Active",
      label: "Active Templates",
      count: activeCount,
      icon: CheckCircle2,
      surface: isDark
        ? "border-emerald-400/20 bg-linear-to-br from-emerald-950/65 to-teal-950/35"
        : "border-emerald-200/80 bg-linear-to-br from-emerald-50 via-emerald-50/70 to-teal-50/40",
      iconClass: isDark ? "text-emerald-400" : "text-emerald-600",
      countClass: isDark ? "text-emerald-400" : "text-emerald-600",
      arrowClass: isDark ? "bg-emerald-500/20 text-emerald-300" : "bg-emerald-100 text-emerald-700",
    },
    {
      key: "Pending",
      label: "Pending Templates",
      count: pendingCount,
      icon: FileText,
      surface: isDark
        ? "border-violet-400/20 bg-linear-to-br from-violet-950/65 to-fuchsia-950/35"
        : "border-violet-200/80 bg-linear-to-br from-violet-50 via-violet-50/70 to-fuchsia-50/40",
      iconClass: isDark ? "text-violet-400" : "text-violet-600",
      countClass: isDark ? "text-violet-400" : "text-violet-600",
      arrowClass: isDark ? "bg-violet-500/20 text-violet-300" : "bg-violet-100 text-violet-700",
    },
    {
      key: "Inactive",
      label: "Inactive Templates",
      count: inactiveCount,
      icon: Bookmark,
      surface: isDark
        ? "border-amber-400/20 bg-linear-to-br from-amber-950/65 to-orange-950/35"
        : "border-amber-200/80 bg-linear-to-br from-amber-50 via-amber-50/70 to-orange-50/40",
      iconClass: isDark ? "text-amber-400" : "text-amber-600",
      countClass: isDark ? "text-amber-400" : "text-amber-600",
      arrowClass: isDark ? "bg-amber-500/20 text-amber-300" : "bg-amber-100 text-amber-700",
    },
  ];

  const tabs: { key: TemplateStatusFilter; label: string }[] = [
    { key: "all", label: `All Templates (${totalCount})` },
    { key: "Active", label: `Active (${activeCount})` },
    { key: "Pending", label: `Pending (${pendingCount})` },
    { key: "Inactive", label: `Inactive (${inactiveCount})` },
    { key: "Rejected", label: `Rejected (${rejectedCount})` },
  ];

  return (
    <div className="space-y-3">
      {/* Row 1: 4 Pastel Stat Cards */}
      <div className="grid grid-cols-2 gap-2.5 @[1280px]:grid-cols-4">
        {statCards.map((card) => {
          const CardIcon = card.icon;
          return (
            <motion.button
              key={card.key}
              type="button"
              variants={CARD_VARIANTS}
              onClick={() => setActiveTab(card.key)}
              className={cn(
                "flex flex-col justify-between rounded-xl border p-3.5 text-left transition-shadow hover:shadow-xs",
                card.surface,
                activeTab === card.key && "ring-primary/35 ring-1",
              )}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <CardIcon className={cn("size-4 shrink-0", card.iconClass)} aria-hidden="true" />
                  <span className="truncate text-xs font-medium">{card.label}</span>
                </div>
                <span
                  className={cn(
                    "grid size-6.5 shrink-0 place-items-center rounded-full",
                    card.arrowClass,
                  )}
                >
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </span>
              </div>
              <p className={cn("mt-3 text-xl font-bold tabular-nums", card.countClass)}>
                {card.count}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Row 2 & 3: Underline Tabs + Filters + Create Template + 7-Column Table */}
      <motion.section
        variants={CARD_VARIANTS}
        aria-label="SMS Templates"
        className={cn(
          "rounded-xl border p-3.5",
          isDark
            ? "border-white/10 bg-[#191919] text-[#efefef]"
            : "border-slate-200/90 bg-white text-slate-900",
        )}
      >
        <div
          className={cn(
            "flex flex-wrap items-center justify-between gap-2 border-b pb-2",
            isDark ? "border-[#3c3c3c]" : "border-slate-200/80",
          )}
        >
          <div className="flex flex-wrap items-center gap-4">
            {tabs.map((tab) => {
              const isSelected = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={cn(
                    "relative pb-1.5 text-xs font-medium transition-colors",
                    isSelected
                      ? isDark
                        ? "text-[#4a94ec]"
                        : "text-primary"
                      : isDark
                        ? "text-[#a1a1aa] hover:text-[#efefef]"
                        : "text-slate-500 hover:text-slate-900",
                  )}
                >
                  {tab.label}
                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-0 -bottom-2 h-0.5 rounded-full",
                        isDark ? "bg-[#4a94ec]" : "bg-primary",
                      )}
                    />
                  ) : null}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onShowToast?.("Date range filtering is available in the live portal")}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
                isDark
                  ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#cccccc] hover:bg-[#2d2d30]"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
              )}
            >
              <Calendar className="size-3.5 opacity-70" aria-hidden="true" />
              <span>Select Date</span>
            </button>

            <button
              type="button"
              onClick={cycleCategory}
              className={cn(
                "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors",
                categoryFilter !== "all"
                  ? isDark
                    ? "border-[#4a94ec]/40 bg-[#4a94ec]/15 text-[#4a94ec]"
                    : "border-primary/40 bg-primary/10 text-primary"
                  : isDark
                    ? "border-[#3c3c3c] bg-[#0a0a0a] text-[#cccccc] hover:bg-[#2d2d30]"
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50",
              )}
            >
              <span>{categoryFilter === "all" ? "All Categories" : categoryFilter}</span>
            </button>

            <button
              type="button"
              onClick={() => onShowToast?.("Create template modal opens in the live portal")}
              className="bg-primary-gradient hover:bg-primary-gradient-hover inline-flex h-8 items-center gap-1 rounded-lg px-3 text-xs font-semibold text-white shadow-xs transition-colors"
            >
              <Plus className="size-3.5" aria-hidden="true" />
              <span>Create Template</span>
            </button>
          </div>
        </div>

        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[740px] border-collapse text-left text-xs">
            <caption className="sr-only">Saved SMS templates</caption>
            <thead>
              <tr
                className={cn(
                  "border-b",
                  isDark
                    ? "border-[#3c3c3c] bg-[#2d2d30]/70 text-[#a1a1aa]"
                    : "border-slate-200 bg-slate-50 text-slate-500",
                )}
              >
                <th scope="col" className="w-8 px-3 py-2">
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={allVisibleSelected}
                    aria-label="Select all visible templates"
                    onClick={toggleAllVisible}
                    className={cn(
                      "grid size-4 place-items-center rounded border transition-colors",
                      allVisibleSelected
                        ? "border-primary bg-primary text-white"
                        : isDark
                          ? "border-[#3c3c3c] bg-[#0a0a0a]"
                          : "border-slate-300 bg-white",
                    )}
                  >
                    {allVisibleSelected ? <Check className="size-2.5" aria-hidden="true" /> : null}
                  </button>
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Name <ArrowUpDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
                <th scope="col" className="px-3 py-2 font-medium">
                  Message Preview
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Category
                </th>
                <th scope="col" className="px-3 py-2 text-center font-medium whitespace-nowrap">
                  SMS Parts
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  Status
                </th>
                <th scope="col" className="px-3 py-2 font-medium whitespace-nowrap">
                  <span className="inline-flex items-center gap-1">
                    Updated At <ArrowDown className="size-3" aria-hidden="true" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
              {filteredTemplates.map((template) => {
                const isChecked = selectedIds.includes(template.id);
                return (
                  <tr
                    key={template.id}
                    className={isDark ? "hover:bg-[#2d2d30]/50" : "hover:bg-slate-50/80"}
                  >
                    <td className="px-3 py-2.5">
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={isChecked}
                        aria-label={`Select ${template.name}`}
                        onClick={() => toggleRow(template.id)}
                        className={cn(
                          "grid size-4 place-items-center rounded border transition-colors",
                          isChecked
                            ? "border-primary bg-primary text-white"
                            : isDark
                              ? "border-[#3c3c3c] bg-[#0a0a0a]"
                              : "border-slate-300 bg-white",
                        )}
                      >
                        {isChecked ? <Check className="size-2.5" aria-hidden="true" /> : null}
                      </button>
                    </td>
                    <td className="px-3 py-2.5 font-semibold whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onUseTemplate(template.content)}
                        className={cn(
                          "text-left hover:underline",
                          isDark ? "hover:text-[#4a94ec]" : "hover:text-primary",
                        )}
                      >
                        <HighlightMatch text={template.name} query={searchQuery} isDark={isDark} />
                      </button>
                    </td>
                    <td
                      className={cn(
                        "max-w-[300px] truncate px-3 py-2.5",
                        isDark ? "text-[#cccccc]" : "text-slate-600",
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => onUseTemplate(template.content)}
                        className="w-full truncate text-left"
                      >
                        <HighlightMatch
                          text={template.content}
                          query={searchQuery}
                          isDark={isDark}
                        />
                      </button>
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-medium",
                          isDark
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "bg-emerald-50 text-emerald-700",
                        )}
                      >
                        {template.category}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-center font-medium whitespace-nowrap tabular-nums">
                      {template.smsParts}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10.5px] font-medium",
                          template.status === "Active"
                            ? isDark
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-emerald-50 text-emerald-700"
                            : isDark
                              ? "bg-amber-500/20 text-amber-300"
                              : "bg-amber-50 text-amber-700",
                        )}
                      >
                        {template.status}
                      </span>
                    </td>
                    <td
                      className={cn(
                        "px-3 py-2.5 whitespace-nowrap tabular-nums",
                        isDark ? "text-[#cccccc]" : "text-slate-700",
                      )}
                    >
                      {template.updatedAt}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredTemplates.length === 0 ? (
            <p
              className={cn(
                "py-10 text-center text-xs",
                isDark ? "text-[#a1a1aa]" : "text-slate-500",
              )}
            >
              No templates match this filter.
            </p>
          ) : null}
        </div>
      </motion.section>
    </div>
  );
}

export function ClientContactsView({
  searchQuery,
  isDark,
  onNavigate,
}: {
  searchQuery: string;
  isDark: boolean;
  onNavigate: (view: ClientDashboardView) => void;
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const contacts = CLIENT_CONTACT_INDIVIDUALS.filter(
    (contact) =>
      !normalizedQuery ||
      contact.name.toLowerCase().includes(normalizedQuery) ||
      contact.group.toLowerCase().includes(normalizedQuery) ||
      contact.carrier.toLowerCase().includes(normalizedQuery),
  );

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Client Contacts"
      className={cn(
        "rounded-xl border p-4",
        isDark
          ? "border-white/10 bg-[#191919] text-[#efefef]"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-full",
              isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
            )}
          >
            <Contact className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">Contacts &amp; Groups</h3>
            <p className={cn("text-[11px]", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
              9 verified individuals organized across 3 campaign groups
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("send-sms")}
          className="bg-primary-gradient hover:bg-primary-gradient-hover rounded-lg px-3 py-1.5 text-xs font-medium text-white"
        >
          Send to Group
        </button>
      </div>

      <div className="mb-4 grid grid-cols-1 gap-2 @[640px]:grid-cols-3">
        {[
          { id: "grp-vip", name: "VIP Customers", membersCount: 4, lastCampaign: "2d ago" },
          { id: "grp-ktm", name: "Kathmandu Valley", membersCount: 3, lastCampaign: "5d ago" },
          { id: "grp-staff", name: "Internal QA Team", membersCount: 2, lastCampaign: "Yesterday" },
        ].map((group) => (
          <div
            key={group.id}
            className={cn(
              "rounded-lg border p-2.5",
              isDark ? "border-[#3c3c3c] bg-[#121212]" : "border-slate-200/80 bg-slate-50/70",
            )}
          >
            <p className="text-xs font-semibold">{group.name}</p>
            <p className={cn("mt-1 text-[11px]", isDark ? "text-[#a1a1aa]" : "text-slate-500")}>
              {group.membersCount} contacts · Last sent {group.lastCampaign}
            </p>
          </div>
        ))}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <caption className="sr-only">Individual contacts directory</caption>
          <thead>
            <tr
              className={cn(
                "border-b",
                isDark
                  ? "border-[#3c3c3c] bg-[#2d2d30]/70 text-[#a1a1aa]"
                  : "border-slate-200 bg-slate-50 text-slate-500",
              )}
            >
              <th scope="col" className="px-3 py-2 font-medium">
                Name
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Phone
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Carrier
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Group
              </th>
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDark ? "divide-[#2d2d30]" : "divide-slate-100")}>
            {contacts.map((contact) => (
              <tr
                key={contact.id}
                className={isDark ? "hover:bg-[#2d2d30]/50" : "hover:bg-slate-50"}
              >
                <td className="px-3 py-2 font-medium">
                  <HighlightMatch text={contact.name} query={searchQuery} isDark={isDark} />
                </td>
                <td className="px-3 py-2 tabular-nums">{contact.phone}</td>
                <td className="px-3 py-2">{contact.carrier}</td>
                <td className="px-3 py-2">{contact.group}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
  );
}
