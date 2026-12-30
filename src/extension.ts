import * as vscode from 'vscode';

export function activate(context: vscode.ExtensionContext) {
  const output = vscode.window.createOutputChannel('Coding Friend');
  let muted = false;

  const toggleMute = vscode.commands.registerCommand('codingFriend.toggleMute', () => {
    muted = !muted;
    vscode.window.showInformationMessage(`Coding Friend ${muted ? 'muted' : 'active'}.`);
  });

  const onSave = vscode.workspace.onDidSaveTextDocument((doc) => {
    if (muted) return;
    const errors = vscode.languages
      .getDiagnostics(doc.uri)
      .filter((d) => d.severity === vscode.DiagnosticSeverity.Error);

    for (const err of errors) {
      output.appendLine(`[Line ${err.range.start.line + 1}] ${err.message}`);
    }
  });

  context.subscriptions.push(toggleMute, onSave, output);
}

export function deactivate() {}