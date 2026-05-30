// Componente reutilizavel: BotaoAcao
// Exemplo de componente extraido para a pasta components/
// TODO: estilizar com as cores do seu tema
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

export default function BotaoAcao({ texto, onPress, ativo }) {
  return (
    <TouchableOpacity
      style={[styles.botao, ativo && styles.botaoAtivo]}
      onPress={onPress}
    >
      <Text style={styles.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

// TODO: ajustar as cores para o tema do seu app
const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#141726", // dark gamer
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 16,

    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.12)",

    shadowColor: "#00FFC8",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 5,
  },

  botaoAtivo: {
    backgroundColor: "#00FFC8", // neon ativo
    borderColor: "#00FFC8",

    shadowOpacity: 0.35,
    shadowRadius: 14,
  },

  texto: {
    fontSize: 15,
    fontWeight: "900",
    color: "#FFFFFF",
    letterSpacing: 0.5,
  },
});

