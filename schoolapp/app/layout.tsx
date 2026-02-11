import "./globals.css";
import Navbar from "./components/Navbar";


export const metadata = {
  title: "Green Valley Public School",
  description: "A place where learning begins",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-800">
        <Navbar />
        {children}
       
      </body>
    </html>
  );
}
