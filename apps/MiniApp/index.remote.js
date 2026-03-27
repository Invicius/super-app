/**
 * @format
 */

// import { AppRegistry } from 'react-native';
// import App from './App';
// import { name as appName } from './app.json';

// const WrappedApp = () => <App />;

// AppRegistry.registerComponent(appName, () => WrappedApp);

import App from './App';

export default function MiniApp(props) {
  return <App {...props} />;
}
