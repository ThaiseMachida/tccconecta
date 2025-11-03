import React from "react";
import { View, Text, StyleSheet, ScrollView, Image, Dimensions, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

const Sobre = () => {
  const navigation = useNavigation();

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={require("../assets/Logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.title}>Sobre o Mulheres Mil</Text>

        <Text style={styles.text}>
          O Programa Mulheres Mil é uma importante política pública voltada à inclusão educacional, social e produtiva de mulheres em situação de vulnerabilidade. Destinado a mulheres a partir de 16 anos, especialmente aquelas com baixa escolaridade, responsáveis por cuidados familiares ou vítimas de violência, o programa busca promover o empoderamento feminino, enfrentando desigualdades de gênero por meio do acesso à educação e da promoção da autonomia econômica. 
        </Text>

        <Text style={styles.text}>
          O aplicativo Costura & Conecta surge como uma extensão do programa, dando visibilidade ao trabalho artesanal em bordado.
        </Text>

        <Text style={styles.text}>
          Aqui, as artesãs podem compartilhar seus bordados, conversar com clientes e até realizar vendas online.
        </Text>

        <Text style={styles.text}>
          Mais que um app, é um espaço de valorização, conexões e independência financeira.
        </Text>

        
        <View style={styles.gallery}>
          <Image source={require("../assets/foto1.jpeg")} style={styles.photo} />
          <Image source={require("../assets/foto2.jpeg")} style={styles.photo} />
          <Image source={require("../assets/foto3.jpeg")} style={styles.photo} />
          <Image source={require("../assets/foto4.jpeg")} style={styles.photo} />
        </View>

        
        <Text style={styles.footer}>✨ Juntas, costuramos histórias e conexões ✨</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Menu")}
        >
          <Text style={styles.buttonText}>Voltar ao Menu</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5e6d3", 
  },
  scrollContainer: {
    alignItems: "center",
    padding: 24,
  },
  logo: {
    width: 250,
    height: 250,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C97A8B",
    marginBottom: 20,
    textAlign: "center",
  },
  text: {
    fontSize: 16,
    color: "#000",
    marginBottom: 10,
    textAlign: "justify",
    lineHeight: 25,
  },
  gallery: {
    marginTop: 20,
    marginBottom: 30,
    width: "100%",
    alignItems: "center",
  },
  photo: {
    width: width - 48, 
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  footer: {
    marginTop:1,
    fontSize: 16,
    fontWeight: "600",
    color: "#C97A8B",
    textAlign: "center",
  },
  button: {
    marginTop: 30,
    backgroundColor: "#C97A8B",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default Sobre;