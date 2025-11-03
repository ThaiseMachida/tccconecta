import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Image,
  TouchableOpacity,
  Dimensions,
  Alert,
} from "react-native";
import { firestore } from "../firebase";
import { useRoute, useNavigation } from "@react-navigation/native";

const { width } = Dimensions.get("window");

interface Trabalho {
  id: string;
  titulo: string;
  legenda?: string;
  descricao?: string;
  imagem?: string;
}

export default function MeusTrabalhos() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const { uid } = route.params || {};

  const [trabalhos, setTrabalhos] = useState<Trabalho[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!uid) {
      Alert.alert("Erro", "UID não recebido.");
      setLoading(false);
      return;
    }

    const unsubscribe = firestore
      .collection("TrabalhosManuais")
      .where("uid", "==", uid)
      .onSnapshot(
        (snapshot) => {
          const lista = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...(doc.data() as any),
          }));
          setTrabalhos(lista);
          setLoading(false);
        },
        (err) => {
          Alert.alert("Erro", "Falha ao buscar trabalhos.");
          setLoading(false);
          console.log(err);
        }
      );

    return () => unsubscribe();
  }, [uid]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#C97A8B" />
      </View>
    );
  }

  if (trabalhos.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.header}>Meus Trabalhos</Text>
        <Text style={styles.emptyText}>Nenhum trabalho encontrado</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }: { item: Trabalho }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => navigation.navigate("EditarTrabalho", { trabalho: item })}
    >
      {item.imagem ? (
        <Image source={{ uri: item.imagem }} style={styles.image} resizeMode="cover" />
      ) : (
        <View style={[styles.image, styles.placeholder]}>
          <Text style={styles.placeholderText}>Sem foto</Text>
        </View>
      )}
      <Text style={styles.cardTitle}>{item.titulo}</Text>
      {item.legenda ? (
        <Text style={styles.cardSubtitle} numberOfLines={2}>
          {item.legenda}
        </Text>
      ) : (
        <Text style={styles.cardSubtitle}>Sem legenda</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Meus Trabalhos</Text>

      <FlatList
        data={trabalhos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: "space-between", marginBottom: 15 }}
        contentContainerStyle={{ paddingBottom: 30 }}
        showsVerticalScrollIndicator={false}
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
},
 cardSubtitle: {
  fontSize: 16,
  fontWeight: "600",
  color: "#C97A8B",
  textAlign: "center",
  marginBottom: 8,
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
    marginBottom: 20,
  },
  backButton: {
    backgroundColor: "#C97A8B",
    paddingVertical: 14,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 10,
    width: "100%",
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
