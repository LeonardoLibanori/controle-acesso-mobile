import { StyleSheet, Text, View } from 'react-native';

// You can import supported modules from npm
import { Appbar, Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <View style={styles.container}>
      <Appbar style={styles.navbar}><Text style={styles.paragraph}>Controle de Acesso</Text></Appbar>
      <Card style={styles.card}>
        <AssetExample />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'flex-start',
    padding: 0,
  },
  navbar: {
    backgroundColor: '#32393b',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },
  paragraph: {
    padding: 16,
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    color:'#ffffff'
  },
  card: {
    height: '100%',
    width:'100%',
    padding: 24,
    backgroundColor:'#505556'
  }
});

