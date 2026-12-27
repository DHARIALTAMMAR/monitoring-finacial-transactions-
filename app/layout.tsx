import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic } from "next/font/google";
import { cookies } from "next/headers";
import { AppShell } from "@/components/layout/AppShell";
import { dictionaries, LANG_COOKIE, toLang } from "@/lib/dictionary";
import { LangProvider } from "@/lib/i18n";
import "./globals.css";

const font = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "700"], variable: "--font" });

export const viewport: Viewport = { themeColor: "#12374f", viewportFit: "cover" };

const getLang = async () => toLang((await cookies()).get(LANG_COOKIE)?.value);

export async function generateMetadata(): Promise<Metadata> {
  const t = dictionaries[await getLang()];
  return { title: t.appName, description: t.department };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={font.variable}>
      <body>
        <LangProvider lang={lang}><AppShell>{children}</AppShell></LangProvider>
      </body>
    </html>
  );
}
