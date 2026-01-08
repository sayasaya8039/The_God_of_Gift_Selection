import { Gift } from 'lucide-react';
import { APP_NAME, APP_VERSION } from '../constants';

export function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Gift className="header-icon" size={32} />
        <h1>{APP_NAME}</h1>
      </div>
      <span className="version">v{APP_VERSION}</span>
    </header>
  );
}
