import React from 'react';
import { ActivityIndicator, StyleSheet, View, Text } from 'react-native';

const MiniApp = React.lazy(() => import('RepackModule2/MiniApp2'));

const FallbackComponent = () => (
  <View style={styles.loadingContainer}>
    <Text style={styles.loadingText}>Carregando MiniApp...</Text>
    <ActivityIndicator color="rgba(56, 30, 114, 1)" size="large" />
  </View>
);

const MiniAppScreen2 = ({}) => {
  return (
    <View style={styles.container}>
      <React.Suspense fallback={<FallbackComponent />}>
        <MiniApp />
      </React.Suspense>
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

export default MiniAppScreen2;
