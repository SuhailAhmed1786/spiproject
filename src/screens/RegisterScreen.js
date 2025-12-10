import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, Image, StyleSheet, Alert, ToastAndroid } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { AuthContext } from "../context/AuthContext";


const RegisterScreen = ({navigation}) => {
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setconfirmPassword] = useState("");
  const [busy, setBusy] = useState(false);

  const onSignup = async () => {
    if (!name) {
      ToastAndroid.showWithGravity(
        "Name is required",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      )
    }

    else if (!email) {
      ToastAndroid.showWithGravity(
        "Email is required",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      )
    }

    else if (!password) {
      ToastAndroid.showWithGravity(
        "Password is required",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      )
    }

    else if (!confirmPassword ) {
      ToastAndroid.showWithGravity(
        "Confirm Password is required",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      )
    }
     else if (password !== confirmPassword ) {
      ToastAndroid.showWithGravity(
        "Password does not match",
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      )
    }

    else {
      setBusy(true);
      const res = await signup(name.trim(), email.trim(), password, confirmPassword);
      setBusy(false);
      if (res.success == true) {
        ToastAndroid.showWithGravity(
          "Registration Successfully!",
          ToastAndroid.SHORT,
          ToastAndroid.CENTER
        )
        navigation.navigate('login')

      } else {
        ToastAndroid.showWithGravity(
          "Email Already exist",
          ToastAndroid.SHORT,
          ToastAndroid.CENTER
        )
      }
    }


  };


  return (

    <View style={styles.container}>

      {/* Illustration */}
      <Image
        source={require("../../assets/logo.png")}
        style={styles.image}
      />

      <View style={styles.inputContainer}>
        <AntDesign name="user" size={20} color="#777" style={styles.icon} />
        <TextInput
          placeholder="Full name"
          style={styles.input}
          onChangeText={(name) => setName(name)}
          // onBlur={handleBlur("name")}
          value={name}
        />
      </View>

      <View style={styles.inputContainer}>
        <Icon name="mail-outline" size={20} color="#777" style={styles.icon} />
        <TextInput
          placeholder="Email"
          style={styles.input}
          onChangeText={(email) => setEmail(email)}
          // onBlur={handleBlur("email")}
          value={email}
        />
      </View>


      {/* Password Input */}
      <View style={styles.inputContainer}>
        <Icon name="lock-closed-outline" size={20} color="#777" style={styles.icon} />
        <TextInput
          placeholder="Password"
          secureTextEntry
          style={styles.input}
          // onChangeText={handleChange("password")}
          onChangeText={(password) => setPassword(password)}
          // onBlur={handleBlur("password")}
          value={password}
        />
      </View>

       <View style={styles.inputContainer}>
        <Icon name="lock-closed-outline" size={20} color="#777" style={styles.icon} />
        <TextInput
          placeholder="Confirm Password"
          secureTextEntry
          style={styles.input}
          // onChangeText={handleChange("password")}
          onChangeText={(cpassword) => setconfirmPassword(cpassword)}
          // onBlur={handleBlur("password")}
          value={confirmPassword}
        />
      </View>
      


      {/* Register Button */}
      <TouchableOpacity style={styles.button} onPress={onSignup}>
        <Text style={styles.buttonText}>{busy ? 'Register...' : 'Register'}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('login')}>
              <Text style={styles.footer}>Already have an account?
                <Text style={styles.signup}>
                   Login
                </Text>
              </Text>
            </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 20,
  },
  image: {
    width: 160,
    height: 100,
    marginTop: 80,
    marginBottom: 20,
    alignSelf: "center",
    resizeMode: "contain",
  },

  title: { fontSize: 22, fontWeight: '700', marginTop: 50, color: '#0B2447' },
  subtitle: { fontSize: 14, color: '#556779', marginTop: 4 },
  inputContainer: {
    flexDirection: "row",
    width: "100%",
    backgroundColor: "#f0f0f1ff",
    borderRadius: 10,
    alignItems: "center",
    paddingHorizontal: 10,
    marginTop: 12,
    height: 50,
  },
  input: {
    flex: 1,
    fontSize: 16,
    marginLeft: 8,
  },
  errorText: {
    color: "#e51212ff",
    fontSize: 13,
    marginTop: 3,
    alignSelf: "flex-start",
  },
  forgot: {
    alignSelf: "flex-end",
    marginRight: 5,
    marginTop: 8,
    color: "#555",
  },
  button: {
    width: "100%",
    backgroundColor: "#0e3053ff",
    height: 50,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 20,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
  footer: {
    marginTop: 20,
    fontSize: 14,
    color: "#555",
    marginLeft: 10
  },
  signup: {
    color: "#195999ff",
    fontWeight: "600",
  },
  icon: {
    marginRight: 8,
  },
});

export default RegisterScreen;

