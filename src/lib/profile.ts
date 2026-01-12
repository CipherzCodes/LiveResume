import { supabase } from "./supabaseClient";

export async function getProfile() {
  const { data, error } = await supabase
    .from("profile")
    .select("*")
    .single();

  if (error) throw error;
  return data;
}

export async function updateProfile(
  updates: Partial<{
    name: string;
    title: string;
    summary: string;
  }>
) {
  const { error } = await supabase
    .from("profile")
    .update(updates)
    .eq("id", (await getProfile()).id);

  if (error) throw error;
}
