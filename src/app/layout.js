
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import BackgroundBlobs from "@/components/BackgroundBlobs";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "Negar Lotfi | Frontend Developer",
  description: "Frontend Developer portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={playfair.className}>
        <BackgroundBlobs/>
        {children}
      </body>
    </html>
  );
}