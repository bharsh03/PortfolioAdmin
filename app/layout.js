import "./globals.css";

export const metadata = {
  title: "Admin Panel | Harsh Portfolio",
  description: "Portfolio Admin Management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
