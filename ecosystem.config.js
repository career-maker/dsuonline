// PM2 process file: `pm2 start ecosystem.config.js` (after `npm ci && npm run build`).
module.exports = {
  apps: [
    {
      name: 'dsuonline',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3000',
      env: { NODE_ENV: 'production', NEXT_TELEMETRY_DISABLED: '1' },
      max_memory_restart: '1G',
    },
  ],
};
