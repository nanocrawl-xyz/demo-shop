import Link from "next/link";
import products from "../data/products.json";

export default function Home() {
  const featured = [...products].sort((a, b) => b.rating - a.rating).slice(0, 6);

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-5xl font-bold tracking-tight mb-4">
          Your products, your revenue —{" "}
          <span className="text-emerald-400">even from AI</span>
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-6">
          Every time an AI checks your prices, you earn. AI shopping agents
          crawl product pages constantly — now they pay for it.
        </p>
        <p className="text-gray-500 max-w-xl mx-auto mb-8">
          Perplexity Shopping, ChatGPT browsing, and dozens of AI comparison
          engines scrape e-commerce sites daily. ShopCrawl turns that traffic
          into revenue with micropayments per page.
        </p>
        <Link
          href="/products"
          className="inline-block px-6 py-3 bg-emerald-500 text-white font-semibold rounded-lg hover:bg-emerald-400 transition-colors"
        >
          Browse Products
        </Link>
      </div>

      <div className="mb-12">
        <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-4">
          Top Rated Products
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {featured.map((p) => (
            <Link
              key={p.id}
              href={`/products/${p.id}`}
              className="bg-gray-900 border border-gray-800 rounded-lg overflow-hidden hover:border-gray-600 transition-colors"
            >
              <img src={p.image} alt={p.name} className="w-full h-40 object-cover" />
              <div className="p-3">
                <div className="font-medium text-sm truncate">{p.name}</div>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-emerald-400 font-bold">${p.price.toFixed(2)}</span>
                  <span className="text-xs text-yellow-400">{"★".repeat(Math.round(p.rating))} {p.rating}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-3">Pricing for AI Agents</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex flex-col gap-1">
            <span className="text-gray-400">Product listing</span>
            <span className="font-mono text-emerald-400">$0.001</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-gray-400">Product detail</span>
            <span className="font-mono text-emerald-400">$0.002</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-gray-400">After 10 pages</span>
            <span className="font-mono text-green-400">20% off</span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-gray-400">After 25 pages</span>
            <span className="font-mono text-green-400">40% off</span>
          </div>
        </div>
      </div>
    </div>
  );
}
