import React, { useState } from "react"; 
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { auth, firestore } from "../firebase";
import { useNavigation } from "@react-navigation/native";

interface TrabalhoManual {
  id: string;
  uid: string;
  legenda: string;
  nivel: number;
  categoria: "bordado" | "croche" | "trico" | "corteECostura";
  materiais: string;
  passoAPasso: string;
  imagem: string;
  criadoEm: Date;
}

export default function CadastrarTrabalhosManuais() {
  const navigation = useNavigation();
  const [legenda, setLegenda] = useState("");
  const [nivel, setNivel] = useState<number | null>(null);
  const [categoria, setCategoria] = useState<TrabalhoManual["categoria"]>("bordado");
  const [materiais, setMateriais] = useState("");
  const [passoAPasso, setPassoAPasso] = useState("");
  const [imagemUri, setImagemUri] = useState<string | null>(null);

  const niveis = Array.from({ length: 10 }, (_, i) => i + 1);

  const categorias = [
    { label: "Bordado", value: "bordado" },
    { label: "Crochê", value: "croche" },
    { label: "Tricô", value: "trico" },
    { label: "Corte e Costura", value: "corteECostura" },
  ];

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });
    if (!result.canceled) setImagemUri(result.assets[0].uri);
  };

  const handleSave = async () => {
    if (!imagemUri) {
      Alert.alert("Erro", "Adicione uma foto do trabalho!");
      return;
    }

    if (!legenda || !nivel || !categoria || !materiais || !passoAPasso) {
      Alert.alert("Erro", "Preencha todos os campos!");
      return;
    }

    const currentUser = auth.currentUser;
    if (!currentUser) {
      Alert.alert("Erro", "Usuário não está logado!");
      return;
    }

    const trabalhoId = firestore.collection("TrabalhosManuais").doc().id;

    const trabalho: TrabalhoManual = {
      id: trabalhoId,
      uid: currentUser.uid,
      legenda,
      nivel,
      categoria,
      materiais,
      passoAPasso,
      imagem: imagemUri,
      criadoEm: new Date(),
    };

    try {
      await firestore.collection("TrabalhosManuais").doc(trabalhoId).set(trabalho);
      Alert.alert("Sucesso", "Trabalho manual cadastrado com sucesso!");
      navigation.goBack();
    } catch (error) {
      Alert.alert("Erro", "Falha ao salvar o trabalho manual.");
      console.log(error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Cadastrar Trabalho Manual</Text>

      {/* Imagem */}
      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {imagemUri ? (
          <Image source={{ uri: imagemUri }} style={styles.image} />
        ) : (
          <Text style={styles.imageText}>Adicionar Foto</Text>
        )}
      </TouchableOpacity>

      {/* Campos principais */}
      <TextInput
        placeholder="Nome do Trabalho"
        value={legenda}
        onChangeText={setLegenda}
        style={styles.input}
      />
      <TextInput
        placeholder="Materiais utilizados"
        value={materiais}
        onChangeText={setMateriais}
        style={[styles.input, { minHeight: 100, textAlignVertical: "top" }]}
        multiline
      />
      <TextInput
        placeholder="Passo a passo"
        value={passoAPasso}
        onChangeText={setPassoAPasso}
        style={[styles.input, { height: 100 }]}
        multiline
      />

      {/* Nível */}
      <Text style={styles.sectionTitle}>Nível de dificuldade</Text>
      <View style={styles.levelContainer}>
        {niveis.map((num) => (
          <TouchableOpacity
            key={num}
            style={[styles.levelBox, nivel === num && styles.levelBoxSelected]}
            onPress={() => setNivel(num)}
          >
            <Text style={[styles.levelText, nivel === num && styles.levelTextSelected]}>
              {num}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Categoria */}
      <Text style={styles.sectionTitle}>Categoria</Text>
      <View style={styles.categoryContainer}>
        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat.value}
            style={[
              styles.categoryButton,
              categoria === cat.value && styles.categoryButtonSelected,
            ]}
            onPress={() => setCategoria(cat.value as TrabalhoManual["categoria"])}
          >
            <Text
              style={[
                styles.categoryText,
                categoria === cat.value && { color: "#fff" },
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Botões */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Salvar Trabalho</Text>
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
    paddingVertical: 60,
    paddingHorizontal: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#C97A8B",
    textAlign: "center",
    marginBottom: 30,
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
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#C97A8B",
    fontSize: 15,
    color: "#6A4E42",
    textAlignVertical: "top",
  },
  sectionTitle: {
    alignSelf: "flex-start",
    marginTop: 10,
    marginBottom: 10,
    color: "#6A4E42",
    fontWeight: "600",
    fontSize: 16,
  },
  levelContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 5,
  },
  levelBox: {
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#C97A8B",
    borderRadius: 10,
    width: "9%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  levelBoxSelected: {
    backgroundColor: "#C97A8B",
  },
  levelText: {
    color: "#6A4E42",
    fontWeight: "600",
    fontSize: 13,
  },
  levelTextSelected: {
    color: "#fff",
  },
  categoryContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    width: "100%",
    marginBottom: 20,
  },
  categoryButton: {
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "#C97A8B",
    borderRadius: 10,
    width: "23%",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
  },
  categoryButtonSelected: {
    backgroundColor: "#C97A8B",
  },
  categoryText: {
    color: "#6A4E42",
    fontWeight: "600",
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
