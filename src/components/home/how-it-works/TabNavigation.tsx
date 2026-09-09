"use client";

import React from "react";
import Icon from "@/components/common/icon";
import { FlexRow, Text } from "@/components/common/layout";
import { tabs } from "@/constants/home";
import { cn } from "@/lib/utils";
import { TabNavigationProps } from "@/types/home";

export const TabNavigation = ({ activeTab, onTabChange }: TabNavigationProps) => {
  return (
    <FlexRow className="mx-auto mb-6 w-full max-w-full items-center justify-between gap-1 space-x-1.5 rounded-md bg-white/27 ring-black/5 backdrop-blur-md sm:w-fit sm:justify-center">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          aria-label={tab.label}
          aria-current={activeTab === tab.id ? "page" : undefined}
          className={cn(
            "flex items-center gap-2 rounded-lg px-3 py-2.5 transition-all duration-300 ease-in-out focus:outline-none sm:px-5",
            activeTab === tab.id ? "bg-white" : "text-slate-600",
          )}
        >
          <Icon name={tab.icon} aria-hidden="true" className="h-4 w-4" />

          <Text
            variant="paragraphSmall"
            weight="semibold"
            className={cn(activeTab === tab.id ? "" : "hidden sm:inline-block")}
          >
            {tab.label}
          </Text>
        </button>
      ))}
    </FlexRow>
  );
};

export default React.memo(TabNavigation);
