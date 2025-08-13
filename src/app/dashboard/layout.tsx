import "../../app/globals.css";
import Navbar from "@/components/Navbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <Navbar variant="app" />
        <main className="container py-6">{children}</main>
      </body>
    </html>
  );
}