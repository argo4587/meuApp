import { useEffect, useState } from "react";
import { View, Text, FlatList, Image, Button, Alert } from "react-native";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db, auth } from "../firebase/configuracao";
import { useRouter } from "expo-router";

export default function TelaMeusAnuncios() {

  const router = useRouter();
  const [anuncios, setAnuncios] = useState([]);

  async function carregarMeusAnuncios() {
    const querySnapshot = await getDocs(collection(db, "anuncios"));

    const lista = [];

    querySnapshot.forEach((docItem) => {
      const data = docItem.data();

      if (data.usuario === auth.currentUser?.email) {
        lista.push({
          id: docItem.id,
          ...data
        });
      }
    });

    setAnuncios(lista);
  }

  async function deletarAnuncio(id) {
    try {
      await deleteDoc(doc(db, "anuncios", id));
      Alert.alert("Sucesso", "Anúncio removido!");
      carregarMeusAnuncios();
    } catch (error) {
      Alert.alert("Erro", "Não foi possível deletar");
    }
  }

  useEffect(() => {
    carregarMeusAnuncios();
  }, []);

  return (
    <View style={{ padding: 10 }}>

      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 10 }}>
        Meus Anúncios
      </Text>

      <Button
        title="Novo Anúncio"
        onPress={() => router.push("/novo-anuncio")}
      />

      <FlatList
        data={anuncios}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ borderWidth: 1, padding: 10, marginBottom: 15 }}>

            {item.imagem ? (
              <Image
                source={{ uri: item.imagem }}
                style={{ width: "100%", height: 150 }}
              />
            ) : null}

            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              {item.titulo}
            </Text>

            <Text>R$ {item.preco}</Text>
            <Text>{item.descricao}</Text>
            <Text>{item.categoria}</Text>

            <View style={{ marginTop: 10 }}>

              <Button
                title="Excluir"
                color="red"
                onPress={() => deletarAnuncio(item.id)}
              />

              <View style={{ height: 5 }} />

              <Button
                title="Editar"
                onPress={() =>
                  router.push({
                    pathname: "/novo-anuncio",
                    params: { id: item.id }
                  })
                }
              />

            </View>

          </View>
        )}
      />

    </View>
  );
}