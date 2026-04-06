import { Poppins } from "next/font/google";
import "@/public/assets/css/bootstrap.min.css";
import "@/public/assets/css/common.css";
import "@/public/assets/css/main.css";
import "@/public/assets/css/responsive.css";
import "@/lib/interceptor";

export const metadata = {
  title: "Buddy Script",
  description: "Social App",
  icons: {
    icon: "/assets/images/logo-copy.svg",
  },
};

import Script from "next/script";
import { TranstackProvider } from "@/provider/TranstackProvider";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "600", "700", "800"],
});
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={poppins.className}>
      <body>
        <TranstackProvider>{children}</TranstackProvider>

        {/* Bootstrap + Custom JS */}
        <Script
          src="/assets/js/bootstrap.bundle.min.js"
          strategy="afterInteractive"
        />
        <Script src="/assets/js/custom.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
