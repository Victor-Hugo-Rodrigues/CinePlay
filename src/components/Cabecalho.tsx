import { View, Text, StyleSheet } from "react-native";


export default function Cabecalho() {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🎬 CinePlay</Text>

      <Text style={styles.slogan}>Sua próxima história começa aqui.</Text>

      <Text style={styles.boasVindas}>Olá! Escolha seu próximo filme.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 25,
  },

  logo: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#E50914",
  },

  slogan: {
    fontSize: 14,
    color: "#A1A1AA",
    marginTop: 5,
  },

  boasVindas: {
    fontSize: 18,
    color: "#FFFFFF",
    marginTop: 20,
  },
});
