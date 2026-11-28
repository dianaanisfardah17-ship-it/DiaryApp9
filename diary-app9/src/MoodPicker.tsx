import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, MOODS, moodTint } from "./theme";

type Props = { value: string; onChange: (mood: string) => void };

export default function MoodPicker({ value, onChange }: Props) {
  return (
    <View style={styles.row}>
      {MOODS.map((m) => {
        const active = m === value;
        return (
          <Pressable
            key={m}
            onPress={() => onChange(m)}
            style={[
              styles.chip,
              { backgroundColor: moodTint(m) },
              active && styles.active,
            ]}
          >
            <Text style={styles.emoji}>{m}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  active: { borderColor: colors.primary, transform: [{ scale: 1.08 }] },
  emoji: { fontSize: 26 },
});
