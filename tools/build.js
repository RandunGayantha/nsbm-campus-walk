// Builds game.js from src/. First time: run "npm install" inside tools/. Then: node tools/build.js
const path = require('path'), fs = require('fs'), page = path.join(__dirname, '../index.html');
require('esbuild').build({ entryPoints: [path.join(__dirname, '../src/main.js')], bundle: true, minify: true, format: 'iife', target: 'es2021', outfile: path.join(__dirname, '../game.js'), nodePaths: [path.join(__dirname, 'node_modules')], legalComments: 'eof' }).then(() => {
  /* a new number in the page makes browsers fetch the new files instead of old saved ones */
  fs.writeFileSync(page, fs.readFileSync(page, 'utf8').replace(/VERSION='[^']*'/, `VERSION='${Date.now().toString(36)}'`)); console.log('game.js built');
});
