import { useState } from 'react';
import { EMPTY_KTP } from './parseKtp.mjs';
import { recognizeKtp } from './recognizeKtp';

export function useKtpReader() {
  const [fields, setFields] = useState(EMPTY_KTP);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const readImage = async (image) => {
    setLoading(true);
    setError('');
    setFields(EMPTY_KTP); // never mix two people's data

    try {
      const result = await recognizeKtp(image);
      setFields(result);
      if (!Object.values(result).some(Boolean)) {
        setError("Couldn't read this card. Try a sharper, well-lit photo that fills the frame.");
      }
    } catch {
      setError("Couldn't process this image. Try another JPG or PNG photo.");
    } finally {
      setLoading(false);
    }
  };

  return { fields, setFields, loading, error, setError, readImage };
}
