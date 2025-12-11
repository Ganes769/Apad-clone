"use client";
import React, { useState, useEffect } from "react";

export interface Tab {
  id: string;
  label: string;
  content?: React.ReactNode;
}

interface DynamicTabsProps {
  tabs: Tab[];
  defaultTab?: string;
}

const DynamicTabs = ({ tabs, defaultTab }: DynamicTabsProps) => {
  const [activeTab, setActiveTab] = useState<string>(
    defaultTab || tabs[0]?.id || ""
  );

  return (
    <div className="bg-white mt-4">
      {/* Tab Navigation */}
      <div className="flex border-b border-black relative">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              px-6 py-3 text-[18px]   transition-all duration-200
              relative focus:outline-none
              ${
                activeTab === tab.id
                  ? "text-black font-semibold  transition-all duration-200 border-t border-l border-r border-black bg-white -mb-[1px]"
                  : "text-black hover:text-gray-700 text-[18px] font-medium"
              }
            `}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tabs.find((tab) => tab.id === activeTab)?.content || null}
    </div>
  );
};

export default DynamicTabs;
