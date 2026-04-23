import Logo from "@/components/Logo";
import { useAuth } from "@/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import { Redirect } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) ?? "?";

export default function HomeScreen() {
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <Redirect href="/login" />;
  }

  const initials = getInitials(user.name);

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <Logo type="nav" />
      </View>

      <View style={styles.body}>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        <Text style={styles.greeting}>Hello, {user?.name}! 👋</Text>
        <Text style={styles.subGreeting}>Welcome to your dashboard</Text>

        <View style={styles.infoCard}>
          <InfoRow
            icon={<Ionicons name="person" size={24} color="#4F46E5" />}
            label="Name"
            value={user?.name ?? ""}
          />
          <View style={styles.divider} />
          <InfoRow
            icon={<Ionicons name="mail" size={24} color="#4F46E5" />}
            label="Email"
            value={user?.email ?? ""}
          />
          <View style={styles.divider} />
          <InfoRow
            icon={<Ionicons name="id-card" size={24} color="#4F46E5" />}
            label="User ID"
            value={`#${user?.id ?? ""}`}
          />
        </View>

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={handleLogout}
          disabled={loading}
          activeOpacity={0.85}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.btnText}>Log Out</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
function InfoRow({
  icon,
  label,
  value
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoIcon}>{icon}</Text>
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue} numberOfLines={1}>
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F3F4F6" },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB"
  },
  body: {
    flex: 1,
    alignItems: "center",
    padding: 16,
    paddingTop: 24
  },
  avatarCircle: {
    width: 88,
    height: 88,
    borderRadius: 99,
    backgroundColor: "#4F46E5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20
  },
  avatarText: { color: "#fff", fontSize: 32, fontWeight: "700" },
  greeting: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center"
  },
  subGreeting: {
    fontSize: 18,
    color: "#6B7280",
    marginTop: 4,
    marginBottom: 24
  },
  infoCard: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 12
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 20
  },
  infoIcon: { fontSize: 22, marginRight: 14 },
  infoContent: { flex: 1 },
  infoLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9CA3AF",
    textTransform: "uppercase",
    letterSpacing: 0.5
  },
  infoValue: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
    marginTop: 2
  },
  divider: { height: 1, backgroundColor: "#D1D5DB", marginHorizontal: 20 },
  btn: {
    width: "100%",
    backgroundColor: "#4F46E5",
    borderRadius: 99,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 24
  },
  btnDisabled: { opacity: 0.6 },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" }
});
