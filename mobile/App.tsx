import { useState } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { processAudio } from "./src/services/api";
import { TaskItem } from "./src/types/task";
import { TaskList } from "./src/components/TaskList";

export default function App() {
  const [transcript, setTranscript] = useState("");
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");

  const handleProcessAudio = async () => {
    try {
      setIsProcessing(true);
      setError("");

      const result = await processAudio();
      console.log("processAudio resolved:", result);

      setTranscript(result.transcript);
      setTasks(result.tasks);
    } catch (err) {
      console.error("processAudio failed:", err);
      setError("Something went wrong while processing audio.");
      setTranscript("");
      setTasks([]);
    } finally {
      console.log("Leaving loading state");
      setIsProcessing(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Voice Note to Task List</Text>
          <Text style={styles.subtitle}>
            Convert a voice note into a structured task list.
          </Text>

          <Pressable
            style={[styles.button, isProcessing && styles.buttonDisabled]}
            onPress={handleProcessAudio}
            disabled={isProcessing}
          >
            <Text style={styles.buttonText}>
              {isProcessing ? "Processing..." : "Run mocked flow"}
            </Text>
          </Pressable>

          {isProcessing ? <ActivityIndicator size="large" /> : null}

          {error ? <Text style={styles.errorText}>{error}</Text> : null}

          {transcript ? (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Transcript</Text>
              <Text style={styles.transcriptText}>{transcript}</Text>
            </View>
          ) : null}

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Tasks</Text>
            <TaskList tasks={tasks} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  content: {
    width: "100%",
    maxWidth: 500,
    gap: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
  },
  button: {
    backgroundColor: "#111",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
  },
  transcriptText: {
    fontSize: 16,
    lineHeight: 22,
  },
  errorText: {
    color: "red",
    fontSize: 15,
    textAlign: "center",
  },
});
