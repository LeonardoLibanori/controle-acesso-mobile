import { Text, View, StyleSheet, Image, TextInput } from 'react-native';

export default function AssetExample() {
  return (
    <View style={styles.container}>
      <TextInput style={styles.paragraph} placeholder='Login'></TextInput>
      <TextInput style={styles.paragraph} placeholder='Senha'></TextInput>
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
  }
});
