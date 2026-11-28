import { useState } from "react";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { addDiary } from "../../src/diarySlice";
import { useAppDispatch } from "../../src/hooks";
import { showMessage } from "../../src/dialog";
import Header from "../../src/Header";
import MoodPicker from "../../src/MoodPicker";
import { cardShadow, colors } from "../../src/theme";

export default function CreateScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [mood, setMood] = useState("😊");

  const save = async () => {
    if (!title.trim() || !body.trim()) {
      showMessage("Validasi", "Judul dan isi wajib diisi");
      return;
    }

    try {
      await dispatch(
        addDiary({
          title: title.trim(),
          diary_date: new Date().toISOString().slice(0, 10),
          body: body.trim(),
          mood,
        })
      ).unwrap();

      setTitle("");
      setBody("");
      setMood("😊");
      router.replace("/");
    } catch {
      showMessage("Error", "Diary gagal disimpan");
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Tulis Cerita ✍️" subtitle="Apa yang kamu rasakan hari ini?" />
      <ScrollView
        contentContainerStyle={styles.form}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <Text style={styles.label}>Judul</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Judul diary"
            placeholderTextColor={colors.muted}
            style={styles.input}
          />

          <Text style={styles.label}>Cerita</Text>
          <TextInput
            value={body}
            onChangeText={setBody}
            placeholder="Tulis ceritamu di sini..."
            placeholderTextColor={colors.muted}
            multiline
            style={[styles.input, styles.body]}
          />

          <Text style={styles.label}>Mood</Text>
          <MoodPicker value={mood} onChange={setMood} />
        </View>

        <Pressable style={styles.button} onPress={save}>
          <Text style={styles.buttonText}>Simpan Diary</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  form: { padding: 16, gap: 16 },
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
    backgroundColor: colors.accent,
    padding: 16,
    borderRadius: 18,
    alignItems: "center",
  },
  buttonText: { color: colors.white, fontWeight: "800", fontSize: 16 },
});
