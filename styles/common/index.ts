import { StyleSheet } from "react-native";

const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  textPrimary: {
    backgroundColor: "red",
    color: "white",
  },

  // ===== Input style =====

  inputPrimary: {
    borderWidth: 1,
    borderColor: "gray",
    padding: 10,
    borderRadius: 5,
  },

  // ===== Column style =====
  columnPrimary: {
    flexDirection: "column",
    gap: 10,
  },

  // ===== Row style =====
  rowPrimary: {
    flexDirection: "row",
    gap: 10,
  },
});

export default commonStyles;
