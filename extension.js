const { execFile } = require('node:child_process');
const os = require('node:os');
const vscode = require('vscode');
const { LanguageClient } = require('vscode-languageclient/node');

let client;

// The workspace folder is searched first for a bare command name on Windows, so nickel must not run from there.
const cwd = os.homedir();

function versionOf(command) {
  return new Promise((resolve) => {
    execFile(command, ['--version'], { cwd }, (error, stdout) => {
      const found = !error && /^nickel (\d+)\.(\d+)/.exec(stdout);
      resolve(found ? { major: Number(found[1]), minor: Number(found[2]) } : undefined);
    });
  });
}

async function activate() {
  const command = vscode.workspace.getConfiguration('nickel').get('path') || 'nickel';
  const version = await versionOf(command);
  if (!version || version.major < 1 || (version.major === 1 && version.minor < 1)) {
    vscode.window.showWarningMessage(
      `Nickel: errors, hover and formatting need Nickel 1.1.0 or later, and "${command}" ` +
        `${version ? 'is older' : 'could not be run'}. Set nickel.path or update Nickel, then reload the window.`
    );
    return;
  }
  client = new LanguageClient(
    'nickel',
    'Nickel',
    { command, args: ['lsp'], options: { cwd } },
    { documentSelector: [{ scheme: 'file', language: 'nl' }, { scheme: 'untitled', language: 'nl' }] }
  );
  await client.start();
}

function deactivate() {
  return client?.stop();
}

module.exports = { activate, deactivate };
