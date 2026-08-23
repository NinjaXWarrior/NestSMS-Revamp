// app/sms-calculator/SidebarMenu.tsx
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import contentData from "@/constants/sms-calculator-content.json";

export default function SidebarMenu() {
  return (
    <div className="lg:col-span-4">
      <div className="sticky top-24 rounded-2xl border border-slate-100 bg-slate-50/50 p-6">
        <Text
          variant="labelLarge"
          weight="bold"
          className="mb-4 tracking-wider text-slate-900 uppercase"
        >
          Share or transfer file
        </Text>
        <ul className="flex flex-col gap-3">
          {contentData.sidebarLinks.map((link, i) => (
            <li key={i}>
              <a
                href="#"
                className="group flex items-center gap-2 text-slate-600 transition-colors hover:text-blue-600"
              >
                <Icon
                  name="lucide:chevron-right"
                  className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100"
                />
                <Text variant="paragraphSmall" className="inherit">
                  {link}
                </Text>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
