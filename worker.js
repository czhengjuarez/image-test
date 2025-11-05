import { getAssetFromKV } from '@cloudflare/kv-asset-handler'

addEventListener('fetch', event => {
  event.respondWith(handleRequest(event))
})

async function handleRequest(event) {
  const url = new URL(event.request.url)
  
  try {
    // Serve static assets from KV
    const response = await getAssetFromKV(event, {
      mapRequestToAsset: req => {
        const url = new URL(req.url)
        // Handle SPA routing - serve index.html for non-asset paths
        if (!url.pathname.includes('.') && !url.pathname.startsWith('/images/')) {
          url.pathname = '/index.html'
        }
        return new Request(url.toString(), req)
      }
    })

    // Add cache headers for static assets
    const headers = new Headers(response.headers)
    
    // Cache images and assets for longer
    if (url.pathname.startsWith('/images/') || 
        url.pathname.startsWith('/assets/') ||
        url.pathname.endsWith('.svg')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    } else if (url.pathname.endsWith('.html')) {
      headers.set('Cache-Control', 'public, max-age=0, must-revalidate')
    }

    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers
    })
  } catch (e) {
    // If asset not found, return 404
    return new Response('Not Found', { status: 404 })
  }
}
