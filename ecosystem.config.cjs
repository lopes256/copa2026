module.exports = {
  apps: [{
    name: 'copa2026-backend',
    script: 'backend/dist/server.js',
    node_args: '--experimental-specifier-resolution=node',
    env: {
      NODE_ENV: 'production',
      PORT: '3001',
      DB_HOST: 'localhost',
      DB_PORT: '5432',
      DB_NAME: 'copa2026',
      DB_USER: 'copa2026',
      DB_PASSWORD: 'copa2026',
    },
    watch: false,
    instances: 1,
    exec_mode: 'fork',
  }]
}
