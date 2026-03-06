"use client";
import { useState } from "react";

type MultiSelectOption = {
  value: string;
  label: string;
  icon: string;
};

type MultiSelectButtonsProps = {
  options: MultiSelectOption[];
  name: string;
};

export const MultiSelectButtons = ({
  options,
  name,
}: MultiSelectButtonsProps) => {
  const [selectedChoices, setSelectedChoices] = useState<string[]>([]);
  const toggleChoice = (value: string) => {
    setSelectedChoices((prevChoices) =>
      prevChoices.includes(value)
        ? prevChoices.filter((choice) => choice !== value)
        : [...prevChoices, value],
    );
  };

  return (
    <div className="grid grid-cols-2 gap-3 mb-3">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => toggleChoice(option.value)}
          className={`flex items-center gap-2 p-3 text-sm rounded-lg border ${
            selectedChoices.includes(option.value)
              ? "border-primary/40 bg-primary/10 text-primary font-medium" // Selected style
              : "border-slate-200 dark:border-navy-border bg-white dark:bg-navy-muted text-slate-600 dark:text-slate-300" // Unselected style
          }`}
        >
          <span className="material-symbols-outlined text-lg">
            {option.icon}
          </span>
          {option.label}
        </button>
      ))}
      <input
        type="hidden"
        name={name}
        value={JSON.stringify(selectedChoices)}
      />
    </div>
  );
};
