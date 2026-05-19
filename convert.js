const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

// コマンドライン引数から quality の値を取得（デフォルトは 90）
const quality = parseInt(process.argv[2], 10) || 90;

const inputFolder = 'src';
const outputFolder = 'dist';

const excludeFiles = ['.DS_Store', '.gitkeep'];

// 画像判定（JPEG / PNG）
function detectImageType(buffer) {
  if (buffer.length >= 3 && [0xFF, 0xD8, 0xFF].every((b, i) => buffer[i] === b)) return 'JPEG';
  if (buffer.length >= 8 && [0x89,0x50,0x4E,0x47,0x0D,0x0A,0x1A,0x0A].every((b,i)=>buffer[i]===b)) return 'PNG';
  return null;
}

if (fs.existsSync(outputFolder)) { // クリーンアップ
  fs.rmSync(outputFolder, { recursive: true, force: true });
}
fs.mkdirSync(outputFolder, { recursive: true });

// 入力フォルダ内のファイル一覧を取得
fs.readdir(inputFolder, (err, files) => {
  if (err) {
    console.error('入力フォルダの読み込み中にエラーが発生しました:', err);
    return;
  }

  files.forEach(file => {
    if (excludeFiles.includes(file)) return;

    const inputFilePath = path.join(inputFolder, file);
    const baseName = path.basename(file, path.extname(file));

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

      // --- WebP 出力 ---
      sharp(data)
        .webp({ quality })
        .toFile(path.join(outputFolder, baseName + '.webp'))
        .then(() => console.log(`WebP: ${file} の変換完了`))
        .catch(err => console.error(`WebP: ${file} の変換中にエラー`, err));

      // --- AVIF 出力 ---
      // sharp(data)
      //   .avif({ quality: 80 })
      //   .toFile(path.join(outputFolder, baseName + '.avif'))
      //   .then(() => console.log(`AVIF: ${file} の変換完了`))
      //   .catch(err => console.error(`AVIF: ${file} の変換中にエラー`, err));
    });
  });
});
