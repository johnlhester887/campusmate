import { View, Text, StyleSheet, Image } from "react-native";

export default function StudentID() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎓 Student ID</Text>
      <View style={styles.card}>
        <Image
          source={{ uri: "https://via.placeholder.com/100" }}
          style={styles.photo}
        />
        <View>
          <Text style={styles.name}>John Doe</Text>
          <Text>ID: 2025-12345</Text>
          <Text>Course: BSIT</Text>
        </View>
      </View>
      <View style={styles.qr}>
        <Image
          source={{ uri: "https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=2025-12345" }}
          style={{ width: 120, height: 120 }}
        />
        <Text style={{ marginTop: 10 }}>Scan for Attendance</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff", alignItems: "center" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 20 },
  card: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
  },
  photo: { width: 80, height: 80, borderRadius: 50, marginRight: 15 },
  name: { fontSize: 18, fontWeight: "bold" },
  qr: { alignItems: "center", marginTop: 20 },
});
