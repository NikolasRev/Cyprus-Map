"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, User, Wallet, Accessibility, Sparkles, Baby } from "lucide-react";

interface CategoryData {
  title: string;
  subtitle: string;
  color: string;
  lightColor: string;
  textColor: string;
  amounts: {
    single: string;
    couple: string;
    youngCouple: string;
    family: string;
    youngFamily: string;
    family5: string;
    family7: string;
  };
}

interface FinancialAssistanceProps {
  t: {
    aidTitle: string;
    aidSubTitle: string;
    disabilityBonus: string;
    disabilityAmount: string;
    categories: {
      b1: CategoryData;
      b2: CategoryData;
      b3: CategoryData;
    };
    householdTypes: {
      single: string;
      couple: string;
      youngCouple: string;
      family: string;
      youngFamily: string;
      family5: string;
      family7: string;
    };
  };
}

const FinancialAssistance: React.FC<FinancialAssistanceProps> = ({ t }) => {
  const categories = [t.categories.b1, t.categories.b2, t.categories.b3];

  return (
    <section className="w-full space-y-8 py-4">
      <div className="text-center space-y-3">
        <h2 className="text-3xl font-bold tracking-tight text-indigo-950 sm:text-4xl">
          {t.aidTitle}
        </h2>
        <p className="text-slate-500 max-w-2xl mx-auto">
          {t.aidSubTitle}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category, idx) => (
          <Card 
            key={idx} 
            className="overflow-hidden border-none shadow-xl bg-white transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 group flex flex-col"
          >
            <div className={`h-3 ${category.color} w-full`} />
            <CardHeader className="space-y-1 pb-4">
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {category.title}
                  </CardTitle>
                  <p className="text-sm font-medium text-slate-500 mt-1">
                    {category.subtitle}
                  </p>
                </div>
                <div className={`p-2 rounded-xl ${category.lightColor} ${category.textColor}`}>
                  <Wallet className="w-5 h-5" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 flex-grow">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 transition-colors group-hover:bg-indigo-50/30">
                  <div className="flex items-center gap-2.5">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-600">{t.householdTypes.single}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{category.amounts.single}</span>
                </div>
                
                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 transition-colors group-hover:bg-indigo-50/30">
                  <div className="flex items-center gap-2.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-600">{t.householdTypes.couple}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{category.amounts.couple}</span>
                </div>

                <div className={`flex items-center justify-between p-2.5 rounded-xl ${category.lightColor} border border-indigo-100 shadow-sm transition-all group-hover:scale-[1.01]`}>
                  <div className="flex items-center gap-2.5">
                    <Sparkles className={`w-3.5 h-3.5 ${category.textColor}`} />
                    <span className={`text-xs font-bold ${category.textColor}`}>{t.householdTypes.youngCouple}</span>
                  </div>
                  <span className={`text-sm font-black ${category.textColor}`}>{category.amounts.youngCouple}</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 transition-colors group-hover:bg-indigo-50/30">
                  <div className="flex items-center gap-2.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-600">{t.householdTypes.family}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{category.amounts.family}</span>
                </div>

                <div className={`flex items-center justify-between p-2.5 rounded-xl ${category.lightColor} border border-indigo-100 shadow-sm transition-all group-hover:scale-[1.01]`}>
                  <div className="flex items-center gap-2.5">
                    <Baby className={`w-3.5 h-3.5 ${category.textColor}`} />
                    <span className={`text-xs font-bold ${category.textColor}`}>{t.householdTypes.youngFamily}</span>
                  </div>
                  <span className={`text-sm font-black ${category.textColor}`}>{category.amounts.youngFamily}</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 transition-colors group-hover:bg-indigo-50/30">
                  <div className="flex items-center gap-2.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-600">{t.householdTypes.family5}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{category.amounts.family5}</span>
                </div>

                <div className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 transition-colors group-hover:bg-indigo-50/30">
                  <div className="flex items-center gap-2.5">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-xs font-medium text-slate-600">{t.householdTypes.family7}</span>
                  </div>
                  <span className="text-sm font-bold text-slate-900">{category.amounts.family7}</span>
                </div>
              </div>

              <div className={`mt-3 p-3 rounded-xl ${category.lightColor} border border-dashed border-slate-200 flex items-center justify-between gap-3 transition-colors group-hover:border-indigo-200`}>
                <div className="flex items-center gap-2.5">
                  <div className={`p-1.5 rounded-lg bg-white ${category.textColor} shadow-sm`}>
                    <Accessibility className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-[10px] font-semibold leading-tight text-slate-700 max-w-[120px]">
                    {t.disabilityBonus}
                  </span>
                </div>
                <span className={`text-xs font-bold whitespace-nowrap ${category.textColor}`}>
                  {t.disabilityAmount}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default FinancialAssistance;