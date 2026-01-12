"use client";

import { useState } from "react";
import { usePDF } from "react-to-pdf";

import ResumeRenderer from "@/components/resume/ResumeRenderer";
import TemplateSwitcher from "@/components/ui/TemplateSwitcher";
import ResumeJsonImporter from "@/components/resume/ResumeJsonImporter";
import ResumeJsonPaste from "@/components/resume/ResumeJsonPaste";

export default function ResumePreviewPage() {
  const [theme, setTheme] = useState("editorial");
  const [resumeVariant, setResumeVariant] = useState<any | null>(null);

  const { toPDF, targetRef } = usePDF({
    filename: `Jeyesh_Vishnu_Resume_${theme}.pdf`,
    page: { format: "A4", margin: 20 },
  });

  return (
    <main className="max-w-4xl mx-auto space-y-6">
      {/* Controls */}
      <div className="flex items-center gap-4 flex-wrap no-print">
        <TemplateSwitcher value={theme} onChange={setTheme} />

        <ResumeJsonImporter onImport={setResumeVariant} />

        <ResumeJsonPaste onImport={setResumeVariant} />

        {resumeVariant && (
          <button
            onClick={() => setResumeVariant(null)}
            className="
              text-xs
              flex items-center gap-1
              rounded-full
              border border-green-200
              bg-green-50
              px-3 py-1
              text-green-700
              hover:bg-green-100
              transition
            "
            title="Click to revert to your main resume"
          >
            <span className="font-medium">
              Imported version active
            </span>
            <span className="opacity-70">×</span>
          </button>
        )}

        <button
          onClick={() => toPDF()}
          className="ml-auto text-sm border border-border rounded-lg px-4 py-2 hover:bg-gray-50 transition"
        >
          Download PDF
        </button>
      </div>

      {/* Resume Preview */}
      <div
        ref={targetRef}
        className={`resume ${theme} rounded-2xl border border-border bg-white p-12 shadow-sm`}
      >
        <ResumeRenderer data={resumeVariant} />
      </div>
    </main>
  );
}
