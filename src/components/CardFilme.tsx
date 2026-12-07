import {
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Filme = {
  nome: string;
  genero: string;
  imagem: ImageSourcePropType;
  duracao: number;
  horario: string;
  disponivel: boolean;
};

export default function CardFilme({ filme }: { filme: Filme }) {
  return (
    <View style={styles.card}>
      <Image source={filme.imagem} style={styles.poster} />

      <View style={styles.informacoes}>
        <Text style={styles.nome}>{filme.nome}</Text>

        <Text style={styles.genero}>{filme.genero}</Text>

        <Text style={styles.detalhes}>{filme.duracao} minutos</Text>

        <Text style={styles.horario}>Sessão: {filme.horario}</Text>

        <Text
          style={{
            color: filme.disponivel ? "#22C55E" : "#EF4444",
            fontWeight: "bold",
            marginTop: 10,
          }}
        >
          {filme.disponivel ? "Ingressos disponíveis" : "Sessão esgotada"}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#1E1E28",
    borderRadius: 12,
    padding: 12,
    marginBottom: 15,
  },

  poster: {
    width: 110,
    height: 160,
    borderRadius: 8,
  },

  informacoes: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "center",
  },

  nome: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "bold",
  },

  genero: {
    color: "#A1A1AA",
    marginTop: 5,
  },

  detalhes: {
    color: "#FFFFFF",
    marginTop: 8,
  },

  horario: {
    color: "#FFFFFF",
    marginTop: 5,
  },
});
