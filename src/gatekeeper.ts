import * as vscode from 'vscode';

export interface GatekeeperOptions {
  cooldownMs?: number;
}

export class ErrorGatekeeper {
  private readonly cooldownMs: number;
  private readonly seen = new Map<string, number>();

  constructor(options: GatekeeperOptions = {}) {
    this.cooldownMs = options.cooldownMs ?? 5000;
  }

  private makeKey(uri: vscode.Uri, diagnostic: vscode.Diagnostic): string {
    const { line, character } = diagnostic.range.start;
    const message = diagnostic.message.trim();
    return `${uri.toString()}::${line}:${character}::${message}`;
  }

  public filterNewErrors(
    uri: vscode.Uri,
    errors: readonly vscode.Diagnostic[],
    now = Date.now()
  ): vscode.Diagnostic[] {
    const activeKeys = new Set<string>();
    const accepted: vscode.Diagnostic[] = [];

    for (const err of errors) {
      const key = this.makeKey(uri, err);
      activeKeys.add(key);

      const lastSeen = this.seen.get(key);
      if (lastSeen === undefined || now - lastSeen >= this.cooldownMs) {
        this.seen.set(key, now);
        accepted.push(err);
      }
    }

    // Remove errors for this file that are now fixed
    const prefix = `${uri.toString()}::`;
    for (const key of this.seen.keys()) {
      if (key.startsWith(prefix) && !activeKeys.has(key)) {
        this.seen.delete(key);
      }
    }

    return accepted;
  }

  public clearFile(uri: vscode.Uri): void {
    const prefix = `${uri.toString()}::`;
    for (const key of this.seen.keys()) {
      if (key.startsWith(prefix)) {
        this.seen.delete(key);
      }
    }
  }
}