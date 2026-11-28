import { StyleSheet, Text, View } from "react-native";
import { colors } from "./theme";

type Props = { title: string; subtitle?: string };

export default function Header({ title, subtitle }: Props) {
  return (
    <View style={styles.wrap}>
      <View style={styles.bubbleBig} />
      <View style={styles.bubbleSmall} />
      <Text style={styles.title}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: colors.primary,
    paddingTop: 56,
    paddingBottom: 28,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: "hidden",
  },
  bubbleBig: {
    position: "absolute",
    right: -30,
    top: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  bubbleSmall: {
    position: "absolute",
    right: 70,
    bottom: -20,
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "rgba(255,107,154,0.35)",
  },
  title: {
    fontSize: 28,
    fontWeight: "800",
    color: colors.white,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 14,
    color: "rgba(255,255,255,0.85)",
  },
});
