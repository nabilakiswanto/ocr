import Link from 'next/link';
import WebcamCapture from '../../components/WebcamCapture';

const CapturePage = () => (
  <main>
    <h1>Capture Picture</h1>
    <WebcamCapture />
    <Link href="/" className="back">Back</Link>
  </main>
);

export default CapturePage;
