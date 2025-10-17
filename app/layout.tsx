import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NameCheckTool - Check Domain, Social Media & Business Name Availability',
  description: 'Free tool to check if your desired name is available as a domain, social media handle, or business name across US, UK, and Canada.',
  keywords: 'domain checker, social media username checker, business name checker, availability checker',
  openGraph: {
    title: 'NameCheckTool',
    description: 'Check domain, social media & business name availability',
    url: 'https://namechecktool.com',
    siteName: 'NameCheckTool',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Analytics */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
              }}
            />
          </>
        )}

        {/* Google AdSense */}
        {process.env.NEXT_PUBLIC_ADSENSE_ID && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`}
            crossOrigin="anonymous"
          />
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}

