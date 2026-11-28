import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  createDiary,
  deleteDiary,
  getDiaries,
  toggleFavorite,
  updateDiary,
  type Diary,
  type DiaryInput,
} from "./api";

type DiaryState = {
  entries: Diary[];
  loading: boolean;
  error: string | null;
};

const initialState: DiaryState = {
  entries: [],
  loading: false,
  error: null,
};

export const fetchDiaries = createAsyncThunk("diary/fetch", async () => {
  return await getDiaries();
});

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

export const toggleFav = createAsyncThunk("diary/favorite", async (id: number) => {
  return await toggleFavorite(id);
});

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
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchDiaries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDiaries.fulfilled, (state, action) => {
        state.loading = false;
        state.entries = action.payload;
      })
      .addCase(fetchDiaries.rejected, (state) => {
        state.loading = false;
        state.error = "Gagal mengambil data";
      })
      .addCase(addDiary.fulfilled, (state, action) => {
        state.entries.unshift(action.payload);
      })
      .addCase(editDiary.fulfilled, (state, action) => {
        replaceEntry(state.entries, action.payload);
      })
      .addCase(toggleFav.fulfilled, (state, action) => {
        replaceEntry(state.entries, action.payload);
      })
      .addCase(removeDiary.fulfilled, (state, action) => {
        state.entries = state.entries.filter(
          (item) => item.id !== action.payload
        );
      });
  },
});

export default diarySlice.reducer;
