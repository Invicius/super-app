import React from 'react';
import { ActivityIndicator, StyleSheet, View, Text } from 'react-native';
import ErrorBoundary from '../components/ErrorBoundary';

const MiniApp = React.lazy(() => import('RepackModule/MiniApp'));

const FallbackComponent = () => (
  <View style={styles.loadingContainer}>
    <Text style={styles.loadingText}>Carregando MiniApp...</Text>
    <ActivityIndicator color="rgba(56, 30, 114, 1)" size="large" />
  </View>
);

const MiniAppScreen = ({ auth }) => {
  return (
    <View style={styles.container}>
      {/* O ErrorBoundary DEVE envolver o Suspense */}
      <ErrorBoundary name="MiniApp">
        <React.Suspense fallback={<FallbackComponent />}>
          <MiniApp auth={auth} />
        </React.Suspense>
      </ErrorBoundary>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
  },
  loadingText: {
    marginBottom: 10,
    color: '#333',
  },
});

export default MiniAppScreen;
