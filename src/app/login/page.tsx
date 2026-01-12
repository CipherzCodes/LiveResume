"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const handleLogin = async () => {
    console.log("LOGIN CLICKED");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      console.error("LOGIN ERROR:", error);
      setError(error.message);
      return;
    }

    console.log("LOGIN SUCCESS:", data);
    router.push("/edit");
  };

  return (
    <div className="max-w-sm mx-auto mt-32 space-y-6">
      <h1 className="text-2xl font-semibold">Editor Login</h1>

      <input
        className="w-full border border-border px-3 py-2"
        placeholder="Email"
        value={email}                     // ✅ controlled
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        className="w-full border border-border px-3 py-2"
        placeholder="Password"
        value={password}                  // ✅ controlled
        onChange={(e) => setPassword(e.target.value)}
      />

      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}

      <button
        type="button"
        onClick={handleLogin}
        className="w-full bg-black text-white py-2"
      >
        Sign in
      </button>
    </div>
  );
}
