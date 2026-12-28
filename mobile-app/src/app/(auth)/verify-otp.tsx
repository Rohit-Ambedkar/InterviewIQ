import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, useLocalSearchParams } from "expo-router";
import axios from "axios";
import API from "@/services/api";

export default function VerifyOTPScreen() {
  const { email } = useLocalSearchParams<{ email: string }>();

  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerify = async () => {
    Alert.alert("Button Working","Verify OTP button is responding.");
    if (!email) {
      Alert.alert("Error", "Email address is missing. Please try again.");
      return;
    }

    if (!/^[0-9]{6}$/.test(otp)) {
      Alert.alert("Invalid OTP", "Please enter a valid 6-digit OTP.");
      return;
    }

    try {
      setLoading(true);

      await API.post("/auth/verify-reset-otp", {
        email,
        otp,
      });

      Alert.alert("OTP Verified", "Your OTP has been verified successfully.", [
        {
          text: "Continue",
          onPress: () =>
            router.replace({
              pathname: "/(auth)/reset-password",
              params: { email, otp },
            }),
        },
      ]);
    } catch (error) {
      let message = "OTP verification failed. Please try again.";

      if (axios.isAxiosError(error)) {
        message =
          error.response?.data?.message ||
          "Unable to connect to server.";
      }

      Alert.alert("Verification Failed", message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      Alert.alert("Error", "Email address is missing.");
      return;
    }

    try {
      setResending(true);

      const response = await API.post("/auth/forgot-password", {
        email,
      });

      setOtp("");

      Alert.alert(
        "OTP Sent",
        response.data.message || "A new OTP has been sent to your email."
      );
    } catch (error) {
      let message = "Unable to resend OTP.";

      if (axios.isAxiosError(error)) {
        message =
          error.response?.data?.message ||
          "Unable to connect to server.";
      }

      Alert.alert("Resend Failed", message);
    } finally {
      setResending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.content}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.iconContainer}>
            <Text style={styles.icon}>✉️</Text>
          </View>

          <Text style={styles.appName}>InterviewiQ</Text>
          <Text style={styles.title}>Verify Your Email</Text>

          <Text style={styles.subtitle}>
            Enter the 6-digit OTP sent to your registered email address.
          </Text>

          <View style={styles.form}>
            <Text style={styles.label}>Enter OTP</Text>

            <TextInput
              style={styles.otpInput}
              placeholder="000000"
              placeholderTextColor="#94A3B8"
              keyboardType="number-pad"
              maxLength={6}
              value={otp}
              onChangeText={(value) =>
                setOtp(value.replace(/[^0-9]/g, "").slice(0, 6))
              }
              textAlign="center"
            />

            <TouchableOpacity
              style={[
                styles.verifyButton,
                loading && styles.buttonDisabled,
              ]}
              onPress={handleVerify}
              disabled={loading || resending}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Verify OTP</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.resendButton}
              onPress={handleResend}
              disabled={loading || resending}
            >
              {resending ? (
                <ActivityIndicator color="#2563EB" />
              ) : (
                <Text style={styles.resendText}>
                  Didn't receive OTP? Resend OTP
                </Text>
              )}
            </TouchableOpacity>
          </View>

          <Text style={styles.footer}>
            Secure Account Verification • InterviewiQ
          </Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  keyboard: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  backButton: {
    position: "absolute",
    top: 20,
    left: 25,
  },
  backText: {
    color: "#2563EB",
    fontSize: 14,
    fontWeight: "600",
  },
  iconContainer: {
    width: 85,
    height: 85,
    borderRadius: 26,
    backgroundColor: "#DBEAFE",
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginBottom: 22,
  },
  icon: {
    fontSize: 38,
  },
  appName: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    color: "#2563EB",
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#0F172A",
    textAlign: "center",
    marginTop: 18,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    textAlign: "center",
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 30,
  },
  form: {
    backgroundColor: "#FFFFFF",
    padding: 22,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 12,
  },
  otpInput: {
    height: 58,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    borderRadius: 12,
    fontSize: 25,
    fontWeight: "bold",
    letterSpacing: 10,
    color: "#0F172A",
    marginBottom: 22,
  },
  verifyButton: {
    height: 53,
    backgroundColor: "#2563EB",
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },
  resendButton: {
    alignItems: "center",
    marginTop: 23,
  },
  resendText: {
    color: "#2563EB",
    fontSize: 13,
    fontWeight: "600",
  },
  footer: {
    textAlign: "center",
    color: "#94A3B8",
    fontSize: 12,
    marginTop: 30,
  },
});