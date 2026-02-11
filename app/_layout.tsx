import { Stack } from 'expo-router';
import 'react-native-reanimated';


export default function RootLayout() {

  return (
    <Stack>
      <Stack.Screen name="screens/Country" options={{ headerShown: false }} />
      <Stack.Screen name="screens/Results" options={{ headerShown: false }} />
    </Stack>
  );
}
