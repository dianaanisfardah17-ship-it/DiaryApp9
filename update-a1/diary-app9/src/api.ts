export type Diary = {
  id: number;
  title: string;
  diary_date: string;
  body: string;
  mood: string;
  liked: number; // 0 = biasa, 1 = favorit
  created_at: string;
};

// data yang dikirim saat tambah / ubah
export type DiaryInput = {
  title: string;
  diary_date: string;
  body: string;
  mood: string;
  liked?: number;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL;

function baseUrl() {
  if (!API_URL) {
    throw new Error("EXPO_PUBLIC_API_URL belum diatur");
  }
  return API_URL;
}

// ambil pesan error dari backend (mis. "Judul minimal 3 karakter")
async function errorMessage(response: Response, fallback: string) {
  try {
    const data = await response.json();
    if (data?.message) return String(data.message);
  } catch {
    // abaikan, pakai pesan bawaan
  }
  return fallback;
}

// search opsional -> GET /api/diaries?search=kata
export async function getDiaries(search?: string): Promise<Diary[]> {
  const keyword = search?.trim();
  const query = keyword ? `?search=${encodeURIComponent(keyword)}` : "";
  const response = await fetch(`${baseUrl()}/api/diaries${query}`);
  if (!response.ok) {
    throw new Error(await errorMessage(response, "Gagal mengambil data"));
  }
  return response.json();
}

export async function createDiary(data: DiaryInput): Promise<Diary> {
  const response = await fetch(`${baseUrl()}/api/diaries`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(await errorMessage(response, "Gagal menambah diary"));
  }
  return response.json();
}

export async function updateDiary(
  id: number,
  data: DiaryInput
): Promise<Diary> {
  const response = await fetch(`${baseUrl()}/api/diaries/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) {
    throw new Error(await errorMessage(response, "Gagal mengubah diary"));
  }
  return response.json();
}

export async function deleteDiary(id: number) {
  const response = await fetch(`${baseUrl()}/api/diaries/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) {
    throw new Error(await errorMessage(response, "Gagal menghapus diary"));
  }
}
