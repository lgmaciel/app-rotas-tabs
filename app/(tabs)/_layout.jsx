import { Ionicons } from "@expo/vector-icons";
import { Tabs, } from "expo-router";

export default function RootLayout() {
return (
    <>
    <Tabs>
        <Tabs.Screen name="index"
        options={{
            title:"Home",
            tabBarIcon: ({color}) => 
                <Ionicons name="home" size={20} color={color} />
        }}
        ></Tabs.Screen>      

        <Tabs.Screen name="login"
        options={{
            title:"Login",
            tabBarIcon: ({color}) =>
                <Ionicons name="lock-closed" size={20} color={color}></Ionicons>,
        }}
        ></Tabs.Screen>      

        <Tabs.Screen name="sobre"
        options={{
            title:"Sobre",
            tabBarIcon: ({color}) =>
                <Ionicons name="bulb" size={20} color={color}></Ionicons>
        }}
        ></Tabs.Screen>
    </Tabs>
    </>
);
}