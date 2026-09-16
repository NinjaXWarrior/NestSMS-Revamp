import { notFound } from "next/navigation";
import { mdxComponents } from "@/components/docs/MdxComponentsFAQ";
import { getFaqDoc } from "@/lib/source";

interface FaqItemBodyProps {
  slug: string;
}

export default function FaqItemBody({ slug }: FaqItemBodyProps) {
  // Convert slug back to path segments
  const slugParts = slug.split("/");
  const doc = getFaqDoc(slugParts);

  if (!doc) {
    return notFound();
  }

  const Body = doc.body;
  return <Body components={mdxComponents} />;
}
