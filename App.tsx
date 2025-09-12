import { StyleSheet, Text, View, Image } from 'react-native';
import symbolOff from './assets/lanternas/lanterna-preta.png'
import symbolOn from './assets/lanternas/verde.png'

export default function App() {
  const isActive = true;
  return (
    <View style={styles.container}>
       <Image source={isActive ? symbolOn : symbolOff} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
