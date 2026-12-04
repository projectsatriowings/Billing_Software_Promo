"use client";

import { FEATURES, type FeatureCategory } from "./data";
import { ThemedIcon } from "./ThemedIcon";

const CATEGORY_GROUPS: {
  id: Exclude<FeatureCategory, "all">;
  title: string;
}[] = [
  { id: "billing", title: "Billing & Payments" },
  { id: "inventory", title: "Inventory & Textile" },
  { id: "gst", title: "GST, Shifts & Access" },
];

interface FeatureDirectoryProps {
  activeCategory: FeatureCategory;
  selectedFeatureTitle: string | null;
  onSelectFeature: (title: string | null) => void;
}

export function FeatureDirectory({
  activeCategory,
  selectedFeatureTitle,
  onSelectFeature,
}: FeatureDirectoryProps) {
  const visibleGroups =
    activeCategory === "all"
      ? CATEGORY_GROUPS
      : CATEGORY_GROUPS.filter((g) => g.id === activeCategory);

  return (
    <div className="mt-12 space-y-10">
      {visibleGroups.map((group) => {
        const items = FEATURES.filter((f) => f.category === group.id);
        return (
          <div key={group.id}>
            <div className="flex items-center justify-between pb-3 border-b border-[#CC8BA6]/70">
              <h3 className="text-[15px] font-extrabold uppercase tracking-wider text-[#723351]">
                {group.title}
              </h3>
              <span className="text-[12px] font-semibold text-[#904C6B]">
                {items.length} capabilities
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {items.map((feat) => {
                const isSelected = selectedFeatureTitle === feat.title;
                return (
                  <div
                    key={feat.title}
                    onClick={() => onSelectFeature(isSelected ? null : feat.title)}
                    className={`group flex items-start gap-4 py-5 border-b transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#904C6B] bg-[#F9EEF3]/75 px-3 -mx-3 rounded-lg"
                        : "border-[#E9B1C8]/75 hover:bg-[#FDF8FA]/70"
                    }`}
                  >
                    <div className="pt-0.5 text-[#904C6B] shrink-0">
                      <ThemedIcon name={feat.icon} className="w-5 h-5" />
                    </div>
                    <div className="space-y-1 min-w-0">
                      <h4 className="text-[16px] font-bold text-[#371024] group-hover:text-[#723351] transition-colors">
                        {feat.title}
                      </h4>
                      <p className="text-[13.5px] text-[#551F3A]/85 leading-[1.65]">{feat.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
