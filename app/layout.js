import './globals.css'

export const metadata = {
  title: 'FORMA Studio — Design That Moves',
  description: 'We craft digital experiences that captivate, convert, and endure. Award-winning design agency specializing in UI/UX, branding, and web development.',
  keywords: 'design agency, UI/UX design, branding, web development, digital marketing',
  openGraph: {
    title: 'FORMA Studio — Design That Moves',
    description: 'Award-winning design agency crafting digital experiences that captivate and convert.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
