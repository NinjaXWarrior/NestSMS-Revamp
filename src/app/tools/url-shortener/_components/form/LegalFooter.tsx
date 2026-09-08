import * as React from "react";
import Link from "next/link";
import { Text } from "@/components/common/layout";
import shortenerData from "../../url-shortener.json";

export default function LegalFooter() {
  return (
    <div className="mt-4 text-center">
      <Text variant="labelSmall" className="text-slate-500">
        {shortenerData.form.termsText}
        {shortenerData.form.legalLinks.map((link, idx) => (
          <React.Fragment key={link.label}>
            <Link
              href={link.href}
              className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-slate-900 hover:decoration-slate-500"
            >
              {link.label}
            </Link>
            {idx < shortenerData.form.legalLinks.length - 2 && ", "}
            {idx === shortenerData.form.legalLinks.length - 2 && " and "}
          </React.Fragment>
        ))}
      </Text>
    </div>
  );
}
