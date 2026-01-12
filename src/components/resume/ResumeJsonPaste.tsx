"use client";

import { useState } from "react";

const PROMPT = `
You are a professional resume optimization engine.

TASK:
- Take my master resume JSON
- Optionally take a job description
- Generate a tailored resume JSON
- Optimize for relevance and ATS compatibility
- DO NOT invent experience
- DO NOT exaggerate
- ONLY rephrase, prioritize, and select content

OUTPUT RULES:
- Output MUST be valid JSON
- Output MUST match the schema exactly
- Do NOT include explanations or markdown

JSON SCHEMA:
{
  "meta": {
    "version": "1.0",
    "generated_for_job": "",
    "generated_at": "",
    "notes": ""
  },
  "profile": {
    "name": "",
    "title": "",
    "summary": ""
  },
  "experience": [
    {
      "company": "",
      "role": "",
      "period": "",
      "description": "",
      "highlights": []
    }
  ],
  "skills": {
    "primary": [],
    "secondary": [],
    "tools": []
  }
}
`.trim();

export default function ResumeJsonPaste({
  onImport,
}: {
  onImport: (data: any) => void;
}) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setText("");
    setError(null);
  };

  const handleLoad = () => {
    try {
      const json = JSON.parse(text);

      if (!json.profile || !json.experience || !json.skills) {
        throw new Error("Missing required resume fields");
      }

      onImport(json);
      close();
    } catch (err: any) {
      setError(err.message || "Invalid JSON");
    }
  };

  return (
    <>
      {/* Trigger */}
      <button
        onClick={() => setOpen(true)}
        className="text-sm text-muted underline no-print"
      >
        Paste JSON
      </button>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 no-print">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/30 backdrop-blur-sm"
            onClick={close}
          />

          {/* Dialog */}
          <div className="
            relative
            mx-auto
            mt-16
            w-[90vw]
            max-w-5xl
            h-[80vh]
            rounded-2xl
            bg-white
            border border-border
            shadow-xl
            flex
            flex-col
          ">
            {/* Header */}
            <div className="px-6 py-4 border-b border-border flex justify-between items-center">
              <h3 className="text-sm font-medium">
                Paste Resume JSON
              </h3>

              <button
                onClick={close}
                className="text-sm text-muted hover:text-text"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 grid grid-cols-2 gap-6 p-6 overflow-hidden">
              {/* Prompt */}
              <div className="flex flex-col overflow-hidden">
                <p className="text-xs font-medium mb-2">
                  LLM Prompt
                </p>

                <pre className="
                  flex-1
                  text-[11px]
                  text-muted
                  bg-gray-50
                  border border-border
                  rounded-lg
                  p-4
                  overflow-auto
                ">
{PROMPT}
                </pre>
              </div>

              {/* JSON Input */}
              <div className="flex flex-col overflow-hidden">
                <p className="text-xs font-medium mb-2">
                  Resume JSON
                </p>

                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste resume JSON here…"
                  className="
                    flex-1
                    text-xs
                    font-mono
                    border border-border
                    rounded-lg
                    p-4
                    resize-none
                    focus:outline-none
                    focus:border-black
                  "
                />

                {error && (
                  <p className="text-xs text-red-600 mt-2">
                    {error}
                  </p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-border flex justify-end gap-3">
              <button
                onClick={close}
                className="text-sm text-muted"
              >
                Cancel
              </button>

              <button
                onClick={handleLoad}
                className="
                  text-sm
                  border border-border
                  rounded-lg
                  px-4 py-2
                  hover:bg-gray-50
                "
              >
                Load Version
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
