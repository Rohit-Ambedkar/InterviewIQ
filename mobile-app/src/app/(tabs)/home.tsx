import { View, Text, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>InterviewiQ</Text>
      <Text style={styles.subtitle}>Your AI Interview Dashboard</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#2563EB",
  },
  subtitle: {
    fontSize: 15,
    color: "#64748B",
    marginTop: 10,
  },
});