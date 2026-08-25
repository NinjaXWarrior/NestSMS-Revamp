// app/sms-calculator/SidebarMenu.tsx
import { Text } from "@/components/common/layout";
import contentData from "@/constants/sms-calculator-content.json";

export default function SidebarMenu() {
  return (
    <div className="relative lg:col-span-4">
      <div className="relative sticky top-24 px-6">
        <div className="absolute top-0 bottom-0 left-0 h-full w-1 rounded-full bg-gray-100">
          <div className="h-10 w-full rounded-full bg-blue-500"></div>
          {/* it contains a scroll tracker tracking actice section and highlight the active section in the sidebar menu. a bar which slides to menue based on active section */}
        </div>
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
