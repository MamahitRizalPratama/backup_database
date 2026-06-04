import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import * as Progress from "react-native-progress";

export default function App() {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Belum Backup");
  const [isRunning, setIsRunning] = useState(false);

  const startBackup = async () => {
    if (isRunning) return;

    setIsRunning(true);
    setProgress(0);
    setStatus("Memulai backup database...");

    let currentProgress = 0;

    const worker = setInterval(() => {
      currentProgress += 5;

      setProgress(currentProgress / 100);
      setStatus(`Backup ${currentProgress}%`);

      if (currentProgress >= 100) {
        clearInterval(worker);

        setStatus("Backup Selesai ✓");
        setIsRunning(false);
      }
    }, 300);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Backup Database Async
      </Text>

      <Progress.Bar
        progress={progress}
        width={300}
        height={20}
      />

      <Text style={styles.percent}>
        {Math.round(progress * 100)}%
      </Text>

      <Text style={styles.status}>
        {status}
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={startBackup}
      >
        <Text style={styles.buttonText}>
          Mulai Backup
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },

  percent: {
    fontSize: 22,
    marginTop: 15,
    fontWeight: "bold",
  },

  status: {
    marginTop: 10,
    fontSize: 16,
  },

  button: {
    marginTop: 30,
    backgroundColor: "#007AFF",
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});