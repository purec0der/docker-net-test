const { exec } = require('child_process');
const util = require('util');
const execPromise = util.promisify(exec);
const fs = require('fs');
const path = require('path');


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

async function main() {
  try {
    const setting = readData();

    for (const item of setting) {
      const { stdout, stderr } = await execPromise('git reset --hard && git pull origin main', { cwd: `./compose_list/compose_${item.num}/node_script`});
      console.log(stdout);
      if (stderr) console.error(stderr);

      const { stdout2, stderr2 } = await execPromise('docker-compose down', { cwd: `./compose_list/compose_${item.num}`});
      console.log(stdout2);
      if (stderr2) console.error(stderr2);

      const { stdout3, stderr3 } = await execPromise('docker-compose up -d', { cwd: `./compose_list/compose_${item.num}`});
      console.log(stdout3);
      if (stderr3) console.error(stderr3);
    }

  } catch (err) {
    console.error('実行エラー:\n', err);
  }
}

(async () => {
  try {
    await main();
  } catch (err) {
    console.error('実行エラー:', err);
  }
})();



