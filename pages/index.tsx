import Head from 'next/head'
import { desktopLayout } from '@/components/Desktop'

export default function Home() {
  return (
    <Head>
      <title>EV3</title>
      <meta name="description" content="EV3's Art Portfolio" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />

      <link rel="canonical" href="https://ev3.art/" />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="EV3" />
      <meta property="og:title" content="EV3" />
      <meta property="og:description" content="EV3's Art Portfolio" />
      <meta property="og:image" content="https://ev3.art/images/big-banner-bg.png" />
      <meta property="og:url" content="https://ev3.art/" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:image" content="https://ev3.art/images/big-banner-bg.png" />
      <link rel="icon" href="/favicon.ico" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": "https://ev3.art/#ev3",
                name: "EV3",
                url: "https://ev3.art",
                jobTitle: "Generative artist",
                sameAs: ["https://x.com/EV3_art", "https://www.instagram.com/ev3_art/"],
                workExample: [
                  { "@id": "https://techtonic.ev3.art/#techtonic" },
                ],
              },
              {
                "@type": "WebSite",
                "@id": "https://ev3.art/#website",
                name: "EV3",
                url: "https://ev3.art/",
                description:
                  "Art portfolio of EV3 — generative and interactive works including techtonic, on being human, 3xGP, DUET, ITB, and R3MIX.",
                publisher: { "@id": "https://ev3.art/#ev3" },
              },
              {
                "@type": "Collection",
                "@id": "https://techtonic.ev3.art/#techtonic",
                name: "techtonic",
                url: "https://techtonic.ev3.art/",
                creator: { "@id": "https://ev3.art/#ev3" },
              },
            ],
          }),
        }}
      />
    </Head>
  )
}

Home.getLayout = desktopLayout
