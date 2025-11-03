import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { firestore, auth } from "../firebase";
import { useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

interface Produto {
  id: string;
  nome: string;
  valor: number;
  imagem?: string;
}

export default function MeusProdutos() {
  const navigation = useNavigation();
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) return;

    const unsubscribe = firestore
      .collection("Produtos")
      .where("uid", "==", currentUser.uid)
      .onSnapshot(
        (snapshot) => {
          const lista = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as any),
          }));
          setProdutos(lista);
          setLoading(false);
        },
        (err) => {
          console.error("Erro ao buscar produtos:", err);
          setLoading(false);
        }
      );

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <View style={[styles.center]}>
        <ActivityIndicator size="large" color="#C97A8B" />
      </View>
    );
  }

  if (produtos.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.header}>Meus Produtos</Text>
        <Text style={styles.emptyText}>Você ainda não cadastrou produtos.</Text>

        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }: { item: Produto }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("EditarProduto" as never, { produto: item } as never)}
    >
      {item.imagem ? (
        <Image source={{ uri: item.imagem }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.placeholderText}>Sem foto</Text>
        </View>
      )}

      <Text style={styles.cardTitle}>{item.nome}</Text>
      <Text style={styles.valor}>R$ {item.valor?.toFixed(2)}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Meus Produtos</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 15 }}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
      />

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>Voltar</Text>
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
    marginBottom: 8,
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
    marginTop: 2,
  },
  valor: {
    fontSize: 14,
    fontWeight: "700",
    color: "#8D6E63",
    marginTop: 2,
  },
  center: {
    flex: 1,
    backgroundColor: "#f5e6d3",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  emptyText: {
    color: "#6A4E42",
    fontSize: 16,
    marginTop: 10,
    textAlign: "center",
  },
  backButton: {
    marginTop: 25,
    backgroundColor: "#C97A8B",
    paddingVertical: 10,
    paddingHorizontal: 35,
    borderRadius: 25,
    elevation: 3,
  },
  backButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
