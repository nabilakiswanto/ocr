import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EMPTY_KTP, isValidNik, parseKtp } from './parseKtp.mjs';

// All data here is made up. Never add text or photos from a real KTP.
const card = (birth) => `CONTOH DATA PALSU
NIK : 1234567890123456
Nama : BUDI CONTOH
Tempat/Tgl Lahir : ${birth}
Jenis Kelamin : LAKI-LAKI Gol. Darah : O
Alamat : JL. CONTOH NO. 1`;

test('reads every field', () => {
  assert.deepEqual(parseKtp(card('JAKARTA, 17-08-1990')), {
    nik: '1234567890123456',
    name: 'BUDI CONTOH',
    birth: 'JAKARTA, 17-08-1990',
    gender: 'LAKI-LAKI',
  });
});

test('reads birth details when OCR changes the comma', () => {
  assert.equal(parseKtp(card('JAKARTA 17-08-1990')).birth, 'JAKARTA, 17-08-1990');
  assert.equal(parseKtp(card('JAKARTA. 17-08-1990')).birth, 'JAKARTA, 17-08-1990');
});

test('keeps birth places with spaces or hyphens', () => {
  assert.equal(parseKtp(card('KOTA BARU, 17-08-1990')).birth, 'KOTA BARU, 17-08-1990');
  assert.equal(parseKtp(card('TOLI-TOLI, 17-08-1990')).birth, 'TOLI-TOLI, 17-08-1990');
});

test('returns empty fields when nothing matches', () => {
  assert.deepEqual(parseKtp('blurry photo'), EMPTY_KTP);
  assert.deepEqual(parseKtp(''), EMPTY_KTP);
});

test('a NIK is exactly 16 digits', () => {
  assert.equal(isValidNik('1234567890123456'), true);
  assert.equal(isValidNik('123456789012345'), false);
  assert.equal(isValidNik('12345678901234567'), false);
  assert.equal(isValidNik('12345678901234S6'), false);
});
