import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";

export default function ErrorAlert({ message }: { message: string }) {
  return (
    <View style={styles.alertBox}>
      <Ionicons
        name="alert-circle"
        size={20}
        color="#DC2626"
        style={{ marginRight: 6 }}
      />
      <Text style={styles.alertText}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  alertBox: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FEF2F2",
    borderWidth: 1,
    borderColor: "#FECACA",
    borderRadius: 10,
    padding: 12,
    marginBottom: 16
  },
  alertText: {
    color: "#DC2626",
    fontSize: 14,
    flexShrink: 1,
    flex: 1,
    flexWrap: "wrap"
  }
});
