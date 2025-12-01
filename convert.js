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

// 画像のシグネチャ判定
function detectImageType(buffer) {
  if (buffer.length >= 3 && [0xFF, 0xD8, 0xFF].every((b, i) => buffer[i] === b)) {
    return 'JPEG';
  }
  if (
    buffer.length >= 8 &&
    [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A].every((b, i) => buffer[i] === b)
  ) {
    return 'PNG';
  }
  return null;
}

// 入力フォルダ内のファイル一覧を取得
fs.readdir(inputFolder, (err, files) => {
  if (err) {
    console.error('入力フォルダの読み込み中にエラーが発生しました:', err);
    return;
  }

  // 各ファイルに対して処理を行う
  files.forEach(file => {
    if (excludeFiles.includes(file)) return;

    const inputFilePath = path.join(inputFolder, file); // 入力ファイルのパス
    const outputFileName = path.basename(file, path.extname(file)) + '.webp'; // 出力ファイルの名前
    const outputFilePath = path.join(outputFolder, outputFileName); // 出力ファイルのパス

    // ファイルを読み込んでバッファで画像判定
    fs.readFile(inputFilePath, (err, data) => {
      if (err) {
        console.error(`${file} の読み込み中にエラーが発生しました:`, err);
        return;
      }

      const type = detectImageType(data);
      if (!type) {
        console.warn(`${file} は JPEG/PNG ではないため変換をスキップします。`);
        return;
      }

      // 画像をWebP形式に変換して出力フォルダに保存
      sharp(data)
        .webp({ quality })
        .toFile(outputFilePath)
        .then(() => {
          console.log(`画質${quality}で ${file} の変換が完了しました。`);
        })
        .catch(err => {
          console.error(`${file} の変換中にエラーが発生しました:`, err);
        });
    });
  });
});
