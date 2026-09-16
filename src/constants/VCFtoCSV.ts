import { FaqItem } from "@/types/FAQ";

export const VCF_TO_CSV_FAQ: FaqItem[] = [
  {
    id: "item-1",
    question: "How do I convert a .vcf file to a CSV online?",
    answer: `
      <p>
        Drag and drop your .vcf file into the upload box above.
        Our tool instantly extracts all names, phone numbers, and contact details from the vCard and generates a clean CSV file ready for download.
      </p>
    `,
  },
  {
    id: "item-2",
    question: "Is there any limit on converted file size?",
    answer: `
      <p>
        No, because file parsing takes place locally inside your browser, there are no server upload caps or file size restrictions preventing you from converting large contact files.
      </p>
    `,
  },
  {
    id: "item-3",
    question: "Does Nest SMS store my uploaded contacts?",
    answer: `
      <p>
        No, Nest SMS never sees, collects, logs, or saves any contact information or files processed through this local browser-based conversion utility.
      </p>
    `,
  },
  {
    id: "item-4",
    question: "What should I do if non-English characters display incorrectly when opened in Excel?",
    answer: `
      <p>
        The CSV uses standard UTF-8 encoding.
        In Excel, import the file via <strong>Data &gt; From Text/CSV</strong> and select <strong>UTF-8</strong> encoding to display special characters correctly.
      </p>
    `,
  },
  {
    id: "item-5",
    question: "Is this conversion tool fully compatible with contact files downloaded from Google Contacts?",
    answer: `
      <p>
        Yes, VSF files exported from Google Contacts are fully supported, and the converter reads the contact fields and converts them into clear CSV spreadsheet columns automatically.
      </p>
    `,
  },
  {
    id: "item-6",
    question: "Is it possible to reverse the process and convert a CSV spreadsheet back into a VCF file later?",
    answer: `
      <p>
        This converter is built specifically for VCF to CSV conversion.
        However, you can easily use standard contact management tools to export CSV lists back to vCard files.
      </p>
    `,
  },
];
