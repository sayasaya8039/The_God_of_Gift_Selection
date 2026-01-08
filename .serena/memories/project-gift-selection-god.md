# プロジェクト: The_God_of_Gift_Selection

## 概要
ギフト選びをAIが支援するWebアプリ

## 技術スタック
- **フロントエンド**: React 19 + TypeScript
- **ビルドツール**: Vite 7
- **AI**: Google Gemini API (@google/generative-ai)
- **アイコン**: lucide-react
- **パッケージ管理**: bnmp（pnpm互換）

## ディレクトリ構造
```
src/
├── components/
│   ├── ApiKeyInput.tsx   # APIキー入力
│   ├── GiftForm.tsx      # ギフト条件フォーム
│   ├── GiftResults.tsx   # 結果表示
│   └── Header.tsx        # ヘッダー
├── services/
│   └── gemini.ts         # Gemini API連携
├── types.ts              # 型定義
├── constants.ts          # 定数
├── App.tsx               # メインアプリ
└── main.tsx              # エントリーポイント
```

## バージョン
- 現在: 0.1.0

## コマンド
- 開発: `bnmp run dev`
- ビルド: `bnmp run build`
- プレビュー: `bnmp run preview`
- lint: `bnmp lint`
