import { View, Text } from "react-native";

export default function ErrorView({ message }: { message: string }) {
  return (
    <View style={{ padding: 20 }}>
      <Text style={{ color: "red" }}>{message}</Text>
    </View>
  );
}