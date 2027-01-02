import * as vscode from 'vscode';
import { ErrorGatekeeper } from './gatekeeper';

export function activate(context: vscode.ExtensionContext) {
  const output = vscode.window.createOutputChannel('Coding Friend');
  let muted = false;

  const toggleMute = vscode.commands.registerCommand('codingFriend.toggleMute', () => {
    muted = !muted;
    vscode.window.showInformationMessage(`Coding Friend ${muted ? 'muted' : 'active'}.`);
  });
  
  const gatekeeper = new ErrorGatekeeper({ cooldownMs: 5000 });

  const onSave = vscode.workspace.onDidSaveTextDocument((doc) => {
    if (muted) return;
    const errors = vscode.languages
      .getDiagnostics(doc.uri)
      .filter((d) => d.severity === vscode.DiagnosticSeverity.Error);

    const freshErrors = gatekeeper.filterNewErrors(doc.uri, errors);

    for (const err of freshErrors) {
      output.appendLine(`[Line ${err.range.start.line + 1}] ${err.message}`);
    }
  });

  context.subscriptions.push(toggleMute, onSave, output);
}

export function deactivate() {}