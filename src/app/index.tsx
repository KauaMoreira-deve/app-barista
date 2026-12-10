import { Text, View, ImageBackground, Pressable, Image } from "react-native";
import { indexStyle } from "../styles/indexStyle";
import { globalStyle } from "../styles/globalStyle";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={globalStyle.tela}>
      <ImageBackground
        source={require("@/assets/images/background.png")}
        resizeMode="stretch"
        style={globalStyle.background}
      >
        <SafeAreaView style={globalStyle.safeArea}>
          <View style={globalStyle.conteudo}>

            <View>
              <Image
                source={require("@/assets/images/logo.png")}
                style={globalStyle.logo}
              />

              <Text style={globalStyle.titulo}>
                Seja <Text style={globalStyle.spanTitulo}>bem-vindo(a)</Text>
              </Text>

              <Text style={[globalStyle.subtitulo, indexStyle.subtitulo]}>
                Mais que café, {"\n"}uma experiência para você{" "}
              </Text>
            </View>

            <Pressable style={[globalStyle.button, indexStyle.btnComecar]}
            onPress={() => router.replace("qrcode")}>

              <Text style={indexStyle.btnTexto}>Começar</Text>
              <Image
                source={require("@/assets/images/icones/navegacao/marrom_escuro/avancar.png")}
                style={indexStyle.btnImage}
              />
            </Pressable>
          </View>

        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}
