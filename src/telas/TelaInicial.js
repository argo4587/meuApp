import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, Pressable } from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/configuracao";
import { useRouter } from "expo-router";

export default function TelaInicial() {

  const router = useRouter();
  const [anuncios, setAnuncios] = useState([]);

  async function carregarAnuncios() {
    const querySnapshot = await getDocs(collection(db, "anuncios"));

    const lista = [];

    querySnapshot.forEach((doc) => {
      lista.push({
        id: doc.id,
        ...doc.data()
      });
    });

    setAnuncios(lista);
  }

  useEffect(() => {
    carregarAnuncios();
  }, []);

  return (
    <View style={{ flex: 1, backgroundColor: "#f2f2f2" }}>

      {/* HEADER */}
      <View style={{ padding: 15 }}>
        <Text style={{ fontSize: 26, fontWeight: "bold" }}>
           MarketFood
        </Text>
      </View>

      {/* LISTA */}
      <FlatList
        data={anuncios}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 10 }}
        renderItem={({ item }) => (
          <View style={{
            backgroundColor: "#fff",
            borderRadius: 12,
            padding: 10,
            marginBottom: 15
          }}>

            {item.imagem ? (
              <Image
                source={{ uri: item.imagem }}
                style={{
                  width: "100%",
                  height: 180,
                  borderRadius: 10
                }}
              />
            ) : null}

            <Text style={{ fontSize: 18, fontWeight: "bold", marginTop: 10 }}>
              {item.titulo}
            </Text>

            <Text style={{ color: "#444", marginTop: 5 }}>
              {item.descricao}
            </Text>

            <Text style={{ marginTop: 5, fontWeight: "bold", color: "green" }}>
              R$ {item.preco}
            </Text>

          </View>
        )}
      />

      {/* BOTTOM NAV */}
      <View style={{
        flexDirection: "row",
        justifyContent: "space-around",
        padding: 15,
        backgroundColor: "#fff",
        borderTopWidth: 1,
        borderColor: "#ddd"
      }}>

        <Pressable onPress={() => router.push("/inicial")}>
          <Text> Home</Text>
        </Pressable>

        <Pressable onPress={() => router.push("/novo-anuncio")}>
          <Text> Novo</Text>
        </Pressable>

        <Pressable onPress={() => router.push("/meus-anuncios")}>
          <Text> Meus</Text>
        </Pressable>

        <Pressable onPress={() => router.push("/perfil")}>
          <Text> Perfil</Text>
        </Pressable>

      </View>

    </View>
  );
}