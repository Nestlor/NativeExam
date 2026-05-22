import { View, Text, TextInput, Pressable, StyleSheet } from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { register as registerUser } from "@/api/auth";

export default function Register() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async () => {
    if (!username || !email || !password) {
      setError("Fill all fields");
      return;
    }

    setLoading(true);
    setError("");

    try {
      await registerUser(username, email, password);
      router.replace("/login");
    } catch (e: any) {
      const errorMsg = e?.response?.data?.error || 
                       (typeof e?.response?.data === "object"
                         ? Object.values(e.response.data).flat().join("\n")
                         : "Registration failed");
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register</Text>

      <TextInput
        style={styles.input}
        placeholder="Username"
        placeholderTextColor="#9ca3af"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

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
        onPress={handleRegister}
        disabled={loading}
      >
        <Text style={styles.buttonText}>
          {loading ? "Creating..." : "Create account"}
        </Text>
      </Pressable>

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.linkContainer}>
        <Text style={styles.linkText}>Already have an account? </Text>
        <Pressable onPress={() => router.push("/login")}>
          <Text style={styles.linkButton}>Login</Text>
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