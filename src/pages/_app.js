import "@/styles/globals.css";
import { DM_Sans, Space_Grotesk } from "next/font/google";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

export default function App({ Component, pageProps }) {
  return (
    <div className={`${dmSans.variable} ${spaceGrotesk.variable}`}>
      <Component {...pageProps} />
    </div>
  );
}
