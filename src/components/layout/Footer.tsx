import Link from 'next/link'
import Container from '../ui/Container'

const footerLinks = {
  Shop: ['All Products', 'New Arrivals', 'Outerwear', 'Tops', 'Bottoms', 'Denim', 'Accessories'],
  Company: ['About', 'Lookbook', 'Journal', 'Careers', 'Stockists'],
  Support: ['Size Guide', 'Shipping', 'Returns', 'Contact', 'FAQ'],
}

export default function Footer() {
  return (
    <footer className="bg-brand-black border-t border-white/5">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-white/70 font-black text-lg md:text-xl tracking-[0.15em] uppercase inline-block mb-4" style={{ fontFamily: 'var(--font-display), Georgia, serif' }}>
              UNDRGROUND
            </Link>
            <p className="text-white/20 text-xs leading-relaxed font-light max-w-[200px]">
              Luxury streetwear for the uncompromising. Est. 2020.
            </p>
          </div>

          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-white/40 text-[10px] tracking-[0.3em] uppercase mb-4 font-light">{heading}</h4>
              <ul className="space-y-2.5">
                {links.map(link => (
                  <li key={link}>
                    <Link
                      href={link === 'All Products' ? '/shop' : `/shop?category=${link.toLowerCase()}`}
                      className="text-white/25 hover:text-white/60 text-xs tracking-wider transition-colors duration-300 font-light"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/15 text-[10px] tracking-[0.2em] font-light">&copy; 2026 UNDRGROUND. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['Instagram', 'Twitter', 'Pinterest'].map(s => (
              <a key={s} href="#" className="text-white/20 hover:text-white/50 text-[10px] tracking-[0.3em] uppercase transition-colors font-light">{s}</a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  )
}
