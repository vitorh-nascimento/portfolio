import { spawn } from 'node:child_process';
import { chromium } from 'playwright';

/** Usa o Chromium do Playwright ou o que estiver em CHROME_PATH. */
export const abrirNavegador = () =>
  chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});

/** Serve a pasta dist/ enquanto `tarefa` roda e encerra o servidor no fim. */
export async function comServidor(tarefa, porta = 4329) {
  const endereco = `http://127.0.0.1:${porta}`;
  const servidor = spawn(
    process.execPath,
    ['node_modules/astro/bin/astro.mjs', 'preview', '--host', '127.0.0.1', '--port', String(porta)],
    { stdio: 'ignore' },
  );
  let encerrado = false;
  servidor.once('exit', () => (encerrado = true));
  try {
    for (let tentativa = 0; ; tentativa++) {
      if (encerrado) throw new Error('O servidor não abriu. Rode `npm run build` e confira se a porta está livre.');
      if (tentativa > 100) throw new Error('O servidor demorou demais para responder.');
      if (await fetch(endereco).then((r) => r.ok, () => false)) break;
      await new Promise((r) => setTimeout(r, 100));
    }
    return await tarefa(endereco);
  } finally {
    servidor.kill();
  }
}
