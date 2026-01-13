import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { getFeaturedProducts } from '@/data/products';

export default function Home() {
  const featuredProducts = getFeaturedProducts(4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-4 pb-20 md:pt-10 md:pb-32">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-white to-white dark:from-indigo-950/30 dark:via-black dark:to-black"></div>
        
        <div className="container-custom relative z-10">
          <div className="max-w-4xl mx-auto text-center pt-8">
            <h1 className="animate-fade-in mb-6 text-3xl md:text-5xl font-extrabold tracking-tight text-foreground leading-tight">
              O Futuro da Tecnologia<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400">
                Ao Seu Alcance
              </span>
            </h1>
            <p className="text-lg md:text-xl text-muted/80 mb-8 max-w-2xl mx-auto font-light leading-relaxed animate-fade-in delay-100">
              Uma seleção exclusiva de produtos premium para elevar seu lifestyle e produtividade ao próximo nível.
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center animate-fade-in delay-200">
              <Link href="/produtos" className="btn btn-primary px-8 py-4 text-lg shadow-xl shadow-indigo-500/20 hover:shadow-indigo-500/40">
                Ver Coleção
              </Link>
              <a href="#sobre" className="text-muted hover:text-foreground font-medium px-6 py-4 transition-colors">
                Como Funciona
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 md:py-32 bg-white dark:bg-black">
        <div className="container-custom">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">Destaques da Semana</h2>
              <p className="text-lg text-muted">
                Os itens mais desejados e bem avaliados por nossa comunidade.
              </p>
            </div>
            <Link href="/produtos" className="group flex items-center gap-2 text-primary font-medium hover:text-primary-dark transition-colors">
              Ver tudo
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-x-10 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="sobre" className="py-32 bg-surface mt-10 md:mt-20">
        <div className="container-custom">
          <div className="text-center mb-20">
            <h2 className="mb-6 text-4xl md:text-5xl">Por Que Escolher a TechShop?</h2>
            <p className="text-xl text-muted max-w-3xl mx-auto leading-relaxed">
              Compromisso com qualidade, inovação e satisfação do cliente
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="card text-center hover-lift p-8">
              <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-indigo-500/20">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Entrega Rápida</h3>
              <p className="text-muted text-lg leading-relaxed">
                Receba seus produtos em até 48 horas. Entregas expressas para todo o Brasil.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="card text-center hover-lift p-8">
              <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-indigo-500/20">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Produtos de Qualidade</h3>
              <p className="text-muted text-lg leading-relaxed">
                Apenas produtos originais e testados. Garantia de qualidade em cada compra.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="card text-center hover-lift p-8">
              <div className="w-20 h-20 gradient-primary rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-lg shadow-indigo-500/20">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Suporte 24/7</h3>
              <p className="text-muted text-lg leading-relaxed">
                Nossa equipe está sempre disponível para ajudar você no que precisar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-32">
        <div className="container-custom">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 text-white p-12 md:p-20 text-center shadow-2xl">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/90 to-indigo-600/90 -z-10"></div>
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 -z-10"></div>
            
            <h2 className="text-white mb-6 text-3xl md:text-5xl font-bold tracking-tight">Fique Por Dentro das Novidades</h2>
            <p className="text-xl md:text-2xl mb-12 text-white/90 max-w-2xl mx-auto font-light">
              Receba em primeira mão lançamentos, promoções exclusivas e dicas tecnológicas.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Seu melhor e-mail"
                className="flex-1 px-6 py-3 rounded-full text-foreground focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button type="submit" className="btn bg-white text-primary hover:bg-gray-100">
                Inscrever-se
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
