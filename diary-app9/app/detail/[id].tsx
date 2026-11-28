import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { removeDiary, toggleFav } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import { confirmAction, showMessage } from "../../src/dialog";
import { cardShadow, colors, moodTint } from "../../src/theme";

export default function DetailScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();

  const entry = useAppSelector((state) =>
    state.diary.entries.find((item) => item.id === Number(id))
  );

  if (!entry) {
    return <Text style={{ padding: 16 }}>Diary tidak ditemukan.</Text>;
  }

  const fav = entry.is_favorite === 1;

  const doRemove = async () => {
    try {
      await dispatch(removeDiary(entry.id)).unwrap();
      router.replace("/");
    } catch {
      showMessage("Error", "Gagal menghapus diary");
    }
  };

  const remove = () =>
    confirmAction("Hapus diary?", "Diary ini akan dihapus permanen.", doRemove);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={[styles.hero, { backgroundColor: moodTint(entry.mood) }]}>
        <Text style={styles.mood}>{entry.mood}</Text>
        <Text style={styles.title}>{entry.title}</Text>
        <Text style={styles.date}>{entry.diary_date}</Text>

        <Pressable
          style={[styles.favBtn, fav && styles.favBtnActive]}
          onPress={() => dispatch(toggleFav(entry.id))}
        >
          <Ionicons
            name={fav ? "heart" : "heart-outline"}
            size={18}
            color={fav ? colors.white : colors.accent}
          />
          <Text style={[styles.favText, fav && { color: colors.white }]}>
            {fav ? "Favorit" : "Tambah ke favorit"}
          </Text>
        </Pressable>
      </View>

      <View style={styles.bodyCard}>
        <Text style={styles.body}>{entry.body}</Text>
      </View>

      <Pressable
        style={styles.edit}
        onPress={() =>
          router.push({
            pathname: "/edit/[id]",
            params: { id: String(entry.id) },
          })
        }
      >
        <Ionicons name="create-outline" size={20} color={colors.white} />
        <Text style={styles.white}>Edit</Text>
      </Pressable>

      <Pressable style={styles.delete} onPress={remove}>
        <Ionicons name="trash-outline" size={20} color={colors.danger} />
        <Text style={styles.deleteText}>Hapus</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 14 },
  hero: {
    borderRadius: 28,
    padding: 22,
    alignItems: "center",
    gap: 6,
  },
  mood: { fontSize: 64 },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: colors.text,
    textAlign: "center",
  },
  date: { color: colors.muted },
  favBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 8,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  favBtnActive: { backgroundColor: colors.accent },
  favText: { color: colors.accent, fontWeight: "700" },
  bodyCard: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    padding: 18,
    borderWidth: 1,
    borderColor: colors.border,
    ...cardShadow,
  },
  body: { fontSize: 16, lineHeight: 26, color: colors.text },
  edit: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 18,
  },
  delete: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 8,
    padding: 15,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: colors.danger,
  },
  white: { color: colors.white, fontWeight: "800", fontSize: 16 },
  deleteText: { color: colors.danger, fontWeight: "800", fontSize: 16 },
});
