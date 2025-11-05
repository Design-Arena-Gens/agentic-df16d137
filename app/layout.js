import './globals.css'

export const metadata = {
  title: 'Legal AI Agent System',
  description: 'Production-quality multi-agent legal analysis platform using LangChain and LangGraph',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
