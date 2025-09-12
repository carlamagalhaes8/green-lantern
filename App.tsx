import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import symbolOff from './assets/lanternas/lanterna-preta.png'
import symbolOn from './assets/lanternas/verde.png'

export default function App() {
  const isActive = true;
  function handleSymbol(){
    console.log("Olá mundo")
  }

  return (
    <View style={isActive ? styles.containerOn : styles.containerOff}>
      <TouchableOpacity onPress={handleSymbol}>
       <Image source={isActive ? symbolOn : symbolOff} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  containerOn: {
    flex: 1,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerOff: {
    flex: 1,
    backgroundColor: 'gray',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
