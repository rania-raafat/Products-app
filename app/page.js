import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "./components/ThemeToggle";

async function getProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=8", {
      next: { revalidate: 3600 },
    });
    
    if (!res.ok) {
      throw new Error(`Failed to fetch products: ${res.status}`);
    }
    
    return res.json();
  } catch (error) {
    console.error('Failed to fetch products:', error);
    return null;
  }
}

export default async function Home() {
  const data = await getProducts();

  if (!data || !data.products) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Our Products</h1>
              <p className="text-gray-600 dark:text-gray-300 text-lg">Discover our amazing collection of products</p>
            </div>
            <ThemeToggle />
          </div>
          <div className="text-center py-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg">Unable to load products. Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">Our Products</h1>
            <p className="text-gray-600 dark:text-gray-300 text-lg">Discover our amazing collection of products</p>
          </div>
          <ThemeToggle />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {data.products.map((product) => (
            <Link href={`/products/${product.id}`} key={product.id} className="group">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 dark:border-gray-700">
                <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-700">
                  <Image 
                    src={product.thumbnail} 
                    alt={product.title}
                    fill
                    unoptimized
                    loading="eager"
                    className="object-cover group-hover:scale-105 transition-transform duration-400"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm text-gray-800 dark:text-gray-200 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h2 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-[#6C2BD5] transition-colors" style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {product.title}
                  </h2>
                  <p className="text-gray-500 dark:text-gray-400 text-sm mb-3" style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-1">
                      <svg className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                      <span className="text-sm text-gray-600 dark:text-gray-300 font-medium">{product.rating}</span>
                    </div>
                    <span className="text-xs text-gray-400 dark:text-gray-500">{product.stock} in stock</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-700">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">${product.price}</span>
                      <button className="bg-linear-to-r from-[#f192c6] to-[#6C2BD5] hover:from-[#6C2BD5] hover:to-[#f192c6] text-white text-sm font-medium px-4 py-2 rounded-2xl transition-colors duration-500 cursor-pointer">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

