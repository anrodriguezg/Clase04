import React, {useState} from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import {styles} from "./App.style";

const App = () => {

  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <ScrollView>
          <Pressable onPress={() => {console.log("Ejemplo")}}>
            /* aqui va el primer home script */
          </Pressable>
            <View>
              <Text style={styles.text}> Hello Word </Text>
            </View>
          /*aqui importar el homescreen*/
          /*aqui importar el loginscreen*/
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>

  )
}



export default App;