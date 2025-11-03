import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
  ActivityIndicator,
  Alert,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { firestore, auth } from "../firebase";

const { width } = Dimensions.get("window");

interface Produto {
  id: string;
  nome: string;
  valor: string;
  categoria: "bordado" | "crochê" | "tricô" | "corteECostura";
  imagem?: string | null;
  userId: string;
}

export default function Produtos() {
  const navigation = useNavigation();
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoriaSelecionada, setCategoriaSelecionada] = useState<
    "bordado" | "crochê" | "tricô" | "CorteECostura" | "todas"
  >("todas");

  const categorias = [
    { label: "Todos", value: "todas" },
    { label: "Bordado", value: "bordado" },
    { label: "Crochê", value: "crochê" },
    { label: "Tricô", value: "tricô" },
    { label: "Corte e costura", value: "corteECostura" },
  ];

  useEffect(() => {
    const fetchProdutos = async () => {
      setLoading(true);
      try {
        const snapshot = await firestore.collection("Produtos").get();
        const produtosData: Produto[] = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Produto[];
        setProdutos(produtosData);
      } catch (error) {
        console.log("Erro ao buscar produtos:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProdutos();
  }, []);

  const handleDelete = (produto: Produto) => {
    if (produto.userId !== auth.currentUser?.uid) {
      Alert.alert("Atenção", "Você só pode excluir seus próprios produtos.");
      return;
    }

    Alert.alert("Excluir Produto", "Tem certeza que deseja excluir?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: async () => {
          try {
            await firestore.collection("Produtos").doc(produto.id).delete();
            setProdutos((prev) => prev.filter((p) => p.id !== produto.id));
          } catch (error) {
            console.log("Erro ao excluir produto:", error);
            Alert.alert("Erro", "Falha ao excluir o produto.");
          }
        },
      },
    ]);
  };

  const handleEdit = (produto: Produto) => {
    if (produto.userId !== auth.currentUser?.uid) {
      Alert.alert("Atenção", "Você só pode editar seus próprios produtos.");
      return;
    }

    navigation.navigate("CadastrarProdutos", { produto });
  };

  const produtosFiltrados =
    categoriaSelecionada === "todas"
      ? produtos
      : produtos.filter((p) => p.categoria === categoriaSelecionada);

  if (loading) {
    return (
      <View
        style={[styles.container, { justifyContent: "center", alignItems: "center" }]}
      >
        <ActivityIndicator size="large" color="#C97A8B" />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Produtos</Text>

      {/* Filtro de categorias */}
      <View style={styles.filtroContainer}>
        {categorias.map((cat) => (
          <TouchableOpacity
            key={cat.value}
            style={[
              styles.filtroButton,
              categoriaSelecionada === cat.value && styles.filtroSelecionado,
            ]}
            onPress={() => setCategoriaSelecionada(cat.value as any)}
          >
            <Text
              style={[
                styles.filtroText,
                categoriaSelecionada === cat.value && { color: "#fff" },
              ]}
            >
              {cat.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Lista de produtos como botões */}
      <View style={styles.grid}>
        {produtosFiltrados.map((produto) => (
          <TouchableOpacity
            key={produto.id}
            style={styles.item}
            onPress={() => navigation.navigate("DetalhesProduto", { produto })}
          >
            {produto.imagem && (
              <Image source={{ uri: produto.imagem }} style={styles.itemImage} />
            )}
            <Text style={styles.itemNome}>{produto.nome}</Text>
            <Text style={styles.itemValor}>R$ {produto.valor}</Text>

            {produto.userId === auth.currentUser?.uid && (
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.editButton}
                  onPress={() => handleEdit(produto)}
                >
                  <Text style={styles.actionText}>Editar</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDelete(produto)}
                >
                  <Text style={styles.actionText}>Excluir</Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>Voltar</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f5e6d3",
    alignItems: "center",
    paddingTop: 20,
    paddingBottom: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#C97A8B",
    marginBottom: 30,
    marginTop: 50,
  },
  filtroContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: "90%",
    marginBottom: 15,
    gap: 10,
  },
  filtroButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#C97A8B",
    borderRadius: 12,
    minWidth: "25%",
    alignItems: "center",
    marginBottom: 10,
  },
  filtroSelecionado: {
    backgroundColor: "#C97A8B",
  },
  filtroText: {
    color: "#6A4E42",
    fontWeight: "600",
    fontSize: 14,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  item: {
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
  itemImage: {
    width: "100%",
    height: 120,
    borderRadius: 12,
    marginBottom: 5,
  },
  itemNome: {
    fontSize: 16,
    fontWeight: "700",
    color: "#C97A8B",
    textAlign: "center",
  },
  itemValor: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6A4E42",
    marginBottom: 5,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  editButton: {
    backgroundColor: "#FFC107",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  deleteButton: {
    backgroundColor: "#FF4D4D",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  actionText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 12,
  },
  backButton: {
    marginTop: 20,
    backgroundColor: "#C97A8B",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
  },
  backButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});