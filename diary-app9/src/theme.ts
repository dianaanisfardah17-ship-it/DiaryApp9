export const colors = {
  background: "#FBF8FF",
  surface: "#FFFFFF",
  primary: "#7C5CFC",
  primarySoft: "#EDE7FF",
  accent: "#FF6B9A",
  accentSoft: "#FFE3EC",
  text: "#2B2340",
  muted: "#8A82A3",
  border: "#EEE8FB",
  danger: "#EF4F6B",
  white: "#FFFFFF",
};

export const MOODS = ["😊", "😍", "🤓", "😴", "😢", "😡"];

// warna pastel untuk tiap mood
const moodTints: Record<string, string> = {
  "😊": "#FFF1BF",
  "😍": "#FFD9E6",
  "🤓": "#D8F4E4",
  "😴": "#E4DFFF",
  "😢": "#D7E8FF",
  "😡": "#FFDAD3",
};

export function moodTint(mood: string) {
  return moodTints[mood] ?? colors.primarySoft;
}

export const cardShadow = {
  shadowColor: "#7C5CFC",
  shadowOpacity: 0.12,
  shadowRadius: 12,
  shadowOffset: { width: 0, height: 4 },
  elevation: 3,
};
