import { supabase } from "./supabaseClient";

export async function getExperience() {
  const { data, error } = await supabase
    .from("experience")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) throw error;
  return data;
}

export async function updateExperience(
  id: string,
  updates: Partial<{
    company: string;
    role: string;
    period: string;
    description: string;
  }>
) {
  const { error } = await supabase
    .from("experience")
    .update(updates)
    .eq("id", id);

  if (error) throw error;
}
