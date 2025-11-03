import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
} from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

export default function DetalhesTrabalho() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { trabalho } = route.params;

  const [expanded, setExpanded] = useState(false);

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {trabalho.imagem ? (
        <Image source={{ uri: trabalho.imagem }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.placeholderText}>Sem imagem</Text>
        </View>
      )}

      {/* Legenda */}
      <Text style={styles.label}>Nome do Trabalho</Text>
      <View style={styles.textBox}>
        <Text style={styles.textJustify}>
          {trabalho.legenda || "Sem legenda"}
        </Text>
      </View>

      {/* Materiais */}
      <Text style={styles.label}>Materiais utilizados</Text>
      <View style={styles.textBox}>
        <Text style={styles.textJustify}>
          {trabalho.materiais || "Não informado"}
        </Text>
      </View>

      {/* Passo a passo */}
      <View style={styles.passoContainer}>
        <TouchableOpacity
          style={[styles.textBox, styles.passoHeader]}
          onPress={() => setExpanded((s) => !s)}
          activeOpacity={0.8}
        >
          <Text style={styles.labelInside}>Passo a passo</Text>
          <Text style={styles.arrow}>{expanded ? "▲" : "▼"}</Text>
        </TouchableOpacity>

        {expanded && (
          <View style={styles.textBox}>
            <Text style={styles.textJustify}>
              {trabalho.passoAPasso || "Não informado"}
            </Text>
          </View>
        )}
      </View>

      {/* Botão voltar */}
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
  header: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#C97A8B",
    textAlign: "center",
    marginBottom: 20,
    marginTop: 50,
  },
  image: {
    width: "100%",
    height: 400,
    borderRadius: 12,
    marginBottom: 15,
    marginTop: 40,
  },
  placeholder: {
    backgroundColor: "#FFF6F5",
    justifyContent: "center",
    alignItems: "center",
  },
  placeholderText: {
    color: "#C97A8B",
    fontWeight: "600",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6A4E42",
    alignSelf: "flex-start",
    marginTop: 10,
  },
  labelInside: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6A4E42",
  },
  textBox: {
    backgroundColor: "#fff",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#C97A8B",
    padding: 12,
    marginTop: 8,
    width: "100%",
  },
  textJustify: {
    textAlign: "justify",
    color: "#6A4E42",
    fontSize: 14,
    lineHeight: 20,
  },
  passoContainer: {
    width: "100%",
    marginTop: 12,
    marginBottom: 8,
  },
  passoHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  arrow: {
    fontSize: 18,
    color: "#C97A8B",
    fontWeight: "700",
  },
  backButton: {
    backgroundColor: "#C97A8B",
    padding: 14,
    borderRadius: 20,
    alignItems: "center",
    width: "100%",
    marginTop: 20,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
