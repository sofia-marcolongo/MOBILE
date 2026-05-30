// TODO: escolher um tema e personalizar os dados e estilizacao desta tela
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function PerfilScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>Perfil</Text>
      </View>

      <View style={styles.cartao}>
        {/* TODO: personalizar o avatar com a inicial do nome do usuario */}
        <View style={styles.avatar}>
          <Text style={styles.avatarTexto}>G</Text>
        </View>
        {/* TODO: personalizar nome e e-mail */}
        <Text style={styles.nome}>Gamer</Text>
        <Text style={styles.email}>gamer@email.com</Text>

        <View style={styles.separador} />

        {/* TODO: substituir pelas estatisticas que fazem sentido no seu tema */}
        <View style={styles.infoLinha}>
          <Text style={styles.infoLabel}>Mundo Minecraft</Text>
          <Text style={styles.infoValor}>Hardcore - 365 dias</Text>
        </View>
        <View style={styles.infoLinha}>
          <Text style={styles.infoLabel}>Fifa</Text>
          <Text style={styles.infoValor}>Ultimate</Text>
        </View>
        <View style={styles.infoLinha}>
          <Text style={styles.infoLabel}>Membro desde</Text>
          <Text style={styles.infoValor}>Maio 2026</Text>
        </View>
      </View>

      {/* TODO: mudar o texto do botao para o contexto do seu tema */}
      <TouchableOpacity style={styles.botao}>
        <Text style={styles.botaoTexto}>Editar perfil</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

// TODO: estilizar com as cores e identidade visual do seu tema
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0D12", // mais profundo e premium
  },

  hero: {
    backgroundColor: "#131726",
    alignItems: "center",
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,255,200,0.06)",
  },

  heroIcone: {
    width: 90,
    height: 90,
    borderRadius: 18,
    backgroundColor: "#1B2133",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,

    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.18)",

    shadowColor: "#00FFC8",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 14,
    elevation: 6,
  },

  heroIconeTexto: {
    fontSize: 34,
    fontWeight: "900",
    color: "#00FFC8",
    textShadowColor: "rgba(0,255,200,0.35)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },

  heroTitulo: {
    fontSize: 22,
    fontWeight: "900",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 6,
  },

  heroSubtitulo: {
    fontSize: 14,
    color: "#9AA3B2",
    marginBottom: 16,
  },

  heroMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    backgroundColor: "rgba(255,255,255,0.03)",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 24,

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.06)",
  },

  metaItem: {
    alignItems: "center",
  },

  metaLabel: {
    fontSize: 11,
    color: "#6F7A8A",
    marginBottom: 2,
  },

  metaValor: {
    fontSize: 14,
    fontWeight: "800",
    color: "#FFFFFF",
  },

  metaSeparador: {
    width: 1,
    height: 28,
    backgroundColor: "rgba(255,255,255,0.08)",
  },

  secao: {
    margin: 16,
    backgroundColor: "#131726",
    borderRadius: 18,
    padding: 16,

    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.07)",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 6,
  },

  secaoTitulo: {
    fontSize: 16,
    fontWeight: "900",
    color: "#00FFC8",
    marginBottom: 10,
    letterSpacing: 0.5,
  },

  detalheTexto: {
    fontSize: 14,
    color: "#C7CCD6",
    lineHeight: 22,
  },

  botao: {
    margin: 16,
    marginTop: 6,
    backgroundColor: "#00FFC8",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 32,

    shadowColor: "#00FFC8",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 14,
    elevation: 6,
  },

  botaoAtivo: {
    backgroundColor: "#FF2E63",
  },

  botaoTexto: {
    fontSize: 15,
    fontWeight: "900",
    color: "#0B0D12",
    letterSpacing: 0.8,
  },
});