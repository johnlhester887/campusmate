import { useState } from "react";
import { Button, FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Assignments() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);

  const addTask = () => {
    if (input.trim() === "") return;

    if (editingId) {
      // update task
      setTasks(
        tasks.map((task) =>
          task.id === editingId ? { ...task, title: input } : task
        )
      );
      setEditingId(null);
    } else {
      // add new task
      setTasks([...tasks, { id: Date.now().toString(), title: input }]);
    }

    setInput("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const editTask = (id) => {
    const task = tasks.find((t) => t.id === id);
    setInput(task.title);
    setEditingId(id);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Assignments & Exams</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter task or exam..."
        value={input}
        onChangeText={setInput}
      />
      <Button
        title={editingId ? "Update Task" : "Add"}
        onPress={addTask}
      />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.taskRow}>
            <Text style={styles.task}>• {item.title}</Text>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => editTask(item.id)}>
                <Text style={styles.edit}>✏️</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => deleteTask(item.id)}>
                <Text style={styles.delete}>🗑️</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  title: { fontSize: 20, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 8 },
  taskRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 5,
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderColor: "#ddd",
  },
  task: { fontSize: 16 },
  actions: { flexDirection: "row", gap: 10 },
  edit: { marginRight: 15, fontSize: 18, color: "blue" },
  delete: { fontSize: 18, color: "red" },
});
