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

export default function EditarTrabalho() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { trabalho } = route.params;

  const [legenda, setLegenda] = useState(trabalho.legenda || "");
  const [nivel, setNivel] = useState(trabalho.nivel || 1);
  const [categoria, setCategoria] = useState(trabalho.categoria || "");
  const [materiais, setMateriais] = useState(trabalho.materiais || "");
  const [passoAPasso, setPassoAPasso] = useState(trabalho.passoAPasso || "");
  const [imagem, setImagem] = useState(trabalho.imagem || "");
  const [materiaisHeight, setMateriaisHeight] = useState(35);
  const [passoHeight, setPassoHeight] = useState(35);

  const niveis = Array.from({ length: 10 }, (_, i) => i + 1);
  const categorias = ["Bordado", "Tricô", "Crochê", "Corte e Costura", 
  ];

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

      if (imagem && !imagem.startsWith("https")) {
        const response = await fetch(imagem);
        const blob = await response.blob();
        const ref = storage.ref().child(`trabalhos/${trabalho.id}.jpg`);
        await ref.put(blob);
        imageUrl = await ref.getDownloadURL();
      }

      await firestore.collection("TrabalhosManuais").doc(trabalho.id).update({
        legenda,
        nivel,
        categoria,
        materiais,
        passoAPasso,
        imagem: imageUrl,
      });

      Alert.alert("Sucesso", "Trabalho atualizado com sucesso!");
      navigation.goBack();
    } catch (err) {
      console.log(err);
      Alert.alert("Erro", "Falha ao atualizar trabalho.");
    }
  };

  const handleDelete = async () => {
    Alert.alert("Excluir", "Deseja realmente excluir este trabalho?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await firestore.collection("TrabalhosManuais").doc(trabalho.id).delete();
            Alert.alert("Sucesso", "Trabalho excluído com sucesso!");
            navigation.goBack();
          } catch (err) {
            console.log(err);
            Alert.alert("Erro", "Falha ao excluir trabalho.");
          }
        },
      },
    ]);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Editar Trabalho</Text>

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

      {/* Legenda */}
      <TextInput
        style={styles.input}
        placeholder="Legenda"
        value={legenda}
        onChangeText={setLegenda}
      />

      {/* Materiais */}
      <TextInput
        style={[styles.input, { height: materiaisHeight }]}
        placeholder="Materiais utilizados"
        value={materiais}
        onChangeText={setMateriais}
        multiline
        onContentSizeChange={(e) =>
          setMateriaisHeight(Math.max(35, e.nativeEvent.contentSize.height))
        }
      />

      {/* Passo a passo */}
      <TextInput
        style={[styles.input, { height: passoHeight }]}
        placeholder="Passo a passo"
        value={passoAPasso}
        onChangeText={setPassoAPasso}
        multiline
        onContentSizeChange={(e) =>
          setPassoHeight(Math.max(35, e.nativeEvent.contentSize.height))
        }
      />

      {/* Nível */}
      <Text style={styles.label}>Nível de dificuldade</Text>
      <View style={styles.nivelContainer}>
        {niveis.map((n) => (
          <TouchableOpacity
            key={n}
            style={[styles.nivelBox, nivel === n && styles.nivelSelecionado]}
            onPress={() => setNivel(n)}
          >
            <Text style={[styles.nivelText, nivel === n && styles.nivelTextSelecionado]}>
              {n}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Categoria */}
      <Text style={styles.label}>Categoria</Text>
      <View style={styles.categoriaContainer}>
        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[styles.categoriaButton, categoria === cat && styles.categoriaSelecionada]}
            onPress={() => setCategoria(cat)}
          >
            <Text
              style={[
                styles.categoriaText,
                categoria === cat && styles.categoriaTextSelecionada,
              ]}
            >
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Botões */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Salvar Alterações</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
        <Text style={styles.deleteText}>Excluir Trabalho</Text>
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
  nivelContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
  },
  nivelBox: {
    width: "9%",
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#C97A8B",
    borderRadius: 8,
    paddingVertical: 6,
    alignItems: "center",
    marginVertical: 4,
  },
  nivelSelecionado: {
    backgroundColor: "#C97A8B",
  },
  nivelText: {
    color: "#C97A8B",
    fontWeight: "bold",
  },
  nivelTextSelecionado: {
    color: "#fff",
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
  categoriaTextSelecionada: {
    color: "#fff",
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
