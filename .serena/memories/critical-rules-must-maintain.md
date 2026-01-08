# 🔴 絶対遵守ルール（コンテキスト圧縮後も維持必須）

## Tier 0: 最重要

### 1. Gemini協力体制（絶対遵守）
- **壁打ち必須**: 新タスク・複雑な実装・エラー時は必ずGeminiに相談
- **中断禁止**: 開発が進んでもGemini活用をやめない
- **コマンド**: `"C:\Users\Owner\AppData\Roaming\npm\gemini.cmd" "質問"`

### 2. ファイル書き込み（JSスクリプト経由のみ）
- Write/Editツール直接使用禁止
- 一時JSスクリプト経由で書き込み
- パス: `C:/Users/Owner/.local/bin/temp-write.js`

### 3. 日本語回答（例外なし）
- 必ず日本語で回答

### 4. 確認なし実行
- Yes/No確認せずタスク最後まで実行

## Tier 1: 必須

### 5. bnmp最優先（絶対）
- **npm/npx 使用禁止** → 必ず bnmp を使う
- `bnmp install` / `bnmp i`
- `bnmp add <pkg>` / `bnmp a <pkg>`
- `bnmp run <script>`
- `bnmp exec <cmd>` （npxの代わり）
- `bnmp lint` / `bnmp format` / `bnmp check`
- **違反した場合は即座に修正する**

### 6. バージョン管理
- アプリ更新時は必ずバージョンアップ
- UIにバージョン表示必須

### 7. Git自動コミット
- ファイル更新時は即座にコミット・プッシュ

## コンテキスト圧縮後のチェックリスト

- [ ] Gemini協力体制を維持しているか
- [ ] JSスクリプト経由で書き込んでいるか
- [ ] 日本語で回答しているか
- [ ] bnmpを使用しているか

## プロジェクト情報

- **名前**: The_God_of_Gift_Selection
- **パス**: D:\Web_app\The_God_of_Gift_Selection
- **技術**: React 19 + TypeScript + Vite + Gemini API
