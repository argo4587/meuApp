import { View, Text, Button, Alert } from "react-native";
import { auth } from "../firebase/configuracao";
import { signOut } from "firebase/auth";
import { useRouter } from "expo-router";

export default function TelaPerfil() {

  const router = useRouter();
  const user = auth.currentUser;

  function sair() {
    signOut(auth)
      .then(() => {
        Alert.alert("Saída", "Você saiu da conta");
        router.replace("/login");
      })
      .catch(() => {
        Alert.alert("Erro", "Não foi possível sair");
      });
  }

  return (
    <View style={{ padding: 20 }}>

      <Text style={{ fontSize: 22, fontWeight: "bold", marginBottom: 20 }}>
        Perfil
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 10 }}>
        Email: {user?.email}
      </Text>

      <Text style={{ marginBottom: 20 }}>
        ID: {user?.uid}
      </Text>

      <Button
        title="Meus Anúncios"
        onPress={() => router.push("/meus-anuncios")}
      />

      <View style={{ height: 10 }} />

      <Button
        title="Novo Anúncio"
        onPress={() => router.push("/novo-anuncio")}
      />

      <View style={{ height: 20 }} />

      <Button
        title="Sair da conta"
        color="red"
        onPress={sair}
      />

    </View>
  );
}