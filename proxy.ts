import { withNanocrawl } from 'nanocrawl-sdk'

export const proxy = withNanocrawl({
  sellerWallet: process.env.NANOCRAWL_SELLER_WALLET!,
  redisUrl: process.env.REDIS_URL,
  pricing: { '/products/': 0.002, '/products': 0.001 },
  freeRoutes: ['/'],
  volumeTiers: [
    { after: 10, discount: 0.20 },
    { after: 25, discount: 0.40 },
  ],
})

export const config = {
  matcher: ['/((?!_next|favicon).*)'],
}
