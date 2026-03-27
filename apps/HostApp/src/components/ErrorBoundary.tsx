import React, { ReactNode, ErrorInfo } from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Definição dos tipos das Propriedades (Props)
interface Props {
  children: ReactNode;
  name: string; // O nome é opcional, mas útil para identificar o módulo
}

// Definição dos tipos do Estado (State)
type State = {
  hasError: boolean;
};

class ErrorBoundary extends React.Component<Props, State> {
  name: string;
  constructor(props: Props) {
    super(props);
    this.name = props.name;
    this.state = { hasError: false };
  }

  // Método estático para atualizar o state quando ocorre um erro
  static getDerivedStateFromError(): State {
    // Atualiza o state para que a próxima renderização mostre a UI alternativa
    return { hasError: true };
  }

  // Método para capturar detalhes do erro (log)
  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    // Você pode logar o erro em um serviço de report aqui (Sentry, Crashlytics, etc)
    console.log(error, errorInfo);
  }

  // Função para resetar o estado e tentar renderizar novamente

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Ops! Algo deu errado.</Text>
          <Text style={styles.subtitle}>
            Não foi possível carregar: {this.name || 'Módulo'}
          </Text>
        </View>
      );
    }

    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#f8d7da', // Um fundo avermelhado suave para indicar erro
    borderRadius: 8,
    margin: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#721c24',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#721c24',
    marginBottom: 16,
  },
  errorText: {
    fontSize: 12,
    color: '#555',
    marginBottom: 20,
    textAlign: 'center',
  },
  buttonContainer: {
    marginTop: 10,
  },
});

export default ErrorBoundary;
