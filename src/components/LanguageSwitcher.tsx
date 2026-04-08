"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Languages } from "lucide-react";

interface LanguageSwitcherProps {
  currentLang: "en" | "el";
  onLanguageChange: (lang: "en" | "el") => void;
}

const LanguageSwitcher = ({ currentLang, onLanguageChange }: LanguageSwitcherProps) => {
  return (
    <div className="fixed top-6 right-6 z-50">
      <Button
        variant="outline"
        size="sm"
        onClick={() => onLanguageChange(currentLang === "en" ? "el" : "en")}
        className="rounded-full bg-white/80 backdrop-blur-md border-slate-200 shadow-sm hover:bg-white transition-all gap-2"
      >
        <Languages className="w-4 h-4 text-indigo-600" />
        <span className="font-medium">
          {currentLang === "en" ? "Ελληνικά" : "English"}
        </span>
      </Button>
    </div>
  );
};

export default LanguageSwitcher;