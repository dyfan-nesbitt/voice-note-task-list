import { View, Text, StyleSheet } from "react-native";
import { TaskItem } from "../types/task";

type TaskListProps = {
    tasks: TaskItem[];
};

export function TaskList({ tasks }: TaskListProps) {
    if (tasks.length === 0) {
        return <Text style={styles.emptyText}>No actionable tasks found.</Text>
    }

    return (
        <View style={styles.container}>
            {tasks.map((task, index) => (
                <View key={`${task.task}-${index}`} style={styles.taskCard}>
                    <Text style={styles.taskText}>{task.task}</Text>
                    {task.time ? <Text style={styles.timeText}>{task.time}</Text> : null }
                </View>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        gap: 12
    },
    taskCard: {
        padding: 12,
        borderWidth: 1,
        borderColor: "#ddd",
        borderRadius: 8
    },
    taskText: {
        fontSize: 16,
        fontWeight: "600"
    },
    timeText: {
        marginTop: 4,
        color: "#666"
    },
    emptyText: {
        color: "#666"
    }
});