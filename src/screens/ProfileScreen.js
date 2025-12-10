import React, { useState, useContext } from "react";
import {
    View,
    Text,
    Switch,
    TouchableOpacity,
    StyleSheet,
    useColorScheme,
    Image
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { AuthContext } from "../context/AuthContext";

const ProfileScreen = () => {
    const systemTheme = useColorScheme();
    const [isDark, setIsDark] = useState(systemTheme === "dark");
    const { logout } = useContext(AuthContext);

    return (
        <View
            style={[
                styles.container,
                { backgroundColor: isDark ? "#000" : "#fff" },
            ]}
        >

            {/* TOP LOGO */}
            <View style={styles.logoBox}>
                <Image
                    source={require("../../assets/logo.png")}
                    style={styles.logo}
                    resizeMode="contain"
                />
            </View>

            {/* CARD 1 — THEME TOGGLE */}
            <Text
                style={[
                    styles.cardTitle,
                    { color: isDark ? "#fff" : "#000" },
                ]}
            >
                Profile Setting
            </Text>

            <View
                style={[
                    styles.card,
                    { backgroundColor: isDark ? "#1E1E1E" : "#F7F7F7" },
                ]}
            >
                
                <View style={styles.row}>
                     {isDark ? (
                        <Ionicons name="moon" size={24} color="#bbb" />
                    ) : (
                        <Ionicons name="sunny" size={26} color="#f5b400" />
                    )}
                    <Text style={{ color: isDark ? "#ccc" : "#333", fontSize: 16, left:-60 }}>
                        Dark Mode
                    </Text>
                    <Switch value={isDark} onValueChange={() => setIsDark(!isDark)} />
                </View>
            </View>

            {/* CARD 2 — LOGOUT */}
            <View
                style={[
                    styles.card,
                    { backgroundColor: isDark ? "#1E1E1E" : "#F7F7F7" },
                ]}
            >
                <TouchableOpacity style={styles.logoutRow} onPress={logout}>
                    <Ionicons name="log-out-outline" size={26} color="#555" />
                    <Text style={{ color: isDark ? "#ccc" : "#333", fontSize: 16 }}>
                        Logout
                    </Text>
                </TouchableOpacity>
            </View>

        </View>
    );
};

export default ProfileScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        gap: 20,
    },

    logoBox: {
        alignItems: "center",
        marginBottom: 10,
        marginTop: 30,
    },

    logo: {
        width: 120,
        height: 120,
    },

    card: {
        width: "100%",
        padding: 15,
        borderRadius: 15,
        elevation: 5,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },

    cardTitle: {
        fontSize: 20,
        fontWeight: "600",
        marginBottom: 15,
    },

    row: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    logoutRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
    },

    logoutText: {
        fontSize: 16,
        fontWeight: "600",
    },
});
