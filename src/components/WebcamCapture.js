"use client";

import { useEffect, useRef, useState } from 'react';
import { useKtpReader } from '../lib/useKtpReader';
import KtpForm from './KtpForm';

const cameraErrorMessage = (err) => {
  if (err.name === 'NotAllowedError') {
    return 'Camera access is blocked. Allow it in your browser settings, or upload a photo instead.';
  }
  if (err.name === 'NotFoundError') {
    return 'No camera found. Upload a photo instead.';
  }
  return "Couldn't start the camera. Upload a photo instead.";
};

const WebcamCapture = () => {
  const [cameraFacing, setCameraFacing] = useState('environment'); // rear camera, if there is one
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [capturedImage, setCapturedImage] = useState(null);
  const { fields, setFields, loading, error, readImage } = useKtpReader();
  const videoRef = useRef(null);

  useEffect(() => {
    let stream;
    let closed = false;
    const stop = () => stream?.getTracks().forEach((track) => track.stop());

    const startCamera = async () => {
      // Browsers only expose the camera on https:// and localhost.
      if (!navigator.mediaDevices?.getUserMedia) {
        setCameraError('The camera needs an https:// address or localhost. Upload a photo instead.');
        return;
      }
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: cameraFacing, width: { ideal: 1920 }, height: { ideal: 1080 } },
        });
        if (closed) {
          stop(); // the page was left while the permission prompt was open
          return;
        }
        videoRef.current.srcObject = stream;
        setCameraError('');
      } catch (err) {
        if (!closed) setCameraError(cameraErrorMessage(err));
      }
    };

    startCamera();

    return () => {
      closed = true;
      stop();
    };
  }, [cameraFacing]);

  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    setCapturedImage(canvas.toDataURL('image/jpeg', 0.95));
    readImage(canvas);
  };

  const toggleCamera = () => {
    setCameraReady(false);
    setCameraFacing((facing) => (facing === 'user' ? 'environment' : 'user'));
  };

  return (
    <div className="reader">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onLoadedMetadata={() => setCameraReady(true)}
      />
      {cameraError && <p role="alert" className="error">{cameraError}</p>}
      <div className="actions">
        <button type="button" onClick={toggleCamera} disabled={loading}>
          Switch Camera
        </button>
        <button type="button" onClick={handleCapture} disabled={loading || !cameraReady}>
          {loading ? 'Processing...' : 'Capture & Process'}
        </button>
      </div>
      {error && <p role="alert" className="error">{error}</p>}
      {capturedImage && <img src={capturedImage} alt="Captured KTP" />}
      <KtpForm fields={fields} onChange={setFields} />
    </div>
  );
};

export default WebcamCapture;
