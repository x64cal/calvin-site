import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { default: `${site.name} | CNA`, template: `%s | ${site.name}` },
  description: `${site.name}: ${site.role}. Resume, projects, milestones, and notes from healthcare and tech.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg`} type="image/svg+xml" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/vs2015.min.css"
        />
        <script defer src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.addEventListener('DOMContentLoaded',function(){try{window.hljs&&hljs.highlightAll()}catch(e){}});",
          }}
        />
      </head>
      <body>
        <header className="site-header">
          <div className="wrap">
            <a className="brand" href={`${process.env.NEXT_PUBLIC_BASE_PATH}/`}>
              {site.name}
            </a>
            <Nav />
          </div>
        </header>
        <main>
          <div className="wrap">{children}</div>
        </main>
        <footer className="site-footer">
          <div className="wrap">
            <span>
              {site.name}, {site.location}
            </span>
            <span className="footer-links">
              <a href={`mailto:${site.email}`}>Email</a>
              <a href={site.linkedin}>LinkedIn</a>
              {site.github ? <a href={site.github}>GitHub</a> : null}
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
