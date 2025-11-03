import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Platform,
  Alert,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { auth, firestore } from "../firebase";
import { Feather } from "@expo/vector-icons";

const Registro = () => {
  const navigation = useNavigation();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [pix, setPix] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [tipoUsuario, setTipoUsuario] = useState("cliente");
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSignUp = async () => {
    if (!nome || !email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }

    if (tipoUsuario === "artesa") {
      const numeroLimpo = whatsapp.replace(/\D/g, "");
      if (!pix || numeroLimpo.length !== 11) {
        alert("Insira seu PIX e um número de WhatsApp válido (11 dígitos).");
        return;
      }
    }

    try {
      const userCredentials = await auth.createUserWithEmailAndPassword(email, senha);
      const user = userCredentials.user;

      // Definição do nível e status
      const nivel = tipoUsuario === "artesa" ? 9 : 1;
      const status = tipoUsuario === "artesa" ? "pendente" : "aprovado";

      const novoUsuario = {
  id: user.uid,
  nome,
  email,
  senha,
  tipo: tipoUsuario,
  status,
  pix: tipoUsuario === "artesa" ? pix : null,
  telefone: tipoUsuario === "artesa" ? whatsapp : null, // 👈 padronizado
  fotoPerfil: imageUri || null, // 👈 padronizado
  nivel,
};
      await firestore.collection("Usuario").doc(user.uid).set(novoUsuario);

      if (tipoUsuario === "artesa") {
        // Envia solicitação de aprovação
        await firestore.collection("SolicitacoesArtesas").add({
          usuarioId: user.uid,
          nome,
          email,
          criadoEm: Date.now(),
          status: "pendente",
        });

        Alert.alert(
          "Cadastro enviado!",
          "Seu cadastro como artesã está pendente. O admin será notificado.",
          [
            {
              text: "OK",
              onPress: () => navigation.replace("Login"),
            },
          ]
        );
      } else {
        Alert.alert("Cadastro realizado!", "Bem-vindo(a)!", [
          {
            text: "OK",
            onPress: () => navigation.replace("Menu"),
          },
        ]);
      }
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleBackToLogin = () => navigation.replace("Login");

  const handleImageOptions = () => {
    Alert.alert("Selecionar imagem", "Escolha a fonte da imagem", [
      { text: "Cancelar", style: "cancel" },
      { text: "Galeria", onPress: pickImage },
      { text: "Câmera", onPress: takePhoto },
    ]);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
    });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  const takePhoto = async () => {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 4],
      quality: 1,
    });
    if (!result.canceled) setImageUri(result.assets[0].uri);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: "#f5e6d3" }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.formContainer}>
          <Text style={styles.title}>Faça seu registro</Text>

          {/* Seleção de imagem */}
          <TouchableOpacity style={styles.imagePicker} onPress={handleImageOptions}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.profileImage} />
            ) : (
              <Text style={styles.imagePickerText}>Adicionar Foto</Text>
            )}
          </TouchableOpacity>

          {/* Inputs básicos */}
          <TextInput
            placeholder="Nome Completo"
            value={nome}
            onChangeText={setNome}
            style={styles.input}
            placeholderTextColor="#999"
          />
          <TextInput
            placeholder="Email"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            placeholderTextColor="#999"
          />

          {/* Senha */}
          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Senha"
              value={senha}
              onChangeText={setSenha}
              secureTextEntry={!showPassword}
              style={styles.inputPassword}
              placeholderTextColor="#999"
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} style={styles.eyeButton}>
              <Feather name={showPassword ? "eye-off" : "eye"} size={22} color="#C97A8B" />
            </TouchableOpacity>
          </View>

          {/* Campos extras para Artesã */}
          {tipoUsuario === "artesa" && (
            <>
              <TextInput
                placeholder="PIX (obrigatório)"
                value={pix}
                onChangeText={setPix}
                style={styles.input}
                placeholderTextColor="#999"
                onPress={() => alert('Ao informar o celular como chave, coloque +55 na frente do número.')}
              />
              <TextInput
                placeholder="WhatsApp (11 dígitos)"
                value={whatsapp}
                onChangeText={setWhatsapp}
                style={styles.input}
                placeholderTextColor="#999"
              />
            </>
          )}

          {/* Tipo de usuário */}
          <View style={styles.tipoContainer}>
            <TouchableOpacity
              style={[styles.tipoButton, tipoUsuario === "cliente" && styles.tipoSelecionado]}
              onPress={() => setTipoUsuario("cliente")}
            >
              <Text style={[styles.tipoText, tipoUsuario === "cliente" && styles.tipoTextSelecionado]}>
                Cliente
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tipoButton, tipoUsuario === "artesa" && styles.tipoSelecionado]}
              onPress={() => setTipoUsuario("artesa")}
            >
              <Text style={[styles.tipoText, tipoUsuario === "artesa" && styles.tipoTextSelecionado]}>
                Artesã
              </Text>
            </TouchableOpacity>
          </View>

          {/* Botões */}
          <TouchableOpacity style={styles.registerButton} onPress={handleSignUp}>
            <Text style={styles.registerButtonText}>Registrar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={handleBackToLogin}>
            <Text style={styles.backButtonText}>Voltar para Login</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  formContainer: {
    width: "100%",
    backgroundColor: "#eddabcff",
    borderRadius: 20,
    padding: 22,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#6A4E42",
    marginBottom: 25,
    textAlign: "center",
  },
  imagePicker: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#FDF8F4",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 2,
    borderColor: "#C97A8B",
    alignSelf: "center",
  },
  imagePickerText: {
    color: "#C97A8B",
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 14,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 2,
    borderColor: "#C97A8B",
  },
  input: {
    backgroundColor: "#fff",
    padding: 14,
    marginVertical: 8,
    borderRadius: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#C97A8B",
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: "#C97A8B",
  },
  inputPassword: {
    flex: 1,
    padding: 14,
    fontSize: 16,
    color: "#3E3E3E",
  },
  eyeButton: {
    padding: 10,
  },
  registerButton: {
    backgroundColor: "#C97A8B",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 8,
  },
  registerButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  backButton: {
    backgroundColor: "#FFF",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 8,
    borderWidth: 2,
    borderColor: "#C97A8B",
  },
  backButtonText: {
    color: "#C97A8B",
    fontSize: 16,
    fontWeight: "700",
  },
  tipoContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 12,
  },
  tipoButton: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#C97A8B",
    width: "45%",
    alignItems: "center",
  },
  tipoSelecionado: {
    backgroundColor: "#C97A8B",
  },
  tipoTextSelecionado: {
    color: "#fff",
  },
  tipoText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#6A4E42",
  },
});

export default Registro;