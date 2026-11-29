import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { clearSearch, fetchDiaries, searchDiaries } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import DiaryCard from "../../src/DiaryCard";
import Header from "../../src/Header";
import { colors } from "../../src/theme";

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const { entries, loading, error, searchIds } = useAppSelector(
    (state) => state.diary
  );
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    dispatch(fetchDiaries());
  }, [dispatch]);

  // Pencarian: panggil GET /api/diaries?search=kata setelah berhenti mengetik 0,4 detik
  useEffect(() => {
    const q = keyword.trim();
    if (!q) {
      dispatch(clearSearch());
      return;
    }
    const timer = setTimeout(() => dispatch(searchDiaries(q)), 400);
    return () => clearTimeout(timer);
  }, [keyword, dispatch]);

  const searching = keyword.trim().length > 0;
  const list =
    searching && searchIds
      ? entries.filter((item) => searchIds.includes(item.id))
      : entries;
  const likedCount = entries.filter((item) => item.liked === 1).length;

  if (loading && entries.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.muted}>Mengambil data...</Text>
      </View>
    );
  }

  if (error && entries.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.emoji}>😵</Text>
        <Text style={styles.errorText}>Gagal mengambil data</Text>
        <Text style={styles.muted}>Keterangan: {error}</Text>
        <Text style={styles.muted}>Pastikan backend & MySQL menyala.</Text>
        <Pressable style={styles.retry} onPress={() => dispatch(fetchDiaries())}>
          <Text style={styles.retryText}>Coba lagi</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header
        title="Buku Harian ✨"
        subtitle={`${entries.length} cerita tersimpan · ${likedCount} favorit`}
      />

      <View style={styles.searchBox}>
        <Ionicons name="search" size={18} color={colors.muted} />
        <TextInput
          value={keyword}
          onChangeText={setKeyword}
          placeholder="Cari judul atau isi diary..."
          placeholderTextColor={colors.muted}
          style={styles.searchInput}
        />
        {keyword.length > 0 && (
          <Pressable onPress={() => setKeyword("")} hitSlop={10}>
            <Ionicons name="close-circle" size={18} color={colors.muted} />
          </Pressable>
        )}
      </View>

      <FlatList
        data={list}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => dispatch(fetchDiaries())}
        renderItem={({ item }) => <DiaryCard item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emoji}>{searching ? "🔍" : "📖"}</Text>
            <Text style={styles.muted}>
              {searching
                ? `Tidak ada diary untuk "${keyword.trim()}".`
                : "Belum ada diary. Tulis yang pertama!"}
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginHorizontal: 16,
    marginTop: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: colors.surface,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, color: colors.text, paddingVertical: 0 },
  list: { padding: 16, paddingTop: 14 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    padding: 24,
    backgroundColor: colors.background,
  },
  empty: { alignItems: "center", marginTop: 60, gap: 8 },
  emoji: { fontSize: 48 },
  muted: { color: colors.muted, textAlign: "center" },
  errorText: { fontSize: 18, fontWeight: "700", color: colors.text },
  retry: {
    marginTop: 10,
    backgroundColor: colors.primary,
    paddingHorizontal: 22,
    paddingVertical: 12,
    borderRadius: 14,
  },
  retryText: { color: colors.white, fontWeight: "700" },
});
