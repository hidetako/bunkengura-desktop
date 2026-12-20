// electron-builder から呼ばれる署名の処理(発行元の電子署名。Azure Artifact Signing)。
// アプリ本体・インストーラ・アンインストーラなど、electron-builder が署名しようとするファイルごとに呼ばれる。
//
// 署名の道具(.github/scripts/signing-setup.ps1 が入れる SIGNTOOL など)が無いとき — 手元でのビルドや、
// 外部からの Pull Request — は何もしない(署名なしで組み立てが続く)。
const { execFileSync } = require('node:child_process');

exports.default = async function sign(configuration) {
  const tool = process.env.SIGNTOOL;
  if (!tool) return;
  execFileSync(
    tool,
    [
      'sign',
      '/fd', 'SHA256',
      '/tr', 'http://timestamp.acs.microsoft.com',
      '/td', 'SHA256',
      '/dlib', process.env.SIGN_DLIB,
      '/dmdf', process.env.SIGN_META,
      configuration.path,
    ],
    { stdio: 'inherit' },
  );
};
