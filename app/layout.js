export const metadata = {
  title: 'Spider-Man & Pikachu: City Rescue',
  description: 'A 30-second animated story featuring Spider-Man and Pikachu',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
