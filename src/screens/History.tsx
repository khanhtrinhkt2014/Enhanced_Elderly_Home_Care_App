import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";

const historyData = [
  {
    id: "1",
    date: "2025-09-19",
    patient: "Nguyễn Văn A",
    activity: "Đo huyết áp và tiêm thuốc",
  },
  {
    id: "2",
    date: "2025-09-18",
    patient: "Trần Thị B",
    activity: "Tắm rửa và cho ăn sáng",
  },
  {
    id: "3",
    date: "2025-09-17",
    patient: "Nguyễn Văn A",
    activity: "Thực hiện bài tập vận động nhẹ",
  },
];

export default function History() {
  const renderItem = ({ item }: { item: (typeof historyData)[0] }) => (
    <View style={styles.card}>
      <Text style={styles.date}>{item.date}</Text>
      <Text style={styles.patient}>{item.patient}</Text>
      <Text style={styles.activity}>{item.activity}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lịch sử chăm sóc</Text>
      <FlatList
        data={historyData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    padding: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#2196f3",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 15,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  date: { fontSize: 14, color: "#999", marginBottom: 5 },
  patient: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 3 },
  activity: { fontSize: 15, color: "#555" },
});
