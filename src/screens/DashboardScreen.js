import React, { useContext, useState } from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import Icon from "react-native-vector-icons/Ionicons";
import { AuthContext } from "../context/AuthContext";
const DashboardScreen = () => {
 const { user } = useContext(AuthContext);
  return (
    <ScrollView style={styles.container}>
<Text style={styles.titlename}>Welcome {user.name}</Text>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>MyStocks</Text>
        <Icon name="notifications-outline" size={24} color="#000" />
      </View>

      {/* Portfolio Card */}
      <View style={styles.portfolioCard}>
        <Text style={styles.smallTitle}>Total Portfolio Value</Text>
        <Text style={styles.bigAmount}>₹ 2,48,520</Text>
        <Text style={styles.greenChange}>+ ₹ 3,450 (1.42%)</Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionBtn}>
          <Icon name="add-outline" size={22} color="#fff" />
          <Text style={styles.actionText}>Buy</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionBtnRed}>
          <Icon name="remove-outline" size={22} color="#fff" />
          <Text style={styles.actionText}>Sell</Text>
        </TouchableOpacity>
      </View>

      {/* Holdings Section */}
      <Text style={styles.sectionTitle}>Holdings</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.stockName}>TCS</Text>
          <Text style={styles.greenText}>+1.82%</Text>
        </View>
        <Text style={styles.stockQty}>Qty: 10</Text>
        <View style={styles.row}>
          <Text style={styles.amount}>₹ 38,250</Text>
          <Text style={styles.subText}>LTP ₹ 3,825</Text>
        </View>
      </View>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.stockName}>Reliance</Text>
          <Text style={styles.redText}>-0.54%</Text>
        </View>
        <Text style={styles.stockQty}>Qty: 6</Text>
        <View style={styles.row}>
          <Text style={styles.amount}>₹ 14,980</Text>
          <Text style={styles.subText}>LTP ₹ 2,496</Text>
        </View>
      </View>

      {/* Watchlist */}
      <Text style={styles.sectionTitle}>Watchlist</Text>

      <View style={styles.watchCard}>
        <View>
          <Text style={styles.stockName}>HDFC Bank</Text>
          <Text style={styles.subText}>₹ 1,575</Text>
        </View>
        <Text style={styles.greenText}>+0.63%</Text>
      </View>

      <View style={styles.watchCard}>
        <View>
          <Text style={styles.stockName}>Infosys</Text>
          <Text style={styles.subText}>₹ 1,428</Text>
        </View>
        <Text style={styles.redText}>-0.28%</Text>
      </View>

    </ScrollView>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F7F9",
    padding: 15,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  logo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#000",
  },

  portfolioCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    elevation: 3,
    marginBottom: 30
  },

  smallTitle: {
    color: "#777",
    fontSize: 14,
  },

  bigAmount: {
    fontSize: 30,
    fontWeight: "700",
    marginVertical: 4,
  },

  greenChange: {
    color: "green",
    fontWeight: "600",
  },

  titlename: {
    color: "#39911eff",
    fontSize:20,
    fontWeight: "700",
    alignSelf:"center"
  },

  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },

  actionBtn: {
    backgroundColor: "#0A84FF",
    width: "48%",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  actionBtnRed: {
    backgroundColor: "#FF3B30",
    width: "48%",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  actionText: {
    color: "#fff",
    fontSize: 16,
    marginTop: 2,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginVertical: 10,
  },

  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 3,
  },

  stockName: {
    fontSize: 18,
    fontWeight: "600",
  },

  stockQty: {
    fontSize: 14,
    color: "#777",
    marginBottom: 5,
  },

  amount: {
    fontSize: 20,
    fontWeight: "700",
  },

  subText: {
    fontSize: 14,
    color: "#777",
  },

  greenText: {
    color: "green",
    fontWeight: "700",
  },

  redText: {
    color: "#FF3B30",
    fontWeight: "700",
  },

  watchCard: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
    elevation: 2,
    bottom:10
  },
});
