import {
  StatusBar,
  StyleSheet,
  Text,
  useColorScheme,
  View,
  Button,
} from 'react-native';
import MiniAppScreen from './src/dynamicModule';
import MiniAppScreen2 from './src/dynamicModule2';
import { useState } from 'react';

interface Profile {
  name: string;
  email: string;
}

function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [profile, setProfile] = useState<Profile | null>(null);

  function login() {
    setProfile({
      name: 'host',
      email: 'host@gmail.com',
    });
  }

  function logout() {
    setProfile(null);
  }

  function getUser() {
    return profile;
  }

  return (
    <>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <View style={styles.container}>
        <Text style={styles.text}> HOST APP</Text>
        <Button title="Login" onPress={login} />
        <Button title="Logout" onPress={logout} />
      </View>
      <MiniAppScreen auth={{ getUser }} />
      <MiniAppScreen2 />
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'red',
  },
  text: {
    color: 'white',
    fontSize: 24,
  },
});
export default App;
