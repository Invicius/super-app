/**
 * @format
 */

import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';

const mockAdapter = {
  getUser: () => ({
    name: 'Usuário Mock',
    email: 'mock@exemplo.com',
  }),
};

const WrappedApp = () => <App auth={mockAdapter} />;
// Utilizado para renderizar o MiniApp no ambiente standalone
AppRegistry.registerComponent(appName, () => WrappedApp);
