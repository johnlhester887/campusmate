import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Features() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📌 CampusMate — Features</Text>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/announcement")}>
        <Text style={styles.buttonText}>📢 Announcements</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/peers")}>
        <Text style={styles.buttonText}>👥 Peer Connect</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/id")}>
        <Text style={styles.buttonText}>🆔 Digital ID</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/schedule")}>
        <Text style={styles.buttonText}>📅 Class Schedule</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.button} onPress={() => router.push("/assignment")}>
        <Text style={styles.buttonText}>📝 Assignment Tracker</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  button: { backgroundColor: "#007bff", padding: 15, marginVertical: 8, borderRadius: 8, width: "80%" },
  buttonText: { color: "#fff", fontSize: 16, textAlign: "center" },
});
