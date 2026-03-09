# GAS サンプル作成・スプレッドシート生成 実施レポート

![GAS process flow](./GAS_process_flow_vertical.svg)

## 1. 概要

2026年3月9日、`$logged-in-google-chrome` スキルを利用し、指定された Chrome プロフィール `D:\Prj\onizuka-playwright-profile` を用いて Google にログイン済みのセッションへ接続しました。  
その後、Google Apps Script の新規プロジェクトを作成し、スプレッドシートへサンプルデータを自動生成する GAS コードを作成・保存・実行しました。

今回の実施範囲は以下です。

- 指定プロフィールでの Chrome 起動と CDP 接続確認
- Apps Script ホームへのアクセス
- 新規 Apps Script プロジェクト作成
- GAS サンプルコードの作成
- Apps Script エディタへのコード反映と保存
- 初回実行時の Google 認可フロー対応
- 新規スプレッドシート生成の実行確認
- 生成されたスプレッドシートの内容確認

## 2. 利用した前提・環境

### 使用スキル

- `logged-in-google-chrome`

### 指定された Chrome プロフィール

- `D:\Prj\onizuka-playwright-profile`

### 接続方式

- 通常の Google Chrome を専用プロフィールで起動
- `--remote-debugging-port=9222` で CDP を有効化
- `Playwright connectOverCDP("http://127.0.0.1:9222")` で接続

### Playwright 読み込み元

- `D:\Prj\demo\node_modules\playwright-core`

### 作業ディレクトリ

- `D:\Prj\logged-in-google-chrome-skill-test`

## 3. 実施内容

### 3.1 スキル確認

[`logged-in-google-chrome` skill の `SKILL.md`](https://github.com/Sunwood-ai-labs/logged-in-google-chrome-skill/blob/main/SKILL.md) を確認し、以下の運用ルールに従って進行しました。

- Google ログインは Playwright 起動ブラウザではなく通常 Chrome を利用する
- 日常利用中の Chrome プロフィールは使わない
- 専用 user-data-dir を持つ Chrome を先に起動し、その後 Playwright で CDP 接続する

### 3.2 Chrome の起動と接続確認

初回の起動スクリプト実行後、`9222` ポートが未到達だったため、Chrome を直接以下条件で再起動しました。

- `--user-data-dir=D:\Prj\onizuka-playwright-profile`
- `--remote-debugging-port=9222`
- `https://accounts.google.com/`

その後、CDP ポート到達性を確認し、以下を確認しました。

- `127.0.0.1:9222` が到達可能
- `D:\Prj\onizuka-playwright-profile` を使用する Chrome プロセスが起動済み

### 3.3 Google ログイン状態の確認

Playwright でアタッチ後、Google アカウントページを確認し、以下の状態を確認しました。

- Google アカウントページに到達可能
- Google アカウントはログイン済み
- 表示上、`onizuka.renjiii@gmail.com` アカウントで利用中

### 3.4 Apps Script プロジェクトの作成

`https://script.google.com/home` にアクセスし、新規プロジェクトを作成しました。

作成後、プロジェクト名を以下に変更しました。

- `Sample Sales Spreadsheet Generator`

作成された Apps Script プロジェクト URL:

- <https://script.google.com/home/projects/1r8fkcoUrTFlWXBk0Mi9m0tVDllS20yHh9dEiFVAGAt1vIH1hBWB71GTo/edit>

### 3.5 GAS サンプルコードの作成

ローカルに以下ファイルを新規作成しました。

- [create_sample_sales_spreadsheet.gs](./create_sample_sales_spreadsheet.gs)

このスクリプトで実装した内容は以下です。

- `createSampleSalesSpreadsheet()` をエントリーポイントとして定義
- 新規スプレッドシートを `SpreadsheetApp.create(...)` で作成
- `Orders` シートを作成
- `Summary` シートを追加
- 売上サンプルデータを 60 件生成
- カラムのヘッダー、日付、地域、担当者、商品、カテゴリ、数量、単価、売上、ステータスを出力
- フィルタ作成、先頭行固定、列幅調整を実施
- `Summary` シートで件数、総売上、平均売上、地域別売上を集計
- 実行ログに生成したスプレッドシート URL を出力

### 3.6 エディタ反映と保存

ローカルに作成した `.gs` ファイルの内容を Apps Script エディタへ反映し、`Ctrl+S` による保存を実施しました。

保存状態は Apps Script 画面上で以下を確認しました。

- `cloud_done ドライブに保存しました`

### 3.7 初回実行と認可

`createSampleSalesSpreadsheet` を Apps Script 上から実行しました。

初回実行のため、Google の認可フローが表示されました。

認可時に確認した内容:

- 「承認が必要です」ダイアログが表示
- 「権限を確認」を選択
- Google の「このアプリは Google で確認されていません」警告画面を表示
- 「詳細」から続行
- `Sample Sales Spreadsheet Generator（安全ではないページ）に移動` を選択
- スプレッドシート権限の同意画面で「続行」を選択

補足:

- これは新規 Apps Script を未確認アプリとして初回実行する際の、一般的な自己認可フローです
- 今回は自分自身が作成・実行するスクリプトとして進めています

### 3.8 実行成功の確認

Apps Script の実行ログから、以下を確認しました。

- 実行開始
- 生成された Spreadsheet URL の出力
- 実行完了

実行ログ上で確認した URL:

- <https://docs.google.com/spreadsheets/d/160wHuEXGwnBlfjaDqwq62ugNOumaJSyCKGbVv6vt-MU/edit>

### 3.9 スプレッドシート内容の確認

生成されたスプレッドシートを開き、以下を確認しました。

- タイトル: `GAS Sample Sales Dataset 2026-03-09 22:51`
- シート `Orders` が存在
- シート `Summary` が存在
- `Orders` の先頭に `Order ID` ヘッダーを確認

生成されたスプレッドシート URL:

- <https://docs.google.com/spreadsheets/d/160wHuEXGwnBlfjaDqwq62ugNOumaJSyCKGbVv6vt-MU/edit>

## 4. 作成した GAS の仕様

### エントリーポイント

- `createSampleSalesSpreadsheet()`

### 作成するスプレッドシート

- 新規スプレッドシートを 1 件作成
- タイトル形式: `GAS Sample Sales Dataset yyyy-MM-dd HH:mm`

### Orders シート

出力カラム:

1. `Order ID`
2. `Order Date`
3. `Region`
4. `Sales Rep`
5. `Product`
6. `Category`
7. `Units`
8. `Unit Price`
9. `Revenue`
10. `Status`

データ仕様:

- 件数: 60 行
- 日付: 当日から過去 45 日の範囲でランダム
- 数量: 1 から 8
- 商品カテゴリ:
  - Hardware
  - Furniture
  - Subscription
  - Service

整形処理:

- 1 行目をヘッダーとして強調表示
- 日付列のフォーマット設定
- 数値列のフォーマット設定
- フィルタ作成
- 先頭行固定
- 列幅自動調整

### Summary シート

出力内容:

- Total Orders
- Total Revenue
- Average Order Value
- Revenue - Central
- Revenue - East
- Revenue - North
- Revenue - South
- Revenue - West

## 5. 成果物一覧

### ローカルファイル

- [README.md](./README.md)
- [create_sample_sales_spreadsheet.gs](./create_sample_sales_spreadsheet.gs)
- [GAS_process_flow_vertical.svg](./GAS_process_flow_vertical.svg)

### Apps Script

- プロジェクト名: `Sample Sales Spreadsheet Generator`
- URL: <https://script.google.com/home/projects/1r8fkcoUrTFlWXBk0Mi9m0tVDllS20yHh9dEiFVAGAt1vIH1hBWB71GTo/edit>

### スプレッドシート

- タイトル: `GAS Sample Sales Dataset 2026-03-09 22:51`
- URL: <https://docs.google.com/spreadsheets/d/160wHuEXGwnBlfjaDqwq62ugNOumaJSyCKGbVv6vt-MU/edit>

## 6. 注意点

- 今回は「既存のスプレッドシートに書き込む」方式ではなく、「新規スプレッドシートを作成する」方式で実装しています
- Apps Script の初回実行では Google 認可フローが発生しました
- 認可画面では未確認アプリ警告が表示されましたが、自身のスクリプトを自身のアカウントで実行する形で承認しています
- 実行により新しいスプレッドシートが Google Drive 上に生成されています

## 7. 次にできること

- 既存のスプレッドシート ID を固定して、そのシートへ追記する版に変更
- ダミーデータの件数や列構成を業務向けに変更
- 日次・週次で自動生成するトリガー追加
- グラフやピボット相当の集計シートを追加
- 日本語カラム名版へ変更
- CSV / API / フォーム入力を元にシート生成する版へ発展

## 8. まとめ

指定された Chrome プロフィールを使って Google ログイン済みセッションに接続し、Apps Script の新規プロジェクト作成から、GAS コードの投入、認可、実行、スプレッドシート生成確認まで一連の流れを完了しました。

今回の成果として、再利用可能な GAS サンプルコードと、実際に生成されたサンプルスプレッドシートの両方を用意できています。
