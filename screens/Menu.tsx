import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableWithoutFeedback,
  StyleSheet,
  ScrollView,
  Dimensions,
  Animated,
  Image,
  Alert,
} from "react-native";
import { auth, firestore } from "../firebase";
import { useNavigation } from "@react-navigation/native";
import { MaterialIcons, FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

const { width } = Dimensions.get("window");

const Menu = () => {
  const navigation = useNavigation();
  const [usuarioNivel, setUsuarioNivel] = useState(9);
  const [solicitacoesCount, setSolicitacoesCount] = useState(0);

  const menuItemsAdmin = [
    {
      title: "Sobre o Aplicativo",
      screen: "Sobre",
      icon: <MaterialIcons name="info" size={28} color="#6A4E42" />,
    },
    {
      title: "Trabalhos Manuais",
      screen: "Trabalhosmanuais",
      icon: <FontAwesome5 name="cut" size={28} color="#6A4E42" />,
    },
    {
      title: "Produtos",
      screen: "Produtos",
      icon: <FontAwesome5 name="shopping-bag" size={28} color="#6A4E42" />,
    },
    {
      title: "Cadastro",
      screen: "Cadastro",
      icon: <Text style={{ fontSize: 28, color: "#6A4E42", fontWeight: "700" }}>+</Text>,
    },
    {
      title: "Aceitar Artesãs",
      screen: "AceitarArtesa",
      icon: <MaterialIcons name="check-circle" size={28} color="#6A4E42" />,
      showBadge: true,
    },
  ];

  const menuItemsClientes = [
    {
      title: "Sobre o Aplicativo",
      screen: "Sobre",
      icon: <MaterialIcons name="info" size={28} color="#6A4E42" />,
    },
    {
      title: "Trabalhos Manuais",
      screen: "Trabalhosmanuais",
      icon: <FontAwesome5 name="cut" size={28} color="#6A4E42" />,
    },
    {
      title: "Produtos",
      screen: "Produtos",
      icon: <FontAwesome5 name="shopping-bag" size={28} color="#6A4E42" />,
    },
  ];

  const menuItemsArtesa = [
    {
      title: "Sobre o Aplicativo",
      screen: "Sobre",
      icon: <MaterialIcons name="info" size={28} color="#6A4E42" />,
    },
    {
      title: "Trabalhos Manuais",
      screen: "Trabalhosmanuais",
      icon: <FontAwesome5 name="cut" size={28} color="#6A4E42" />,
    },
    {
      title: "Produtos",
      screen: "Produtos",
      icon: <FontAwesome5 name="shopping-bag" size={28} color="#6A4E42" />,
    },
    {
      title: "Cadastro",
      screen: "Cadastro",
      icon: <Text style={{ fontSize: 28, color: "#6A4E42", fontWeight: "700" }}>+</Text>,
    },
  ];

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      Alert.alert("Erro", "Usuário não está logado");
      navigation.goBack();
      return;
    }

    const unsubscribeUser = firestore
      .collection("Usuario")
      .doc(currentUser.uid)
      .onSnapshot(
        (doc) => {
          if (doc.exists) {
            const data = doc.data() as any;
            setUsuarioNivel(data.nivel);
            if (data.nivel === 9) {
              Alert.alert(
                'Usuário Pendente',
                'Seu cadastro ainda não foi aprovado pelo administrador! Volte novamente mais tarde.',
                [{ text: 'Fechar', onPress: () => deslogar() }]
              );
            }
          }
        },
        (error) => {
          console.log("Erro ao buscar usuário:", error);
        }
      );

    // Contagem de solicitações pendentes
    let unsubscribeSolicitacoes: any;
    if (usuarioNivel === 0) {
      unsubscribeSolicitacoes = firestore
        .collection("Usuario")
        .where("nivel", "==", 9)
        .onSnapshot((snapshot) => {
          setSolicitacoesCount(snapshot.size);
        });
    }

    return () => {
      unsubscribeUser();
      if (unsubscribeSolicitacoes) unsubscribeSolicitacoes();
    };
  }, [usuarioNivel]);

  const deslogar = async () => {
    try {
      await auth.signOut();
      navigation.replace("Login");
    } catch (err) {
      Alert.alert("Erro", "Não foi possível deslogar.");
    }
  };

  const AnimatedTouchable = Animated.createAnimatedComponent(TouchableWithoutFeedback);

  const renderMenuItems = (items: any[]) => {
    return items.map((item, index) => {
      const scale = new Animated.Value(1);

      const onPressIn = () =>
        Animated.spring(scale, { toValue: 0.95, useNativeDriver: true }).start();
      const onPressOut = () =>
        Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

      return (
        <Animated.View key={index} style={{ transform: [{ scale }], width: "100%" }}>
          <AnimatedTouchable
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            onPress={() => navigation.navigate(item.screen)}
          >
            <LinearGradient
              colors={["#eddabcff", "#C97A8B"]}
              start={[1, 0]}
              end={[1, 1]}
              style={styles.cardButton}
            >
              {item.icon}
              <Text style={styles.cardText}>{item.title}</Text>

              {/* Badge para Aceitar Artesãs */}
              {item.showBadge && solicitacoesCount > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{solicitacoesCount}</Text>
                </View>
              )}
            </LinearGradient>
          </AnimatedTouchable>
        </Animated.View>
      );
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.logoContainer}>
        <Image source={require("../assets/Logo.png")} style={styles.logo} />
        <Text style={styles.header}>Costura & Conecta</Text>
      </View>

      <View style={styles.menuContainer}>
        {usuarioNivel === 0 && renderMenuItems(menuItemsAdmin)}
        {usuarioNivel === 1 && renderMenuItems(menuItemsClientes)}
        {usuarioNivel === 2 && renderMenuItems(menuItemsArtesa)}
      </View>

      <AnimatedTouchable onPress={() => navigation.navigate("MinhaConta")}>
        <LinearGradient
          colors={["#C97A8B", "#C97A8B"]}
          start={[0, 0]}
          end={[1, 1]}
          style={styles.accountButton}
        >
          <Text style={styles.accountText}>Minha Conta</Text>
        </LinearGradient>
      </AnimatedTouchable>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5e6d3",
    alignItems: "center",
    paddingTop: 50,
    paddingBottom: 50,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 250,
    height: 250,
    resizeMode: "contain",
  },
  header: {
    fontSize: 34,
    fontWeight: "800",
    color: "#6A4E42",
    marginTop: 12,
    textAlign: "center",
    letterSpacing: 1,
  },
  menuContainer: {
    width: "90%",
    alignItems: "center",
  },
  cardButton: {
    width: "100%",
    paddingVertical: 15,
    borderRadius: 20,
    marginBottom: 20,
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "flex-start",
    paddingLeft: 30,
    shadowColor: "#6A4E42",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 6,
    position: "relative",
  },
  cardText: {
    color: "#6A4E42",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 15,
  },
  badge: {
    position: "absolute",
    right: 20,
    top: "30%",
    backgroundColor: "red",
    width: 22,
    height: 22,
    borderRadius: 11,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
    textAlign: "center",
  },
  accountButton: {
    marginTop: 40,
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,
    alignItems: "center",
    shadowColor: "#C97A8B",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 7,
  },
  accountText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
});

export default Menu;
