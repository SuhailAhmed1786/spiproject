import React, { createContext, useState, useEffect } from "react";
import { View, ToastAndroid } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { loginRequest, signupRequest, profileRequest } from "../database/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // {id, name, email}
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    // try auto-login on start
    (async () => {
      try {
        const tokenStored = await AsyncStorage.getItem("token");
        if (tokenStored) {
          // verify by calling protected route
          const res = await profileRequest(tokenStored);
          if (res?.data?.user) {
            setToken(tokenStored);
            setUser(res.data.user);
          } else {
            await AsyncStorage.removeItem("token");
          }
        }
      } catch (err) {
        // ignore
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const signup = async (name, email, password, confirmPassword) => {
    try {
      const res = await signupRequest(name, email, password, confirmPassword);
      if (res.data?.token) {
        await AsyncStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        return { success: true };
      }
      return { success: false, message: res.data?.message || "Signup failed" };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };

  const login = async (email, password) => {
    try {
      const res = await loginRequest(email, password);
      if (res.data?.token) {
        await AsyncStorage.setItem("token", res.data.token);
        setToken(res.data.token);
        setUser(res.data.user);
        return { success: true };
      }
      return { success: false, message: res.data?.message || "Login failed" };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || err.message };
    }
  };


  const logout = async () => {
    setUser(null);
    setToken(null);
    await AsyncStorage.removeItem("token");
    ToastAndroid.showWithGravity(
      "User Logout Successfully!",
      ToastAndroid.SHORT,
      ToastAndroid.CENTER
    )
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
