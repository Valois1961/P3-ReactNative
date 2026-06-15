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
    setMensagem('Verifique seu e-mail para redefini-la.');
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
       