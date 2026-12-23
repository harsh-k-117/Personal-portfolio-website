module.exports = {
  testDir: '.',
  testMatch: 'qa.spec.cjs',
  timeout: 60000,
  use: {
    headless: true,
    launchOptions: {
      executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    },
  },
};
