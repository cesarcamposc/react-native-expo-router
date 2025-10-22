import { Pressable, Text, View } from "react-native";

import { router } from "expo-router";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: 'orange'
      }}
    >
      <Text>Home Page</Text>
      <Pressable onPress={()=>router.push('../product/123')}>
        <Text>Ver Producto</Text>
      </Pressable>
    </View>
  );
}
