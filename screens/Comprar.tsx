import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
  Dimensions,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { QrCodePix } from "qrcode-pix";

const { width } = Dimensions.get("window");

export default function Comprar() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  // Recebe: valor, nomeProduto, chavepix, imagem
  const { valor, nomeProduto, chavepix, imagem } = route.params || {};

  const qrCodePix = QrCodePix({
    version: "01",
    key: chavepix,
    name: "Corte e Costura App",
    city: "Bagé",
    transactionId: "***",
    message: "Pedido App",
    cep: "99999999",
    value: valor,
  });

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Comprar Produto</Text>

      {nomeProduto ? (
        <View style={styles.card}>
          {/* Imagem maior ocupando largura do card */}
          {imagem ? (
            <Image
              source={{ uri: imagem }}
              style={styles.productImage}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.productImage, styles.placeholder]}>
              <Text style={styles.placeholderText}>Sem imagem</Text>
            </View>
          )}

          {/* Nome do produto */}
          <Text style={styles.productName}>{nomeProduto}</Text>

          {/* Valor */}
          <View style={styles.row}>
            <Text style={styles.value}>R$ {valor}</Text>
          </View>

          {/* Pix copia e cola */}
          <View style={styles.pixBox}>
            <Text style={styles.labelPix}>Pix — Copia e Cola</Text>
            <Text style={styles.pixText} selectable>
              {qrCodePix.payload()}
            </Text>
          </View>
        </View>
      ) : (
        <Text style={styles.noData}>Nenhum produto recebido!</Text>
      )}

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
    alignItems: "center",
    padding: 20,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C97A8B",
    marginTop: 50,
    marginBottom: 30,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 18,
    padding: 18,
    width: "100%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },
  productImage: {
    width: "100%",
    height: 400,
    borderRadius: 12,
    marginBottom: 15,
  },
  placeholder: {
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#C97A8B",
    fontWeight: "600",
  },
  productName: {
    fontSize: 22,
    fontWeight: "700",
    color: "#C97A8B",
    textAlign: "center",
    marginBottom: 12,
  },
  row: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 8,
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6A4E42",
  },
  value: {
    fontSize: 18,
    fontWeight: "700",
    color: "#C97A8B",
  },
  pixBox: {
    backgroundColor: "#FFF6F5",
    borderWidth: 1,
    borderColor: "#F0C8D0",
    borderRadius: 12,
    padding: 12,
    width: "100%",
    marginTop: 6,
  },
  labelPix: {
    fontSize: 15,
    fontWeight: "700",
    color: "#6A4E42",
    marginBottom: 8,
    textAlign: "center",
  },
  pixText: {
    fontSize: 13,
    color: "#6A4E42",
    textAlign: "center",
  },
  noData: {
    fontSize: 18,
    color: "#6A4E42",
    marginBottom: 30,
  },
  backButton: {
    marginTop: 22,
    backgroundColor: "#C97A8B",
    paddingVertical: 12,
    paddingHorizontal: 36,
    borderRadius: 20,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
