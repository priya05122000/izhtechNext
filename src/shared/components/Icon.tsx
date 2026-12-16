"use client";

import type { LucideProps } from "lucide-react";
import { DynamicIcon as LucideDynamicIcon, iconNames } from "lucide-react/dynamic";
import type { IconName } from "lucide-react/dynamic";

interface DynamicIconProps extends Omit<LucideProps, "ref"> {
  iconName?: string;
}

const ICON_SET = new Set<string>(iconNames);

/**
 * Admin stores names as PascalCase ("CodeXml"); lucide's dynamic loader
 * expects kebab-case ("code-xml"). Accept either form.
 */
function toLucideName(name: string): IconName | null {
  const trimmed = name.trim();
  const base = trimmed
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();

  const candidates = [
    trimmed.toLowerCase(),
    base,
    // e.g. "ArrowUp01" -> "arrow-up-0-1"
    base.replace(/([a-z])(\d)/g, "$1-$2").replace(/(\d)(\d)/g, "$1-$2"),
  ];

  for (const c of candidates) {
    if (ICON_SET.has(c)) return c as IconName;
  }
  return null;
}

export default function DynamicIcon({
  iconName,
  className,
  ...props
}: DynamicIconProps) {
  if (!iconName) return null;

  const name = toLucideName(iconName);

  if (!name) {
    console.warn(`Lucide icon "${iconName}" not found`);
    return null;
  }

  return (
    <LucideDynamicIcon
      {...props}
      name={name}
      className={className}
      fallback={() => <span className={className} />}
    />
  );
}
