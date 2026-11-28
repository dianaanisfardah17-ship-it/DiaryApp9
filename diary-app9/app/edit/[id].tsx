import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { editDiary } from "../../src/diarySlice";
import { useAppDispatch, useAppSelector } from "../../src/hooks";
import { showMessage } from "../../src/dialog";
import MoodPicker from "../../src/MoodPicker";
import { cardShadow, colors } from "../../src/theme";

export default function EditScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { id } = useLocalSearchParams<{ id: string }>();

  const entry = useAppSelector((state) =>
    state.diary.entries.find((item) => item.id === Number(id))
  );

  const [title, setTitle] = useState(entry?.title || "");
  const [body, setBody] = useState(entry?.body || "");
  const [mood, setMood] = useState(entry?.mood || "😊");

  if (!entry) {
    return <Text style={{ padding: 16 }}>Diary tidak ditemukan.</Text>;
  }

  const save = async () => {
    if (!title.trim() || !body.trim()) {
      showMessage("Validasi", "Judul dan isi wajib diisi");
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
          },
        })
      ).unwrap();

      router.replace({
        pathname: "/detail/[id]",
        params: { id: String(entry.id) },
      });
    } catch {
      showMessage("Error", "Gagal mengubah diary");
    }
  };

  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.card}>
        <Text style={styles.label}>Judul</Text>
        <TextInput value={title} onChangeText={setTitle} style={styles.input} />

        <Text style={styles.label}>Cerita</Text>
        <TextInput
          value={body}
          onChangeText={setBody}
          multiline
          style={[styles.input, styles.body]}
        />

        <Text style={styles.label}>Mood</Text>
        <MoodPicker value={mood} onChange={setMood} />
      </View>

      <Pressable style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Simpan Perubahan</Text>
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
  buttonText: { color: colors.white, fontWeight: "800", fontSize: 16 },
});
