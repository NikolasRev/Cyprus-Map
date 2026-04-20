"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Map as MapIcon, ExternalLink, AlertCircle, Info } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import FinancialAssistance from "@/components/FinancialAssistance";

type Language = "en" | "el";

const translations = {
  en: {
    title: "Government Housing Scheme",
    description: "This interactive map identifies the eligible geographical areas and communities under the Housing Scheme for the Revitalization of Mountainous, Buffer Zone, and Disadvantaged Areas (6th Edition). Each pinpoint marks a location where applicants may be eligible for financial assistance.",
    disclaimerTitle: "Important Disclaimer",
    disclaimerText: "This map is an unofficial visual aid created for convenience. While every effort is made to keep it accurate, eligibility and boundaries are subject to change by the authorities. Users must double-check their specific plot and eligibility criteria on the official government website before making financial decisions.",
    sourceTitle: "Official Source & Guidelines",
    sourceText: "For official documents, income criteria, and application forms, visit the Ministry of Interior website:",
    sourceButton: "Visit Ministry of Interior Website",
    aidTitle: "Financial Assistance Amounts",
    aidSubTitle: "Grants are based on the area category and household size.",
    disabilityBonus: "Additional allowance for Persons with Disabilities",
    disabilityAmount: "+ €10,000",
    categories: {
      b1: {
        title: "Category B1",
        subtitle: "Disadvantaged Areas",
        color: "bg-orange-500",
        lightColor: "bg-orange-50",
        textColor: "text-orange-700",
        amounts: {
          single: "€20,000",
          couple: "€30,000",
          youngCouple: "€45,000",
          family: "€35,000",
          youngFamily: "€50,000",
          family5: "€55,000",
          family7: "€60,000",
        }
      },
      b2: {
        title: "Category B2",
        subtitle: "Mountainous & Remote Areas",
        color: "bg-purple-500",
        lightColor: "bg-purple-50",
        textColor: "text-purple-700",
        amounts: {
          single: "€25,000",
          couple: "€35,000",
          youngCouple: "€50,000",
          family: "€40,000",
          youngFamily: "€55,000",
          family5: "€60,000",
          family7: "€65,000",
        }
      },
      b3: {
        title: "Category B3",
        subtitle: "Very Mountainous Areas",
        color: "bg-amber-400",
        lightColor: "bg-amber-50",
        textColor: "text-amber-700",
        amounts: {
          single: "€35,000",
          couple: "€45,000",
          youngCouple: "€60,000",
          family: "€50,000",
          youngFamily: "€65,000",
          family5: "€70,000",
          family7: "€75,000",
        }
      }
    },
    householdTypes: {
      single: "Single Person",
      couple: "Couple",
      youngCouple: "Young Couple (At least one member under 41)",
      family: "Family with Children (Incl. Single-parent)",
      youngFamily: "Young Family with Children (At least one member under 41)",
      family5: "Family of 6 (Incl. Single-parent)",
      family7: "Family of 7+ (Incl. Single-parent)",
    }
  },
  el: {
    title: "Στεγαστικό Σχέδιο Κυβέρνησης",
    description: "Αυτός ο διαδραστικός χάρτης προσδιορίζει τις επιλέξιμες γεωγραφικές περιοχές και κοινότητες στο πλαίσιο του Στεγαστικού Σχεδίου Αναζωογόνησης Ορεινών, Ακριτικών και Μειονεκτικών Περιοχών (6η Έκδοση). Κάθε σημείο σηματοδοτεί μια τοποθεσία όπου οι αιτούντες ενδέχεται να δικαιούνται οικονομική βοήθεια.",
    disclaimerTitle: "Σημαντική Αποποίηση Ευθύνης",
    disclaimerText: "Αυτός ο χάρτης είναι ένα ανεπίσημο οπτικό βοήθημα που δημιουργήθηκε για ευκολία. Παρόλο που καταβάλλεται κάθε προσπάθεια για την ακρίβεια, η επιλεξιμότητα και τα όρια υπόκεινται σε αλλαγές από τις αρχές. Οι χρήστες πρέπει να ελέγχουν ξανά το συγκεκριμένο τεμάχιο και τα κριτήρια επιλεξιμότητάς τους στην επίσημη κυβερνητική ιστοσελίδα πριν λάβουν οικονομικές αποφάσεις.",
    sourceTitle: "Επίσημη Πηγή & Οδηγίες",
    sourceText: "Για επίσημα έγγραφα, εισοδηματικά κριτήρια και έντυπα αίτησης, επισκεφθείτε την ιστοσελίδα του Υπουργείου Εσωτερρων:",
    sourceButton: "Επισκεφθείτε την Ιστοσελίδα του Υπουργείου Εσωτερικών",
    aidTitle: "Ποσά Οικονομικής Βοήθειας",
    aidSubTitle: "Οι χορηγίες βασίζονται στην κατηγορία της περιοχής και το μέγεθος του νοικοκυριού.",
    disabilityBonus: "Πρόσθετη βοήθεια για Άτομα με Αναπηρία",
    disabilityAmount: "+ €10,000",
    categories: {
      b1: {
        title: "Κατηγορία Β1",
        subtitle: "Μειονεκτικές Περιοχές",
        color: "bg-orange-500",
        lightColor: "bg-orange-50",
        textColor: "text-orange-700",
        amounts: {
          single: "€20,000",
          couple: "€30,000",
          youngCouple: "€45,000",
          family: "€35,000",
          youngFamily: "€50,000",
          family5: "€55,000",
          family7: "€60,000",
        }
      },
      b2: {
        title: "Κατηγορία Β2",
        subtitle: "Ορεινές και Απομακρυσμένες Περιοχές",
        color: "bg-purple-500",
        lightColor: "bg-purple-50",
        textColor: "text-purple-700",
        amounts: {
          single: "€25,000",
          couple: "€35,000",
          youngCouple: "€50,000",
          family: "€40,000",
          youngFamily: "€55,000",
          family5: "€60,000",
          family7: "€65,000",
        }
      },
      b3: {
        title: "Κατηγορία Β3",
        subtitle: "Εξόχως Ορεινές Περιοχές",
        color: "bg-amber-400",
        lightColor: "bg-amber-50",
        textColor: "text-amber-700",
        amounts: {
          single: "€35,000",
          couple: "€45,000",
          youngCouple: "€60,000",
          family: "€50,000",
          youngFamily: "€65,000",
          family5: "€70,000",
          family7: "€75,000",
        }
      }
    },
    householdTypes: {
      single: "Μονήρες Άτομο",
      couple: "Ζεύγος",
      youngCouple: "Νεαρό Ζεύγος (τουλάχιστον ένα μέλος κάτω των 41)",
      family: "Οικογένεια με Τέκνα (Περιλαμβ. Μονογονεϊκής)",
      youngFamily: "Νεαρή Οικ. με Τέκνα (τουλάχιστον ένα μέλος κάτω των 41)",
      family5: "Οικογένεια 6 ατόμων (Περιλαμβ. Μονογονεϊκής)",
      family7: "Οικογένεια 7+ ατόμων (Περιλαμβ. Μονογονεϊκής)",
    }
  }
};

const Index = () => {
  const [lang, setLang] = useState<Language>("en");
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      <LanguageSwitcher currentLang={lang} onLanguageChange={setLang} />

      <div className="fixed -top-24 -left-24 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse pointer-events-none" />
      <div className="fixed top-1/2 -right-32 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700 pointer-events-none" />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex flex-col items-center text-center space-y-4 mb-2">
            <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 mb-2">
              <MapIcon className="w-8 h-8" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-indigo-950 sm:text-5xl">
              {t.title}
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl">
              {t.description}
            </p>
          </div>

          <Card className="w-full overflow-hidden rounded-[2rem] border-none shadow-2xl bg-white p-2">
            <div className="relative aspect-video w-full min-h-[500px] lg:min-h-[600px] rounded-[1.5rem] overflow-hidden bg-slate-50">
              <iframe
                src="https://www.google.com/maps/d/embed?mid=1YcEH0ADuDGgcGr6uqboBwocV8M_AtFc&ehbc=2E312F&noprof=1"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                title="Google My Maps Embed"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
              />
            </div>
          </Card>

          <FinancialAssistance t={t as any} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            <div className="space-y-4 p-6 rounded-3xl bg-red-50/50 border border-red-100 backdrop-blur-sm">
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle className="w-5 h-5" />
                <h2 className="font-bold uppercase tracking-wider text-sm">{t.disclaimerTitle}</h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed italic font-medium">
                {t.disclaimerText}
              </p>
            </div>

            <div className="space-y-4 p-6 rounded-3xl bg-indigo-50/50 border border-indigo-100 backdrop-blur-sm">
              <div className="flex items-center gap-3 text-indigo-700">
                <Info className="w-5 h-5" />
                <h2 className="font-bold uppercase tracking-wider text-sm">{t.sourceTitle}</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                {t.sourceText}
              </p>
              <a 
                href="https://www.gov.cy/moi/documents/nea-eniaia-stegastiki-politiki/stegastiko-schedio-anazoogonisis-oreinon-akritikon-kai-meionektikon-periochon/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium text-sm transition-colors group"
              >
                {t.sourceButton}
                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;