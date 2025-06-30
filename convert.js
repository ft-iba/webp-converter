const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// コマンドライン引数から quality の値を取得（デフォルトは 90）
const quality = parseInt(process.argv[2], 10) || 90;

const inputFolder = 'src'; // 入力フォルダのパス
const outputFolder = 'dist'; // 出力フォルダのパス

const excludeFiles = [
  '.DS_Store',
  '.gitkeep',
];

const includeExtension = [
  '.jpg',
  '.jpeg',
  '.png',
];

// 入力フォルダ内のファイル一覧を取得
fs.readdir(inputFolder, (err, files) => {
  if (err) {
    console.error('入力フォルダの読み込み中にエラーが発生しました:', err);
    return;
  }

  // 各ファイルに対して処理を行う
  files.forEach(file => {
    if (excludeFiles.includes(file)) return;
    // ファイルの拡張子を取得
    const extension = path.extname(file).toLowerCase();

    // 拡張子が画像ファイルの場合のみ処理を行う
    if (includeExtension.includes(extension)) {
      const inputFilePath = path.join(inputFolder, file); // 入力ファイルのパス
      const outputFileName = path.basename(file, path.extname(file)) + '.webp'; // 出力ファイルの名前
      const outputFilePath = path.join(outputFolder, outputFileName); // 出力ファイルのパス

      // 画像をWebP形式に変換して出力フォルダに保存
      sharp(inputFilePath)
        .webp({ quality })
        .toFile(outputFilePath)
        .then(() => {
          console.log(`画質${quality}で ${file} の変換が完了しました。`);
        })
        .catch(err => {
          console.error(`${file} の変換中にエラーが発生しました:`, err);
        });
    }
  });
});
