import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from "react-native";
import { firestore } from "../firebase";

interface Usuario {
  id: string;
  [key: string]: any;
}

const AceitarArtesa = () => {
  const [artesasPendentes, setArtesasPendentes] = useState<Usuario[]>([]);

  useEffect(() => {
    const unsubscribe = firestore
      .collection("Usuario")
      .where("nivel", "==", 9)
      .onSnapshot((snapshot) => {
        const users: Usuario[] = [];
        snapshot.forEach((doc) => {
          users.push({ id: doc.id, ...doc.data() });
        });
        setArtesasPendentes(users);
      });

    return () => unsubscribe();
  }, []);

  const confirmarAcao = (acao: string, callback: () => void) => {
    Alert.alert(
      `${acao} artesã`,
      `Tem certeza que deseja ${acao.toLowerCase()} esta artesã?`,
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Confirmar", onPress: callback },
      ]
    );
  };

  const aceitarArtesa = async (id: string) => {
    try {
      await firestore.collection("Usuario").doc(id).update({ nivel: 2 });
      Alert.alert("✅ Sucesso", "Artesã aprovada com sucesso!");
    } catch (error) {
      console.log(error);
      Alert.alert("❌ Erro", "Não foi possível aprovar esta artesã.");
    }
  };

  const rejeitarArtesa = async (id: string) => {
    try {
      await firestore.collection("Usuario").doc(id).update({ nivel: 1 });
      Alert.alert("ℹ️ Aviso", "Artesã movida para cliente.");
    } catch (error) {
      console.log(error);
      Alert.alert("❌ Erro", "Não foi possível rejeitar esta artesã.");
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Artesãs Pendentes</Text>

      {artesasPendentes.length === 0 && (
        <Text style={styles.noUsers}>Nenhuma artesã pendente.</Text>
      )}

      {artesasPendentes.map((user) => (
        <View key={user.id} style={styles.card}>
          <View style={styles.row}>
            {/* Foto à esquerda */}
            {user.fotoPerfil ? (
              <Image
                source={{ uri: user.fotoPerfil }}
                style={styles.userImage}
              />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={styles.imagePlaceholderText}>Sem foto</Text>
              </View>
            )}

            {/* Informações à direita */}
            <View style={styles.infoContainer}>
              <Text style={styles.userName}>
                {user.nome || "Sem nome informado"}
              </Text>

              {Object.entries(user).map(([key, value]) => {
                if (
                  [
                    "id",
                    "nome",
                    "nivel",
                    "senha",
                    "foto",
                    "fotoUrl",
                    "fotoPerfil",
                    "status",
                    "tipo", // removemos o campo tipo aqui 👈
                  ].includes(key) ||
                  value === undefined ||
                  value === ""
                )
                  return null;

                return (
                  <Text key={key} style={styles.userField}>
                    <Text style={styles.fieldLabel}>
                      {key.charAt(0).toUpperCase() + key.slice(1)}:
                    </Text>{" "}
                    {String(value)}
                  </Text>
                );
              })}
            </View>
          </View>

          {/* Botões */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.button, styles.acceptButton]}
              onPress={() =>
                confirmarAcao("Aprovar", () => aceitarArtesa(user.id))
              }
            >
              <Text style={styles.buttonText}>Aceitar</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.rejectButton]}
              onPress={() =>
                confirmarAcao("Rejeitar", () => rejeitarArtesa(user.id))
              }
            >
              <Text style={styles.buttonText}>Recusar</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5e6d3",
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C97A8B",
    marginBottom: 30,
    marginTop: 50,
  },
  noUsers: {
    fontSize: 16,
    color: "#6A4E42",
    marginTop: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    borderWidth: 1.5,
    borderColor: "#C97A8B",
    marginBottom: 18,
    shadowColor: "#6A4E42",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  userImage: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginRight: 15,
    borderWidth: 2,
    borderColor: "#C97A8B",
  },
  imagePlaceholder: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#f5e6d3",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#C97A8B",
    marginRight: 15,
  },
  imagePlaceholderText: {
    color: "#6A4E42",
    fontSize: 12,
  },
  infoContainer: {
    flex: 1,
  },
  userName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#C97A8B",
    marginBottom: 6,
  },
  userField: {
    fontSize: 15,
    color: "#6A4E42",
    marginBottom: 3,
  },
  fieldLabel: {
    fontWeight: "600",
    color: "#C97A8B",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 6,
  },
  acceptButton: {
    backgroundColor: "#4CAF50",
  },
  rejectButton: {
    backgroundColor: "#F44336",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});

export default AceitarArtesa;
