import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import type { Diary } from "./api";
import { toggleLiked } from "./diarySlice";
import { useAppDispatch, useAppSelector } from "./hooks";
import { showMessage } from "./dialog";
import { cardShadow, colors, moodTint } from "./theme";

export default function DiaryCard({ item }: { item: Diary }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const togglingId = useAppSelector((state) => state.diary.togglingId);

  const liked = item.liked === 1;
  const busy = togglingId === item.id; // cegah ditekan berulang saat request berjalan

  const onLike = async () => {
    if (busy) return;
    try {
      await dispatch(toggleLiked(item)).unwrap();
    } catch (e) {
      const msg = (e as { message?: string })?.message;
      showMessage("Gagal", msg || "Favorit gagal diubah. Cek koneksi ke backend.");
    }
  };

  return (
    <Pressable
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/detail/[id]",
          params: { id: String(item.id) },
        })
      }
    >
      <View style={[styles.moodBubble, { backgroundColor: moodTint(item.mood) }]}>
        <Text style={styles.mood}>{item.mood}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.title} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.date}>{item.diary_date}</Text>
        <Text style={styles.body} numberOfLines={2}>
          {item.body}
        </Text>
      </View>

      <Pressable
        hitSlop={10}
        disabled={busy}
        onPress={onLike}
        style={[styles.heart, liked && styles.heartActive, busy && { opacity: 0.5 }]}
      >
        <Ionicons
          name={liked ? "heart" : "heart-outline"}
          size={22}
          color={liked ? colors.accent : colors.muted}
        />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    marginBottom: 14,
    backgroundColor: colors.surface,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    ...cardShadow,
  },
  moodBubble: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  mood: { fontSize: 30 },
  title: { fontSize: 17, fontWeight: "700", color: colors.text },
  date: { fontSize: 12, color: colors.primary, marginVertical: 2 },
  body: { fontSize: 13, color: colors.muted },
  heart: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.background,
  },
  heartActive: { backgroundColor: colors.accentSoft },
});
