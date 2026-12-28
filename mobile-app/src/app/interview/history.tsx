import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as FileSystem from "expo-file-system/legacy";
import { VideoView, useVideoPlayer } from "expo-video";

type ConversationMessage = {
  role: "ai" | "user";
  text: string;
};

type InterviewRecord = {
  id: string;
  date: string;
  jobRole: string;
  experience: string;
  difficulty: string;
  duration: string;
  interviewer: string;
  question?: string;
  conversation?: ConversationMessage[];
  recordingUri?: string;
  status?: string;
};

function InterviewVideo({ uri }: { uri: string }) {
  const player = useVideoPlayer(uri, (player) => {
    player.loop = false;
    player.muted = false;
  });

  return (
    <View style={styles.videoContainer}>
      <VideoView
        player={player}
        style={styles.video}
        nativeControls
        contentFit="contain"
      />
    </View>
  );
}

export default function InterviewHistory() {
  const [interviews, setInterviews] = useState<InterviewRecord[]>([]);
  const [loading, setLoading] = useState(true);

  const loadHistory = async () => {
    try {
      setLoading(true);

      const directory =
        FileSystem.documentDirectory + "interviews/";

      const historyPath = directory + "interview-history.json";

      const directoryInfo =
        await FileSystem.getInfoAsync(directory);

      if (!directoryInfo.exists) {
        setInterviews([]);
        return;
      }

      const fileInfo =
        await FileSystem.getInfoAsync(historyPath);

      if (!fileInfo.exists) {
        setInterviews([]);
        return;
      }

      const content =
        await FileSystem.readAsStringAsync(historyPath);

      const parsed = JSON.parse(content);

      setInterviews(Array.isArray(parsed) ? parsed.reverse() : []);
    } catch (error) {
      console.log("History loading error:", error);
      Alert.alert("Error", "Interview history load nahi ho saki.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, []);

  const formatDate = (date: string) => {
    const parsed = new Date(date);

    if (isNaN(parsed.getTime())) {
      return date || "Date unavailable";
    }

    return parsed.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.heading}>Interview History</Text>
            <Text style={styles.subtitle}>
              Review your previous interviews
            </Text>
          </View>

          <TouchableOpacity
            style={styles.refreshButton}
            onPress={loadHistory}
          >
            <Text style={styles.refreshText}>Refresh</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsCard}>
          <Text style={styles.statsLabel}>
            Total Interviews
          </Text>
          <Text style={styles.statsNumber}>
            {interviews.length}
          </Text>
          <Text style={styles.statsDescription}>
            Your interview practice sessions
          </Text>
        </View>

        <Text style={styles.sectionTitle}>
          Previous Interviews
        </Text>

        {loading ? (
          <ActivityIndicator
            size="large"
            color="#2563eb"
            style={{ marginTop: 40 }}
          />
        ) : interviews.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🎥</Text>
            <Text style={styles.emptyTitle}>
              No Interviews Yet
            </Text>
            <Text style={styles.emptyText}>
              Complete your first interview and it will
              automatically appear here.
            </Text>
          </View>
        ) : (
          interviews.map((item, index) => (
            <View key={item.id || String(index)} style={styles.interviewCard}>
              <View style={styles.cardHeader}>
                <View style={styles.roleContainer}>
                  <Text style={styles.roleIcon}>💼</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.role}>
                      {item.jobRole || "Interview"}
                    </Text>
                    <Text style={styles.date}>
                      {formatDate(item.date)}
                    </Text>
                  </View>
                </View>

                <View style={styles.completedBadge}>
                  <Text style={styles.completedText}>
                    Completed
                  </Text>
                </View>
              </View>

              <View style={styles.detailsRow}>
                <Text style={styles.detail}>
                  {item.experience || "Fresher"}
                </Text>
                <Text style={styles.detail}>
                  {item.difficulty || "Medium"}
                </Text>
                <Text style={styles.detail}>
                  {item.duration || "30 Minutes"}
                </Text>
              </View>

              {item.recordingUri ? (
                <>
                  <Text style={styles.videoTitle}>
                    Interview Recording
                  </Text>
                  <InterviewVideo uri={item.recordingUri} />
                </>
              ) : (
                <View style={styles.noVideo}>
                  <Text style={styles.noVideoText}>
                    Video recording unavailable
                  </Text>
                </View>
              )}

              <Text style={styles.conversationTitle}>
                Interview Conversation
              </Text>

              {item.conversation &&
              item.conversation.length > 0 ? (
                item.conversation.map((message, messageIndex) => (
                  <View
                    key={messageIndex}
                    style={[
                      styles.message,
                      message.role === "user"
                        ? styles.userMessage
                        : styles.aiMessage,
                    ]}
                  >
                    <Text style={styles.messageRole}>
                      {message.role === "user"
                        ? "You"
                        : "AI Interviewer"}
                    </Text>
                    <Text style={styles.messageText}>
                      {message.text}
                    </Text>
                  </View>
                ))
              ) : (
                <View style={styles.message}>
                  <Text style={styles.messageRole}>
                    AI Interviewer
                  </Text>
                  <Text style={styles.messageText}>
                    {item.question ||
                      "Conversation transcript is not available for this interview."}
                  </Text>
                </View>
              )}
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f3f6fb",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 22,
  },
  heading: {
    fontSize: 25,
    fontWeight: "800",
    color: "#172554",
  },
  subtitle: {
    fontSize: 13,
    color: "#64748b",
    marginTop: 5,
  },
  refreshButton: {
    backgroundColor: "#dbeafe",
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
  },
  refreshText: {
    color: "#1d4ed8",
    fontWeight: "700",
  },
  statsCard: {
    backgroundColor: "#172554",
    padding: 22,
    borderRadius: 18,
    marginBottom: 28,
  },
  statsLabel: {
    color: "#bfdbfe",
    fontSize: 14,
  },
  statsNumber: {
    color: "#ffffff",
    fontSize: 38,
    fontWeight: "800",
    marginTop: 5,
  },
  statsDescription: {
    color: "#cbd5e1",
    fontSize: 12,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#172554",
    marginBottom: 15,
  },
  emptyCard: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 30,
    alignItems: "center",
  },
  emptyIcon: {
    fontSize: 42,
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#172554",
  },
  emptyText: {
    color: "#64748b",
    textAlign: "center",
    marginTop: 8,
    lineHeight: 20,
  },
  interviewCard: {
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 16,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  roleContainer: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  roleIcon: {
    fontSize: 25,
    marginRight: 10,
  },
  role: {
    fontSize: 16,
    fontWeight: "800",
    color: "#172554",
  },
  date: {
    color: "#64748b",
    fontSize: 11,
    marginTop: 4,
  },
  completedBadge: {
    backgroundColor: "#dcfce7",
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  completedText: {
    color: "#15803d",
    fontSize: 10,
    fontWeight: "700",
  },
  detailsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 16,
    marginBottom: 18,
  },
  detail: {
    color: "#475569",
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 8,
    fontSize: 11,
  },
  videoTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#172554",
    marginBottom: 10,
  },
  videoContainer: {
    height: 190,
    backgroundColor: "#0f172a",
    borderRadius: 12,
    overflow: "hidden",
  },
  video: {
    width: "100%",
    height: "100%",
  },
  noVideo: {
    height: 100,
    backgroundColor: "#f1f5f9",
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  noVideoText: {
    color: "#64748b",
    fontSize: 12,
  },
  conversationTitle: {
    fontSize: 15,
    fontWeight: "800",
    color: "#172554",
    marginTop: 20,
    marginBottom: 10,
  },
  message: {
    padding: 12,
    borderRadius: 10,
    marginBottom: 9,
    backgroundColor: "#eff6ff",
  },
  aiMessage: {
    backgroundColor: "#eff6ff",
  },
  userMessage: {
    backgroundColor: "#ecfdf5",
  },
  messageRole: {
    color: "#1d4ed8",
    fontSize: 11,
    fontWeight: "800",
    marginBottom: 5,
  },
  messageText: {
    color: "#334155",
    fontSize: 13,
    lineHeight: 19,
  },
});