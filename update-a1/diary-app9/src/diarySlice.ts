import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createDiary,
  deleteDiary,
  getDiaries,
  updateDiary,
  type Diary,
  type DiaryInput,
} from "./api";

type DiaryState = {
  entries: Diary[];
  loading: boolean;
  error: string | null;
  saving: boolean; // true saat tambah / ubah diary berjalan
  deleting: boolean; // true saat hapus diary berjalan
  togglingId: number | null; // id diary yang sedang di-like / unlike
  searchIds: number[] | null; // id hasil pencarian (null = tidak mencari)
};

const initialState: DiaryState = {
  entries: [],
  loading: false,
  error: null,
  saving: false,
  deleting: false,
  togglingId: null,
  searchIds: null,
};

export const fetchDiaries = createAsyncThunk("diary/fetch", async () => {
  return await getDiaries();
});

// GET /api/diaries?search=kata
export const searchDiaries = createAsyncThunk(
  "diary/search",
  async (keyword: string) => {
    return await getDiaries(keyword);
  }
);

export const addDiary = createAsyncThunk(
  "diary/add",
  async (data: DiaryInput) => {
    return await createDiary(data);
  }
);

export const editDiary = createAsyncThunk(
  "diary/edit",
  async ({ id, data }: { id: number; data: DiaryInput }) => {
    return await updateDiary(id, data);
  }
);

// Favorite: kirim PUT dengan nilai liked yang dibalik (0 <-> 1)
export const toggleLiked = createAsyncThunk(
  "diary/toggleLiked",
  async (item: Diary) => {
    return await updateDiary(item.id, {
      title: item.title,
      diary_date: item.diary_date,
      body: item.body,
      mood: item.mood,
      liked: item.liked === 1 ? 0 : 1,
    });
  }
);

export const removeDiary = createAsyncThunk(
  "diary/remove",
  async (id: number) => {
    await deleteDiary(id);
    return id;
  }
);

function replaceEntry(entries: Diary[], updated: Diary) {
  const index = entries.findIndex((item) => item.id === updated.id);
  if (index >= 0) {
    entries[index] = updated;
  }
}

const diarySlice = createSlice({
  name: "diary",
  initialState,
  reducers: {
    clearSearch(state) {
      state.searchIds = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // READ
      .addCase(fetchDiaries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDiaries.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(fetchDiaries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message ?? "Gagal mengambil data";
      })
      // SEARCH
      .addCase(searchDiaries.fulfilled, (state, action) => {
        state.searchIds = action.payload.map((item) => item.id);
      })
      .addCase(searchDiaries.rejected, (state) => {
        state.searchIds = [];
      })
      // CREATE
      .addCase(addDiary.pending, (state) => {
        state.saving = true;
      })
      .addCase(addDiary.fulfilled, (state, action) => {
        state.saving = false;
        state.entries.unshift(action.payload);
      })
      .addCase(addDiary.rejected, (state) => {
        state.saving = false;
      })
      // UPDATE
      .addCase(editDiary.pending, (state) => {
        state.saving = true;
      })
      .addCase(editDiary.fulfilled, (state, action) => {
        state.saving = false;
        replaceEntry(state.entries, action.payload);
      })
      .addCase(editDiary.rejected, (state) => {
        state.saving = false;
      })
      // FAVORITE (PUT)
      .addCase(toggleLiked.pending, (state, action) => {
        state.togglingId = action.meta.arg.id;
      })
      .addCase(toggleLiked.fulfilled, (state, action) => {
        state.togglingId = null;
        replaceEntry(state.entries, action.payload);
      })
      .addCase(toggleLiked.rejected, (state) => {
        state.togglingId = null;
      })
      // DELETE
      .addCase(removeDiary.pending, (state) => {
        state.deleting = true;
      })
      .addCase(removeDiary.fulfilled, (state, action) => {
        state.deleting = false;
        state.entries = state.entries.filter(
          (item) => item.id !== action.payload
        );
      })
      .addCase(removeDiary.rejected, (state) => {
        state.deleting = false;
      });
  },
});

export const { clearSearch } = diarySlice.actions;
export default diarySlice.reducer;
