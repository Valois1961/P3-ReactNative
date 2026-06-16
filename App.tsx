import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Button,
  Image,
  Text,
  TextInput,
  View,
  Pressable,
} from 'react-native';

import { styles } from './styles';

export default function App() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [mensagem, setMensagem] = useState('');

  function limpar() {
    setEmail('');
    setSenha('');
  }

  function entrar() {
    if (email === '' || senha === '') {
      setMensagem('Preencha o e-mail e a senha.');
      return;
    }

    setMensagem('Você está logado no SerraGram!');
    limpar();
  }

  function esqueceuSenha() {
    if (email === '') {
      setMensagem('Informe seu e-mail para redefinir a senha.');
      return;
    }

    setMensagem('Verifique seu e-mail para redefinir sua senha.');
    limpar();
  }

  function cadastrar() {
    if (email === '' || senha === '') {
      setMensagem('Preencha o e-mail e a senha para realizar o cadastro.');
      return;
    }

    setMensagem('Seu cadastro foi realizado com sucesso!');
    limpar();
  }

  return (
    <View style={styles.container}>

      <Image
        source={require('./assets/serragram.png')}
        style={{ width: 300, height: 300 }}
      />

      <Text>E-mail, telefone ou usuário</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite seue-mail, telefone ou usuário"
        textAlign="center"
        value={email}
        onChangeText={(texto) => {
          setEmail(texto);
          setMensagem('');
        }}
      />

      <Text>Senha</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        secureTextEntry
        value={senha}
        onChangeText={(texto) => {
          setSenha(texto);
          setMensagem('');
        }}
      />

      <Button
        title="Entrar"
        onPress={entrar}
      />

      <Text style={styles.mensagem}>
        {mensagem}
      </Text>

      <View
        style={{
          borderBottomColor: 'gray',
          borderBottomWidth: 1,
          width: 300,
          marginTop: 30,
          marginBottom: 20,
        }}
      />

      <Pressable onPress={esqueceuSenha}>
        <Text style={styles.link}>
          Esqueceu a senha?
        </Text>
      </Pressable>

      <Pressable onPress={cadastrar}>
        <Text style={styles.link}>
          Quer se cadastrar?
        </Text>
      </Pressable>

      <StatusBar style="auto" />
    </View>
  );
}