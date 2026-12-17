// Ícone do app, chave fixa e número de versão crescente (para atualizar por cima sem desinstalar).
const fs = require('fs');
const path = require('path');
const res = 'android/app/src/main/res';
fs.rmSync(path.join(res, 'mipmap-anydpi-v26'), { recursive: true, force: true });
for (const d of fs.readdirSync(res).filter(d => d.startsWith('mipmap-'))) {
  for (const n of ['ic_launcher.png', 'ic_launcher_round.png']) fs.copyFileSync('icon-192.png', path.join(res, d, n));
  fs.rmSync(path.join(res, d, 'ic_launcher_foreground.png'), { force: true });
}
const g = 'android/app/build.gradle';
let gr = fs.readFileSync(g, 'utf8');
const n = parseInt(process.env.BUILD_NUM || '1', 10) || 1;
gr = gr.replace('versionCode 1', 'versionCode ' + n).replace('versionName "1.0"', 'versionName "1.' + n + '"');
gr = gr.replace('    buildTypes {', `    signingConfigs {
        debug {
            storeFile file('../../debug.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
    }
    buildTypes {`);
if (!gr.includes('debug.keystore') || !gr.includes('versionCode ' + n)) throw new Error('gradle patch failed');
fs.writeFileSync(g, gr);
console.log('Android project patched');
