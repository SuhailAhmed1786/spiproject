import React, { useContext, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ToastAndroid } from "react-native";
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign'
import { AuthContext } from "../context/AuthContext";

const LoginScreen = ({ navigation }) => {

  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [show, setShow] = useState(false)

  const onLogin = async () => {
    if (!email || !password) {
      return ToastAndroid.showWithGravity(
        `Email and password are required`,
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      )
    }
    setBusy(true);
    const res = await login(email.trim(), password);
    setBusy(false);
    if (!res.success) {
      ToastAndroid.showWithGravity(
        `Login failed", ${res.message}`,
        ToastAndroid.SHORT,
        ToastAndroid.CENTER
      )
    } else {
      navigation.navigate('dashboard')
    }
  }


  return (

    <View style={styles.container}>
      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>Sign in to continue</Text>

      <>
        {/* Email Input */}
        <View style={styles.inputContainer}>
          <Icon name="mail-outline" size={20} color="#777" style={styles.icon} />
          <TextInput
            placeholder="Email"
            style={styles.input}
            onChangeText={(email) => setEmail(email)}
            value={email}
          />
        </View>

        {/* Password Input */}
        <View style={styles.inputContainer}>
          <Icon
            name="lock-closed-outline"
            size={20}
            color="#777"
            style={styles.icon}
          />

          <TextInput
            placeholder="Password"
            secureTextEntry={!show}   // 👈 change here
            style={styles.input}
            value={password}
            onChangeText={setPassword}
          />

          <TouchableOpacity onPress={() => setShow(!show)}>
            <Icon
              name={show ? "eye-outline" : "eye-off-outline"}
              size={22}
              color="#777"
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.button} onPress={onLogin}>
          <Text style={styles.buttonText}>{busy ? "Logging in..." : "Login"}</Text>
        </TouchableOpacity>


      </>
      {/* Footer */}
      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => navigation.navigate('register')}>
        <Text style={styles.footer}>Don’t you have an account?
          <Text style={styles.signup}>
            Register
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
  eyeIcon: {
    paddingHorizontal: 6,
  },
});


export default LoginScreen;

