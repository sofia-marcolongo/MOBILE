import { createNativeStackNavigator } from "@react-navigation/native-stack";

import DetalheScreen from "../screens/DetalheScreen";
import HomeScreen from "../screens/HomeScreen";

const Stack = createNativeStackNavigator();


export default function StackNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}
      initialRoutName="Home">
        <Stack.Screen name="Home" component={HomeScreen}/>  {/*TODO: registrar Stack.Screen HomeScreen com name="Home"*/}
        <Stack.Screen name="Detalhe" component={DetalheScreen}/>  {/*TODO: registrar Stack.Screen DetalheScreen com name="Detalhe"*/}
    </Stack.Navigator>
  );
}
