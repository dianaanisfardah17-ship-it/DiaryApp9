import { FlatList, StyleSheet, Text, View } from "react-native";
import { useAppSelector } from "../../src/hooks";
import DiaryCard from "../../src/DiaryCard";
import Header from "../../src/Header";
import { colors } from "../../src/theme";

export default function FavoritesScreen() {
  const entries = useAppSelector((state) => state.diary.entries);
  // Favorites Screen: hanya diary dengan liked = true (1)
  const favorites = entries.filter((item) => item.liked === 1);

  return (
    <View style={styles.container}>
      <Header
        title="Favorit 💖"
        subtitle={`${favorites.length} cerita yang kamu sukai`}
      />
      <FlatList
        data={favorites}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => <DiaryCard item={item} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emoji}>🤍</Text>
            <Text style={styles.muted}>
              Belum ada favorit. Tekan ikon hati di diary untuk menyimpannya di sini.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  list: { padding: 16, paddingTop: 20 },
  empty: { alignItems: "center", marginTop: 60, gap: 8, paddingHorizontal: 30 },
  emoji: { fontSize: 48 },
  muted: { color: colors.muted, textAlign: "center" },
});
