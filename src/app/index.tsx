import Cabecalho from "@/components/Cabecalho";
import CardFilme from "@/components/CardFilme";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.conteudo}>
        <Cabecalho />

        <Text style={styles.titulo}>Filmes em cartaz</Text>

        <CardFilme
          filme={{
            nome: "Interestelar",
            genero: "Ficção Científica",
            imagem: require("@/assets/interestelar.png"),
            duracao: 169,
            horario: "19:00",
            disponivel: true,
          }}
        />

        <CardFilme
          filme={{
            nome: "O Poderoso Chefão",
            genero: "Drama",
            imagem: require("@/assets/poderoso-chefao.jpg"),
            duracao: 175,
            horario: "21:00",
            disponivel: false,
          }}
        />

        <CardFilme
          filme={{
            nome: "Harry Potter e a Pedra Filosofal",
            genero: "Fantasia",
            imagem: require("@/assets/harry-potter.jpg"),
            duracao: 152,
            horario: "21:00",
            disponivel: false,
          }}
        />

        <CardFilme
          filme={{
            nome: "A Origem",
            genero: "Ação",
            imagem: require("@/assets/a-origem.jpg"),
            duracao: 148,
            horario: "22:00",
            disponivel: true,
          }}
        />

        <Text style={styles.rodape}>CinePlay © 2026</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121218",
  },

  conteudo: {
    padding: 20,
    paddingTop: 50,
  },

  titulo: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
  },

  rodape: {
    color: "#A1A1AA",
    textAlign: "center",
    marginTop: 20,
    marginBottom: 20,
  },
});



