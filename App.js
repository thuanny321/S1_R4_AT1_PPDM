import { useEffect, useState } from "react";

import axios from "axios";

import { View, Text, FlatList, StyleSheet, Image } from "react-native";


export default function App() {
  const [drinks, setdrinks] = useState([]);

  async function fetchDrinks() {
    try {
      const response = await axios.get("https://www.thecocktaildb.com/api/json/v1/1/search.php?f=a");
      setdrinks(response.data.drinks);
      console.log(response.data);
    } catch (error) {
      console.log("Erro ao buscar drinks!")
    }
  }

  // Serve para executar alguma ação quando algo acontece no componente 
  // Executa a cada renderização do componente
  // useEffect(() => {
  //   console.log("Rendenrização ocorreu!")
  // })

  // Executa apenas uma vez ao montar o componete
  useEffect(() => {
    fetchDrinks();
  }, [])

  // Executa quando uma variavel especifica muda
  // useEffect(() => {
  //   console.log("A variavel product foi alterada!")
  // }, [products])

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Listas de Drinks🍹</Text>
      <FlatList
        data={drinks}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.strGlass}</Text>
            {/* <Text>{item.descricao}</Text> */}
            <Image style={{ width: 150, height: 150 }} source={{ uri: item.strDrinkThumb }} />
            <Text> Copo: {item.strAlcoholic}</Text>
            <Text> Tipo: {item.strCategory}</Text>
            {/* <Text> R$ {item.strGlass}</Text> */}
            <Text> Bebida: {item.strIngredient1}</Text>
          </View>
        )}
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40,
    backgroundColor: "#7B68EE",

  },

  text: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#8470FF",
    padding: 15,
    marginBottom: 15,
    fontSize: 30,
    fontWeight: "bold",
    alignItems: "center"
  },
})