import React, { useEffect, useState } from 'react';
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useNavigation } from "@react-navigation/native";
import { auth } from '../firebase';
import { Feather } from "@expo/vector-icons";

const LoginScreen = () => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(user => {
      if (user) navigation.replace("Menu");
    });
    return unsubscribe;
  }, []);

  const irParaRegistro = () => {
    navigation.replace("Registro");
  };

  const handleLogin = () => {
    auth
      .signInWithEmailAndPassword(email, senha)
      .then(userCredentials => {
        const user = userCredentials.user;
        console.log('Logado como', user.email);
      })
      .catch(error => {
        switch (error.code) {
          case 'auth/wrong-password':
            Alert.alert("Erro", "Senha incorreta. Tente novamente.");
            break;
          case 'auth/user-not-found':
            Alert.alert("Erro", "Usuário não encontrado. Verifique o e-mail digitado.");
            break;
          case 'auth/invalid-email':
            Alert.alert("Erro", "E-mail inválido. Verifique o formato.");
            break;
          default:
            Alert.alert("Erro", error.message);
        }
      });
  };

  const esqueciSenha = () => {
    if (!email) {
      Alert.alert("Erro", "Por favor, insira seu e-mail para receber o link de redefinição.");
      return;
    }

    auth
      .sendPasswordResetEmail(email)
      .then(() => {
        Alert.alert("Sucesso", "Um link de redefinição foi enviado para seu e-mail.");
      })
      .catch(error => {
        Alert.alert("Erro", error.message);
      });
  };

  return (
    <KeyboardAvoidingView behavior='padding' style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <KeyboardAvoidingView style={styles.innerContainer}>
          <Image
            source={require('../assets/Logo.png')}
            style={styles.image}
            resizeMode="contain"
          />

          <Text style={styles.title}>Costura&Conecta</Text>

          <View style={styles.formContainer}>
            <TextInput
              placeholder="Email"
              onChangeText={setEmail}
              style={styles.input}
              placeholderTextColor="#999"
              value={email}
            />

            <View style={styles.passwordContainer}>
              <TextInput
                placeholder="Senha"
                onChangeText={setSenha}
                secureTextEntry={!showPassword}
                style={styles.inputPassword}
                placeholderTextColor="#999"
                value={senha}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                <Feather
                  name={showPassword ? "eye-off" : "eye"}
                  size={22}
                  color="#C97A8B"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
              <Text style={styles.loginButtonText}>Entrar</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.registerButton} onPress={irParaRegistro}>
              <Text style={styles.registerButtonText}>Criar conta</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={esqueciSenha}>
              <Text style={styles.forgotText}>Esqueci minha senha</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5e6d3',
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  innerContainer: {
    width: '100%',
    alignItems: 'center',
  },
  image: {
    width: 300,
    height: 300,
    marginBottom: 0,
  },
  title: {
    fontSize: 33,
    fontWeight: 'bold',
    color: '#6A4E42',
    marginBottom:40,
    textAlign: 'center',
    letterSpacing: 1,
  },
  formContainer: {
    width: '100%',
    backgroundColor: '#eddabcff',
    borderRadius: 20,
    padding: 22,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 5,
  },
  input: {
    backgroundColor: '#F9F2F4',
    padding: 15,
    borderRadius: 16,
    fontSize: 16,
    marginBottom: 12,
    color: '#3E3E3E',
    borderWidth: 1,
    borderColor: '#C97A8B',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9F2F4',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#C97A8B',
    marginBottom: 12,
  },
  inputPassword: {
    flex: 1,
    padding: 15,
    fontSize: 16,
    color: '#3E3E3E',
  },
  eyeButton: {
    padding: 10,
  },
  loginButton: {
    backgroundColor: '#C97A8B',
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 8,
    shadowColor: '#C97A8B',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 4,
  },
  loginButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  registerButton: {
    backgroundColor: '#FFF',
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#C97A8B',
    marginTop: 12,
  },
  registerButtonText: {
    color: '#C97A8B',
    fontSize: 16,
    fontWeight: '600',
  },
  forgotText: {
    color: '#6A4E42',
    marginTop: 15,
    textAlign: 'center',
    fontSize: 15,
    textDecorationLine: 'underline',
  },
});

export default LoginScreen;
