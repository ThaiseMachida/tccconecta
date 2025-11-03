import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Linking,
  Alert,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { firestore } from "../firebase";

export default function DetalhesProduto() {
  const navigation: any = useNavigation();
  const route = useRoute();
  const { produto }: any = route.params;
  const [fone, setFone] = useState("");
  const [pix, setPix] = useState("");
  const [mensagem] = useState(
    "Oi, vi seu contato no aplicativo Costura & Conecta. Quero saber mais sobre o produto: "
  );


  useEffect(() => {
      const unsubscribeUser = firestore
        .collection("Usuario")
        .doc(produto.uid)
        .onSnapshot(
          (doc) => {
            if (doc.exists) {
              const data = doc.data() as any;
              setFone(data.telefone);
              setPix(data.pix);
            }
          },
          (error) => {
            console.log("Erro ao buscar usuário:", error);
          }
        );
    }, [fone]);

 const handleComprar = () => {
  console.log("Produto recebido em DetalhesProduto:", produto);

  const valor = produto?.valor || 0;
  const nomeProduto = produto?.nome || "Produto";
  const chavepix = pix || "";
  const imagem = produto?.imagem || "";

  if (!chavepix) {
    Alert.alert(
      "Aviso",
      "A vendedora não cadastrou uma chave PIX. Mas vamos testar a navegação."
    );
  }

  navigation.navigate("Comprar", {
    valor,
    nomeProduto,
    chavepix,
    imagem, // ✅ envia a imagem do produto
  });
};
  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Imagem do produto */}
      {produto?.imagem && (
        <Image source={{ uri: produto.imagem }} style={styles.image} />
      )}

      {/* Nome + preço */}
      <View style={styles.headerRow}>
        <Text style={styles.nome}>{produto.nome}</Text>
        <Text style={styles.preco}>R$ {produto.valor}</Text>
      </View>

      {/* Nome da artesã */}
      {produto.nomeArtesa && (
        <Text style={styles.artesaText}>Feito por: {produto.nomeArtesa}</Text>
      )}

      {/* Descrição */}
      <View style={styles.infoBox}>
        <Text style={styles.label}>Descrição</Text>
        <Text style={styles.text}>
          {produto.descricao || "Não informado"}
        </Text>
      </View>

      {/* Botão WhatsApp */}
      <TouchableOpacity
        style={styles.chatButton}
        onPress={() =>
          Linking.openURL(
            `whatsapp://send?phone=${fone}&text=${encodeURIComponent(
              mensagem + produto.nome
            )}`
          )
        }
      >
        <Text style={styles.chatText}>💬 Falar com a vendedora</Text>
      </TouchableOpacity>

      {/* Botão Comprar */}
      <TouchableOpacity style={styles.buyButton} onPress={handleComprar}>
        <Text style={styles.buyText}>🛒 Comprar</Text>
      </TouchableOpacity>

      {/* Botão Voltar */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5e6d3",
    padding: 20,
    alignItems: "center",
  },
  image: {
    width: "100%",
    height: 400,
    borderRadius: 12,
    marginBottom: 15,
    marginTop: 40,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
    marginBottom: 10,
  },
  nome: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#C97A8B",
    flex: 1,
    marginRight: 10,
  },
  preco: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#C97A8B",
  },
  artesaText: {
    alignSelf: "flex-start",
    fontSize: 16,
    color: "#6A4E42",
    marginBottom: 15,
  },
  infoBox: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#C97A8B",
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6A4E42",
    marginBottom: 5,
  },
  text: {
    fontSize: 16,
    color: "#444",
  },
  chatButton: {
    backgroundColor: "#C97A8B",
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
    width: "100%",
    marginBottom: 10,
  },
  chatText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  buyButton: {
    backgroundColor: "#C97A8B",
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
    width: "100%",
    marginBottom: 15,
  },
  buyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  backButton: {
    backgroundColor: "#fff",
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
    width: "100%",
    borderWidth: 2,
    borderColor: "#C97A8B",
  },
  backText: {
    color: "#C97A8B",
    fontSize: 16,
    fontWeight: "700",
  },
});
