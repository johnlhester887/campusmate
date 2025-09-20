import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Announcements from "./announcement";
import Features from "./features";
import DigitalID from "./id";
import Index from "./index";
import PeerConnect from "./peers";
import Schedule from "./schedule";
import Signup from "./signup";


const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Index" screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Index" component={Index} />
        <Stack.Screen name="Signup" component={Signup} />
        <Stack.Screen name="Features" component={Features} />
        <Stack.Screen name="Announcements" component={Announcements} />
        <Stack.Screen name="PeerConnect" component={PeerConnect} />
        <Stack.Screen name="DigitalID" component={DigitalID} />
        <Stack.Screen name="Schedule" component={Schedule} />
        <Stack.Screen name="Tracker" component={Tracker} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
