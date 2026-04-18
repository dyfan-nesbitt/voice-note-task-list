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
import {
  requestRecordingPermissionsAsync,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
  RecordingPresets,
} from "expo-audio";
import { processAudio } from "./src/services/api";
import { TaskItem } from "./src/types/task";
import { TaskList } from "./src/components/TaskList";

export default function App() {
  const [transcript, setTranscript] = useState("");
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [recordingUri, setRecordingUri] = useState<string | null>(null);

  const recorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(recorder);

  const handleStartRecording = async () => {
    try {
      setError("");

      const permission = await requestRecordingPermissionsAsync();

      if(!permission.granted) {
        setError("Microphone permission is required to record audio.");
        return;
      }

      await setAudioModeAsync({
        allowsRecording: true,
        playsInSilentMode: true,
      });

      await recorder.prepareToRecordAsync();
      recorder.record();
      setRecordingUri(null);
    } catch (err) {
      console.error("start recording failed:", err);
      setError("Could not start recording.");
    }
  };

  const handleStopRecording = async () => {
    try {
      await recorder.stop();

      const uri = recorder.uri ?? null;

      if(!uri) {
        setError("Recording finished, but no audio file was created.");
        return;
      }

      setRecordingUri(uri);

      await setAudioModeAsync({
        allowsRecording: false,
        playsInSilentMode: true,
      });
    } catch (err) {
      console.error("stop recording failed:", err);
      setError("Could not stop recording.");
    }
  };

  const handleProcessAudio = async () => {
    try {
      if (!recordingUri) {
        setError("Please record an audio clip first.");
        return;
      }

      setIsProcessing(true);
      setError("");

      const result = await processAudio(recordingUri);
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

          <View style={styles.row}>
            {!recorderState.isRecording ? (
              <Pressable style={styles.button} onPress={handleStartRecording}>
                <Text style={styles.buttonText}>Start Recording</Text>
              </Pressable> 
            ) : (
              <Pressable
                style={[styles.button, styles.stopButton]}
                onPress={handleStopRecording} 
              >
                <Text style={styles.buttonText}>Stop Recording</Text>
              </Pressable>
            )}
          </View>

          <Text style={styles.metaText}>
            Recording: {recorderState.isRecording ? "Yes" : "No"}
          </Text>

          <Text style={styles.metaText}>
            Duration: {Math.round((recorderState.durationMillis ?? 0) / 1000)}s
          </Text>  

          {recordingUri ? (
            <Text style={styles.metaText}>Recorded audio saved successfully.</Text>
          ) : (
            <Text style={styles.metaText}>No recording captured yet.</Text>
          )}

          <Pressable
            style={[
              styles.button, 
              (isProcessing || !recordingUri) && styles.buttonDisabled
            ]}
            onPress={handleProcessAudio}
            disabled={isProcessing || !recordingUri}
          >
            <Text style={styles.buttonText}>
              {isProcessing ? "Processing..." : "Process recording"}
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
  row: {
    gap: 12,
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
  stopButton: {
    backgroundColor: "#8b0000",
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  metaText: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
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
