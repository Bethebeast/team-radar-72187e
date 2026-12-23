'use strict';

function loadConfig() {
  return {
    endpoint: process.env.TEAM_RADAR_ENDPOINT || 'http://localhost:8080',
    token: process.env.TEAM_RADAR_TOKEN || '',
  };
}

module.exports = { loadConfig };
