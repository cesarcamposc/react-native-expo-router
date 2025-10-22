import { Tabs } from "expo-router";

export default function RootLayout() {
  return(
  <Tabs screenOptions={{headerShown: false}}>
    <Tabs.Screen name="(tabs)"/>
    {/* esto configura la navegación tipo Tabs en el grupo (tabs) como contenido principal */}
  </Tabs>
  );
  // <Stack/> navegación tipo pila
  // <Tabs/> Navegación con pestañas
  // <Drawer/> Navegación tipo menú lateral
  // <Link /> Navegación declarativa
  // router.push() Navegación programática
  // useLocalSearchParams() lee parámetros de ruta. 
}
