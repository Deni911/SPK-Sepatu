import { supabase } from "./supabaseConfig.js";

// ========== KRITERIA FUNCTIONS ==========

export async function getKriteria() {
  const { data, error } = await supabase.from("kriteria").select("*");

  if (error) {
    console.error("Error fetching kriteria:", error);
    throw error;
  }

  return data;
}

export async function tambahKriteria(nama, tipe, bobot) {
  const { data, error } = await supabase
    .from("kriteria")
    .insert([
      {
        nama_kriteria: nama,
        tipe: tipe,
        bobot: bobot,
      },
    ])
    .select();

  if (error) {
    console.error("Error adding kriteria:", error);
    throw error;
  }

  return data;
}

export async function editKriteria(id, nama, tipe, bobot) {
  const { data, error } = await supabase
    .from("kriteria")
    .update({
      nama_kriteria: nama,
      tipe: tipe,
      bobot: bobot,
    })
    .eq("id", id)
    .select();

  if (error) {
    console.error("Error updating kriteria:", error);
    throw error;
  }

  return data;
}

export async function hapusKriteria(id) {
  const { data, error } = await supabase.from("kriteria").delete().eq("id", id);

  if (error) {
    console.error("Error deleting kriteria:", error);
    throw error;
  }

  return data;
}

// ========== ALTERNATIF FUNCTIONS ==========

export async function getAlternatif() {
  const { data, error } = await supabase.from("alternatif").select("*");

  if (error) {
    console.error("Error fetching alternatif:", error);
    throw error;
  }

  return data;
}

export async function tambahAlternatif(nama) {
  const { data, error } = await supabase
    .from("alternatif")
    .insert([
      {
        nama_sepatu: nama,
      },
    ])
    .select();

  if (error) {
    console.error("Error adding alternatif:", error);
    throw error;
  }

  return data;
}

export async function editAlternatif(id, nama) {
  const { data, error } = await supabase
    .from("alternatif")
    .update({
      nama_sepatu: nama,
    })
    .eq("id", id)
    .select();

  if (error) {
    console.error("Error updating alternatif:", error);
    throw error;
  }

  return data;
}

export async function hapusAlternatif(id) {
  const { data, error } = await supabase
    .from("alternatif")
    .delete()
    .eq("id", id);

  if (error) {
    console.error("Error deleting alternatif:", error);
    throw error;
  }

  return data;
}
