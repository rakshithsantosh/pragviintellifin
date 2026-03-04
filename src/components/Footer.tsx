import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-secondary text-white py-16 px-6 md:px-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <Link href="/" className="font-manrope font-bold text-2xl tracking-tight mb-4 flex items-center gap-2">
                        <div className="w-8 h-8 rounded bg-primary text-white flex items-center justify-center font-bold text-lg">P</div>
                        <span>Pragvi<br />IntelliFin</span>
                    </Link>
                    <p className="text-white/60 text-sm leading-relaxed max-w-xs mt-4">
                        Creating Value. Ensuring Compliance. Strategic financial and compliance advisory for modern businesses.
                    </p>
                </div>

                <div>
                    <h4 className="font-manrope font-semibold text-lg mb-4 text-white">Company</h4>
                    <ul className="space-y-3">
                        <li><Link href="#about" className="text-white/60 hover:text-white transition-colors text-sm">About Us</Link></li>
                        <li><Link href="#services" className="text-white/60 hover:text-white transition-colors text-sm">Services</Link></li>
                        <li><Link href="#contact" className="text-white/60 hover:text-white transition-colors text-sm">Contact</Link></li>
                        <li><Link href="#insights" className="text-white/60 hover:text-white transition-colors text-sm">Insights</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-manrope font-semibold text-lg mb-4 text-white">Services</h4>
                    <ul className="space-y-3">
                        <li><Link href="#services" className="text-white/60 hover:text-white transition-colors text-sm">Audit & Assurance</Link></li>
                        <li><Link href="#services" className="text-white/60 hover:text-white transition-colors text-sm">Taxation</Link></li>
                        <li><Link href="#services" className="text-white/60 hover:text-white transition-colors text-sm">GST</Link></li>
                        <li><Link href="#services" className="text-white/60 hover:text-white transition-colors text-sm">Accounting</Link></li>
                        <li><Link href="#services" className="text-white/60 hover:text-white transition-colors text-sm">Startup Advisory</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-manrope font-semibold text-lg mb-4 text-white">Contact</h4>
                    <ul className="space-y-3 text-sm text-white/60">
                        <li>hello@pragvic.com</li>
                        <li>+91 (123) 456-7890</li>
                        <li className="pt-4">
                            123 Financial District,<br />
                            Mumbai, India 400001
                        </li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
                <p>© {new Date().getFullYear()} Pragvi IntelliFin. All rights reserved.</p>
                <div className="flex gap-4 mt-4 md:mt-0">
                    <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
}
