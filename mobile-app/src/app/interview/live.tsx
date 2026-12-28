import React, { useState, useEffect } from "react";
import { useLocalSearchParams } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from "react-native";

import { CameraView, useCameraPermissions } from "expo-camera";
import * as Speech from "expo-speech";

import {
  useAudioRecorder,
  RecordingPresets,
  AudioModule,
  setAudioModeAsync,
} from "expo-audio";

export default function InterviewScreen() {
  const {
    jobRole = "Full Stack Developer",
    experience = "Fresher",
    difficulty = "Medium",
    duration = "30 Minutes",
    interviewer = "male",
  } = useLocalSearchParams<{
    jobRole: string;
    experience: string;
    difficulty: string;
    duration: string;
    interviewer: string;
  }>();

  const interviewerName =
    interviewer === "female"
      ? "Female AI Interviewer"
      : "Male AI Interviewer";

  const interviewerEmoji =
    interviewer === "female" ? "👩🏻‍💼" : "👨🏻‍💼";

  const [permission, requestPermission] = useCameraPermissions();

  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedUri, setRecordedUri] = useState<string | null>(null);

  const [question] = useState(
    "Hello! Welcome to InterviewiQ. Please introduce yourself."
  );

  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  const speakQuestion = () => {
    Speech.stop();

    Speech.speak(question, {
      language: "en-US",
      rate: 0.9,
      pitch: interviewer === "female" ? 1.15 : 0.9,
    });
  };

  const startRecording = async () => {
    try {
      const result =
        await AudioModule.requestRecordingPermissionsAsync();

      if (!result.granted) {
        alert("Microphone permission is required!");
        return;
      }

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      await audioRecorder.prepareToRecordAsync();
      audioRecorder.record();

      setIsRecording(true);
      setMicOn(true);
      setRecordedUri(null);
    } catch (error) {
      console.log("Recording Error:", error);
      alert("Recording start nahi ho payi.");
    }
  };

  const stopRecording = async () => {
    try {
      await audioRecorder.stop();

      setIsRecording(false);
      setRecordedUri(audioRecorder.uri ?? null);

      await setAudioModeAsync({
        allowsRecording: false,
        playsInSilentMode: true,
      });

      alert("Your answer has been recorded!");
    } catch (error) {
      console.log("Stop Recording Error:", error);
      alert("Recording stop nahi ho payi.");
    }
  };

  const toggleMicrophone = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const endInterview = async () => {
    Speech.stop();

    if (isRecording) {
      await stopRecording();
    }

    setCameraOn(false);
    alert("Interview Ended");
  };

  if (!permission) {
    return (
      <View style={styles.center}>
        <Text>Loading Camera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permissionText}>
          Camera permission is required for video interview.
        </Text>

        <TouchableOpacity
          style={styles.permissionButton}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>Allow Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>InterviewiQ</Text>
          <Text style={styles.liveText}>● LIVE INTERVIEW</Text>
        </View>

        {/* Interview Setup Details */}
        <View style={styles.setupInfoCard}>
          <Text style={styles.setupInfoTitle}>
            INTERVIEW DETAILS
          </Text>

          <Text style={styles.setupInfoText}>
            Job Role: {jobRole}
          </Text>

          <Text style={styles.setupInfoText}>
            Experience: {experience}
          </Text>

          <Text style={styles.setupInfoText}>
            Difficulty: {difficulty}
          </Text>

          <Text style={styles.setupInfoText}>
            Duration: {duration}
          </Text>

          <Text style={styles.setupInfoText}>
            AI Interviewer: {interviewerName}
          </Text>
        </View>

        {/* Candidate Camera */}
        <View style={styles.cameraContainer}>
          {cameraOn ? (
            <CameraView style={styles.camera} facing="front" />
          ) : (
            <View style={styles.cameraOff}>
              <Text style={styles.cameraOffText}>Camera Off</Text>
            </View>
          )}

          <View style={styles.cameraLabel}>
            <Text style={styles.labelText}>You</Text>
          </View>
        </View>

        {/* AI Interviewer */}
        <View style={styles.interviewerCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {interviewerEmoji}
            </Text>
          </View>

          <View style={styles.interviewerInfo}>
            <Text style={styles.interviewerName}>
              {interviewerName}
            </Text>
            <Text style={styles.interviewerStatus}>
              3D AI Interviewer Preview
            </Text>
          </View>

          <Text style={styles.soundIcon}>🔊</Text>
        </View>

        {/* Question */}
        <View style={styles.questionCard}>
          <Text style={styles.questionHeading}>
            INTERVIEW QUESTION
          </Text>

          <Text style={styles.questionText}>{question}</Text>

          <TouchableOpacity
            style={styles.speakButton}
            onPress={speakQuestion}
          >
            <Text style={styles.buttonText}>
              🔊 Hear Question
            </Text>
          </TouchableOpacity>
        </View>

        {/* Candidate Answer Recording */}
        <View style={styles.recordingCard}>
          <Text style={styles.recordingHeading}>
            YOUR ANSWER
          </Text>

          <Text style={styles.recordingStatus}>
            {isRecording
              ? "🔴 Recording your answer..."
              : recordedUri
              ? "✅ Recording saved successfully"
              : "Tap below and speak your answer"}
          </Text>

          <TouchableOpacity
            style={[
              styles.recordButton,
              isRecording && styles.stopButton,
            ]}
            onPress={toggleMicrophone}
          >
            <Text style={styles.buttonText}>
              {isRecording
                ? "⏹ Stop Recording"
                : "🎙️ Start Recording"}
            </Text>
          </TouchableOpacity>

          {recordedUri && (
            <Text style={styles.savedText}>
              Your audio is saved locally for now.
            </Text>
          )}
        </View>

        {/* Interview Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={[
              styles.controlButton,
              !micOn && styles.controlOff,
            ]}
            onPress={() => {
              if (!isRecording) {
                setMicOn(!micOn);
              }
            }}
          >
            <Text style={styles.controlEmoji}>
              {micOn ? "🎙️" : "🔇"}
            </Text>
            <Text style={styles.controlLabel}>Mic</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.controlButton,
              !cameraOn && styles.controlOff,
            ]}
            onPress={() => setCameraOn(!cameraOn)}
          >
            <Text style={styles.controlEmoji}>
              {cameraOn ? "📹" : "🚫"}
            </Text>
            <Text style={styles.controlLabel}>Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.endButton}
            onPress={endInterview}
          >
            <Text style={styles.endButtonText}>End Call</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 25,
  },

  permissionText: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 20,
  },

  permissionButton: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 12,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 18,
    marginTop: 10,
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#1E293B",
  },

  liveText: {
    color: "#DC2626",
    fontWeight: "bold",
    fontSize: 12,
  },

  setupInfoCard: {
    backgroundColor: "#DBEAFE",
    padding: 14,
    borderRadius: 12,
    marginBottom: 15,
  },

  setupInfoTitle: {
    color: "#1D4ED8",
    fontSize: 12,
    fontWeight: "bold",
    marginBottom: 8,
  },

  setupInfoText: {
    color: "#1E293B",
    fontSize: 13,
    marginTop: 4,
  },

  cameraContainer: {
    height: 270,
    backgroundColor: "#0F172A",
    borderRadius: 18,
    overflow: "hidden",
  },

  camera: {
    flex: 1,
  },

  cameraOff: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  cameraOffText: {
    color: "#FFFFFF",
    fontSize: 18,
  },

  cameraLabel: {
    position: "absolute",
    bottom: 12,
    left: 12,
    backgroundColor: "#00000099",
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 8,
  },

  labelText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  interviewerCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 15,
    marginTop: 16,
  },

  avatar: {
    width: 55,
    height: 55,
    borderRadius: 28,
    backgroundColor: "#2563EB",
    justifyContent: "center",
    alignItems: "center",
  },

  avatarText: {
    fontSize: 30,
  },

  interviewerInfo: {
    flex: 1,
    marginLeft: 12,
  },

  interviewerName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#1E293B",
  },

  interviewerStatus: {
    color: "#64748B",
    marginTop: 4,
    fontSize: 12,
  },

  soundIcon: {
    fontSize: 22,
  },

  questionCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 15,
    marginTop: 16,
  },

  questionHeading: {
    fontSize: 11,
    fontWeight: "bold",
    color: "#2563EB",
    letterSpacing: 1,
  },

  questionText: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1E293B",
    lineHeight: 25,
    marginTop: 12,
  },

  speakButton: {
    backgroundColor: "#2563EB",
    padding: 13,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 18,
  },

  recordingCard: {
    backgroundColor: "#FFFFFF",
    padding: 18,
    borderRadius: 15,
    marginTop: 16,
  },

  recordingHeading: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#2563EB",
  },

  recordingStatus: {
    fontSize: 14,
    color: "#334155",
    marginTop: 12,
  },

  recordButton: {
    backgroundColor: "#16A34A",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 16,
  },

  stopButton: {
    backgroundColor: "#DC2626",
  },

  savedText: {
    fontSize: 12,
    color: "#16A34A",
    marginTop: 12,
  },

  controls: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    marginTop: 25,
    marginBottom: 25,
  },

  controlButton: {
    backgroundColor: "#FFFFFF",
    padding: 13,
    borderRadius: 13,
    alignItems: "center",
    minWidth: 75,
  },

  controlOff: {
    backgroundColor: "#FEE2E2",
  },

  controlEmoji: {
    fontSize: 23,
  },

  controlLabel: {
    fontSize: 11,
    color: "#334155",
    marginTop: 5,
  },

  endButton: {
    backgroundColor: "#DC2626",
    paddingVertical: 17,
    paddingHorizontal: 20,
    borderRadius: 13,
  },

  endButtonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});