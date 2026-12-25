import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

const DISPLAY_PREF_KEYS = [
  'clr_hogwarts_house_v1',
  'clr_hogwarts_surface_v1',
  'clr_hogwarts_candles_v1',
  'clr_hogwarts_castle_atm_v1',
  'clr_hogwarts_sky_mode_v1',
  'clr_hogwarts_wand_trail_v1',
  'clr_hogwarts_live_mode_v1',
  'clr_hogwarts_sidebar_collapsed_v1',
  'clr_hogwarts_font_size_v1',
  'clr_hogwarts_reading_font_v1',
  'clr_hogwarts_reading_width_v1',
  'clr_hogwarts_last_topic_v1',
];

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = {
    hasError: false,
    errorMessage: '',
  };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error',
    };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Kept calm and contained by ErrorBoundary fallback UI
  }

  handleDownloadSnapshot = () => {
    try {
      const snapshot: Record<string, unknown> = {
        exportedAt: new Date().toISOString(),
        source: 'Hogwarts Folio Emergency Snapshot',
      };
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith('clr_hogwarts_')) {
          const raw = localStorage.getItem(key);
          try {
            snapshot[key] = raw ? JSON.parse(raw) : raw;
          } catch {
            snapshot[key] = raw;
          }
        }
      }
      const blob = new Blob([JSON.stringify(snapshot, null, 2)], {
        type: 'application/json;charset=utf-8',
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `hogwarts-folio-emergency-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      // ignore fallback export failure
    }
  };

  handleResetDisplayOnly = () => {
    try {
      for (const k of DISPLAY_PREF_KEYS) {
        localStorage.removeItem(k);
      }
    } catch {
      // ignore storage error
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#121110',
          color: '#efebe3',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        <div
          style={{
            maxWidth: '520px',
            width: '100%',
            background: '#1a1816',
            border: '1px solid rgba(214, 175, 102, 0.35)',
            borderRadius: '18px',
            padding: '28px',
            boxShadow: '0 24px 64px rgba(0,0,0,0.55)',
          }}
        >
          <p
            style={{
              margin: '0 0 8px',
              fontSize: '12px',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: '#d9b56e',
              fontWeight: 600,
            }}
          >
            Hogwarts Professor&apos;s Folio
          </p>
          <h1 style={{ margin: '0 0 10px', fontSize: '21px', fontWeight: 600 }}>
            Your Folio encountered an unexpected spell misfire
          </h1>
          <p style={{ margin: '0 0 16px', fontSize: '14px', lineHeight: 1.55, color: '#bdb5a8' }}>
            Download an emergency snapshot before reloading to preserve any changes still in browser storage.
            Your existing disk files are kept separately.
          </p>

          {this.state.errorMessage && (
            <details
              style={{
                marginBottom: '18px',
                background: 'rgba(255,255,255,0.04)',
                borderRadius: '10px',
                padding: '10px 12px',
                fontSize: '12px',
                color: '#a89f91',
              }}
            >
              <summary style={{ cursor: 'pointer', fontWeight: 500 }}>Technical details</summary>
              <pre
                style={{
                  margin: '8px 0 0',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                  fontFamily: 'monospace',
                }}
              >
                {this.state.errorMessage}
              </pre>
            </details>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                background: '#d4ab5c',
                color: '#12100d',
                border: 'none',
                borderRadius: '10px',
                padding: '10px 16px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Reload Folio
            </button>
            <button
              type="button"
              onClick={this.handleDownloadSnapshot}
              style={{
                background: 'rgba(255,255,255,0.07)',
                color: '#efebe3',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: '10px',
                padding: '10px 14px',
                fontSize: '13px',
                fontWeight: 500,
                cursor: 'pointer',
              }}
            >
              Download Emergency Snapshot
            </button>
            <button
              type="button"
              onClick={this.handleResetDisplayOnly}
              style={{
                background: 'transparent',
                color: '#c9bfae',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                padding: '10px 14px',
                fontSize: '12px',
                cursor: 'pointer',
              }}
            >
              Reset Display Preferences (Keep Lessons)
            </button>
          </div>
        </div>
      </div>
    );
  }
}
