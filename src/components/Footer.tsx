import { Link, useLocation } from "react-router-dom";
import { Instagram, Twitter, Youtube, ShieldCheck } from "lucide-react";
import logoIcon from "@/assets/secretpdf-icon.webp";

export const Footer = () => {
  const { pathname } = useLocation();
  const showPreferredSource = /^(\/$|\/(library|categories|category|product|bundles|about|pricing|blog|shop|privacy|terms|refund-policy)(\/|$))/.test(pathname);
  return (
  <footer className="bg-primary text-primary-foreground mt-24">
    <div className="container py-16">
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <div className="h-11 w-11 rounded-xl bg-background/10 backdrop-blur flex items-center justify-center overflow-hidden">
              <img src={logoIcon} alt="" width={105} height={120} loading="lazy" decoding="async" className="h-9 w-9 object-contain" />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-2xl tracking-tight">
                Secret<span className="text-accent">PDF</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.28em] text-primary-foreground/60">
                Private · Secure · Trusted
              </span>
            </div>
          </div>
          <p className="font-sans text-primary-foreground/70 max-w-md leading-relaxed">
            A private library of expert-authored PDFs. Encrypted delivery, lifetime access, and
            a 30-day money-back guarantee. Built for readers who value clarity and confidentiality.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social"
                className="h-10 w-10 rounded-full border border-primary-foreground/20 hover:bg-accent hover:border-accent transition-colors flex items-center justify-center"
              >
                <Icon className="h-4 w-4" strokeWidth={2} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-sans uppercase text-[11px] font-semibold tracking-[0.2em] mb-4 text-accent">
            Shop
          </h3>
          <ul className="space-y-2.5 font-sans text-sm text-primary-foreground/80">
            <li><Link to="/library" className="hover:text-accent transition-colors">Full Library</Link></li>
            <li><Link to="/categories" className="hover:text-accent transition-colors">Categories</Link></li>
            <li><Link to="/bundles" className="hover:text-accent transition-colors">Bundles</Link></li>
            <li><Link to="/library?sort=new" className="hover:text-accent transition-colors">New Releases</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans uppercase text-[11px] font-semibold tracking-[0.2em] mb-4 text-accent">
            Company
          </h3>
          <ul className="space-y-2.5 font-sans text-sm text-primary-foreground/80">
            <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
            <li><Link to="/blog" className="hover:text-accent transition-colors">Blog</Link></li>
            <li><a href="#" className="hover:text-accent transition-colors">FAQ</a></li>
            <li><Link to="/refund-policy" className="hover:text-accent transition-colors">Refund Policy</Link></li>
            <li><Link to="/privacy" className="hover:text-accent transition-colors">Privacy</Link></li>
            <li><Link to="/terms" className="hover:text-accent transition-colors">Terms</Link></li>
            <li><a href="mailto:support@secretpdf.co" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-primary-foreground/10 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono tracking-wider text-primary-foreground/50">
        <p>© {new Date().getFullYear()} SecretPDF. All rights reserved.</p>
        <p className="flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5 text-accent" strokeWidth={2} />
          Encrypted delivery · Secure checkout
        </p>
      </div>
    </div>
  {showPreferredSource && (<div className="mt-3 pb-3 text-center"><a href="https://www.google.com/preferences/source?q=secretpdf.co" target="_blank" rel="noopener noreferrer" className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" style={{display:"inline-flex",alignItems:"center",gap:7,boxSizing:"border-box",width:180,maxWidth:"100%",minHeight:44,padding:"5px 8px",border:"1px solid #555",borderRadius:7,backgroundColor:"#000",color:"#fff",fontFamily:"Arial, sans-serif",fontSize:11,fontWeight:500,lineHeight:1.22,textDecoration:"none",textAlign:"left"}}><svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 48 48" style={{flexShrink:0,display:"block"}}><path fill="#4285F4" d="M43.61 24.46c0-1.36-.12-2.66-.35-3.92H24v7.42h11.01a9.41 9.41 0 0 1-4.08 6.17v5.14h6.61c3.87-3.57 6.07-8.83 6.07-14.81z"/><path fill="#34A853" d="M24 44c5.51 0 10.13-1.83 13.51-4.95l-6.61-5.14c-1.83 1.23-4.18 1.96-6.9 1.96-5.33 0-9.86-3.6-11.48-8.44H5.69v5.3A20 20 0 0 0 24 44z"/><path fill="#FBBC05" d="M12.52 27.43a12 12 0 0 1 0-6.86v-5.3H5.69a20 20 0 0 0 0 17.46l6.83-5.3z"/><path fill="#EA4335" d="M24 12.13c3 0 5.69 1.03 7.81 3.05l5.86-5.86C34.12 6.01 29.5 4 24 4A20 20 0 0 0 5.69 15.27l6.83 5.3C14.14 15.73 18.67 12.13 24 12.13z"/></svg><span style={{minWidth:0,overflowWrap:"anywhere"}}>Add as a preferred<br/>source on Google</span></a></div>)}
</footer>
  );
};
