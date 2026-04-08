"use client";

import React from "react";
import { Card } from "@/components/ui/card";
import { Map as MapIcon, ExternalLink, AlertCircle, Info, Mail } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden">
      {/* Decorative background elements */}
      <div className="fixed -top-24 -left-24 w-96 h-96 bg-indigo-50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-pulse pointer-events-none" />
      <div className="fixed top-1/2 -right-32 w-80 h-80 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700 pointer-events-none" />

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 lg:p-12">
        <div className="w-full max-w-6xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="flex flex-col items-center text-center space-y-4 mb-2">
            <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600 mb-2">
              <MapIcon className="w-8 h-8" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-indigo-950 sm:text-5xl">
              Government Housing Scheme
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl">
              This interactive map identifies the eligible geographical areas and communities under the Housing Scheme for the Revitalization of Mountainous, Buffer Zone, and Disadvantaged Areas (6th Edition). Each pinpoint marks a location where applicants may be eligible for financial assistance.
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
              />
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            {/* Disclaimer Section */}
            <div className="space-y-4 p-6 rounded-3xl bg-red-50/50 border border-red-100 backdrop-blur-sm">
              <div className="flex items-center gap-3 text-red-600">
                <AlertCircle className="w-5 h-5" />
                <h2 className="font-bold uppercase tracking-wider text-sm">Important Disclaimer</h2>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed italic font-medium">
                This map is an unofficial visual aid created for convenience. While every effort is made to keep it accurate, eligibility and boundaries are subject to change by the authorities. Users must double-check their specific plot and eligibility criteria on the official government website before making financial decisions.
              </p>
            </div>

            {/* Official Source Section */}
            <div className="space-y-4 p-6 rounded-3xl bg-indigo-50/50 border border-indigo-100 backdrop-blur-sm">
              <div className="flex items-center gap-3 text-indigo-700">
                <Info className="w-5 h-5" />
                <h2 className="font-bold uppercase tracking-wider text-sm">Official Source & Guidelines</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                For official documents, income criteria, and application forms, visit the Ministry of Interior website:
              </p>
              <a 
                href="https://www.gov.cy/moi/documents/nea-eniaia-stegastiki-politiki/stegastiko-schedio-anazoogonisis-oreinon-akritikon-kai-meionektikon-periochon/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-800 font-medium text-sm transition-colors group"
              >
                Visit Ministry of Interior Website
                <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          <div className="flex justify-center pt-4">
            <a 
              href="mailto:support@example.com" 
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-all text-sm font-medium"
            >
              <Mail className="w-4 h-4" />
              In case you found a mistake please contact me
            </a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;