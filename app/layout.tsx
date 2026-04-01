import "./globals.css";

export const metadata = {
  title: "Beach Services Officer Training",
  description: "Sullivan's Island Beach Services Officer training portal",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
