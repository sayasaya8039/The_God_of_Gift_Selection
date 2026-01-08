import { useState } from 'react';
import { Header } from './components/Header';
import { GiftForm } from './components/GiftForm';
import { GiftResults } from './components/GiftResults';
import { ApiKeyInput } from './components/ApiKeyInput';
import { getGiftSuggestions } from './services/gemini';
import type { GiftInput, GiftResponse } from './types';
import './App.css';

function App() {
  const [apiKey, setApiKey] = useState(() =>
    localStorage.getItem('gemini-api-key') || ''
  );
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<GiftResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleApiKeyChange = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini-api-key', key);
  };

  const handleSubmit = async (input: GiftInput) => {
    if (!apiKey) {
      setError('Gemini API Keyを入力してください');
      return;
    }
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await getGiftSuggestions(apiKey, input);
      setResult(response);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'エラーが発生しました。もう一度お試しください。');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="intro">
          <p>贈る相手の情報と予算を入力するだけで、</p>
          <p><strong>「絶対に外さないプレゼント」</strong>を5つ提案します</p>
        </div>
        <ApiKeyInput apiKey={apiKey} onApiKeyChange={handleApiKeyChange} />
        <GiftForm onSubmit={handleSubmit} isLoading={isLoading} />
        {error && <div className="error-message">{error}</div>}
        {result && <GiftResults response={result} />}
      </main>
      <footer className="footer">
        <p>© 2026 ギフト選びの神様 - プレゼント選びのプレッシャーからあなたを解放</p>
      </footer>
    </div>
  );
}

export default App;
