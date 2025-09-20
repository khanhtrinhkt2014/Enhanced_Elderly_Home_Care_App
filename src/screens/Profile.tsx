import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";

export default function Profile() {
  const caregiver = {
    name: "Nguyễn Văn Chăm",
    role: "Người chăm sóc",
    avatar: "https://i.pravatar.cc/120?img=3",
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={{ uri: caregiver.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{caregiver.name}</Text>
        <Text style={styles.role}>{caregiver.role}</Text>
        <View style={styles.divider} />
        <Text style={styles.infoTitle}>Thông tin liên hệ</Text>
        <Text style={styles.infoText}>Email: nguyenvancham@example.com</Text>
        <Text style={styles.infoText}>SĐT: 0988 123 456</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa", // nền dịu mắt
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 20,
    alignItems: "center",
    padding: 30,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5, // Android shadow
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#2196f3",
  },
  name: { fontSize: 24, fontWeight: "bold", marginBottom: 5 },
  role: { fontSize: 18, color: "#555", marginBottom: 15 },
  divider: {
    width: "80%",
    height: 1,
    backgroundColor: "#ddd",
    marginVertical: 15,
  },
  infoTitle: { fontSize: 18, fontWeight: "600", marginBottom: 5 },
  infoText: { fontSize: 16, color: "#666", marginBottom: 3 },
});
