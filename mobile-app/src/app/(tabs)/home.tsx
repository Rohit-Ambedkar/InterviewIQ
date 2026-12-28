import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back 👋</Text>
          <Text style={styles.title}>InterviewiQ</Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>U</Text>
        </View>
      </View>

      <Text style={styles.subtitle}>
        Your AI-powered interview preparation partner
      </Text>

      <View style={styles.progressCard}>
        <Text style={styles.cardTitle}>Your Preparation</Text>
        <Text style={styles.progressNumber}>0%</Text>
        <View style={styles.progressBackground}>
          <View style={styles.progressFill} />
        </View>
        <Text style={styles.progressText}>
          Start practicing to track your progress.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Start Your Preparation</Text>

      <TouchableOpacity
        style={styles.mainCard}
        onPress={() => router.push("/interview" as any)}
      >
        <Text style={styles.cardEmoji}>🎯</Text>
        <Text style={styles.mainCardTitle}>AI Mock Interview</Text>
        <Text style={styles.mainCardText}>
          Practice real interview questions with AI.
        </Text>
        <Text style={styles.startText}>Start Interview →</Text>
      </TouchableOpacity>

      {/* Interview History Card */}
      <TouchableOpacity
        style={styles.historyCard}
        onPress={() => router.push("/interview/history" as any)}
      >
        <View style={styles.historyIcon}>
          <Text style={{ fontSize: 27 }}>📋</Text>
        </View>

        <View style={styles.historyContent}>
          <Text style={styles.historyTitle}>Interview History</Text>
          <Text style={styles.historyText}>
            View your previous interviews and watch recordings.
          </Text>
        </View>

        <Text style={styles.historyArrow}>→</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>More Features</Text>

      <View style={styles.grid}>
        <TouchableOpacity style={styles.featureCard}>
          <Text style={styles.featureEmoji}>💻</Text>
          <Text style={styles.featureTitle}>Technical Practice</Text>
          <Text style={styles.featureText}>Improve your coding skills</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.featureCard}>
          <Text style={styles.featureEmoji}>🧠</Text>
          <Text style={styles.featureTitle}>HR Questions</Text>
          <Text style={styles.featureText}>Prepare for HR rounds</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.featureCard}>
          <Text style={styles.featureEmoji}>📊</Text>
          <Text style={styles.featureTitle}>Performance</Text>
          <Text style={styles.featureText}>Track your improvement</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.featureCard}>
          <Text style={styles.featureEmoji}>📚</Text>
          <Text style={styles.featureTitle}>Study Material</Text>
          <Text style={styles.featureText}>Learn interview concepts</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 Interview Tip</Text>
        <Text style={styles.tipText}>
          Practice speaking your answers clearly and confidently.
          Consistent practice builds confidence.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
  },
  greeting: {
    fontSize: 14,
    color: "#64748B",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1E293B",
    marginTop: 4,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 25,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  subtitle: {
    color: "#64748B",
    fontSize: 13,
    marginTop: 8,
    marginBottom: 24,
  },
  progressCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginBottom: 28,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
  },
  progressNumber: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563EB",
    marginTop: 12,
  },
  progressBackground: {
    height: 8,
    backgroundColor: "#E2E8F0",
    borderRadius: 10,
    marginTop: 10,
  },
  progressFill: {
    width: "0%",
    height: 8,
    backgroundColor: "#2563EB",
    borderRadius: 10,
  },
  progressText: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#1E293B",
    marginBottom: 15,
  },
  mainCard: {
    backgroundColor: "#2563EB",
    padding: 22,
    borderRadius: 18,
    marginBottom: 16,
  },
  cardEmoji: {
    fontSize: 30,
    marginBottom: 12,
  },
  mainCardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  mainCardText: {
    color: "#DBEAFE",
    fontSize: 13,
    marginTop: 8,
  },
  startText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    marginTop: 18,
  },
  historyCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 17,
    borderRadius: 18,
    marginBottom: 28,
    elevation: 2,
  },
  historyIcon: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#EFF6FF",
    justifyContent: "center",
    alignItems: "center",
  },
  historyContent: {
    flex: 1,
    marginLeft: 14,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
  },
  historyText: {
    fontSize: 12,
    color: "#64748B",
    marginTop: 5,
    lineHeight: 18,
  },
  historyArrow: {
    fontSize: 24,
    color: "#2563EB",
    marginLeft: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  featureCard: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 15,
    marginBottom: 14,
    elevation: 2,
  },
  featureEmoji: {
    fontSize: 25,
    marginBottom: 12,
  },
  featureTitle: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1E293B",
  },
  featureText: {
    fontSize: 11,
    color: "#64748B",
    marginTop: 6,
  },
  tipCard: {
    backgroundColor: "#EFF6FF",
    padding: 18,
    borderRadius: 15,
    marginTop: 8,
    marginBottom: 30,
  },
  tipTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#1D4ED8",
  },
  tipText: {
    fontSize: 13,
    color: "#475569",
    marginTop: 8,
    lineHeight: 20,
  },
});
