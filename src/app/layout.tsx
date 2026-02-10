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
import {
  DEFAULT_LOCALE,
  isRTL,
  toHtmlLang,
  type Locale,
} from "@/lib/i18n/config";
import { LanguageProvider } from "@/providers/LanguageProvider";
import ReduxProvider from "@/redux/ReduxProvider";
import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { cookies } from "next/headers";
import { Toaster } from "sonner";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "eliteplate",
  description: "Personal website of eliteplate",
};

async function getInitialLocaleFromCookies(): Promise<Locale> {
  const store = await cookies();
  const value = store.get("locale")?.value as Locale | undefined;
  if (!value) return DEFAULT_LOCALE;
  return value;
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const initialLocale = await getInitialLocaleFromCookies();
  const dir = isRTL(initialLocale) ? "rtl" : "ltr";

  return (
    <html
      lang={toHtmlLang(initialLocale)}
      dir={dir}
      className="dark"
      suppressHydrationWarning
    >
      <body
        className={`${dmSans.className} antialiased`}
        suppressHydrationWarning
      >
        <ReduxProvider>
          <LanguageProvider initialLocale={initialLocale}>
            <Toaster richColors />

            <ConditionalNavbar />
            <main className="min-h-screen pt-20">{children}</main>
            <ConditionalFooter />
          </LanguageProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
