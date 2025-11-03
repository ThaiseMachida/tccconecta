import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { firestore, storage } from "../firebase";
import { useNavigation, useRoute } from "@react-navigation/native";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function EditarProduto() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { produto } = route.params;

  const [nome, setNome] = useState(produto.nome || "");
  const [descricao, setDescricao] = useState(produto.descricao || "");
  const [valor, setValor] = useState(produto.valor?.toString() || "");
  const [categoria, setCategoria] = useState(produto.categoria || "");
  const [imagem, setImagem] = useState(produto.imagem || "");

  const escolherImagem = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permissão negada", "Habilite o acesso às fotos para alterar a imagem.");
      return;
    }

    const resultado = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.8,
    });

    if (!resultado.canceled) {
      setImagem(resultado.assets[0].uri);
    }
  };

  const handleSave = async () => {
    try {
      let imageUrl = imagem;

      // Se o usuário alterou a imagem localmente
      if (imagem && !imagem.startsWith("https")) {
        const response = await fetch(imagem);
        const blob = await response.blob();

        // Upload no Firebase Storage (SDK v9+)
        const storageRef = ref(storage, `produtos/${produto.id}.jpg`);
        await uploadBytes(storageRef, blob);

        // Pega a URL final
        imageUrl = await getDownloadURL(storageRef);
      }

      // Atualiza o produto no Firestore
      await firestore.collection("Produtos").doc(produto.id).update({
        nome,
        descricao,
        valor: parseFloat(valor.replace(",", ".")),
        categoria,
        imagem: imageUrl,
      });

      Alert.alert("Sucesso", "Produto atualizado com sucesso!");
      navigation.goBack();
    } catch (err) {
      console.log("Erro ao atualizar produto:", err);
      Alert.alert("Erro", "Falha ao atualizar o produto.");
    }
  };

  const handleDelete = async () => {
    Alert.alert("Excluir", "Deseja realmente excluir este produto?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await firestore.collection("Produtos").doc(produto.id).delete();
            Alert.alert("Sucesso", "Produto excluído com sucesso!");
            navigation.goBack();
          } catch (err) {
            console.log("Erro ao excluir produto:", err);
            Alert.alert("Erro", "Falha ao excluir o produto.");
          }
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Editar Produto</Text>

      {imagem ? (
        <Image source={{ uri: imagem }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.placeholderText}>Sem imagem</Text>
        </View>
      )}

      <TouchableOpacity style={styles.imageButton} onPress={escolherImagem}>
        <Text style={styles.imageButtonText}>Alterar Imagem</Text>
      </TouchableOpacity>

      {/* Nome */}
      <TextInput
        style={styles.input}
        placeholder="Nome do produto"
        value={nome}
        onChangeText={setNome}
      />

      {/* Descrição */}
      <TextInput
        style={[styles.input, { minHeight: 40, fontSize: 15 }]}
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
        multiline
      />

      {/* Valor */}
      <TextInput
        style={styles.input}
        placeholder="Preço"
        value={valor}
        onChangeText={setValor}
        keyboardType="numeric"
      />

      {/* Categoria */}
      <Text style={styles.label}>Categoria</Text>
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
        <Text style={styles.saveText}>Salvar Alterações</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteText}>Excluir Produto</Text>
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
    width: 140,
    height: 140,
    borderRadius: 12,
    marginBottom: 10,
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
  imageButton: {
    backgroundColor: "#C97A8B",
    padding: 10,
    borderRadius: 10,
    marginBottom: 15,
  },
  imageButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#6A4E42",
    marginBottom: 8,
    alignSelf: "flex-start",
  },
  input: {
    width: "100%",
    backgroundColor: "#fff",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#C97A8B",
    marginBottom: 12,
    color: "#6A4E42",
    textAlignVertical: "top",
    fontSize: 14,
  },
  categoriaContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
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
    marginBottom: 10,
    backgroundColor: "#fff",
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
    padding: 14,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  saveText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#C97A8B",
    padding: 14,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginBottom: 10,
  },
  deleteText: {
    color: "#C97A8B",
    fontWeight: "700",
    fontSize: 16,
  },
  backButton: {
    backgroundColor: "#C97A8B",
    padding: 14,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginTop: 10,
  },
  backText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
