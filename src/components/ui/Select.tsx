"use client";

import * as React from "react";

type SelectOption = {
  value: string | number;
  label: string;
};

type SelectProps = {
  options: SelectOption[];
  value?: string | number;
  onChange: (value: string | number) => void;
  placeholder?: string;
  className?: string;
  "aria-label"?: string;
};

export function Select({
  options,
  value,
  onChange,
  placeholder = "Select...",
  className = "",
  "aria-label": ariaLabel,
}: SelectProps) {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedValue = e.target.value;
    const option = options.find((opt) => String(opt.value) === selectedValue);
    if (option) {
      onChange(option.value);
    } else if (selectedValue === "") {
      onChange("");
    }
  };

  const currentValue =
    value !== undefined ? String(value) : options[0]?.value ? String(options[0].value) : "";

  return (
    <select
      value={currentValue}
      onChange={handleChange}
      className={`rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-sm font-medium text-black dark:text-zinc-50 focus:outline-none focus:ring-2 focus:ring-zinc-950 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed dark:focus:ring-zinc-300 ${className}`}
      aria-label={ariaLabel}
    >
      {options.map((option) => (
        <option key={String(option.value)} value={String(option.value)}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
