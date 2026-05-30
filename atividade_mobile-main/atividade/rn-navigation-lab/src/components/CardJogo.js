import { StyleSheet, Text, View } from "react-native";

// Passe os parametros de forma correta e realize a estilização do componente
export default function CardJogo({ titulo, genero, plataforma, nota }) {
  return (
    <View style={styles.card}>
      <View style={styles.infoContainer}>
        <Text style={styles.titulo}>{titulo}</Text>
        <Text style={styles.subtitulo}>
          {genero} • {plataforma}
        </Text>
      </View>
      <View style={styles.notaContainer}>
        <Text style={styles.notaTexto}>{nota}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#141726", // mais gamer / deep dark
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,

    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.08)",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 12,
    elevation: 5,
  },

  infoContainer: {
    flex: 1,
    paddingRight: 10,
  },

  titulo: {
    fontSize: 16,
    fontWeight: "900",
    color: "#FFFFFF",
    marginBottom: 4,
    letterSpacing: 0.3,
  },

  subtitulo: {
    fontSize: 13,
    color: "#9AA3B2",
  },

  notaContainer: {
    backgroundColor: "rgba(0,255,200,0.08)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 10,

    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.35)",

    shadowColor: "#00FFC8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },

  notaTexto: {
    color: "#00FFC8", // neon gamer
    fontWeight: "900",
    fontSize: 14,
    letterSpacing: 0.5,
  },
});