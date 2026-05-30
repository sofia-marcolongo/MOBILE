// TODO: estilizar esta tela com as cores e identidade visual do seu tema

import { useState, useEffect } from "react";
import { FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";
// TODO: apos criar o componente CardJogo, importe-o aqui: 🟢
import { CardJogo } from '../components';

// Dados de exemplo para voce visualizar o renderItem funcionando
// Em um app real, esses itens chegariam via route.params enviados pela DetalheScreen
const jogosMock = [
  {
    id: "1",
    titulo: "The Legend of Zelda: Breath of the Wild",
    genero: "Aventura / Mundo Aberto",
    plataforma: "Nintendo Switch",
    nota: "10/10",
  },
  {
    id: "3",
    titulo: "God of War",
    genero: "Acao / Aventura",
    plataforma: "PS4 / PC",
    nota: "10/10",
  },
];

export default function ListaScreen({ route }) {
  const [itensSalvos, setItensSalvos] = useState(jogosMock);

    // Para receber um jogo salvo da DetalheScreen via route.params:
  useEffect(() => {
    if (route.params?.novoJogo) {
      const jogoAdicionado = route.params.novoJogo;
      setItensSalvos((prev) => {
        const jaExiste = prev.some((j) => j.id === jogoAdicionado.id);
        if (!jaExiste) {
          return [...prev, jogoAdicionado];
        }
        return prev;
      });
    }
  }, [route.params?.novoJogo]);


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        {/* TODO: renomeie o titulo para o seu tema */}
        <Text style={styles.headerTitulo}>Minha Lista Gamer</Text>
      </View>

      <FlatList
        data={itensSalvos}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listaContainer}
        renderItem={({ item }) => (
          <CardJogo
            titulo={item.titulo}
            genero={item.genero}
            plataforma={item.plataforma}
            nota={item.nota}
          />
        )}
        ListEmptyComponent={
          <View style={styles.conteudoVazio}>
            <Text style={styles.tituloVazio}>Sua lista está vazia</Text>
            <Text style={styles.subtituloVazio}>
              Acesse um jogo e toque em "Adicionar a Lista" para salva-lo aqui.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

// TODO: ajuste as cores para o tema do seu app
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0D0F14", // fundo gamer escuro
  },

  header: {
    backgroundColor: "#141824",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,255,200,0.08)",
  },

  headerTitulo: {
    fontSize: 26,
    fontWeight: "900",
    color: "#00FFC8", // neon gamer
    letterSpacing: 0.5,
  },

  listaVazia: {
    flex: 1,
    backgroundColor: "#0D0F14",
  },

  conteudo: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },

  iconeContainer: {
    width: 96,
    height: 96,
    borderRadius: 24,
    backgroundColor: "#1A1F2A",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,

    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.12)",

    shadowColor: "#00FFC8",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },

  icone: {
    fontSize: 40,
    fontWeight: "900",
    color: "#00FFC8",
  },

  titulo: {
    fontSize: 20,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 8,
    textAlign: "center",
  },

  descricao: {
    fontSize: 16,
    color: "#AAB0C0",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 12,
  },

  dica: {
    fontSize: 13,
    color: "#6F7787",
    textAlign: "center",
    lineHeight: 20,
  },

  card: {
    backgroundColor: "#151823",
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 14,
    padding: 16,

    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.08)",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },
});