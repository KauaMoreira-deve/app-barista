import { StyleSheet } from "react-native";
import { cor, font, tamanho } from "./variaveis";

export const indexStyle = StyleSheet.create({
  container:{
    backgroundColor: cor.branco,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    marginTop: 100,
    marginBottom: 50,
  },
  subtitulo: {
    marginTop: 35,
  },
  btnComecar: {
    backgroundColor: cor.caramelo,
    borderColor: cor.caramelo,
    width: 300,
    height: 50,
    maxHeight: 50,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    marginBottom: 50,
  },
  btnTexto: {
    fontSize: tamanho.botao,
    color: cor.marrom,
    fontFamily: font.principal,
  },
  btnImage: {
    width: 40,
    height: 40,
  }


});

