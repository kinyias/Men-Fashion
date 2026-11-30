import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import QueryProvider from '@/context/query-provider';
import { ThemeProvider } from '@/context/theme-provider';
import { Toaster } from 'react-hot-toast';
import Script from 'next/script';
const beVietnamPro = localFont({
  src: [
    {
      path: './fonts/BeVietnamPro-Bold.ttf',
      weight: '700',
    },
    {
      path: './fonts/BeVietnamPro-Medium.ttf',
      weight: '500',
    },
    {
      path: './fonts/BeVietnamPro-Regular.ttf',
      weight: '400',
    },
  ],
});
export const metadata: Metadata = {
  title: 'TKhang | Thời Trang Nam Lịch Lãm & Phong Cách',
  description:
    'Khám phá TKhang – thương hiệu thời trang nam hiện đại, lịch lãm và cá tính. Cung cấp áo sơ mi, áo thun, quần jean và phụ kiện dành riêng cho phái mạnh. Giao hàng toàn quốc.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-2MFGY07L36"
        ></Script>
        <Script id="google-analystics">
          {`
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-2MFGY07L36');
  `}
        </Script>
        <Script src="https://kinyias-traffico.vercel.app/script.js" data-website-id="c38e6056-22de-4c6c-ab66-371c12d3b138"  strategy="afterInteractive"></Script>
      </head>
      <body className={`${beVietnamPro.className} antialiased`}>
        <QueryProvider>
          <ThemeProvider
            attribute="class"
            defaultTheme="light"
            enableSystem
            disableTransitionOnChange
          >
            {children}
            <Toaster />
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
