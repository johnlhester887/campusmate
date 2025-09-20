import { StyleSheet, Text, View } from "react-native";

export default function Announcements() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📢 School Announcements</Text>
      <Text style={styles.text}>
        - Sept 20: General Assembly{"\n"}
        - Sept 25: Holiday (No Classes){"\n"}
        - Oct 1: Midterm Exams Start
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 22, fontWeight: "bold", marginBottom: 15 },
  text: { fontSize: 16, lineHeight: 24, textAlign: "center" }
});
