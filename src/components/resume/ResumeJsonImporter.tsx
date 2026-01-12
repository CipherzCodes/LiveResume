"use client";

import { useRef, useState } from "react";

export default function ResumeJsonImporter({
  onImport,
}: {
  onImport: (data: any) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  const resetInput = () => {
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const handleFile = async (file: File) => {
    try {
      const text = await file.text();
      const json = JSON.parse(text);

      // Minimal schema validation
      if (!json.profile || !json.experience || !json.skills) {
        throw new Error("Missing required resume fields");
      }

      onImport(json);
      setError(null);
    } catch (err: any) {
      console.error("❌ JSON IMPORT ERROR:", err);
      setError(err.message || "Invalid resume JSON file");
    } finally {
      // 🔑 CRITICAL: allow same file to be re-imported
      resetInput();
    }
  };

  return (
    <div className="no-print space-y-1">
      <label className="text-sm text-muted cursor-pointer underline">
        Import Resume JSON
        <input
          ref={inputRef}
          type="file"
          accept=".json"
          className="hidden"
          onChange={(e) =>
            e.target.files && handleFile(e.target.files[0])
          }
        />
      </label>

      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}
