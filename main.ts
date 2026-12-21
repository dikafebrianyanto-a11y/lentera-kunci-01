// Lentera Kunci — entrypoint make.fun (Node 22, standard library saja).
//
// Game-nya sendiri adalah folder game/ di samping file ini: halaman statis
// (game/index.html + modul ES di game/src/) yang dimuat browser desktop
// secara offline, tanpa library dan tanpa permintaan jaringan. Program ini
// menyalin game/ dan screenshots/ ke direktori output lalu menulis
// dossier.json — ringkasan yang dibaca juri — dengan library vendored
// make.fun di vendor/makefun-game.ts.
//
// Jalankan lokal:
//   node serve.ts                      (pratinjau di http://localhost:8080)
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Batas scorer: maks 4 screenshot, masing-masing maks 256 KiB; teks dossier
// dibatasi 160 KiB agar ringkasannya tetap terbaca juri.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyEntry(): void {
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  const shots = join(here, 'screenshots');
  if (existsSync(shots)) cpSync(shots, join(out, 'screenshots'), { recursive: true });
}

function writeDossier(): void {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  console.log(`Lentera Kunci: dossier.json tertulis (${dossier.length} byte) di ${out}`);
}

try {
  copyEntry();
  writeDossier();
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`Lentera Kunci: dossier ditolak — ${err.message}`);
    console.error('Periksa screenshots/ (3–4 gambar PNG/JPEG, tiap gambar maks 256 KiB) dan ukuran game/.');
    process.exitCode = 1;
  } else {
    throw err;
  }
}
