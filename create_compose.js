const fs = require('fs');
const path = require('path');
const crypto = require('crypto');


function readData() {
  const filePath = path.join(__dirname, 'compose.json');
  if (fs.existsSync(filePath)) {
    try {
      const raw = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(raw);
    } catch (err) {
      console.error('読み込みエラー:', err);
      return [];
    }
  } else {
    return [];
  }
}

// JSON 書き込み関数
function writeData(data) {
  const filePath = path.join(__dirname, 'compose.json');
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}


function copyDirectory(num, location) {
  const srcDir = path.join(__dirname, 'basenode');
  const destDir = path.join(__dirname, 'compose_list/compose_' + num);
  
  fs.cpSync(srcDir, destDir, { recursive: true });

  const filePath = path.join(__dirname, 'compose_list/compose_' + num + '/docker-compose.yml');
  let content = fs.readFileSync(filePath, 'utf8');

  content = content.replace(/##server_location##/g, location);
  content = content.replace(/##express_container_name##/g, 'express-process' + num);
  content = content.replace(/##node_container_name##/g, 'node-process' + num);

  fs.writeFileSync(filePath, content, 'utf8');
}

function generateRandomHex(len = 16) {
  return crypto.randomBytes(len).toString('hex');
}

function writeRandomData(num) {
  const filePath = path.join(__dirname, 'compose_list/compose_' + num + '/node_script/random.json');
  const data = { hex: generateRandomHex() };
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
}

function createCompose() {
  let num = 1;

  // コンテナに使うexpressのリージョン
  const location = [
    'jpto',
    'jpos',
    'jpsh',
    'jpyo',
    'sgju',
    'th',
    'ausy',
    'hk2'
  ];

  const data = readData();

  // すべてのコンテナを作成したら終了
  if (data.length >= location.length) {
    console.log('すべてのコンテナを作成しました');
    return;
  }

  copyDirectory(data.length + 1, location[data.length]);
  // なにかcomposeごとに識別用のファイル作りたい場合
  writeRandomData(data.length + 1);

  num = data.length + 1;
  
  data.push({ num: num, location: location[data.length], path: 'compose_list/compose_' + num, express_container_name: 'express-process' + num, node_container_name: 'node-process' + num });
  writeData(data);
}

createCompose();
