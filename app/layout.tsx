import './globals.css';

export const metadata = {
  title: 'My LLM App',
  description: 'A simple app to showcase a language model',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}