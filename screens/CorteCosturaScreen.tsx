import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Dimensions,
} from "react-native";
import { firestore } from "../firebase";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

export default function BordadoScreen() {
  const navigation = useNavigation();
  const [trabalhos, setTrabalhos] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = firestore
      .collection("TrabalhosManuais")
      .where("categoria", "==", "corteECostura")
      .onSnapshot(
        (snapshot) => {
          const lista = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as any),
          }));
          setTrabalhos(lista);
          setLoading(false);
        },
        (error) => {
          console.log("Erro ao ler trabalhos:", error);
          setLoading(false);
        }
      );

    return () => unsubscribe();
  }, []);

  const renderItem = ({ item }: any) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("DetalhesTrabalho" as never, { trabalho: item } as never)
      }
    >
      {item.imagem ? (
        <Image source={{ uri: item.imagem }} style={styles.image} />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.placeholderText}>Sem foto</Text>
        </View>
      )}
      <Text style={styles.cardTitle}>{item.legenda}</Text>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View
        style={[styles.container, { justifyContent: "center", alignItems: "center" }]}
      >
        <ActivityIndicator size="large" color="#C97A8B" />
      </View>
    );
  }

  if (!trabalhos.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.header}>Trabalhos de corte e costura</Text>
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>Nenhum trabalho cadastrado ainda.</Text>
        </View>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Trabalhos de corte e costura</Text>

      <FlatList
        data={trabalhos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 15 }}
        contentContainerStyle={{ paddingBottom: 30 }}
      />

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Voltar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5e6d3",
    padding: 20,
    alignItems: "center",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C97A8B",
    marginBottom: 30,
    marginTop: 50,
    textAlign: "center",
  },
  card: {
    width: (width * 0.9 - 40) / 2,
    backgroundColor: "#fff",
    margin: 5,
    borderRadius: 14,
    alignItems: "center",
    padding: 10,
    elevation: 3,
    shadowColor: "#C97A8B",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 12,
    marginBottom: 5,
  },
  placeholder: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF6F5",
  },
  placeholderText: {
    color: "#C97A8B",
    fontWeight: "600",
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#C97A8B",
    textAlign: "center",
    marginTop: 5,
    marginBottom: 8,
  },
  backButton: {
    backgroundColor: "#C97A8B",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 20,
    width: "100%",
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
  emptyBox: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    color: "#6A4E42",
    fontSize: 16,
  },
});
