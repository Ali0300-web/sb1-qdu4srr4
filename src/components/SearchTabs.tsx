import React from 'react';
import { Plane, Train, Building2, Car } from 'lucide-react';
import { cn } from '../lib/utils';

type Tab = {
  id: string;
  label: string;
  icon: React.ElementType;
};

const tabs: Tab[] = [
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'trains', label: 'Trains', icon: Train },
  { id: 'hotels', label: 'Hotels', icon: Building2 },
  { id: 'cabs', label: 'Cabs', icon: Car },
];

export function SearchTabs({ activeTab, onTabChange }: { 
  activeTab: string;
  onTabChange: (id: string) => void;
}) {
  return (
    <div className="flex space-x-1 rounded-xl bg-gray-100/90 p-1">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={cn(
              "flex items-center space-x-2 rounded-lg px-3 py-2 text-sm font-medium transition-all",
              activeTab === tab.id
                ? "bg-white text-gray-900 shadow"
                : "text-gray-600 hover:bg-white/50 hover:text-gray-900"
            )}
          >
            <Icon className="h-4 w-4" />
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}