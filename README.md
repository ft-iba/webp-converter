# WebP-Converter

srcフォルダのjpg・pngをdistフォルダにWebP形式で生成

## 初回のみ実行

```
npm i
```


## srcフォルダ内の画像をdistフォルダにWebP形式で生成

```
npm run start
```

## srcフォルダの画像をWebPに変換・フォルダ内を監視。変更があればdistフォルダにWebP形式で生成

```
npm run watch
```

qualityは指定なしで 90。
ex. qualityを80にしたい場合は、package.json の scripts を `node convert.js 80` と数値指定することで画質を変更できます。

test