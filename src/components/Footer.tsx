import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-white mt-auto pt-24 pb-12 border-t border-zinc-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-20">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
              </div>
              <span className="text-2xl font-bold font-heading tracking-tight">TechShop</span>
            </Link>
            <p className="text-zinc-400 text-base leading-relaxed max-w-sm">
              Sua loja online de tecnologia e acessórios premium. Qualidade inigualável e inovação em cada produto selecionado.
            </p>
            <div className="flex gap-4 pt-2">
              <SocialLink icon="facebook" />
              <SocialLink icon="twitter" />
              <SocialLink icon="instagram" />
            </div>
          </div>

          {/* Products Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 text-white">Produtos</h3>
            <ul className="space-y-4">
              <FooterLink href="/produtos">Todos os Produtos</FooterLink>
              <FooterLink href="/produtos?categoria=eletronicos">Eletrônicos</FooterLink>
              <FooterLink href="/produtos?categoria=acessorios">Acessórios</FooterLink>
              <FooterLink href="/produtos?categoria=lifestyle">Casa & Lifestyle</FooterLink>
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 text-white">Empresa</h3>
            <ul className="space-y-4">
              <FooterLink href="/#sobre">Sobre Nós</FooterLink>
              <FooterLink href="/#contato">Contato</FooterLink>
              <FooterLink href="#">Trabalhe Conosco</FooterLink>
              <FooterLink href="#">Blog</FooterLink>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-6 text-white">Suporte</h3>
            <ul className="space-y-4">
              <FooterLink href="#">Central de Ajuda</FooterLink>
              <FooterLink href="#">Política de Privacidade</FooterLink>
              <FooterLink href="#">Termos de Uso</FooterLink>
              <FooterLink href="#">Trocas e Devoluções</FooterLink>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-zinc-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-500 text-sm font-medium">
            © 2026 TechShop. Todos os direitos reservados.
          </p>
          <div className="flex gap-6 opacity-50 grayscale hover:grayscale-0 transition-all duration-300">
             {/* Payment Icons Placeholder - using simple divs for now */}
             <div className="h-6 w-10 bg-zinc-800 rounded"></div>
             <div className="h-6 w-10 bg-zinc-800 rounded"></div>
             <div className="h-6 w-10 bg-zinc-800 rounded"></div>
             <div className="h-6 w-10 bg-zinc-800 rounded"></div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ icon }: { icon: string }) {
  // SVG paths for social icons
  const iconPaths: Record<string, string> = {
    facebook: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    twitter: "M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84",
    instagram: "M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162-6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"
  };

  return (
    <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 hover:bg-violet-600 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
      <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d={iconPaths[icon]} />
      </svg>
    </a>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-zinc-400 hover:text-white transition-colors text-base font-medium">
        {children}
      </Link>
    </li>
  );
}
