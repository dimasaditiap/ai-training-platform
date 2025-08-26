import React, { useState } from "react";

interface Tab {
  label: string;
  content: React.ReactNode;
}

interface NavTabsProps {
  tabs: Tab[];
}

const NavTabs: React.FC<NavTabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div role="tablist" className="tabs tabs-lifted">
      {tabs.map((tab, index) => (
        <React.Fragment key={index}>
          <input
            type="radio"
            name="tabs"
            id={`tab-${index}`}
            className={`tab ${
              activeTab === index
                ? "tab-active text-white [--tab-bg:#02542D] [--tab-border-color:#02542D]"
                : ""
            }`}
            aria-label={tab.label}
            checked={activeTab === index}
            onChange={() => setActiveTab(index)}
          />
          <div
            role="tabpanel"
            className={`tab-content py-6 ${
              activeTab === index ? "active" : ""
            }`}
          >
            {tab.content}
          </div>
        </React.Fragment>
      ))}
    </div>
  );
};

export default NavTabs;
