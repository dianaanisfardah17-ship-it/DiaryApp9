import { useEffect, useRef, useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, useNavigation, useRouter } from "expo-router";
import { editDiary } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import { confirmAction, showMessage } from "../../src/dialog";
import MoodPicker from "../../src/MoodPicker";
import { cardShadow, colors } from "../../src/theme";

const MIN_TITLE = 3;

export default function EditScreen() {
  const router = useRouter();
  const navigation = useNavigation();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();

  const entry = useAppSelector((state) =>
    state.diary.entries.find((item) => item.id === Number(id))
  );
  const saving = useAppSelector((state) => state.diary.saving);

  const [title, setTitle] = useState(entry?.title || "");
  const [body, setBody] = useState(entry?.body || "");
  const [mood, setMood] = useState(entry?.mood || "😊");

  // true bila isi form berbeda dari data tersimpan
  const dirty =
    !!entry &&
    (title !== entry.title || body !== entry.body || mood !== entry.mood);

  // set true setelah berhasil menyimpan supaya tidak muncul konfirmasi keluar
  const savedRef = useRef(false);

  // Konfirmasi jika user meninggalkan form Edit yang belum disimpan
  useEffect(() => {
    const unsubscribe = navigation.addListener("beforeRemove", (e) => {
      if (savedRef.current || !dirty) return;
      e.preventDefault();
      confirmAction(
        "Perubahan belum disimpan",
        "Jika keluar sekarang, perubahan akan hilang. Yakin ingin keluar?",
        () => navigation.dispatch(e.data.action),
        "Ya, keluar"
      );
    });
    return unsubscribe;
  }, [navigation, dirty]);

  if (!entry) {
    return <Text style={{ padding: 16 }}>Diary tidak ditemukan.</Text>;
  }

  const save = async () => {
    if (saving) return; // cegah klik berulang

    if (title.trim().length < MIN_TITLE) {
      showMessage("Validasi", `Judul minimal ${MIN_TITLE} karakter`);
      return;
    }
    if (!body.trim()) {
      showMessage("Validasi", "Isi diary wajib diisi");
      return;
    }

    try {
      await dispatch(
        editDiary({
          id: entry.id,
          data: {
            title: title.trim(),
            diary_date: entry.diary_date,
            body: body.trim(),
            mood,
            liked: entry.liked, // pertahankan status favorit
          },
        })
      ).unwrap();

      savedRef.current = true;
      router.replace({
        pathname: "/detail/[id]",
        params: { id: String(entry.id) },
      });
    } catch (e) {
      const msg = (e as { message?: string })?.message;
      showMessage("Error", msg || "Gagal mengubah diary");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.label}>Judul (minimal {MIN_TITLE} karakter)</Text>
        <TextInput
          value={title}
          onChangeText={setTitle}
          editable={!saving}
          style={styles.input}
        />

        <Text style={styles.label}>Cerita</Text>
        <TextInput
          value={body}
          onChangeText={setBody}
          multiline
          editable={!saving}
          style={[styles.input, styles.body]}
        />

        <Text style={styles.label}>Mood</Text>
        <MoodPicker value={mood} onChange={setMood} />
      </View>

      <Pressable
        style={[styles.button, saving && styles.buttonDisabled]}
        onPress={save}
        disabled={saving}
      >
        <Text style={styles.buttonText}>
          {saving ? "Menyimpan..." : "Simpan Perubahan"}
        </Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 16 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 24,
    padding: 18,
    gap: 10,
    borderWidth: 1,
    borderColor: colors.border,
    ...cardShadow,
  },
  label: { fontWeight: "700", color: colors.text, marginTop: 4 },
  input: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 14,
    padding: 12,
    color: colors.text,
  },
  body: { minHeight: 130, textAlignVertical: "top" },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
  },
  buttonDisabled: { opacity: 0.55 },
  buttonText: { color: colors.white, fontWeight: "800", fontSize: 16 },
});
