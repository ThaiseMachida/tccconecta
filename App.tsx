import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from './screens/LoginScreen';
import Registro from './screens/Registro';
import Menu from './screens/Menu';
import Sobre from './screens/Sobre';
import TrabalhosManuais from './screens/TrabalhosManuais';
import BordadoScreen from './screens/BordadoScreen';
import TricoScreen from './screens/TricoScreen';
import CrocheScreen from './screens/CrocheScreen';
import CorteCosturaScreen from './screens/CorteCosturaScreen';
import Produtos from './screens/Produtos';
import Cadastro from './screens/Cadastro';
import CadastrarProdutos from './screens/CadastrarProdutos';
import CadastrarTrabalhosManuais from './screens/CadastrarTrabalhosManuais';
import DetalhesTrabalho from './screens/DetalhesTrabalho';
import DetalhesProduto from './screens/DetalhesProduto';
import MinhaConta from './screens/MinhaConta';
import MeusTrabalhos from './screens/MeusTrabalhos';
import MeusProdutos from './screens/MeusProdutos';
import EditarProduto from './screens/EditarProduto';
import EditarTrabalho from './screens/EditarTrabalho';
import AceitarArtesa from './screens/AceitarArtesa';
import Comprar from './screens/Comprar';



const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Registro" component={Registro} options={{ headerShown: false }} />
        <Stack.Screen name="Menu" component={Menu} options={{ headerShown: false }} />
        <Stack.Screen name="Sobre" component={Sobre} options={{ headerShown: false }} />
        <Stack.Screen name="Trabalhosmanuais" component={TrabalhosManuais} options={{ headerShown: false }} />
        <Stack.Screen name="Bordado" component={BordadoScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Trico" component={TricoScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Croche" component={CrocheScreen} options={{ headerShown: false }} />
        <Stack.Screen name="CorteCostura" component={CorteCosturaScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Produtos" component={Produtos} options={{ headerShown: false }} />
        <Stack.Screen name="Cadastro" component={Cadastro} options={{ headerShown: false }} />
        <Stack.Screen name="CadastrarProdutos" component={CadastrarProdutos} options={{ headerShown: false }} />
        <Stack.Screen name="CadastrarTrabalhosManuais" component={CadastrarTrabalhosManuais} options={{ headerShown: false }} />
        <Stack.Screen name="DetalhesTrabalho" component={DetalhesTrabalho} options={{ headerShown: false }} />
        <Stack.Screen name="DetalhesProduto" component={DetalhesProduto} options={{ headerShown: false }} />
        <Stack.Screen name="MinhaConta" component={MinhaConta} options={{ headerShown: false }} />
        <Stack.Screen name="MeusTrabalhos" component={MeusTrabalhos} options={{ headerShown: false }} />
        <Stack.Screen name="MeusProdutos" component={MeusProdutos} options={{ headerShown: false }} />
        <Stack.Screen name="EditarProduto" component={EditarProduto} options={{ headerShown: false }} />
        <Stack.Screen name="EditarTrabalho" component={EditarTrabalho} options={{ headerShown: false }} />
        <Stack.Screen name="AceitarArtesa" component={AceitarArtesa} options={{ headerShown: false }} />
        <Stack.Screen name="Comprar" component={Comprar} options={{ headerShown: false }} />



      </Stack.Navigator>
    </NavigationContainer>
  );
}
