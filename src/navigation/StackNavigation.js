import React, { useContext } from "react";
// import { Pressable, Text, View } from 'react-native'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import TabNavigation from './TabNavigation';
import { AuthContext } from "../context/AuthContext";
import LoadingOverlay from "../screens/LoadingOverlay"
import AntDesign from "react-native-vector-icons/AntDesign"

const Stack = createNativeStackNavigator();
function StackNavigation() {
    const { user, loading, logout } = useContext(AuthContext);

    if (loading) return <LoadingOverlay /> ;
    return (
       
        <>
            <Stack.Navigator initialRouteName='login'>
                {user ? (
                    // authenticated stack
                    <Stack.Screen name="dashboard" component={TabNavigation}
                        options={{
                            headerShown: true,
                            // headerBackVisible: false,
                            title: "Home",
                            headerTitleAlign: "center",
                            headerTintColor: '#fff',
                            headerTitleStyle: { color: '#fff' },
                            headerRight: () => (
                                <AntDesign onPress={logout} name="logout" style={{ marginRight: 6, top: 5 }} size={22} color="#fff" />
                            ),
                            headerStyle: {
                                backgroundColor: '#0e3053ff',
                                 height: 80,
                                
                            },
                            contentStyle: {
                                borderTopColor: "#fff",
                                borderTopWidth: 1,
                                
                            },
                        }}
                    />
                    
                ) : (
                    // auth flow
                    <>
                        <Stack.Screen name="login" component={LoginScreen}
                            options={{
                                headerShown: false
                            }}
                        />
                        <Stack.Screen name="register" component={RegisterScreen}
                            options={{
                                headerShown: false
                            }}
                        />


                    </>
                )}
            </Stack.Navigator>
          
         </>
    );
}

export default StackNavigation
