"use client";

import { useEffect, useState } from 'react';
import { useKtpReader } from '../lib/useKtpReader';
import KtpForm from './KtpForm';

const MAX_FILE_MB = 10;

const ImageUpload = () => {
  const [image, setImage] = useState(null);
  const { fields, setFields, loading, error, setError, readImage } = useKtpReader();

  // Free the previous photo when it is replaced or the page is closed.
  useEffect(() => () => {
    if (image) URL.revokeObjectURL(image);
  }, [image]);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Choose an image file, such as a JPG or PNG.');
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setError(`Choose an image smaller than ${MAX_FILE_MB} MB.`);
      return;
    }

    setImage(URL.createObjectURL(file));
    readImage(file);
  };

  return (
    <div className="reader">
      <input
        type="file"
        accept="image/*"
        aria-label="KTP photo"
        onChange={handleImageUpload}
        disabled={loading}
      />
      {loading && <p role="status">Processing...</p>}
      {error && <p role="alert" className="error">{error}</p>}
      {image && <img src={image} alt="Uploaded KTP" />}
      <KtpForm fields={fields} onChange={setFields} />
    </div>
  );
};

export default ImageUpload;
