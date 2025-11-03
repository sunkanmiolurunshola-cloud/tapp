import { Image, Text, TextInput, ScrollView, } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView>
      <Text style={{ color: "dark", fontSize:40 }}> Hello!</Text>
      
      <Image
      source={{ uri: "https://reactnative.dev/docs/assets/p_cat2.png" }}
    style={{ width: 200, height: 200 }}

    
    />
    <TextInput
    style={{ borderWidth: 1, borderColor: "black", padding: 10 }} />
    </ScrollView>

  );
}