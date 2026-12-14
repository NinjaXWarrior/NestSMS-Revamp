"use client";

import { useId, useState } from "react";
import { CheckCircle2, Contact, FileText, IdCard, Plus, Send, Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import {
  CLIENT_CONTACT_GROUPS,
  CLIENT_CONTACT_INDIVIDUALS,
  CLIENT_SENDER_IDS,
  CLIENT_TEMPLATES,
  type ClientDashboardView,
} from "./data";
import { CARD_VARIANTS, HighlightMatch, ROW_VARIANTS } from "./MotionPrimitives";

export function ClientSendSmsView({
  initialMessage,
  isDark,
  onShowToast,
}: {
  initialMessage?: string;
  isDark: boolean;
  onShowToast: (message: string) => void;
}) {
  const [selectedSender, setSelectedSender] = useState(CLIENT_SENDER_IDS[0]!.senderId);
  const [recipientInput, setRecipientInput] = useState("+977 9841000000, VIP Customers (4)");
  const [messageText, setMessageText] = useState(
    initialMessage ?? "Your NestPay verification code is 482913. Valid for 5 minutes.",
  );

  const senderFieldId = useId();
  const recipientFieldId = useId();
  const messageFieldId = useId();

  const isUnicode = /[^\u0000-\u007F]/.test(messageText);
  const singleLimit = isUnicode ? 70 : 160;
  const multiLimit = isUnicode ? 67 : 153;
  const charCount = messageText.length;
  const segments =
    charCount === 0 ? 0 : charCount <= singleLimit ? 1 : Math.ceil(charCount / multiLimit);

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Send SMS Composer"
      className={cn(
        "rounded-xl border p-4",
        isDark
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className={cn(
              "flex size-8 items-center justify-center rounded-full",
              isDark ? "bg-[#4a94ec]/15 text-[#4a94ec]" : "bg-primary/10 text-primary",
            )}
          >
            <Send className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">Quick SMS Composer</h3>
            <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
              Broadcast instant OTPs, alerts, or campaigns across NTC &amp; Ncell
            </p>
          </div>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium",
            isDark ? "bg-emerald-500/15 text-emerald-300" : "bg-emerald-50 text-emerald-700",
          )}
        >
          <Sparkles className="size-3.5" aria-hidden="true" />
          707.96K Credits Ready
        </span>
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!messageText.trim()) return;
          onShowToast(
            `Preview queued via ${selectedSender} (${Math.max(segments, 1)} credit${segments === 1 ? "" : "s"}/recipient)`,
          );
        }}
        className="grid gap-3 md:grid-cols-2"
      >
        <div>
          <label
            htmlFor={senderFieldId}
            className={cn(
              "mb-1 block text-xs font-medium",
              isDark ? "text-slate-300" : "text-slate-700",
            )}
          >
            Sender ID / Route
          </label>
          <select
            id={senderFieldId}
            value={selectedSender}
            onChange={(event) => setSelectedSender(event.target.value)}
            className={cn(
              "focus-visible:border-primary h-9 w-full rounded-lg border px-2.5 text-xs outline-none",
              isDark
                ? "border-slate-700 bg-slate-950 text-slate-100"
                : "border-slate-200 bg-slate-50 text-slate-900",
            )}
          >
            {CLIENT_SENDER_IDS.map((sender) => (
              <option key={sender.id} value={sender.senderId}>
                {sender.senderId} ({sender.type} · {sender.status})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={recipientFieldId}
            className={cn(
              "mb-1 block text-xs font-medium",
              isDark ? "text-slate-300" : "text-slate-700",
            )}
          >
            Recipients or Contact Group
          </label>
          <input
            id={recipientFieldId}
            type="text"
            value={recipientInput}
            onChange={(event) => setRecipientInput(event.target.value)}
            className={cn(
              "focus-visible:border-primary h-9 w-full rounded-lg border px-2.5 text-xs outline-none",
              isDark
                ? "border-slate-700 bg-slate-950 text-slate-100"
                : "border-slate-200 bg-slate-50 text-slate-900",
            )}
          />
        </div>

        <div className="md:col-span-2">
          <label
            htmlFor={messageFieldId}
            className={cn(
              "mb-1 block text-xs font-medium",
              isDark ? "text-slate-300" : "text-slate-700",
            )}
          >
            Message Content
          </label>
          <textarea
            id={messageFieldId}
            rows={4}
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
            className={cn(
              "focus-visible:border-primary w-full rounded-lg border p-2.5 text-xs leading-relaxed outline-none",
              isDark
                ? "border-slate-700 bg-slate-950 text-slate-100"
                : "border-slate-200 bg-slate-50 text-slate-900",
            )}
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div
              className={cn(
                "flex flex-wrap items-center gap-3 tabular-nums",
                isDark ? "text-slate-400" : "text-slate-500",
              )}
            >
              <span>
                Encoding:{" "}
                <strong className={isDark ? "text-slate-200" : "text-slate-800"}>
                  {isUnicode ? "Unicode (Nepali)" : "GSM-7"}
                </strong>
              </span>
              <span>
                Characters:{" "}
                <strong className={isDark ? "text-slate-200" : "text-slate-800"}>
                  {charCount}
                </strong>
              </span>
              <span>
                Segments:{" "}
                <strong className={isDark ? "text-slate-200" : "text-slate-800"}>{segments}</strong>
              </span>
            </div>

            <button
              type="submit"
              className="bg-primary-gradient hover:bg-primary-gradient-hover inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white transition-colors"
            >
              <Send className="size-3.5" aria-hidden="true" />
              Send Preview SMS
            </button>
          </div>
        </div>
      </form>
    </motion.section>
  );
}

export function ClientTemplatesView({
  searchQuery,
  isDark,
  onUseTemplate,
}: {
  searchQuery: string;
  isDark: boolean;
  onUseTemplate: (content: string) => void;
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const templates = CLIENT_TEMPLATES.filter(
    (template) =>
      !normalizedQuery ||
      template.name.toLowerCase().includes(normalizedQuery) ||
      template.category.toLowerCase().includes(normalizedQuery) ||
      template.content.toLowerCase().includes(normalizedQuery),
  );

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="SMS Templates"
      className={cn(
        "rounded-xl border p-4",
        isDark
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900",
      )}
    >
      <div className="mb-3 flex items-center gap-2.5">
        <span
          className={cn(
            "flex size-8 items-center justify-center rounded-full",
            isDark ? "bg-sky-500/15 text-sky-400" : "bg-sky-50 text-sky-600",
          )}
        >
          <FileText className="size-4" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-sm font-semibold">Saved SMS Templates</h3>
          <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
            Pre-approved transactional, OTP, and campaign templates ready to insert
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
        {templates.map((template, index) => (
          <motion.article
            key={template.id}
            custom={index}
            variants={ROW_VARIANTS}
            className={cn(
              "flex flex-col rounded-lg border p-3",
              isDark ? "border-slate-800 bg-slate-950/60" : "border-slate-200/80 bg-slate-50/70",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold">
                <HighlightMatch text={template.name} query={searchQuery} isDark={isDark} />
              </h4>
              <span
                className={cn(
                  "rounded-full px-2 py-0.5 text-[10px] font-medium",
                  template.status === "Approved"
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
            </div>

            <p
              className={cn(
                "mt-2 flex-1 text-[11.5px] leading-relaxed",
                isDark ? "text-slate-300" : "text-slate-600",
              )}
            >
              <HighlightMatch text={template.content} query={searchQuery} isDark={isDark} />
            </p>

            <div className="mt-3 flex items-center justify-between gap-2 text-[10.5px]">
              <span className={isDark ? "text-slate-400" : "text-slate-500"}>
                {template.category} · {template.characters} chars
              </span>
              <button
                type="button"
                onClick={() => onUseTemplate(template.content)}
                className={cn(
                  "font-semibold hover:underline",
                  isDark ? "text-[#4a94ec]" : "text-primary",
                )}
              >
                Use in Composer
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.section>
  );
}

export function ClientRoutesView({
  searchQuery,
  isDark,
  onShowToast,
}: {
  searchQuery: string;
  isDark: boolean;
  onShowToast: (message: string) => void;
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const routes = CLIENT_SENDER_IDS.filter(
    (sender) =>
      !normalizedQuery ||
      sender.senderId.toLowerCase().includes(normalizedQuery) ||
      sender.type.toLowerCase().includes(normalizedQuery),
  );

  return (
    <motion.section
      variants={CARD_VARIANTS}
      aria-label="Client Sender IDs and Routes"
      className={cn(
        "rounded-xl border p-4",
        isDark
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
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
            <IdCard className="size-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-sm font-semibold">Registered Sender IDs &amp; Routes</h3>
            <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
              Shared and dedicated sender IDs mapped to NTC &amp; Ncell telecom gateways
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onShowToast("Sender ID request form opens in the live portal")}
          className="bg-primary-gradient hover:bg-primary-gradient-hover inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-medium text-white"
        >
          <Plus className="size-3.5" aria-hidden="true" />
          Request Sender ID
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-xs">
          <caption className="sr-only">Registered client sender IDs and status</caption>
          <thead>
            <tr
              className={cn(
                "border-b",
                isDark
                  ? "border-slate-800 bg-slate-800/50 text-slate-400"
                  : "border-slate-200 bg-slate-50 text-slate-500",
              )}
            >
              <th scope="col" className="px-3 py-2 font-medium">
                Sender ID
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Type
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Carriers
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Status
              </th>
            </tr>
          </thead>
          <tbody className={cn("divide-y", isDark ? "divide-slate-800" : "divide-slate-100")}>
            {routes.map((sender) => (
              <tr
                key={sender.id}
                className={isDark ? "hover:bg-slate-800/40" : "hover:bg-slate-50"}
              >
                <td className="px-3 py-2.5 font-semibold">
                  <HighlightMatch text={sender.senderId} query={searchQuery} isDark={isDark} />
                </td>
                <td className="px-3 py-2.5">{sender.type}</td>
                <td className="px-3 py-2.5">{sender.carrierSupport}</td>
                <td className="px-3 py-2.5">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-medium",
                      sender.status === "Active"
                        ? isDark
                          ? "bg-emerald-500/20 text-emerald-300"
                          : "bg-emerald-50 text-emerald-700"
                        : isDark
                          ? "bg-amber-500/20 text-amber-300"
                          : "bg-amber-50 text-amber-700",
                    )}
                  >
                    {sender.status === "Active" ? (
                      <CheckCircle2 className="size-3" aria-hidden="true" />
                    ) : null}
                    {sender.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.section>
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
          ? "border-slate-800 bg-slate-900/90 text-slate-100"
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
            <p className={cn("text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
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

      <div className="mb-4 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {CLIENT_CONTACT_GROUPS.map((group) => (
          <div
            key={group.id}
            className={cn(
              "rounded-lg border p-2.5",
              isDark ? "border-slate-800 bg-slate-950/60" : "border-slate-200/80 bg-slate-50/70",
            )}
          >
            <p className="text-xs font-semibold">{group.name}</p>
            <p className={cn("mt-1 text-[11px]", isDark ? "text-slate-400" : "text-slate-500")}>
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
                  ? "border-slate-800 bg-slate-800/50 text-slate-400"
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
          <tbody className={cn("divide-y", isDark ? "divide-slate-800" : "divide-slate-100")}>
            {contacts.map((contact) => (
              <tr
                key={contact.id}
                className={isDark ? "hover:bg-slate-800/40" : "hover:bg-slate-50"}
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
