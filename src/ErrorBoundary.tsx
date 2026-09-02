import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: 'white', background: 'black', height: '100vh', fontFamily: 'sans-serif' }}>
          <h2>Oops, something went wrong.</h2>
          <pre style={{ color: 'red', whiteSpace: 'pre-wrap' }}>{this.state.error?.toString()}</pre>
          <pre style={{ color: 'pink', whiteSpace: 'pre-wrap', fontSize: 12 }}>{this.state.error?.stack}</pre>
          <button 
            onClick={() => {
                localStorage.clear();
                sessionStorage.clear();
                window.location.reload();
            }}
            style={{ padding: '10px 20px', marginTop: 20, background: 'red', color: 'white' }}
          >
            Clear Data and Reload
          </button>
        </div>
      );
    }

    return (this as any).props.children;
  }
}
