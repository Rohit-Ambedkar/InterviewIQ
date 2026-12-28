import React, { useState, useRef, useEffect } from "react";
import { useLocalSearchParams } from "expo-router";

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Alert,
} from "react-native";

import {
  CameraView,
  useCameraPermissions,
  useMicrophonePermissions,
} from "expo-camera";

import * as Speech from "expo-speech";
import * as FileSystem from "expo-file-system/legacy";

import AIAvatar3D from "../../components/AIAvatar3D";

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

  const [cameraPermission, requestCameraPermission] =
    useCameraPermissions();

  const [micPermission, requestMicPermission] =
    useMicrophonePermissions();

  const cameraRef = useRef<CameraView>(null);

  const recordingPromiseRef =
    useRef<Promise<{ uri: string } | undefined> | null>(null);

  const recordingStartedRef = useRef(false);

  const [interviewStarted, setInterviewStarted] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isEnding, setIsEnding] = useState(false);
  const [recordingUri, setRecordingUri] = useState<string | null>(null);

  const interviewerName =
    interviewer === "female"
      ? "Female AI Interviewer"
      : "Male AI Interviewer";

  const question =
    "Hello! Welcome to InterviewiQ. Please introduce yourself.";

  useEffect(() => {
    return () => {
      Speech.stop();
    };
  }, []);

  // Start interview after permissions
  const startInterview = async () => {
    try {
      let cameraGranted = cameraPermission?.granted;
      let micGranted = micPermission?.granted;

      if (!cameraGranted) {
        const result = await requestCameraPermission();
        cameraGranted = result.granted;
      }

      if (!micGranted) {
        const result = await requestMicPermission();
        micGranted = result.granted;
      }

      if (!cameraGranted || !micGranted) {
        Alert.alert(
          "Permission Required",
          "Interview recording ke liye camera aur microphone permission zaroori hai."
        );
        return;
      }

      recordingStartedRef.current = false;
      setInterviewStarted(true);
    } catch (error) {
      console.log("Permission Error:", error);
      Alert.alert("Error", "Permissions nahi mil payi.");
    }
  };

  // Camera ready hote hi recording start
  const beginRecording = () => {
    if (recordingStartedRef.current || !cameraRef.current) {
      return;
    }

    recordingStartedRef.current = true;

    try {
      const recordingPromise = cameraRef.current.recordAsync();

      recordingPromiseRef.current = recordingPromise;

      setIsRecording(true);

      recordingPromise
        .then((result) => {
          if (result?.uri) {
            setRecordingUri(result.uri);
          }
        })
        .catch((error) => {
          console.log("Camera Recording Error:", error);
        });

      // AI asks first question
      setIsSpeaking(true);

      Speech.speak(question, {
        language: "en-US",
        rate: 0.9,
        pitch: interviewer === "female" ? 1.15 : 0.9,
        onDone: () => setIsSpeaking(false),
        onStopped: () => setIsSpeaking(false),
        onError: () => setIsSpeaking(false),
      });
    } catch (error) {
      console.log("Recording Start Error:", error);
      setIsRecording(false);
      Alert.alert("Error", "Recording start nahi ho payi.");
    }
  };

  // Save recording and interview details
  const saveInterview = async (uri: string) => {
    try {
      const baseDirectory = FileSystem.documentDirectory;

      if (!baseDirectory) {
        throw new Error("App storage unavailable");
      }

      const directory = `${baseDirectory}interviews/`;

      const directoryInfo = await FileSystem.getInfoAsync(directory);

      if (!directoryInfo.exists) {
        await FileSystem.makeDirectoryAsync(directory, {
          intermediates: true,
        });
      }

      const interviewId = `interview_${Date.now()}`;
      const savedVideoUri = `${directory}${interviewId}.mp4`;

      await FileSystem.copyAsync({
        from: uri,
        to: savedVideoUri,
      });

      const historyFile = `${baseDirectory}interview-history.json`;

      const historyInfo = await FileSystem.getInfoAsync(historyFile);

      let history: any[] = [];

      if (historyInfo.exists) {
        const oldData = await FileSystem.readAsStringAsync(historyFile);
        history = JSON.parse(oldData);
      }

      const interviewRecord = {
        id: interviewId,
        date: new Date().toISOString(),
        jobRole,
        experience,
        difficulty,
        duration,
        interviewer,
        question,
        recordingUri: savedVideoUri,
        status: "completed",
      };

      history.unshift(interviewRecord);

      await FileSystem.writeAsStringAsync(
        historyFile,
        JSON.stringify(history, null, 2)
      );

      setRecordingUri(savedVideoUri);
      console.log("SAVED VIDEO PATH:",savedVideoUri);
      console.log("RECORDING SAVED SUCCESSFULLY");
      

      return true;
    } catch (error) {
      console.log("History Save Error:", error);
      return false;
    }
  };

  // End interview
  const endInterview = async () => {
    if (isEnding) return;

    setIsEnding(true);
    Speech.stop();
    setIsSpeaking(false);

    try {
      cameraRef.current?.stopRecording();

      const recordingResult = recordingPromiseRef.current
        ? await recordingPromiseRef.current
        : undefined;

      setIsRecording(false);

      if (!recordingResult?.uri) {
        Alert.alert(
          "Recording Error",
          "Recording file nahi mili. Interview history save nahi hui."
        );
        setInterviewStarted(false);
        setIsEnding(false);
        return;
      }

      const saved = await saveInterview(recordingResult.uri);

      if (saved) {
        Alert.alert(
          "Interview Completed",
          "Aapka interview aur recording automatically History file mein save ho gaya."
        );
      } else {
        Alert.alert(
          "Save Error",
          "Recording save karne mein problem hui."
        );
      }

      setInterviewStarted(false);
    } catch (error) {
      console.log("Interview End Error:", error);
      Alert.alert("Error", "Interview end karne mein problem hui.");
    } finally {
      setIsEnding(false);
      recordingStartedRef.current = false;
      recordingPromiseRef.current = null;
    }
  };

  if (!cameraPermission || !micPermission) {
    return (
      <View style={styles.center}>
        <Text>Loading permissions...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>InterviewiQ</Text>

          {interviewStarted && (
            <Text style={styles.liveText}>● LIVE</Text>
          )}
        </View>

        {!interviewStarted ? (
          <View style={styles.startCard}>
            <Text style={styles.welcomeTitle}>
              Ready for your interview?
            </Text>

            <Text style={styles.welcomeText}>
              Your camera and microphone recording will start
              automatically when you begin.
            </Text>

            <View style={styles.details}>
              <Text style={styles.detailText}>Job Role: {jobRole}</Text>
              <Text style={styles.detailText}>Experience: {experience}</Text>
              <Text style={styles.detailText}>Difficulty: {difficulty}</Text>
              <Text style={styles.detailText}>Duration: {duration}</Text>
              <Text style={styles.detailText}>
                Interviewer: {interviewerName}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.startButton}
              onPress={startInterview}
            >
              <Text style={styles.buttonText}>▶ Start Interview</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={styles.videoCallContainer}>
              <View style={styles.videoPanel}>
                <Text style={styles.panelTitle}>AI Interviewer</Text>

                <View style={styles.videoContent}>
                  <AIAvatar3D
                    gender={interviewer === "female" ? "female" : "male"}
                    isSpeaking={isSpeaking}
                  />
                </View>

                <Text style={styles.panelName}>
                  {interviewerName}
                </Text>

                <Text style={styles.panelStatus}>
                  {isSpeaking ? "Speaking..." : "Listening..."}
                </Text>
              </View>

              <View style={styles.videoPanel}>
                <Text style={styles.panelTitle}>Candidate</Text>

                <View style={styles.videoContent}>
                  <CameraView
                    ref={cameraRef}
                    style={styles.camera}
                    facing="front"
                    mode="video"
                    onCameraReady={beginRecording}
                  />
                </View>

                <Text style={styles.panelName}>You</Text>

                <Text style={styles.panelStatus}>
                  {isRecording ? "🔴 Recording..." : "Connecting..."}
                </Text>
              </View>
            </View>

            <View style={styles.questionCard}>
              <Text style={styles.questionHeading}>
                INTERVIEW QUESTION
              </Text>

              <Text style={styles.questionText}>{question}</Text>
            </View>

            <View style={styles.recordingCard}>
              <Text style={styles.recordingStatus}>
                {isRecording
                  ? "🔴 Your interview is being recorded automatically."
                  : "Preparing recording..."}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.endButton}
              onPress={endInterview}
              disabled={isEnding}
            >
              <Text style={styles.buttonText}>
                {isEnding ? "Saving Interview..." : "■ End Interview"}
              </Text>
            </TouchableOpacity>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F1F5F9",
    padding: 12,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 15,
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#1E293B",
  },

  liveText: {
    color: "#DC2626",
    fontWeight: "bold",
  },

  startCard: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 18,
    marginTop: 35,
  },

  welcomeTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1E293B",
    textAlign: "center",
  },

  welcomeText: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    marginTop: 12,
    lineHeight: 22,
  },

  details: {
    backgroundColor: "#EFF6FF",
    padding: 15,
    borderRadius: 12,
    marginTop: 22,
  },

  detailText: {
    color: "#1E293B",
    fontSize: 13,
    marginVertical: 4,
  },

  startButton: {
    backgroundColor: "#2563EB",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 25,
  },

  videoCallContainer: {
    flexDirection: "row",
    gap: 10,
  },

  videoPanel: {
    flex: 1,
    backgroundColor: "#0F172A",
    borderRadius: 15,
    overflow: "hidden",
    paddingBottom: 10,
  },

  panelTitle: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    padding: 10,
    fontSize: 12,
  },

  videoContent: {
    width: "100%",
    height: 230,
    overflow: "hidden",
    backgroundColor: "#172554",
  },

  camera: {
    flex: 1,
  },

  panelName: {
    color: "#FFFFFF",
    textAlign: "center",
    fontWeight: "bold",
    marginTop: 8,
    fontSize: 12,
  },

  panelStatus: {
    color: "#94A3B8",
    textAlign: "center",
    marginTop: 4,
    fontSize: 10,
  },

  questionCard: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 15,
    marginTop: 16,
  },

  questionHeading: {
    color: "#2563EB",
    fontWeight: "bold",
    fontSize: 12,
  },

  questionText: {
    color: "#1E293B",
    fontSize: 16,
    marginTop: 10,
    lineHeight: 24,
  },

  recordingCard: {
    backgroundColor: "#FFFFFF",
    padding: 15,
    borderRadius: 12,
    marginTop: 15,
  },

  recordingStatus: {
    color: "#334155",
    fontSize: 13,
    textAlign: "center",
  },

  endButton: {
    backgroundColor: "#DC2626",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
    marginBottom: 25,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 15,
  },
});