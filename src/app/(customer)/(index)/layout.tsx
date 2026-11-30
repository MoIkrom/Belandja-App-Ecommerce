import { Poppins } from "next/font/google";
import "flickity/css/flickity.css";
import { NavigationLoadingProvider } from "./_components/navigation-loading";


const poppins = Poppins({
    weight: ['300', '400', '500', '700', '800'],
    subsets: ['latin-ext']
})

import '../../globalsLanding.css'

export default function LandingRootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html lang="en">
        <body className={poppins.className}>
          <NavigationLoadingProvider>{children}</NavigationLoadingProvider>
        </body>
      </html>
    );
  }
  