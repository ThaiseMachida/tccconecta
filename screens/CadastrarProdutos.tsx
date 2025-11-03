import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
  Dimensions,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { auth, firestore } from "../firebase"; // 🔑 agora importamos auth também
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

interface Produto {
  id: string;
  uid: string; // 🔑 vínculo com usuário logado
  nome: string;
  descricao: string;
  valor: number;
  categoria: "bordado" | "croche" | "trico" | "corteECostura";
  imagem: string;
  idartesa: string;
  criadoEm: Date;
}

export default function CadastrarProduto() {
  const navigation = useNavigation();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [categoria, setCategoria] = useState<"bordado" | "croche" | "trico" | "corteECostura">("bordado");
  const [imagemUri, setImagemUri] = useState<string | null>(null);

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) setImagemUri(result.assets[0].uri);
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) setImagemUri(result.assets[0].uri);
  };

  const handleImageOptions = () => {
    Alert.alert("Adicionar imagem", "Escolha a fonte da imagem", [
      { text: "Cancelar", style: "cancel" },
      { text: "Galeria", onPress: pickImage },
      { text: "Câmera", onPress: takePhoto },
    ]);
  };

  const handleSave = async () => {
    if (!imagemUri) {
      Alert.alert("Erro", "Adicione uma foto do produto!");
      return;
    }

    if (!nome || !descricao || !valor) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      Alert.alert("Erro", "Usuário não está logado!");
      return;
    }

    const produtoId = firestore.collection("Produtos").doc().id;

    const produto: Produto = {
      id: produtoId,
      uid: currentUser.uid, // 🔑 salva o id do usuário
      nome,
      descricao,
      valor: parseFloat(valor.replace(",", ".")),
      categoria,
      imagem: imagemUri,
      criadoEm: new Date(),
    };

    try {
      await firestore.collection("Produtos").doc(produtoId).set(produto);
      Alert.alert("Sucesso", "Produto cadastrado com sucesso!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar o produto.");
      console.log(error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastrar Produto</Text>

      {/* Imagem */}
      <TouchableOpacity style={styles.imagePicker} onPress={handleImageOptions}>
        {imagemUri ? (
          <Image source={{ uri: imagemUri }} style={styles.image} />
        ) : (
          <Text style={styles.imageText}>Adicionar Foto</Text>
        )}
      </TouchableOpacity>

      {/* Inputs */}
      <TextInput
        placeholder="Nome do produto"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />
      <TextInput
  placeholder="Descrição"
  value={descricao}
  onChangeText={setDescricao}
  style={[styles.input, styles.descricaoInput]}
  multiline
  numberOfLines={5}
  textAlignVertical="top"
/>

      <TextInput
        placeholder="Preço (ex: 59.90)"
        value={valor}
        onChangeText={setValor}
        style={styles.input}
        keyboardType="numeric"
      />

      {/* Categoria */}
      <View style={styles.categoriaContainer}>
        {["Bordado", "Crochê", "Tricô", "Corte e costura"].map((cat) => {
          const normalizado = cat.replace(/\s/g, "").toUpperCase();
          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoriaButton,
                categoria.toUpperCase() === normalizado && styles.categoriaSelecionada,
              ]}
              onPress={() =>
                setCategoria(
                  cat === "Corte e costura" ? "corteECostura" : (cat.toLowerCase() as any)
                )
              }
            >
              <Text
                style={[
                  styles.categoriaText,
                  categoria.toUpperCase() === normalizado && { color: "#fff" },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Botões */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Salvar Produto</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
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
    paddingVertical: 80,
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#C97A8B",
    marginBottom: 40,
    textAlign: "center",
  },
  imagePicker: {
    width: 140,
    height: 140,
    borderRadius: 12,
    backgroundColor: "#fdf8f4",
    borderWidth: 2,
    borderColor: "#C97A8B",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },
  descricaoInput: {
  height: 120,
},
  image: {
    width: 140,
    height: 140,
    borderRadius: 12,
  },
  imageText: {
    color: "#C97A8B",
    fontWeight: "bold",
    textAlign: "center",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#C97A8B",
  },
  categoriaContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
    width: "100%",
  },
  categoriaButton: {
    paddingVertical: 10,
    paddingHorizontal: 5,
    borderWidth: 1,
    borderColor: "#C97A8B",
    borderRadius: 10,
    width: "23%",
    alignItems: "center",
    justifyContent: "center",
  },
  categoriaSelecionada: {
    backgroundColor: "#C97A8B",
  },
  categoriaText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6A4E42",
    textAlign: "center",
  },
  saveButton: {
    backgroundColor: "#C97A8B",
    paddingVertical: 14,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginBottom: 12,
  },
  saveText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  backButton: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#C97A8B",
    borderRadius: 20,
    width: "100%",
    paddingVertical: 14,
    alignItems: "center",
  },
  backText: {
    color: "#C97A8B",
    fontWeight: "700",
    fontSize: 16,
  },
});
