// import ConditionalFooter from "@/components/shared/ConditionalFooter";
// import ConditionalNavbar from "@/components/shared/ConditionalNavbar";
// import ReduxProvider from "@/redux/ReduxProvider";
// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import { Toaster } from "sonner";
// import "./globals.css";

// const inter = Inter({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// export const metadata: Metadata = {
//   title: "Able",
//   description: "Personal website of Able",
// };

// export default async function RootLayout({
//   children,
// }: Readonly<{
//   children: React.ReactNode;
// }>) {
//   return (
//     <html lang="en" suppressHydrationWarning>
//       <body
//         className={`${inter.className} antialiased`}
//         suppressHydrationWarning
//       >
//         {/* <RecaptchaProvider> */}
//         <ReduxProvider>
//           <Toaster richColors />
//           <ConditionalNavbar />
//           <main className="min-h-screen">{children}</main>
//           <ConditionalFooter />
//         </ReduxProvider>

//         {/* </RecaptchaProvider> */}
//       </body>
//     </html>
//   );
// }

import ConditionalFooter from "@/components/shared/ConditionalFooter";
import ConditionalNavbar from "@/components/shared/ConditionalNavbar";
import ReduxProvider from "@/redux/ReduxProvider";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "UAEPL8",
  description: "Personal website of UAEPL8",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${dmSans.className} antialiased`}
        suppressHydrationWarning
      >
        <ReduxProvider>
          <Toaster richColors />
          <ConditionalNavbar />
          <main className="min-h-screen pt-20">{children}</main>
          <ConditionalFooter />
        </ReduxProvider>
      </body>
    </html>
  );
}
