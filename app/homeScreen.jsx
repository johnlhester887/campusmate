import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📚 Welcome to CampusMate</Text>

      <View style={styles.features}>
        <TouchableOpacity
          style={styles.featureButton}
          onPress={() => router.push("/schedule")}
        >
          <Text style={styles.featureText}>✅ Class Schedule Organizer</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureButton}
          onPress={() => router.push("/assignment")}
        >
          <Text style={styles.featureText}>✅ Assignment & Exam Tracker</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureButton}
          onPress={() => router.push("/id")}
        >
          <Text style={styles.featureText}>✅ Digital ID & Attendance</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureButton}
          onPress={() => router.push("/announcements")}
        >
          <Text style={styles.featureText}>✅ School Announcements</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.featureButton}
          onPress={() => router.push("/peers")}
        >
          <Text style={styles.featureText}>✅ Peer Connect</Text>
        </TouchableOpacity>
      </View>

      {/* Log Out button stays at bottom */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.replace("/login")}
      >
        <Text style={styles.buttonText}>Log Out</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: "space-between", 
    padding: 20 
  },
  title: { 
    fontSize: 22, 
    fontWeight: "bold", 
    textAlign: "center", 
    marginBottom: 20 
  },
  features: { 
    flex: 1, 
    justifyContent: "center" 
  },
  featureButton: {
    backgroundColor: "#eacbcbff",
    padding: 12,
    borderRadius: 8,
    marginVertical: 6,
    width: "100%",
  },
  featureText: { 
    fontSize: 16, 
    textAlign: "center" 
  },
  button: {
    backgroundColor: "#FF3B30",
    padding: 12,
    borderRadius: 5,
    width: "100%",
    alignItems: "center",
  },
  buttonText: { 
    color: "#fff", 
    fontWeight: "bold" 
  },
});
