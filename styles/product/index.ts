import { StyleSheet } from "react-native";

const productStylesScreen = StyleSheet.create({
   listContent: {
      padding: 16,
      paddingBottom: 24,
   },

   card: {
      flexDirection: "row",
      gap: 15,
      padding: 12,
      borderRadius: 14,
      backgroundColor: "#fff",
      borderWidth: 1,
      borderColor: "#eee",
      alignItems: "flex-start",
      marginBottom: 12,
   },

   image: {
      width: 78,
      height: 78,
   },

   imageWrrapper: {
      width: 92,
      height: 92,
      borderRadius: 12,
      backgroundColor: "#f6f7f9",
      overflow: "hidden",
      alignItems: "center",
      justifyContent: "center",
   },

   info: {
      flex: 1,
      gap: 6,
      paddingRight: 12,
   },

   title: {
      fontSize: 15,
      fontWeight: "700",
      color: "#1d1d1d",
      lineHeight: 20,
   },

   desc: {
      fontSize: 12,
      color: "#666",
      lineHeight: 16,
   },

   price: {
      fontSize: 16,
      fontWeight: "800",
      color: "#1d1d1d",
   },

   /* ===== CREATE BUTTON ===== */
   createBtn: {
      backgroundColor: "#2563eb",
      padding: 14,
      borderRadius: 12,
      margin: 16,
      alignItems: "center",
   },

   createBtnText: {
      color: "#fff",
      fontWeight: "700",
      fontSize: 15,
   },

   /* ===== MODAL ===== */
   modalOverlay: {
      flex: 1,
      backgroundColor: "rgba(0,0,0,0.4)",
      justifyContent: "center",
      padding: 20,
   },

   modalContainer: {
      backgroundColor: "#fff",
      borderRadius: 16,
      padding: 20,
      gap: 12,
   },

   modalTitle: {
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 8,
   },

   input: {
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 10,
      padding: 12,
      fontSize: 14,
   },

   modalActions: {
      flexDirection: "row",
      gap: 10,
      marginTop: 10,
   },

   btnPrimary: {
      flex: 1,
      backgroundColor: "#2563eb",
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
   },

   btnPrimaryText: {
      color: "#fff",
      fontWeight: "700",
   },

   btnCancel: {
      flex: 1,
      backgroundColor: "#e5e7eb",
      padding: 12,
      borderRadius: 10,
      alignItems: "center",
   },

   btnCancelText: {
      fontWeight: "700",
   },

   pickerWrapper: {
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 10,
      overflow: "hidden",
   },
});

export default productStylesScreen;
