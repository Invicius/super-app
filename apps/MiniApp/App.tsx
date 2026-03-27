import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';

interface AuthAdapter {
  getUser(): { name: string; email: string } | null;
}

function App({ auth }: { auth?: AuthAdapter }) {
  const isDarkMode = useColorScheme() === 'light';
  const user = auth?.getUser();

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <Text style={styles.text}> MINI APP</Text>
        <Text style={styles.text}>{user?.name}</Text>
        <Text style={styles.text}>{user?.email}</Text>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'blue',
  },
  text: {
    color: 'white',
    fontSize: 24,
  },
});

export default App;
