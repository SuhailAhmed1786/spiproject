import React from "react";
import { View, ActivityIndicator, Text, Image, StyleSheet } from "react-native";

export default function LoadingOverlay() {
  return (
    <View style={{
      flex:1, alignItems:'center', justifyContent:'center'
    }}>

  {/* <Image
        source={require("../images/spi.jpg")}
        style={styles.image}
      /> */}
      {/* <ActivityIndicator size="large" /> */}
      <Text style={{ marginTop: 12 }}>Loading...</Text>
    </View>
  );
}


const styles = StyleSheet.create({
  image: {
    width: 160,
    height: 100,
    marginTop: 80,
    marginBottom: 20,
    alignSelf: "center",
    resizeMode: "contain",
  },
})
