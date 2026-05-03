import { ImageResponse } from 'next/og'

export function GET(request: Request) {
  let url = new URL(request.url)
  let titleParam = url.searchParams.get('title') ?? 'Next.js Portfolio Starter'
  
  // Sanitize title to prevent XSS - remove HTML tags and limit length
  let title = titleParam
    .replace(/<[^>]*>/g, '') // Remove HTML tags
    .slice(0, 100) // Limit length
    .trim()

  return new ImageResponse(
    (
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center', backgroundColor: 'white' }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: '100%', paddingTop: '3rem', paddingBottom: '3rem', paddingLeft: '1rem', paddingRight: '1rem', alignItems: 'center', justifyContent: 'space-between', padding: '2rem' }}>
          <h2 style={{ display: 'flex', flexDirection: 'column', fontSize: '2.25rem', fontWeight: 'bold', letterSpacing: '-0.025em', textAlign: 'left' }}>
            {title}
          </h2>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}