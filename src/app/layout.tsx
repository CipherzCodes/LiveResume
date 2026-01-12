import "./globals.css";
import TopNav from "@/components/layout/TopNav";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-bg text-text antialiased">
        <TopNav />

        <div className="max-w-3xl mx-auto px-6 pt-16 pb-24">
          {children}
        </div>
      </body>
    </html>
  );
}
