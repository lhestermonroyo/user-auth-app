import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View
} from "react-native";

interface FormInputProps extends TextInputProps {
  label: string;
  error?: string;
  isPassword?: boolean;
}

export default function FormInput({
  label,
  error,
  isPassword,
  style,
  ...props
}: FormInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputRow,
          error ? styles.inputError : styles.inputNormal
        ]}
      >
        <TextInput
          style={[styles.input, style]}
          secureTextEntry={isPassword && !visible}
          autoCapitalize="none"
          {...props}
        />
        {isPassword && (
          <TouchableOpacity onPress={() => setVisible((v) => !v)}>
            {visible ? (
              <Ionicons name="eye-outline" size={20} color="#6B7280" />
            ) : (
              <Ionicons name="eye-off-outline" size={20} color="#6B7280" />
            )}
          </TouchableOpacity>
        )}
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 6
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 6,
    backgroundColor: "#F9FAFB",
    paddingHorizontal: 14
  },
  inputNormal: {
    borderColor: "#D1D5DB"
  },
  inputError: {
    borderColor: "#EF4444",
    backgroundColor: "#FEF2F2"
  },
  input: {
    flex: 1,
    height: 48,
    fontSize: 16,
    color: "#111827"
  },
  errorText: {
    marginTop: 4,
    fontSize: 14,
    color: "#EF4444"
  }
});
