import { StyleSheet, Text, View } from "react-native";

export default function Schedule() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📅 Class Schedule</Text>
      <Text style={styles.text}>
        Monday: IT 301 – 8:00 AM {"\n"}
        Tuesday: IT 302 – 10:00 AM {"\n"}
        Wednesday: IT 303 – 1:00 PM
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  text: { fontSize: 16, lineHeight: 24, textAlign: "center" }
});
