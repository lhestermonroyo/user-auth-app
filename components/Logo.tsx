import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

export default function Logo({ type = "auth" }: { type?: "auth" | "nav" }) {
  if (type === "nav") {
    return (
      <View style={styles.navAvatarCircle}>
        <Ionicons name="lock-closed" size={28} color="#4F46E5" />
      </View>
    );
  }

  return (
    <View style={styles.avatarCircle}>
      <Ionicons name="lock-closed" size={64} color="#4F46E5" />
    </View>
  );
}

const styles = StyleSheet.create({
  navAvatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#E0E7FF",
    alignItems: "center",
    justifyContent: "center"
  },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#E0E7FF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24
  }
});
