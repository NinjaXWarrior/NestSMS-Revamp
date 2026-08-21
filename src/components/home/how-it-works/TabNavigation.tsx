"use client";

import React from "react";
import Icon from "@/components/common/icon";
import { FlexRow, Text } from "@/components/common/layout";
import { tabs } from "@/constants/home";
import { cn } from "@/lib/utils";
import { TabNavigationProps } from "@/types/home";

export const TabNavigation = ({
  activeTab,
  onTabChange,
}: TabNavigationProps) => {
  return (
    <FlexRow className="mx-auto mb-6 w-fit max-w-full flex-wrap items-center justify-center gap-1 space-x-1.5 rounded-md bg-white/27 ring-black/5 backdrop-blur-md">
      {tabs.map(tab => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={cn(
            "flex items-center gap-2 rounded-lg px-5 py-2.5 transition-all duration-300 ease-in-out focus:outline-none",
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
    </FlexRow>
  );
};

export default React.memo(TabNavigation);
