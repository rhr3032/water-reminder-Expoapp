import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

export default function ProfileScreen() {
  // In a real app, you would fetch and display the user's profile info here.
  // For now, show a placeholder.
  return (
    <View style={styles.container}>
      <Ionicons
        name="person-circle"
        size={80}
        color="#00796b"
        style={{ marginBottom: 16 }}
      />
      <Text style={styles.title}>Your Profile</Text>
      <Text style={styles.text}>Name: Water Drinker</Text>
      <Text style={styles.text}>Daily Goal: 2000ml</Text>
      <Text style={styles.text}>Reminders: Every 60 minutes</Text>
      <Text style={styles.text}>
        (Profile features can be expanded as needed.)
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
