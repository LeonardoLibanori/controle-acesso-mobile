import { View, StyleSheet, TextInput, Alert } from 'react-native';
import { Button } from 'react-native-paper';
import { useState } from 'react';
import { mockUsers } from '../data/MockUsers';

export default function Login() {

  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');

  function handleLogin() {

    const user = mockUsers.find(
      (item) =>
        item.login === login &&
        item.password === senha
    );

    if (user) {
      Alert.alert(
        'Sucesso!',
        `Bem-vindo, ${user.name}`
      );
    } else {
      Alert.alert(
        'Erro',
        'Login ou senha inválidos.'
      );
    }
  }

  return (
    <View style={styles.container}>
      <TextInput style={styles.paragraph} value={login}
        onChangeText={setLogin} placeholder='Login'></TextInput>
      <TextInput style={styles.paragraph} value={senha}
        onChangeText={setSenha} secureTextEntry placeholder='Senha'></TextInput>
      <Button smode="contained"
        style={styles.Button}
        labelStyle={styles.buttonText} onPress={handleLogin}>Entrar</Button>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width:'100%',
    alignItems: 'flex-start',
    padding: 24,
  },
  paragraph: {
    marginTop: 16,
    width: '100%',
    fontSize: 14,
    color: '#32393b',
    fontWeight: 'bold',
    textAlign: 'start',
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 8,
    padding: 12,
    backgroundColor:'#CCC'
  },
  Button: {
    marginTop: 32,
    width: '100%',
    borderRadius: 8,
    marginTop: 32,
    borderColor: '#297acc',
    padding: 8,
    backgroundColor: '#297acc'
  },
  buttonText: {
    fontSize: 14,
    fontWeight: 'bold',
    textcolor: '#ffffff',
  }
});
