import Link from 'next/link';

const HomePage = () => (
  <main>
    <h1>Choose an Option</h1>
    <div className="actions">
      <Link href="/upload" className="button">Upload Photo</Link>
      <Link href="/capture" className="button">Capture Picture</Link>
    </div>
    <p>Your photo is read in this browser. It is never uploaded.</p>
  </main>
);

export default HomePage;
