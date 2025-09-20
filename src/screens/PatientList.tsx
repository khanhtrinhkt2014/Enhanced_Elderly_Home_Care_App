import React from "react";
import { View, FlatList, StyleSheet } from "react-native";
import CardPatient from "../components/CardPatient";

const patients = [
  {
    id: 1,
    name: "Nguyễn Văn A",
    age: 80,
    condition: "Khó đi lại",
    avatar: "https://i.pravatar.cc/60?img=1",
  },
  {
    id: 2,
    name: "Trần Thị B",
    age: 75,
    condition: "Tiểu đường",
    avatar: "https://i.pravatar.cc/60?img=2",
  },
];

export default function PatientList() {
  return (
    <View style={styles.container}>
      <FlatList
        data={patients}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CardPatient patient={item} onPress={null} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: "#fff" },
});
