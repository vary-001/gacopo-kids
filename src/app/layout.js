import './globals.css';

export const metadata = {
  title: 'Gacopo Kids - Learn & Play',
  description: 'A magical learning playground for children',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="font-body bg-skyblue min-h-screen">
        {children}
      </body>
    </html>
  );
}