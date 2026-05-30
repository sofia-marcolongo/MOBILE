// TODO: estilizar esta tela com as cores e identidade visual do seu tema
// TODO: importar useState e useEffect — adicione a linha abaixo no topo:
import { useState, useEffect } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import CardJogo from "../components/CardJogo";

// TODO: substituir pelos jogos que voce escolheu
const jogos = [
  {
    id: '1',
    titulo: 'The Legend of Zelda: Breath of the Wild',
    genero: 'Aventura / Mundo Aberto',
    plataforma: 'Nintendo Switch',
    nota: '10/10',
    sinopse:
      'Explore um vasto mundo aberto em Hyrule. Resolva puzzles, enfrente inimigos e descubra segredos em uma das aventuras mais aclamadas da historia dos games.',
  },
  {
    id: '2',
    titulo: 'Red Dead Redemption 2',
    genero: 'Acao / Mundo Aberto',
    plataforma: 'PS4 / Xbox / PC',
    nota: '10/10',
    sinopse:
      'Uma epica historia sobre a vida fora da lei no coracao da America. Viva a aventura de Arthur Morgan no velho oeste em um mundo detalhado e imersivo.',
  },
  {
    id: '3',
    titulo: 'God of War',
    genero: 'Acao / Aventura',
    plataforma: 'PS4 / PC',
    nota: '10/10',
    sinopse:
      'Kratos e seu filho Atreus embarcam em uma jornada pelos Nove Reinos da mitologia nordica. Um dos jogos mais premiados de sua geracao.',
  },
  {
    id: '4',
    titulo: 'Hollow Knight',
    genero: 'Metroidvania / Plataforma',
    plataforma: 'PC / Switch / PS4',
    nota: '9/10',
    sinopse:
      'Explore um vasto reino subterraneo habitado por insetos. Um desafio preciso e belo, com um mundo imenso para descobrir.',
  },
  {
    id: '5',
    titulo: 'Celeste',
    genero: 'Plataforma / Indie',
    plataforma: 'PC / Switch / PS4',
    nota: '9/10',
    sinopse:
      'Ajude Madeline a sobreviver sua viagem interior pela montanha Celeste. Um platformer desafiador com uma historia tocante sobre superacao.',
  },
  {
    id: '6',
    titulo: 'Stardew Valley',
    genero: 'Simulacao / RPG',
    plataforma: 'PC / Switch / Mobile',
    nota: '9/10',
    sinopse:
      'Herde a fazenda do seu avo e comece uma nova vida. Plante, colete, construa relacionamentos e explore cavernas neste mundo relaxante.',
  },
];

// TODO: adicionar { navigation } como parametro quando a navegacao estiver configurada
export default function HomeScreen({navigation}) {
    const [busca, setBusca] = useState('');

  // TODO: estado para o texto digitado na busca

  // TODO: estado com os jogos exibidos na lista — inicia com todos
  
  const [jogosFiltrados, setJogosFiltrados] = useState(jogos);


  // TODO: filtrar os jogos sempre que o valor de 'busca' mudar 🟢
  useEffect(()=> {
    const resultado = jogos.filter((item)=>
      item.titulo.toLowerCase().includes(busca.toLocaleLowerCase()) ||
      item.genero.toLowerCase().includes(busca.toLowerCase()),
    )

    setJogosFiltrados(resultado)
  }, [busca])


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>Arena Gamer</Text>
        <Text style={styles.headerSubtitulo}>
          Descubra sua próxima grande jornada
        </Text>
      </View>

      <View style={styles.buscaContainer}>
        {/* TODO: ligar o TextInput ao estado de busca (prop value e onChangeText) */}
        <TextInput
          style={styles.buscaInput}
          placeholder="Buscar jogo por título ou gênero..."
          placeholderTextColor="#7C7C8A"
          value={busca}
          onChangeText={setBusca}
        />
      </View>

      {/* TODO: trocar o data da FlatList para usar o estado de jogos filtrados */}
      <FlatList
        data={jogosFiltrados}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.lista}
        renderItem={({ item }) => (
          // TODO: adicionar navegação para a DetalheScreen passando o objeto do jogo via params
          <TouchableOpacity
            onPress={() => navigation.navigate("Detalhe", item)}
          >
            <CardJogo
              titulo={item.titulo}
              genero={item.genero}
              plataforma={item.plataforma}
              nota={item.nota}
            />
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
// TODO: estilizar com as cores e identidade visual do seu tema
const styles = StyleSheet.create({
  buscaContainer: {
    backgroundColor: "#0F1218",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(0,255,200,0.08)",
  },

  buscaInput: {
    backgroundColor: "#1A1F2A",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14,
    color: "#FFFFFF",
    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.12)",
  },

  container: {
    flex: 1,
    backgroundColor: "#0D0F14",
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

  headerSubtitulo: {
    fontSize: 13,
    color: "#AAB0C0",
    marginTop: 4,
  },

  lista: {
    padding: 16,
    gap: 12,
  },

  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#151823",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.08)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 5,
  },

  cardIcone: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: "#1E2230",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    borderWidth: 1,
    borderColor: "rgba(0,255,200,0.12)",
  },

  cardIconeTexto: {
    fontSize: 18,
    fontWeight: "900",
    color: "#00FFC8",
  },

  cardInfo: {
    flex: 1,
  },

  cardTitulo: {
    fontSize: 15,
    fontWeight: "700",
    color: "#FFFFFF",
    marginBottom: 4,
  },

  cardSubtitulo: {
    fontSize: 13,
    color: "#8F96A8",
  },
});