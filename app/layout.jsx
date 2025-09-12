import '../styles/globals.css';

export const metadata = {
  title: 'The Movies App',
  description: 'Course project - Movies'
};

export default function RootLayout({ children }) {
  return (
    <html lang="uk">
      <body>{children}</body>
    </html>
  );
}
