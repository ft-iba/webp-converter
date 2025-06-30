const fs = require('fs');
const path = require('path');
const sharp = require('sharp');
const chokidar = require('chokidar');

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

// 処理関数
const processFile = (file) => {
  if (excludeFiles.includes(file)) return;
  const extension = path.extname(file).toLowerCase();

  // 拡張子が画像ファイルの場合のみ処理を行う
  if (includeExtension.includes(extension)) {
    const inputFilePath = path.join(file); // 入力ファイルのパス
    const outputFileName = path.basename(file, path.extname(file)) + '.webp'; // 出力ファイルの名前
    const outputFilePath = path.join(outputFolder, outputFileName); // 出力ファイルのパス

    // 画像をWebP形式に変換して出力フォルダに保存
    console.log(inputFilePath, outputFilePath)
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
};

// 初期処理
fs.readdir(inputFolder, (err, files) => {
  if (err) {
    console.error('入力フォルダの読み込み中にエラーが発生しました:', err);
    return;
  }

  files.forEach(processFile);
});

// ファイル変更監視
const watcher = chokidar.watch(inputFolder, {
  ignored: ['**/.DS_Store', /^\./],
  persistent: true
});

watcher
  .on('add', path => {
    console.log(`add:ファイルが追加されました: ${path}`);
    processFile(path);
  })
  .on('change', path => {
    console.log(`change:ファイルが変更されました: ${path}`);
    processFile(path);
  })
  .on('error', error => console.error(`Error occurred in chokidar: ${error}`));
