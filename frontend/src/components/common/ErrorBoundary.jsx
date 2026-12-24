import { Component } from 'react';
import { Container } from './Container';
import { ErrorState } from './ErrorState';

/**
 * Catches unexpected rendering errors and displays a calm recovery UI.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-ivory py-16">
          <Container size="narrow">
            <ErrorState
              title="Something went wrong while loading this page"
              message="Please reload the page to continue exploring Zanzibar Historical Atlas."
              retryLabel="Reload Page"
              onRetry={() => window.location.reload()}
            />
          </Container>
        </div>
      );
    }
    return this.props.children;
  }
}
