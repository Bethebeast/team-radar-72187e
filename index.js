'use strict';

const { loadConfig } = require('./lib/config');

function main() {
  const config = loadConfig();
  console.log(`Team Radar: using ${config.endpoint}`);
}

main();
