function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-slate-100 to-slate-200 dark:from-[#0A1F2E] dark:to-[#061520] border-t border-slate-200 dark:border-[#1E3A4A] pt-12 pb-6 mt-16 transition-colors duration-300">
      <div className="max-w-[1280px] mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-12 mb-8">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold bg-gradient-to-r from-[#0D9488] to-[#14B8A6] dark:from-[#2DD4BF] dark:to-[#5EEAD4] bg-clip-text text-transparent">
              Portfolio.
            </h3>
            <p className="text-slate-600 dark:text-[#94A3B8] leading-relaxed max-w-[250px]">
              Creating amazing digital experiences one project at a time.
            </p>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4 bg-gradient-to-r from-[#0D9488] to-[#14B8A6] dark:from-[#2DD4BF] dark:to-[#5EEAD4] bg-clip-text text-transparent">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-slate-600 dark:text-[#94A3B8] hover:text-transparent hover:bg-gradient-to-r hover:from-[#0D9488] hover:to-[#14B8A6] dark:hover:from-[#2DD4BF] dark:hover:to-[#5EEAD4] hover:bg-clip-text transition-all duration-300"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-semibold mb-4 bg-gradient-to-r from-[#0D9488] to-[#14B8A6] dark:from-[#2DD4BF] dark:to-[#5EEAD4] bg-clip-text text-transparent">
              Connect
            </h4>
            <div className="flex flex-col gap-2">
              {[
                { name: 'Instagram', href: 'https://instagram.com' },
                { name: 'GitHub', href: 'https://github.com' },
                { name: 'LinkedIn', href: 'https://linkedin.com' },
                { name: 'Twitter', href: 'https://twitter.com' },
                { name: 'Telegram', href: 'https://t.me/tomm_son' }
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-600 dark:text-[#94A3B8] hover:text-transparent hover:bg-gradient-to-r hover:from-[#0D9488] hover:to-[#14B8A6] dark:hover:from-[#2DD4BF] dark:hover:to-[#5EEAD4] hover:bg-clip-text transition-all duration-300"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-[#1E3A4A] text-center">
          <p className="text-slate-500 dark:text-[#64748B] text-sm">
            &copy; {currentYear} QualiCode. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;