import { useEffect, useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { addDoc, collection, doc, getDoc, updateDoc } from "firebase/firestore";
import { db, auth } from "../firebase/configuracao";
import { useRouter, useLocalSearchParams } from "expo-router";

export default function TelaNovoAnuncio() {

  const router = useRouter();
  const params = useLocalSearchParams();

  const [titulo, setTitulo] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");
  const [categoria, setCategoria] = useState("");

  const isEdit = !!params.id;

  async function carregarAnuncio() {
    if (!params.id) return;

    const ref = doc(db, "anuncios", params.id);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      const data = snap.data();

      setTitulo(data.titulo);
      setPreco(data.preco);
      setDescricao(data.descricao);
      setImagem(data.imagem);
      setCategoria(data.categoria);
    }
  }

  useEffect(() => {
    carregarAnuncio();
  }, []);

  async function salvar() {
    try {

      if (isEdit) {
        const ref = doc(db, "anuncios", params.id);

        await updateDoc(ref, {
          titulo,
          preco,
          descricao,
          imagem,
          categoria
        });

        Alert.alert("Sucesso", "Anúncio atualizado!");
      } else {
        await addDoc(collection(db, "anuncios"), {
          titulo,
          preco,
          descricao,
          imagem,
          categoria,
          usuario: auth.currentUser.email
        });

        Alert.alert("Sucesso", "Anúncio criado!");
      }

      router.push("/inicial");

    } catch (error) {
      Alert.alert("Erro", "Algo deu errado");
    }
  }

  return (
    <View style={{ padding: 10 }}>

      <TextInput
        placeholder="Título"
        value={titulo}
        onChangeText={setTitulo}
      />

      <TextInput
        placeholder="Preço"
        value={preco}
        onChangeText={setPreco}
      />

      <TextInput
        placeholder="Descrição"
        value={descricao}
        onChangeText={setDescricao}
      />

      <TextInput
        placeholder="Imagem (URL)"
        value={imagem}
        onChangeText={setImagem}
      />

      <TextInput
        placeholder="Categoria"
        value={categoria}
        onChangeText={setCategoria}
      />

      <Button
        title={isEdit ? "Atualizar" : "Publicar"}
        onPress={salvar}
      />

    </View>
  );
}