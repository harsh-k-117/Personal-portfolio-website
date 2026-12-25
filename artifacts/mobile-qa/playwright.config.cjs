module.exports = {
  testDir: '.',
  testMatch: 'qa.spec.cjs',
  timeout: 60000,
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    cwd: '../..',
    url: 'http://127.0.0.1:5173',
    reuseExistingServer: true,
  },
  use: {
    headless: true,
  },
};
