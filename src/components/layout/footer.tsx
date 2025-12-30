import { Facebook, Instagram, Twitter } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-card text-foreground py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
          <div className="mb-4 md:mb-0">
            <h3 className="text-2xl font-headline font-bold text-primary">CAFE PETER</h3>
            <p className="text-sm text-muted-foreground">Hinjewadi, Pune</p>
          </div>
          <div className="flex space-x-4 mb-4 md:mb-0">
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300"><Instagram size={24} /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300"><Facebook size={24} /></Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors duration-300"><Twitter size={24} /></Link>
          </div>
          <div className="text-sm text-muted-foreground">
            <p>&copy; {new Date().getFullYear()} CAFE PETER. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
