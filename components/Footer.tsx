import React from 'react';
import { TwitterIcon, InstagramIcon, DiscordIcon } from './icons';

const Footer: React.FC = () => {
  return (
    <footer className="mt-24 border-t border-white/10 backdrop-blur-lg bg-black/20 text-gray-300">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">B&S.</h3>
            <p className="text-sm max-w-xs">The Future of Shopping, Delivered Today. Experience an immersive journey into next-gen fashion.</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Returns</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-blue-400 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Press</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-blue-400 transition-colors"><TwitterIcon /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><InstagramIcon /></a>
              <a href="#" className="hover:text-blue-400 transition-colors"><DiscordIcon /></a>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} B&S. All rights reserved.</p>
           <form className="flex mt-4 sm:mt-0">
              <input type="email" placeholder="Join our newsletter..." className="bg-white/10 border border-white/20 rounded-l-md px-3 py-2 text-sm w-full focus:outline-none focus:ring-2 focus:ring-blue-400" />
              <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-r-md transition-colors">
                &rarr;
              </button>
            </form>
        </div>
      </div>
    </footer>
  );
};

export default Footer;