import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome5 } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

const Cadastro = () => {
  const navigation = useNavigation();

  const buttons = [
    {
      title: 'Cadastrar Produtos',
      screen: 'CadastrarProdutos',
      icon: <FontAwesome5 name="shopping-bag" size={28} color="#C97A8B" />,
    },
    {
      title: 'Cadastrar Trabalhos Manuais',
      screen: 'CadastrarTrabalhosManuais',
      icon: <FontAwesome5 name="cut" size={28} color="#C97A8B" />,
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Logo */}
      <Image
        source={require('../assets/Logo.png')} 
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.header}>Cadastro</Text>

      <View style={styles.buttonContainer}>
        {buttons.map((btn, index) => (
          <TouchableOpacity
            key={index}
            onPress={() => navigation.navigate(btn.screen)}
          >
            <LinearGradient
              colors={['#eddabcff', '#eddabcff']}
              start={[0, 0]}
              end={[1, 1]}
              style={styles.cardButton}
            >
              {btn.icon}
              <Text style={styles.cardText}>{btn.title}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>

      {/* Botão de voltar para o Menu */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Menu')}
      >
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f5e6d3', 
    alignItems: 'center',
    paddingTop: 50,
    paddingBottom: 50,
  },
  logo: {
    width: 250,
    height: 250,
    marginBottom:0,
  },
  header: {
    fontSize: 32,
    fontWeight: '800',
    color: '#C97A8B',
    marginBottom: 40,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '90%',
    alignItems: 'center',
  },
  cardButton: {
    width: width * 0.85,
    paddingVertical: 20,
    borderRadius: 20,
    marginBottom: 25,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: 30,
    shadowColor: '#C97A8B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
  },
  cardText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#C97A8B',
    marginLeft: 15,
  },
  backButton: {
    marginTop: 30,
    backgroundColor: '#C97A8B',
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 20,
    shadowColor: '#C97A8B',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default Cadastro;


