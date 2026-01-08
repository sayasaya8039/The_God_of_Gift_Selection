import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import type { GiftInput } from '../types';

interface GiftFormProps {
  onSubmit: (input: GiftInput) => void;
  isLoading: boolean;
}

const RELATIONSHIPS = [
  '恋人・パートナー', '配偶者（夫/妻）', '父親', '母親', '祖父母',
  '子供', '友人（親しい）', '友人（普通）', '上司', '同僚', '取引先',
];

const OCCASIONS = [
  '誕生日', 'クリスマス', 'バレンタインデー', 'ホワイトデー',
  '母の日', '父の日', '結婚記念日', '出産祝い', '就職祝い',
  '昇進祝い', '退職祝い', 'お礼・感謝', '特になし（日頃の感謝）',
];

const BUDGETS = [
  '〜1,000円', '1,000円〜3,000円', '3,000円〜5,000円',
  '5,000円〜10,000円', '10,000円〜20,000円', '20,000円〜30,000円',
  '30,000円〜50,000円', '50,000円以上',
];

export function GiftForm({ onSubmit, isLoading }: GiftFormProps) {
  const [input, setInput] = useState<GiftInput>({
    age: '', relationship: '', hobbies: '', budget: '', occasion: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(input);
  };

  const isValid = input.age && input.relationship && input.budget;

  return (
    <form className="gift-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="age">相手の年齢</label>
        <input id="age" type="text" placeholder="例：30代前半、25歳、60代"
          value={input.age} onChange={(e) => setInput({ ...input, age: e.target.value })} required />
      </div>

      <div className="form-group">
        <label htmlFor="relationship">相手との関係</label>
        <select id="relationship" value={input.relationship}
          onChange={(e) => setInput({ ...input, relationship: e.target.value })} required>
          <option value="">選択してください</option>
          {RELATIONSHIPS.map((rel) => <option key={rel} value={rel}>{rel}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="occasion">シーン・きっかけ</label>
        <select id="occasion" value={input.occasion}
          onChange={(e) => setInput({ ...input, occasion: e.target.value })}>
          <option value="">選択してください</option>
          {OCCASIONS.map((occ) => <option key={occ} value={occ}>{occ}</option>)}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="hobbies">趣味・好み（任意）</label>
        <textarea id="hobbies" placeholder="例：読書が好き、コーヒーにこだわりがある"
          value={input.hobbies} onChange={(e) => setInput({ ...input, hobbies: e.target.value })} rows={3} />
      </div>

      <div className="form-group">
        <label htmlFor="budget">予算</label>
        <select id="budget" value={input.budget}
          onChange={(e) => setInput({ ...input, budget: e.target.value })} required>
          <option value="">選択してください</option>
          {BUDGETS.map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      <button type="submit" className="submit-btn" disabled={!isValid || isLoading}>
        {isLoading ? (<><Loader2 className="spinner" size={20} />神様が考え中...</>)
          : (<><Search size={20} />ギフトを探す</>)}
      </button>
    </form>
  );
}
