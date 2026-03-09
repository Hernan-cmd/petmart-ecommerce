import Link from "next/link";
import { Dog, Facebook, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-brand-500 mb-4">
              <Dog className="h-6 w-6" />
              <span className="font-bold text-xl tracking-tight">Petmart</span>
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
              Connecting loving families with perfect pets from trusted shelters and certified breeders globally.
            </p>
            <div className="flex gap-4">
               <a href="#" className="text-slate-400 hover:text-brand-500"><Facebook className="h-5 w-5" /></a>
               <a href="#" className="text-slate-400 hover:text-brand-500"><Twitter className="h-5 w-5" /></a>
               <a href="#" className="text-slate-400 hover:text-brand-500"><Instagram className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Adopt</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><Link href="/dogs" className="hover:text-brand-500 transition-colors">Dogs & Puppies</Link></li>
              <li><Link href="/cats" className="hover:text-brand-500 transition-colors">Cats & Kittens</Link></li>
              <li><Link href="/birds" className="hover:text-brand-500 transition-colors">Birds</Link></li>
              <li><Link href="/exotics" className="hover:text-brand-500 transition-colors">Exotic Pets</Link></li>
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Resources</h3>
            <ul className="space-y-3 text-sm text-slate-500 dark:text-slate-400">
              <li><Link href="#" className="hover:text-brand-500 transition-colors">Pet Care Guides</Link></li>
              <li><Link href="#" className="hover:text-brand-500 transition-colors">Find a Vet</Link></li>
              <li><Link href="#" className="hover:text-brand-500 transition-colors">Adoption Process</Link></li>
              <li><Link href="#" className="hover:text-brand-500 transition-colors">FAQ</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-4">Stay Updated</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex gap-2">
              <div className="relative flex-1">
                 <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                 <input 
                   type="email" 
                   placeholder="Your email" 
                   className="w-full bg-white dark:bg-slate-950 border rounded-lg py-2 pl-9 pr-4 text-sm focus:ring-2 focus:ring-brand-500 outline-none"
                 />
              </div>
              <button className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                 Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500">
          <p>© {new Date().getFullYear()} Petmart Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
