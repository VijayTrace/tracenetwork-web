module.exports = {
  apps: [{
    name: 'trace-website',
    script: 'server.js',
    instances: 1, // JSON database: keep a single instance
    env: { NODE_ENV: 'production', PORT: 3000, TRUST_PROXY: 1 }
  }]
};
