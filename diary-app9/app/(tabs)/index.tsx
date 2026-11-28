import { useEffect } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { fetchDiaries } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import DiaryCard from "../../src/DiaryCard";
import Header from "../../src/Header";
import { colors } from "../../src/theme";

export default function HomeScreen() {
  const dispatch = useAppDispatch();
  const { entries, loading, error } = useAppSelector((state) => state.diary);

  useEffect(() => {
    dispatch(fetchDiaries());
  }, [dispatch]);

  const favCount = entries.filter((e) => e.is_favorite === 1).length;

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
        <Text style={styles.errorText}>{error}</Text>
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
        subtitle={`${entries.length} cerita tersimpan · ${favCount} favorit`}
      />
      <FlatList
        data={entries}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        refreshing={loading}
        onRefresh={() => dispatch(fetchDiaries())}
        renderItem={({ item }) => <DiaryCard item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emoji}>📖</Text>
            <Text style={styles.muted}>Belum ada diary. Tulis yang pertama!</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, paddingTop: 20 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: colors.background,
  },
  empty: { alignItems: "center", marginTop: 60, gap: 8 },
  emoji: { fontSize: 48 },
  muted: { color: colors.muted },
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
