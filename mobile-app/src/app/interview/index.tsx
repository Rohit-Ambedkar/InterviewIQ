import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { router } from "expo-router";

const roles = [
  "Full Stack Developer",
  "Frontend Developer",
  "Backend Developer",
  "React Native Developer",
  "Python Developer",
  "Java Developer",
];

const experiences = [
  "Fresher",
  "0-2 Years",
  "2-5 Years",
  "5+ Years",
];

const difficulties = ["Easy", "Medium", "Hard"];

const durations = ["15 Minutes", "30 Minutes", "45 Minutes"];

export default function InterviewSetupScreen() {
  const [jobRole, setJobRole] = useState("Full Stack Developer");
  const [experience, setExperience] = useState("Fresher");
  const [difficulty, setDifficulty] = useState("Medium");
  const [duration, setDuration] = useState("30 Minutes");

  const startInterview = () => {
    router.push({
      pathname: "/interview/interviewer",
      params: {
        jobRole,
        experience,
        difficulty,
        duration,
      },
    });
  };

  const renderOptions = (
    title: string,
    options: string[],
    selected: string,
    onSelect: (value: string) => void
  ) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>

      <View style={styles.optionsContainer}>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            style={[
              styles.option,
              selected === option && styles.selectedOption,
            ]}
            onPress={() => onSelect(option)}
          >
            <Text
              style={[
                styles.optionText,
                selected === option && styles.selectedOptionText,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.brand}>InterviewiQ</Text>
        <Text style={styles.heading}>AI Mock Interview</Text>
        <Text style={styles.subtitle}>
          Customize your interview before getting started.
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoEmoji}>🎯</Text>
        <View style={styles.infoContent}>
          <Text style={styles.infoTitle}>
            Your Interview, Your Rules
          </Text>
          <Text style={styles.infoText}>
            Select your preferences to prepare for your dream job.
          </Text>
        </View>
      </View>

      {renderOptions(
        "Select Job Role",
        roles,
        jobRole,
        setJobRole
      )}

      {renderOptions(
        "Experience Level",
        experiences,
        experience,
        setExperience
      )}

      {renderOptions(
        "Interview Difficulty",
        difficulties,
        difficulty,
        setDifficulty
      )}

      {renderOptions(
        "Interview Duration",
        durations,
        duration,
        setDuration
      )}

      <View style={styles.summaryCard}>
        <Text style={styles.summaryTitle}>Interview Summary</Text>
        <Text style={styles.summaryText}>Job Role: {jobRole}</Text>
        <Text style={styles.summaryText}>Experience: {experience}</Text>
        <Text style={styles.summaryText}>Difficulty: {difficulty}</Text>
        <Text style={styles.summaryText}>Duration: {duration}</Text>
      </View>

      <TouchableOpacity
        style={styles.startButton}
        onPress={startInterview}
      >
        <Text style={styles.startButtonText}>
          Continue to AI Interviewer →
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => router.back()}
      >
        <Text style={styles.backButtonText}>
          Back to Dashboard
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    marginTop: 25,
    marginBottom: 22,
  },
  brand: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#2563EB",
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#0F172A",
    marginTop: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 8,
    lineHeight: 21,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DBEAFE",
    padding: 16,
    borderRadius: 15,
    marginBottom: 25,
  },
  infoEmoji: {
    fontSize: 30,
    marginRight: 12,
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1E40AF",
  },
  infoText: {
    fontSize: 12,
    color: "#1E40AF",
    marginTop: 5,
    lineHeight: 18,
  },
  section: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 12,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  option: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  selectedOption: {
    backgroundColor: "#2563EB",
    borderColor: "#2563EB",
  },
  optionText: {
    fontSize: 13,
    color: "#334155",
    fontWeight: "500",
  },
  selectedOptionText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  summaryCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 15,
    marginTop: 5,
    marginBottom: 20,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0F172A",
    marginBottom: 12,
  },
  summaryText: {
    fontSize: 13,
    color: "#475569",
    marginBottom: 7,
  },
  startButton: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 13,
    alignItems: "center",
  },
  startButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  backButton: {
    alignItems: "center",
    padding: 16,
  },
  backButtonText: {
    color: "#64748B",
    fontWeight: "600",
  },
});