
import "./globals.css";
import { DM_Sans } from "next/font/google";
import { Toaster } from "react-hot-toast";


const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={dmSans.className}
      >{children}
      <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
