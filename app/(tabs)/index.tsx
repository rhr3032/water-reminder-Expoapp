import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function HistoryScreen() {
  // In a real app, you would fetch and display the user's drink history here.
  // For now, show a placeholder.
  return (
    <View style={styles.container}>
      <Ionicons
        name="time"
        size={64}
        color="#00796b"
        style={{ marginBottom: 16 }}
      />
      <Text style={styles.title}>Drink History</Text>
      <Text style={styles.text}>
        Your water drinking history will appear here.
      </Text>
      <Text style={styles.text}>
        (This can be connected to your drink log state for real data.)
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e0f7fa",
    padding: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#00796b",
  },
  text: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginBottom: 4,
  },
});
