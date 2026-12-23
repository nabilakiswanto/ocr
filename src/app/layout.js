import './globals.css';

export const metadata = {
  title: 'KTP OCR',
  description: 'Read an Indonesian identity card (KTP) in your browser. Photos never leave your device.',
};

const RootLayout = ({ children }) => (
  <html lang="en">
    <body>{children}</body>
  </html>
);

export default RootLayout;
