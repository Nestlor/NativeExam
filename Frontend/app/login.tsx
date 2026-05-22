import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { login } from "@/api/auth";
import { saveToken } from "@/storage/token";
import type { AuthResponse } from "@/types/models";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      setError("Email and password are required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const data: AuthResponse = await login(cleanEmail, cleanPassword);

      if (data?.access) {
        await saveToken(data.access);
        router.replace("/(tabs)");
      } else {
        setError("Invalid response from server");
      }
    } catch (e: any) {
      setError(e?.response?.data?.error || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        placeholderTextColor="#9ca3af"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        placeholderTextColor="#9ca3af"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <Pressable
        style={({ pressed }) => [
          styles.button,
          pressed && { opacity: 0.85 },
          loading && { opacity: 0.6 },
        ]}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Signing in..." : "Login"}
        </Text>
      </Pressable>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.linkContainer}>
        <Text style={styles.linkText}>Don't have an account? </Text>
        <Pressable onPress={() => router.push("/register")}>
          <Text style={styles.linkButton}>Register</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f0f",
    paddingHorizontal: 20,
    justifyContent: "center",
  },

  title: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "600",
    marginBottom: 28,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#1c1c1c",
    color: "#ffffff",
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 12,
  },

  button: {
    backgroundColor: "#2563eb",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 6,
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "500",
  },

  error: {
    color: "#ef4444",
    marginTop: 14,
    textAlign: "center",
    lineHeight: 20,
  },
  linkContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 20,
  },
  linkText: {
    color: "#9ca3af",
    fontSize: 14,
  },
  linkButton: {
    color: "#2563eb",
    fontSize: 14,
    fontWeight: "600",
  },
});