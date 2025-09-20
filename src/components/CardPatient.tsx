import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function CardPatient({ patient, onPress }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: patient.avatar }} style={styles.avatar} />
      <View style={styles.info}>
        <Text style={styles.name}>{patient.name}</Text>
        <Text style={styles.age}>Tuổi: {patient.age}</Text>
        <Text style={styles.condition}>Tình trạng: {patient.condition}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 15,
    backgroundColor: "#f0f8ff",
    borderRadius: 10,
    marginVertical: 8,
    alignItems: "center",
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  age: {
    fontSize: 14,
    color: "#555",
  },
  condition: {
    fontSize: 14,
    color: "#888",
  },
});
