import { Key, Info } from 'lucide-react';

interface ApiKeyInputProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

export function ApiKeyInput({ apiKey, onApiKeyChange }: ApiKeyInputProps) {
  return (
    <div className="api-key-section">
      <div className="api-key-header">
        <Key size={18} />
        <label htmlFor="apiKey">Gemini API Key</label>
      </div>
      <input
        id="apiKey"
        type="password"
        placeholder="AIzaSy..."
        value={apiKey}
        onChange={(e) => onApiKeyChange(e.target.value)}
        className="api-key-input"
      />
      <div className="api-key-hint">
        <Info size={14} />
        <span>
          <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">
            Google AI Studio
          </a>
          で無料取得できます
        </span>
      </div>
    </div>
  );
}
