import { Ionicons } from "@expo/vector-icons";
import type { TimeIntervalTriggerInput } from "expo-notifications";
import * as Notifications from "expo-notifications";
import { SchedulableTriggerInputTypes } from "expo-notifications";
import React, { useEffect, useRef, useState } from "react";
import { Alert, Button, Platform, ScrollView, StyleSheet, Text, View } from "react-native";



const REMINDER_INTERVAL_MINUTES = 60; // 1 hour
const DAILY_GOAL_ML = 2000;
const DRINK_AMOUNT_ML = 250;

export default function WaterReminder() {
  const [lastDrink, setLastDrink] = useState<Date | null>(null);
  const [reminderScheduled, setReminderScheduled] = useState(false);
  const [totalDrank, setTotalDrank] = useState(0);
  const [history, setHistory] = useState<{ time: Date; amount: number }[]>([]);
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    if (Platform.OS !== "web" && !reminderScheduled) {
      scheduleReminder();
      setReminderScheduled(true);
    }
  }, [reminderScheduled]);

  const scheduleReminder = async () => {
    if (Platform.OS === "web") return;
    await Notifications.cancelAllScheduledNotificationsAsync();
    const trigger: TimeIntervalTriggerInput = {
      type: SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds: REMINDER_INTERVAL_MINUTES * 60,
      repeats: true,
    };
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Time to drink water! 💧",
        body: "Stay hydrated. Drink a glass of water now.",
      },
      trigger,
    });
  };

  const handleDrink = () => {
    setLastDrink(new Date());
    setTotalDrank((prev) => {
      const newTotal = prev + DRINK_AMOUNT_ML;
      return newTotal > DAILY_GOAL_ML ? DAILY_GOAL_ML : newTotal;
    });
    setHistory((prev) => [
      ...prev,
      { time: new Date(), amount: DRINK_AMOUNT_ML },
    ]);
    Alert.alert("Great!", `You drank ${DRINK_AMOUNT_ML}ml of water!`);
    if (Platform.OS !== "web") {
      scheduleReminder();
    }
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 300);
  };

  const progress = Math.min(totalDrank / DAILY_GOAL_ML, 1);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Water Drinking Reminder</Text>
      <Text style={styles.info}>
        {lastDrink
          ? `Last drink: ${lastDrink.toLocaleTimeString()}`
          : "You have not logged a drink yet."}
      </Text>
      <View style={styles.progressBarContainer}>
        <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
      </View>
      <Text style={styles.goalText}>
        {`Daily Goal: ${totalDrank} / ${DAILY_GOAL_ML} ml`}
      </Text>
      <Button title={`I drank ${DRINK_AMOUNT_ML}ml`} onPress={handleDrink} />
      <Text style={styles.note}>
        You will get a reminder every {REMINDER_INTERVAL_MINUTES} minutes.
      </Text>
      <Text style={styles.historyTitle}>Drink History</Text>
      <ScrollView
        style={styles.historyList}
        ref={scrollViewRef}
        contentContainerStyle={{ paddingBottom: 16 }}
      >
        {history.length === 0 ? (
          <Text style={styles.historyEmpty}>No drinks logged yet.</Text>
        ) : (
          history.map((item, idx) => (
            <View key={idx} style={styles.historyItem}>
              <Ionicons
                name="water"
                size={18}
                color="#00796b"
                style={{ marginRight: 8 }}
              />
              <Text style={styles.historyText}>
                {item.amount}ml at {item.time.toLocaleTimeString()}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    backgroundColor: "#e0f7fa",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  info: {
    fontSize: 16,
    marginBottom: 16,
  },
  progressBarContainer: {
    width: "100%",
    height: 16,
    backgroundColor: "#b2dfdb",
    borderRadius: 8,
    marginBottom: 8,
    overflow: "hidden",
  },
  progressBar: {
    height: 16,
    backgroundColor: "#00796b",
    borderRadius: 8,
  },
  goalText: {
    fontSize: 16,
    marginBottom: 16,
    color: "#00796b",
    fontWeight: "bold",
  },
  note: {
    marginTop: 24,
    fontSize: 14,
    color: "#00796b",
  },
  historyTitle: {
    marginTop: 24,
    fontSize: 18,
    fontWeight: "bold",
    color: "#00796b",
  },
  historyList: {
    width: "100%",
    maxHeight: 120,
    marginTop: 8,
    backgroundColor: "#e0f2f1",
    borderRadius: 8,
    padding: 8,
  },
  historyItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  historyText: {
    fontSize: 14,
    color: "#00796b",
  },
  historyEmpty: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginTop: 8,
  },
});
