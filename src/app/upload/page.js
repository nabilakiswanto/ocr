import Link from 'next/link';
import ImageUpload from '../../components/ImageUpload';

const UploadPage = () => (
  <main>
    <h1>Upload Photo</h1>
    <ImageUpload />
    <Link href="/" className="back">Back</Link>
  </main>
);

export default UploadPage;
