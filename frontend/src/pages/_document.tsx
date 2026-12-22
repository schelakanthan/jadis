import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="AI Agent Suite - Job, Room, University, and Form Agents for Germany" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <body className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}