import Link from "next/link";
import Image from "next/image";
import ThemeToggle from "../../components/ThemeToggle";

async function getProduct(id) {
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return res.json();
  } catch (error) {
    console.error('Failed to fetch product:', error);
    return null;
  }
}

export const dynamic = 'force-dynamic';

export async function generateStaticParams() {
  try {
    const res = await fetch("https://dummyjson.com/products?limit=8", {
      next: { revalidate: 3600 },
    });

    if (!res.ok) return [];

    const data = await res.json();

    return data.products.map((product) => ({
      id: product.id.toString(),
    }));
  } catch (error) {
    console.error('Failed to generate static params:', error);
    return [];
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params; 
  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.title} - Products Store`,
    description: product.description,
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Product Not Found
          </h1>
          <Link
            href="/"
            className="text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            ← Back to Products
          </Link>
        </div>
      </div> 
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors">
      <div className="max-w-7xl mx-auto">
        <nav className="flex flex-wrap gap-2 items-center justify-between text-sm mb-8">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="text-blue-600 hover:text-blue-700 font-medium transition-colors dark:text-blue-400"
            >
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-gray-600 dark:text-gray-300 truncate">
              {product.title}
            </span>
          </div>
          <ThemeToggle />
        </nav>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-96 lg:h-full min-h-100 bg-gray-100 dark:bg-gray-700">
              <Image
                src={product.thumbnail}
                alt={product.title}
                fill
                unoptimized
                loading="eager"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>

            <div className="p-8 lg:p-12">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs font-semibold px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  SKU: {product.sku || `PRD-${product.id}`}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {product.title}
              </h1>

              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {product.description}
              </p>

              <div className="flex items-center gap-6 mb-6">
                <div className="flex items-center gap-2">
                  <svg
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                  <span className="text-lg font-semibold text-gray-900 dark:text-white">
                    {product.rating}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    rating
                  </span>
                </div>
                <div className="h-8 w-px bg-gray-200 dark:bg-gray-600"></div>
                <div className="text-sm">
                  <span
                    className={`font-semibold ${
                      product.stock > 10
                        ? "text-green-600 dark:text-green-400"
                        : product.stock > 0
                        ? "text-yellow-600 dark:text-yellow-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {product.stock} in stock
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-baseline gap-4 mb-8 pb-8 border-b border-gray-100 dark:border-gray-700">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  ${product.price}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="text-lg text-gray-500 dark:text-gray-400 line-through">
                    $
                    {(
                      product.price /
                      (1 - product.discountPercentage / 100)
                    ).toFixed(2)}
                  </span>
                )}
                {product.discountPercentage > 0 && (
                  <span className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 text-sm font-semibold px-2.5 py-1 rounded">
                    {product.discountPercentage}% OFF
                  </span>
                )}
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Product Details
                </h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-gray-500 dark:text-gray-400">Brand:</div>
                  <div className="text-gray-900 dark:text-white font-medium">
                    {product.brand}
                  </div>
                  <div className="text-gray-500 dark:text-gray-400">Category:</div>
                  <div className="text-gray-900 dark:text-white capitalize">
                    {product.category}
                  </div>
                  <div className="text-gray-500 dark:text-gray-400">
                    Minimum Order:
                  </div>
                  <div className="text-gray-900 dark:text-white">
                    {product.minimumOrderQuantity || 1} units
                  </div>
                  <div className="text-gray-500 dark:text-gray-400">Weight:</div>
                  <div className="text-gray-900 dark:text-white">{product.weight}g</div>
                </div>
              </div>

              {product.images && product.images.length > 1 && (
                <div className="mt-8 pt-8 border-t border-gray-100 dark:border-gray-700">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                    More Images
                  </h3>
                  <div className="flex gap-3 overflow-x-auto pb-2">
                    {product.images.slice(1).map((img, index) => (
                      <div
                        key={index}
                        className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700"
                      >
                        <Image
                          src={img}
                          alt={`${product.title} - Image ${index + 2}`}
                          fill
                          unoptimized
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-8">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center w-full sm:w-auto px-6 py-3 bg-[#6C2BD5] hover:bg-[#844FD8] text-white font-semibold rounded-lg transition-colors duration-300"
                >
                  ← Back to Products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}