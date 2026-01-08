import { ExternalLink, ShoppingCart, Star } from 'lucide-react';
import type { GiftResponse } from '../types';

interface GiftResultsProps {
  response: GiftResponse;
}

function generateAmazonLink(keyword: string): string {
  return `https://www.amazon.co.jp/s?k=${encodeURIComponent(keyword)}`;
}

function generateRakutenLink(keyword: string): string {
  return `https://search.rakuten.co.jp/search/mall/${encodeURIComponent(keyword)}/`;
}

export function GiftResults({ response }: GiftResultsProps) {
  return (
    <div className="gift-results">
      <div className="results-header">
        <Star className="star-icon" size={24} />
        <h2>神様のおすすめ</h2>
      </div>

      {response.summary && (
        <div className="summary-card"><p>{response.summary}</p></div>
      )}

      <div className="suggestions-grid">
        {response.suggestions.map((gift, index) => (
          <div key={index} className="gift-card">
            <div className="gift-rank">#{index + 1}</div>
            <h3 className="gift-name">{gift.name}</h3>
            <p className="gift-description">{gift.description}</p>
            <div className="gift-price">{gift.priceRange}</div>
            <p className="gift-reason">{gift.reason}</p>

            <div className="gift-links">
              <a href={generateAmazonLink(gift.amazonKeyword)} target="_blank"
                rel="noopener noreferrer" className="link-btn amazon">
                <ShoppingCart size={16} />Amazonで探す<ExternalLink size={14} />
              </a>
              <a href={generateRakutenLink(gift.rakutenKeyword)} target="_blank"
                rel="noopener noreferrer" className="link-btn rakuten">
                <ShoppingCart size={16} />楽天で探す<ExternalLink size={14} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
