import { Inter } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/common/AppProviders";
import { defaultMetadata } from "@/config/seo";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata = defaultMetadata;

const themeInitScript = `try{if(localStorage.getItem("ats-theme")==="dark"){document.documentElement.classList.add("dark")}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col font-sans text-navy bg-[var(--ats-surface)]">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
