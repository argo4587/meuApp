import { useState } from "react";
import { View, TextInput, Button, Alert } from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/configuracao";
import { useRouter } from "expo-router";

export default function TelaLogin() {

  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  function entrar() {
    signInWithEmailAndPassword(auth, email, senha)
      .then(() => {
        router.replace("/inicial");
      })
      .catch(() => {
        Alert.alert("Erro", "Email ou senha inválidos");
      });
  }

  return (
    <View>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <Button title="Entrar" onPress={entrar} />

      <Button
        title="Criar conta"
        onPress={() => router.push("/cadastro")}
      />
    </View>
  );
}