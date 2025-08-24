import './globals.css'

export const metadata = {
  title: 'learnisle - Turn Your Documents into Fun Quizzes!',
  description: 'Upload your study materials and let AI create personalized quizzes for an engaging learning experience',
}

export default function RootLayout({ children }: { children: any }) {
  return (
    <html lang="en">
      <head>
        <link 
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323:wght@400&display=swap" 
          rel="stylesheet" 
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
