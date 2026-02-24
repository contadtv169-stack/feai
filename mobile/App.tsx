import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Text, View, Button } from "react-native";
import * as Speech from "expo-speech";

const Tab = createBottomTabNavigator();

function Screen({ title, text }: { title: string; text: string }) {
  return (
    <View style={{ flex: 1, padding: 20, justifyContent: "center" }}>
      <Text style={{ fontSize: 26, fontWeight: "700" }}>{title}</Text>
      <Text style={{ marginTop: 8 }}>{text}</Text>
      <Button title="Ouvir" onPress={() => Speech.speak(text, { language: "pt-BR" })} />
    </View>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="Início">{() => <Screen title="Início" text="Com fé em Deus, a FEAI está ativa." />}</Tab.Screen>
        <Tab.Screen name="Chat">{() => <Screen title="Chat" text="Chat inteligente para apps, sites e sistemas." />}</Tab.Screen>
        <Tab.Screen name="Salmos">{() => <Screen title="Salmos" text="Salmo 23: O Senhor é o meu pastor e nada me faltará." />}</Tab.Screen>
        <Tab.Screen name="Notícias">{() => <Screen title="Notícias" text="Resumo de tecnologia, fé e mundo." />}</Tab.Screen>
        <Tab.Screen name="Produtos">{() => <Screen title="Produtos" text="Planos FEAI com pagamento PIX." />}</Tab.Screen>
        <Tab.Screen name="Perfil">{() => <Screen title="Perfil" text="Plano, histórico e recursos premium." />}</Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}
