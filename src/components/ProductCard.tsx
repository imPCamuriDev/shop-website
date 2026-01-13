import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const isInStock = product.stock > 0;
  const formattedPrice = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(product.price);

  return (
    <Link href={`/produtos/${product.id}`}>
      <div className="card hover-lift group cursor-pointer h-full flex flex-col bg-white dark:bg-zinc-900 border-zinc-100 dark:border-zinc-800">
        {/* Product Image */}
        <div className="relative aspect-square rounded-2xl overflow-hidden mb-5 bg-zinc-100 dark:bg-zinc-800 group-hover:bg-zinc-50 transition-colors">
          <div className="w-full h-full flex items-center justify-center p-8">
            {/* Placeholder styled as a modern icon container */}
            <div className="w-full h-full flex items-center justify-center text-zinc-300 dark:text-zinc-600 group-hover:scale-105 transition-transform duration-500">
              <svg className="w-1/2 h-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
          </div>
          
          {/* Stock Badge */}
          <div className="absolute top-4 right-4">
            {isInStock ? (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400">
                Em Estoque
              </span>
            ) : (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                Esgotado
              </span>
            )}
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="backdrop-blur-md bg-white/70 dark:bg-black/50 px-3 py-1 rounded-full text-xs font-medium text-zinc-800 dark:text-zinc-200 shadow-sm border border-white/20">
              {product.category}
            </span>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1 flex flex-col px-1">
          <h3 className="font-heading font-bold text-lg leading-tight mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
          
          <p className="text-muted text-sm mb-4 line-clamp-2 leading-relaxed h-[2.5rem]">
            {product.description}
          </p>

          <div className="mt-auto pt-4 border-t border-border/50 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs text-muted mb-0.5">Preço</span>
              <span className="text-xl font-bold font-heading text-foreground">
                {formattedPrice}
              </span>
            </div>
            
            <button className="h-10 w-10 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-600 dark:text-zinc-300 group-hover:bg-primary group-hover:text-white transition-all duration-300 shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
