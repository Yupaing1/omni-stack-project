# Omni-Stack Commerce & Analytics Platform

フルスタックのマイクロサービスアーキテクチャで構築された、スケーラブルな電子商取引（Eコマース）および分析プラットフォームです。

## 🚀 プロジェクトの概要
このプロジェクトは、最新のテクノロジー・スタックを活用し、高可用性とスケーラビリティを重視して設計されています。フロントエンドからバックエンド、インフラまで一気通貫で開発を行いました。

### 🌐 ライブデモ
- **ストアフロント (Customer):** [ここにVercelのLinkを貼る]
- **管理画面 (Admin Panel):** [ここにVercelのLinkを貼る]

---

## 🛠 テクノロジー・スタック

### フロントエンド
- **Next.js 14 (App Router)** - SSR/SSGによる高速なパフォーマンス
- **Tailwind CSS** - レスポンシブなUIデザイン
- **TypeScript** - 型安全性の確保

### バックエンド (マイクロサービス)
- **Go (Gin & GORM)** - 高速な注文処理・在庫管理サービス
- **Python (FastAPI)** - データ分析・レコメンデーションサービス
- **Node.js** - 認証サービス (Auth Service)

### インフラ・デプロイ
- **AWS (EC2, VPC, Security Groups)** - クラウドインフラの構築
- **Docker & Docker Compose** - コンテナ化による環境の一貫性
- **Vercel** - フロントエンドの継続的デプロイ (CI/CD)

---

## 🏗 システムアーキテクチャ

マイクロサービス間の通信と、AWS上でのデプロイ構成図です。



1. **Client Side:** Next.js で構築されたストアフロントと管理画面。
2. **API Gateway:** ロードバランサーを通じて各サービスへリクエストを振り分け。
3. **Services:** Go と Python で構築された独立したバックエンドサービス。
4. **Database:** MySQL を使用したデータの永続化。

---

## 🔧 セットアップと実行方法 (Local)

```bash
# リポジトリのクローン
git clone [https://github.com/yupaing/omni-stack-project.git](https://github.com/yupaing/omni-stack-project.git)

# Docker Compose で起動
docker-compose up --build
