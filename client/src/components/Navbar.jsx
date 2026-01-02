import { Link } from 'react-router-dom';
import { Truck, Menu, X } from 'lucide-react';
import { useState } from 'react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-primary/90 backdrop-blur-sm fixed w-full z-50 shadow-md border-b border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <Truck className="h-8 w-8 text-accent" />
                        <span className="text-2xl font-display font-bold text-white">Logi<span className="text-accent">Tech</span></span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-slate-light hover:text-accent transition-colors">Home</Link>
                        <a href="/#features" className="text-slate-light hover:text-accent transition-colors">Features</a>
                        <a href="/#how-it-works" className="text-slate-light hover:text-accent transition-colors">How it Works</a>
                        <div className="flex items-center space-x-4 ml-4">
                            <Link to="/login" className="text-accent hover:text-accent-dark font-medium transition-colors">Login</Link>
                            <Link to="/driver-signup" className="btn-primary py-2 px-4 text-sm">Drive with Us</Link>
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-slate-light hover:text-white">
                            {isOpen ? <X className="h-8 w-8" /> : <Menu className="h-8 w-8" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-primary shadow-xl border-t border-white/5">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link to="/" className="block px-3 py-2 text-slate-light hover:text-accent">Home</Link>
                        <a href="/#features" className="block px-3 py-2 text-slate-light hover:text-accent">Features</a>
                        <a href="/#how-it-works" className="block px-3 py-2 text-slate-light hover:text-accent">How it Works</a>
                        <Link to="/login" className="block px-3 py-2 text-accent font-medium">Login</Link>
                        <Link to="/driver-signup" className="block w-full text-center mt-4 btn-primary">Drive with Us</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
