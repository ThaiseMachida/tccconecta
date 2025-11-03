import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
  Image,
  Alert,
  TextInput,
  Keyboard,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { Ionicons } from "@expo/vector-icons";
import { auth, firestore, storage } from "../firebase";
import { useNavigation } from "@react-navigation/native";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

interface Usuario {
  uid: string;
  nome: string;
  email: string;
  telefone?: string;
  pix?: string;
  fotoPerfil?: string;
  nivel?: number;
  senha?: string; // 👈 adicionamos o campo senha
}

export default function MinhaConta() {
  const navigation = useNavigation<any>();
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [loading, setLoading] = useState(true);
  const [editandoCampo, setEditandoCampo] = useState<string | null>(null);
  const [dadosTemporarios, setDadosTemporarios] = useState<Partial<Usuario>>({});
  const [mostrarSenha, setMostrarSenha] = useState(false); // 👈 controla exibição da senha

  // 🔹 Deslogar
  const deslogar = async () => {
    try {
      await auth.signOut();
      navigation.replace("Login");
    } catch (err) {
      console.log("Erro ao deslogar:", err);
      Alert.alert("Erro", "Não foi possível deslogar.");
    }
  };

  // 🔹 Salvar alterações
  const salvarAlteracoes = async (campo: keyof Usuario, valor: string) => {
    if (!usuario) return;
    try {
      await firestore.collection("Usuario").doc(usuario.uid).update({ [campo]: valor });
    } catch (error) {
      console.log("Erro ao salvar:", error);
      Alert.alert("Erro", "Não foi possível salvar as alterações.");
    }
  };

  // 🔹 Escolher foto (galeria/câmera)
  const escolherFoto = async () => {
    Alert.alert("Selecionar imagem", "Escolha de onde deseja pegar a foto:", [
      {
        text: "Galeria",
        onPress: async () => {
          const permissaoGaleria = await ImagePicker.requestMediaLibraryPermissionsAsync();
          if (!permissaoGaleria.granted) {
            Alert.alert("Permissão negada", "Precisamos de acesso à galeria.");
            return;
          }
          const resultado = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
          });
          if (!resultado.canceled && resultado.assets.length > 0) {
            const imagemSelecionada = resultado.assets[0];
            await uploadFoto(imagemSelecionada.uri);
          }
        },
      },
      {
        text: "Câmera",
        onPress: async () => {
          const permissaoCamera = await ImagePicker.requestCameraPermissionsAsync();
          if (!permissaoCamera.granted) {
            Alert.alert("Permissão negada", "Precisamos de acesso à câmera.");
            return;
          }
          const resultado = await ImagePicker.launchCameraAsync({
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.7,
          });
          if (!resultado.canceled && resultado.assets.length > 0) {
            const imagemTirada = resultado.assets[0];
            await uploadFoto(imagemTirada.uri);
          }
        },
      },
      { text: "Cancelar", style: "cancel" },
    ]);
  };

  // 🔹 Upload da foto
  const uploadFoto = async (uri: string) => {
    if (!usuario) return;

    const response = await fetch(uri);
    const blob = await response.blob();
    const storageRef = ref(storage, `fotosPerfil/${usuario.uid}.jpg`);

    try {
      await uploadBytes(storageRef, blob);
      const url = await getDownloadURL(storageRef);
      await firestore.collection("Usuario").doc(usuario.uid).update({ fotoPerfil: url });
      setUsuario({ ...usuario, fotoPerfil: url });
      Alert.alert("Sucesso", "Foto de perfil atualizada!");
    } catch (error) {
      console.log("Erro ao enviar imagem:", error);
      Alert.alert("Erro", "Não foi possível atualizar a foto.");
    }
  };

  // 🔹 Buscar dados do usuário
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      Alert.alert("Erro", "Usuário não está logado");
      navigation.goBack();
      return;
    }

    const unsubscribe = firestore
      .collection("Usuario")
      .doc(currentUser.uid)
      .onSnapshot(
        (doc) => {
          if (doc.exists) {
            const data = doc.data() as any;
            setUsuario({ uid: doc.id, ...data });
          } else {
            setUsuario({
              uid: currentUser.uid,
              nome: "",
              email: currentUser.email || "",
            });
          }
          setLoading(false);
        },
        (error) => {
          console.log("Erro ao buscar usuário:", error);
          Alert.alert("Erro", "Falha ao buscar dados do usuário.");
          setLoading(false);
        }
      );

    const keyboardListener = Keyboard.addListener("keyboardDidHide", () => {
      if (editandoCampo && dadosTemporarios[editandoCampo as keyof Usuario]) {
        salvarAlteracoes(editandoCampo as keyof Usuario, dadosTemporarios[editandoCampo as keyof Usuario] as string);
        Alert.alert("Confirmação", "Alterações salvas com sucesso!");
        setEditandoCampo(null);
      }
    });

    return () => {
      unsubscribe();
      keyboardListener.remove();
    };
  }, [editandoCampo, dadosTemporarios]);

  // 🔹 Loading
  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#C97A8B" />
      </View>
    );
  }

  if (!usuario) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Nenhum dado encontrado</Text>
      </View>
    );
  }

  const isArtesaOuAdmin = usuario.nivel === 2 || usuario.nivel === 0;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.logoutIcon} onPress={deslogar}>
        <Ionicons name="exit-outline" size={28} color="#C97A8B" />
      </TouchableOpacity>

      <Text style={styles.header}>Minha Conta</Text>

      {/* 🔹 Foto de perfil */}
      <TouchableOpacity onPress={escolherFoto}>
        {usuario.fotoPerfil ? (
          <Image source={{ uri: usuario.fotoPerfil }} style={styles.profileImage} />
        ) : (
          <View style={styles.placeholderImage}>
            <Text style={{ color: "#fff", fontWeight: "bold" }}>Foto</Text>
          </View>
        )}
      </TouchableOpacity>

      <Text style={styles.userName}>{usuario.nome || "Usuário sem nome"}</Text>

      {/* 🔹 Campos editáveis */}
      {["nome", "email", ...(isArtesaOuAdmin ? ["telefone", "pix"] : []), "senha"].map((campo) => (
        <View key={campo} style={styles.infoBox}>
          <Text style={styles.label}>
            {campo === "nome"
              ? "Nome:"
              : campo === "email"
              ? "Email:"
              : campo === "telefone"
              ? "Telefone (WhatsApp):"
              : campo === "pix"
              ? "Chave Pix:"
              : "Senha:"}
          </Text>

          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <TextInput
              style={[styles.input, { flex: 1 }]}
              value={
                (dadosTemporarios[campo as keyof Usuario] as string) ||
                (usuario[campo as keyof Usuario] as string) ||
                ""
              }
              onFocus={() => setEditandoCampo(campo)}
              onChangeText={(text) => setDadosTemporarios({ ...dadosTemporarios, [campo]: text })}
              placeholder={`Digite seu ${campo}`}
              keyboardType={campo === "telefone" ? "phone-pad" : "default"}
              secureTextEntry={campo === "senha" && !mostrarSenha}
            />
            {campo === "senha" && (
              <TouchableOpacity onPress={() => setMostrarSenha(!mostrarSenha)}>
                <Ionicons
                  name={mostrarSenha ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color="#C97A8B"
                  style={{ marginLeft: 8 }}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      ))}

      {/* 🔹 Botões especiais */}
      {isArtesaOuAdmin && (
        <>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate("MeusTrabalhos", { uid: usuario.uid })}
          >
            <Text style={styles.backText}>Meus Trabalhos</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => navigation.navigate("MeusProdutos", { uid: usuario.uid })}
          >
            <Text style={styles.backText}>Meus Produtos</Text>
          </TouchableOpacity>
        </>
      )}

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
    paddingHorizontal: 20,
    paddingVertical: 30,
  },
  logoutIcon: {
    position: "absolute",
    top: 60,
    right: 25,
    zIndex: 2,
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C97A8B",
    marginBottom: 20,
    marginTop: 60,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
    borderWidth: 3,
    borderColor: "#C97A8B",
  },
  placeholderImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 10,
    backgroundColor: "#C97A8B",
    justifyContent: "center",
    alignItems: "center",
  },
  userName: {
    fontSize: 20,
    fontWeight: "700",
    color: "#6A4E42",
    marginBottom: 25,
  },
  infoBox: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#C97A8B",
  },
  label: {
    fontSize: 14,
    color: "#6A4E42",
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    fontSize: 16,
    color: "#6A4E42",
    fontWeight: "500",
  },
  actionButton: {
    backgroundColor: "#8D6E63",
    paddingVertical: 14,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginTop: 15,
  },
  backButton: {
    backgroundColor: "#C97A8B",
    paddingVertical: 14,
    borderRadius: 20,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },
  backText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
