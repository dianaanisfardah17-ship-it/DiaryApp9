import { Alert, Platform } from "react-native";

// Alert.alert tidak berfungsi di web, jadi dipakai window.alert / confirm
export function showMessage(title: string, message: string) {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
}

export function confirmAction(
  title: string,
  message: string,
  onYes: () => void,
  confirmText = "Ya"
) {
  if (Platform.OS === "web") {
    if (window.confirm(`${title}\n\n${message}`)) onYes();
  } else {
    Alert.alert(title, message, [
      { text: "Batal", style: "cancel" },
      { text: confirmText, style: "destructive", onPress: onYes },
    ]);
  }
}
