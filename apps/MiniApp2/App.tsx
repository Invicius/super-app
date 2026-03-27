/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { StatusBar, StyleSheet, Text, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  return (
    <LinearGradient
      style={styles.container}
      colors={['blue', 'red', '#00b300']}
    >
      <Text style={styles.text}> MINI APP 2</Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // backgroundColor: 'green', // 3. O 'backgroundColor' não é mais necessário aqui
  },
  card: {
    width: '100%',
  },
  text: {
    textAlign: 'center',
    marginBottom: 10,
    color: 'white',
    fontSize: 24,
    fontWeight: 'bold',
  },
  button: {
    marginTop: 10,
  },
});

export default App;
