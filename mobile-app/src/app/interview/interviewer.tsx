import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";

export default function InterviewerScreen() {
  const params = useLocalSearchParams();

  const [selected, setSelected] = useState("male");

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Choose Your AI Interviewer</Text>
      <Text style={styles.subtitle}>
        Select who will conduct your interview.
      </Text>

      <TouchableOpacity
        style={[
          styles.card,
          selected === "male" && styles.selectedCard,
        ]}
        onPress={() => setSelected("male")}
      >
        <Text style={styles.avatar}>👨🏻‍💼</Text>
        <Text style={styles.name}>Male Interviewer</Text>
        <Text style={styles.description}>
          Professional male AI interviewer
        </Text>
        {selected === "male" && (
          <Text style={styles.selectedText}>✓ Selected</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.card,
          selected === "female" && styles.selectedCard,
        ]}
        onPress={() => setSelected("female")}
      >
        <Text style={styles.avatar}>👩🏻‍💼</Text>
        <Text style={styles.name}>Female Interviewer</Text>
        <Text style={styles.description}>
          Professional female AI interviewer
        </Text>
        {selected === "female" && (
          <Text style={styles.selectedText}>✓ Selected</Text>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/interview/live",
            params: {
              ...params,
              interviewer: selected,
            },
          })
        }
      >
        <Text style={styles.buttonText}>Continue to Interview →</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
    padding: 22,
    paddingTop: 55,
  },
  back: {
    color: "#2563EB",
    fontSize: 16,
    marginBottom: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#172554",
  },
  subtitle: {
    color: "#64748B",
    fontSize: 14,
    marginTop: 8,
    marginBottom: 25,
  },
  card: {
    backgroundColor: "#FFFFFF",
    padding: 25,
    borderRadius: 18,
    alignItems: "center",
    marginBottom: 18,
    borderWidth: 2,
    borderColor: "#E2E8F0",
  },
  selectedCard: {
    borderColor: "#2563EB",
    backgroundColor: "#EFF6FF",
  },
  avatar: {
    fontSize: 65,
    marginBottom: 12,
  },
  name: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#172554",
  },
  description: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 7,
  },
  selectedText: {
    color: "#2563EB",
    fontWeight: "bold",
    marginTop: 12,
  },
  button: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
    marginBottom: 35,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});