export const EMPTY_KTP = { nik: '', name: '', birth: '', gender: '' };

// Turns the raw OCR text of a KTP into form fields.
// Anything that can't be found is returned as an empty string.
export function parseKtp(text) {
  const nik = text.match(/NIK\s*[^\d]*(\d+)/i);
  const name = text.match(/Nama\s*:\s*(.*)/i);
  // Printed as "JAKARTA, 17-08-1990"; OCR sometimes drops the comma or reads it as a dot.
  const birth = text.match(/Tempat\/Tg[li]\s*Lahir\s*[:：]?\s*([\w\s.,'-]+?)(\d{2}-\d{2}-\d{4})/i);
  const gender = text.match(/Jenis Kelamin\s*:\s*(.*)/i);

  return {
    nik: nik ? nik[1] : '',
    name: name ? name[1].replace(':', '').trim() : '',
    birth: birth ? `${birth[1].replace(/[\s.,]+$/, '')}, ${birth[2]}` : '',
    gender: gender ? gender[1].trim().split(/\s+/)[0] : '',
  };
}

export const isValidNik = (nik) => /^\d{16}$/.test(nik);
