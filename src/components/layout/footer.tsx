import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-[#8B0000] text-gold-100 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-2xl font-headline font-bold text-accent">CAFE PETER</h3>
            <p className="text-sm text-yellow-200">Hinjewadi, Pune</p>
          </div>
          <div className="flex space-x-4 mb-4 md:mb-0">
            <Link href="#" className="text-yellow-200 hover:text-accent transition-colors duration-300"><Instagram size={24} /></Link>
            <Link href="#" className="text-yellow-200 hover:text-accent transition-colors duration-300"><Facebook size={24} /></Link>
            <Link href="#" className="text-yellow-200 hover:text-accent transition-colors duration-300"><Twitter size={24} /></Link>
          </div>
          <div className="text-sm text-yellow-200">
            <p>&copy; {new Date().getFullYear()} CAFE PETER. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
