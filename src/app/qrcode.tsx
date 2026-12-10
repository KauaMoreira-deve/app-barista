import { Text, View, ImageBackground, Pressable, Image } from "react-native";
import { qrcodeStyle } from "../styles/qrcodeStyle";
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
                Ler <Text style={globalStyle.spanTitulo}>QR Code </Text>
              </Text>

              <Text style={[globalStyle.subtitulo, qrcodeStyle.subtitulo]}>
                Aponte a camera {"\n"}para o QR Code da sua mesa{" "}
              </Text>
            </View>

            <View style={qrcodeStyle.scanner}>
                <Image source={require("@/assets/images/icones/qr_e_mesa/branco/scanner.png")} 
                style={qrcodeStyle.scannerImage}/>

            </View>

            <Text style={[globalStyle.subtitulo, qrcodeStyle.subtitulo]}>
                Permita o uso da camera para realizar a leitura
              </Text> 

            <Pressable
              style={[globalStyle.button, qrcodeStyle.btnComecar]}
              onPress={() => router.replace("/")}
            >
              <Text style={qrcodeStyle.btnTexto}>Scanner</Text>
              <Image
                source={require("@/assets/images/icones/qr_e_mesa/marrom_escuro/scanner.png")}
                style={qrcodeStyle.btnImage}
              />
            </Pressable>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}
