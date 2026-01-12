import { supabase } from "./supabaseClient";

export async function getSkills() {
  const { data, error } = await supabase
    .from("skills")
    .select("*")
    .order("created_at", { ascending: true });

  if (error) throw error;
  return data;
}

export async function updateSkill(id: string, name: string) {
  const { error } = await supabase
    .from("skills")
    .update({ name })
    .eq("id", id);

  if (error) throw error;
}
