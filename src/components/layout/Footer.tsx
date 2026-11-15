import { Link } from 'react-router-dom';
import { Mail, Phone, ArrowLeft } from 'lucide-react';
import heroMark from '../../assets/logo-mark.png';

// Custom Instagram icon (lucide-react removed brand icons in recent versions)
const InstagramIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

// Custom TikTok icon
const TikTokIcon = ({ size = 18 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5.8 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-dark-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Brand */}
          <div className="text-center md:text-right">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <img src={heroMark} alt="أديم" className="w-12 h-12" />
              <span className="text-3xl font-black text-brand-600">أديم</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs mx-auto md:mx-0">
              منصة متكاملة تجمع بين أطباء الجلدية والمساعد الذكي لتمنحك تجربة دقيقة، سريعة، وآمنة.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center md:text-right">
            <h4 className="font-bold text-lg mb-4">روابط سريعة</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/booking" className="text-white/60 hover:text-brand-500 transition-colors inline-flex items-center gap-2">
                  <ArrowLeft size={16} /> احجز موعد
                </Link>
              </li>
              <li>
                <Link to="/ai-chat" className="text-white/60 hover:text-brand-500 transition-colors inline-flex items-center gap-2">
                  <ArrowLeft size={16} /> المساعد الذكي
                </Link>
              </li>
              <li>
                <Link to="/register" className="text-white/60 hover:text-brand-500 transition-colors inline-flex items-center gap-2">
                  <ArrowLeft size={16} /> إنشاء حساب
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact + Social */}
          <div className="text-center md:text-right">
            <h4 className="font-bold text-lg mb-4">طرق التواصل</h4>
            <ul className="space-y-3">
              <li>
                <a href="mailto:Info@adeemcare.com" className="text-white/60 hover:text-brand-500 transition-colors inline-flex items-center gap-2">
                  <Mail size={16} /> Info@adeemcare.com
                </a>
              </li>
              <li>
                <a href="tel:+966536010391" dir="ltr" className="text-white/60 hover:text-brand-500 transition-colors inline-flex items-center gap-2">
                  <Phone size={16} /> +966 53 601 0391
                </a>
              </li>
            </ul>

            {/* Social icons */}
            <div className="flex items-center justify-center md:justify-start gap-3 mt-5">
              <a
                href="https://instagram.com/Adeemcare"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-brand-600 hover:border-brand-600 hover:scale-105 flex items-center justify-center transition-all"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href="https://www.tiktok.com/@Adeem.care"
                target="_blank"
                rel="noreferrer"
                aria-label="TikTok"
                className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:bg-brand-600 hover:border-brand-600 hover:scale-105 flex items-center justify-center transition-all"
              >
                <TikTokIcon size={18} />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 text-center text-sm text-white/40">
          © {new Date().getFullYear()} أديم — جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
}