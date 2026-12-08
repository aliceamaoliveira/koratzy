import { useFonts } from 'expo-font';
import { AppRouter } from './routes/routes';

export default function App() {
  useFonts({
    'Prompt-Regular': require('./assets/fonts/Prompt-Regular.ttf'),
    'Prompt-SemiBold': require('./assets/fonts/Prompt-SemiBold.ttf'),
    'Poppins-Regular': require('./assets/fonts/Poppins-Regular.ttf'),
    'ProtestStrike-Regular': require('./assets/fonts/ProtestStrike-Regular.ttf'),
  });

  return <AppRouter />;
}
