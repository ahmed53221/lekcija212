import {Ionicons} from "@expo/vector-icons";
import React from "react";
import {View, Text, StyleSheet} from "react-native";

type Props = {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
};

export default function iconCard({icon, title}: Props) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={32} color="#4B5563" />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 100,
    height: 100,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    margin: 10,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },

    title: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "600",
  },
});