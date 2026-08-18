"use client";

import React from "react";
import Icon from "@/components/common/icon";
import { Text } from "@/components/common/layout";
import { cn } from "@/lib/utils";
import { WorkflowTab } from "./types";

interface TabNavigationProps {
  activeTab: WorkflowTab;
  onTabChange: (tab: WorkflowTab) => void;
}

const TabNavigation = ({ activeTab, onTabChange }: TabNavigationProps) => {
  const tabs: { id: WorkflowTab; label: string; icon: string }[] = [
    { id: "upload", label: "Upload Contacts", icon: "lucide:search" },
    { id: "compose", label: "Compose Message", icon: "lucide:file-text" },
    {
      id: "sent",
      label: "Send bulk SMS",
      icon: "material-symbols:sms-outline-rounded",
    },
  ];

  return (
    <div className="mx-auto mb-6 flex w-fit max-w-full flex-wrap items-center justify-center gap-1 rounded-md bg-white/27 p-1.5 ring-black/5 backdrop-blur-md">
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "flex items-center gap-2 rounded-lg px-5 py-2.5 transition-all duration-200 focus:outline-none",
            activeTab === tab.id
              ? "bg-white"
              : "text-slate-600 hover:text-slate-900"
          )}
        >
          <Icon name={tab.icon} className="h-4 w-4" />
          <Text variant="paragraphSmall" weight="semibold" className="inherit">
            {tab.label}
          </Text>
        </button>
      ))}
    </div>
  );
};

export default React.memo(TabNavigation);
