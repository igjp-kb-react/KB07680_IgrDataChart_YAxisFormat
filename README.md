# IgrDataChart Y軸の数字の表示フォーマットを指定する方法

IgrDataChart の Y 軸に表示される数字を、3 桁ごとにカンマで区切って表示するサンプルです。
Y 軸の `IgrNumericYAxis` の `formatLabel` プロパティに書式化関数を指定すると、軸の数字の表示形式を変えられます。
このサンプルでは、数値を 3 桁ごとにカンマで区切る関数を指定しています。

詳しい解説は、KB 記事「[IgrDataChart Y軸の数字の表示フォーマットを指定する方法](https://kb.jp.infragistics.com/?p=7680)」を参照してください。

## ポイント

- [src/App.tsx](src/App.tsx): 書式化関数 `formatLabel` を定義し、`IgrNumericYAxis` の `formatLabel` プロパティに指定しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
