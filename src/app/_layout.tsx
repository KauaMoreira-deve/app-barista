import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useFonts } from "expo-font";

export default function RootLayout() {

  const [carregar, erro] = useFonts({
    Geometry_pro: require("@/assets/fonts/GeometrySoftPro-Bold.otf"),

  });

  if(erro){
    throw erro;
  }else if(!carregar){
    return null;
  }

  return (
    <SafeAreaProvider>
        <Stack screenOptions={{headerShown: false, }} />
    </SafeAreaProvider>
  );
}