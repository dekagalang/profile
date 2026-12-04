import { Footer, Layout, Navbar, ThemeSwitch } from "nextra-theme-blog";
import { Head } from "nextra/components";
import { getPageMap } from "nextra/page-map";
import type { ReactNode } from "react";
import "nextra-theme-blog/style.css";
import "../styles/main.css";
import "../styles/global.css";

const siteTitle = "My Profile - Deka Galang Permadi";
const siteDescription =
  "This is my personal portfolio website, showcasing my skills and projects.";

export const metadata = {
  title: siteTitle,
  description: siteDescription,
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    siteName: siteTitle,
    title: siteTitle,
    description: siteDescription,
    images: ["https://deka.pages.dev/opengraph-image.webp"],
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const pageMap = await getPageMap();

  return (
    <html lang="en" suppressHydrationWarning>
      <Head />
      <body>
        <Layout>
          <Navbar pageMap={pageMap}>
            <ThemeSwitch />
          </Navbar>
          {children}
          <Footer>
            <small>
              <time>{new Date().getFullYear()}</time> © Deka Galang Permadi.
            </small>
          </Footer>
        </Layout>
      </body>
    </html>
  );
}