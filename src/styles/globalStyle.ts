import { StyleSheet } from 'react-native';

import { cor, font, tamanho } from './variaveis';


export const globalStyle = StyleSheet.create({
    tela: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: cor.marrom,
    },
    safeArea: {
        flex: 1,
        alignItems: 'center',
    },
    background: {
        maxWidth: 430,
        width: '100%',
        height: '100%',
        
    },
    conteudo: {
        width: '95%',
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        
    },
    logo: {
        width: 300,
        height: 150,
        marginTop: 50,
    },
    titulo: {
        color: cor.branco,
        fontSize: tamanho.titulo,
        fontFamily: font.principal,
        textAlign: 'center',
    },
    spanTitulo: {
        color: cor.caramelo,
    },
    subtitulo: {
        color: cor.branco,
        fontSize: tamanho.subtitulo,
        fontFamily: font.principal,
        textAlign: 'center',
        
    },
    button: {
        borderRadius: 10,
        borderWidth: 2,
        
    },
    
}); 