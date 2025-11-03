import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function TrabalhosManuais() {
  const navigation = useNavigation();

  const opcoes = [
    { nome: 'Bordado', tela: 'Bordado', imagem: require('../assets/bordado.jpeg') },
    { nome: 'Tricô', tela: 'Trico', imagem: require('../assets/trico.jpeg') },
    { nome: 'Crochê', tela: 'Croche', imagem: require('../assets/croche.jpeg') },
    { nome: 'Corte e Costura', tela: 'CorteCostura', imagem: require('../assets/corteecostura.jpeg') },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Logo */}
      <Image source={require('../assets/Logo.png')} style={styles.logo} resizeMode="contain" />

      {/* Título */}
      <Text style={styles.title}>Trabalhos Manuais</Text>

      {opcoes.map((opcao, index) => (
        <TouchableOpacity
          key={index}
          style={styles.button}
          onPress={() => navigation.navigate(opcao.tela)}
        >
          <Image source={opcao.imagem} style={styles.image} />
          <Text style={styles.buttonText}>{opcao.nome}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    backgroundColor: '#f5e6d3', 
    alignItems: 'center', 
    paddingTop: 40, 
    paddingBottom: 40 
  },
  logo: {
    width: 250,
    height: 250,
    marginBottom: 0,
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    color: '#C97A8B',
    marginBottom: 35, 
    textAlign: 'center' 
  },
  button: { 
    width: width * 0.8, 
    backgroundColor: '#eddabcff', 
    borderRadius: 14, 
    marginBottom: 20, 
    alignItems: 'center', 
    elevation: 4, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 3 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    paddingBottom: 10 
  },
  image: { 
    width: '100%', 
    height: 150, 
    borderTopLeftRadius: 14, 
    borderTopRightRadius: 14, 
    resizeMode: 'cover' 
  },
  buttonText: { 
    marginTop: 8, 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#C97A8B', 
    textAlign: 'center' 
  },
  backButton: { 
    marginTop: 30, 
    backgroundColor: '#C97A8B', 
    paddingVertical: 12, 
    paddingHorizontal: 24, 
    borderRadius: 20, 
    alignItems: 'center' 
  },
  backButtonText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: '700' 
  },
});
