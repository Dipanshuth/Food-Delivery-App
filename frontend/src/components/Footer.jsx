export default function Footer() {
  return (
    <footer className="bg-primary-dark text-white pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <span className="font-bold text-2xl tracking-wider">DeliDrop</span>
            <p className="mt-4 text-sm text-green-100">
              Satisfy your hunger the delicious way. Prepared daily and delivered straight to your door.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-green-100">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Menu & Flavors</a></li>
              <li><a href="#" className="hover:text-white">Offers</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-green-100">
              <li><a href="#" className="hover:text-white">Contact Us</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg mb-4">Stay in the Loop</h3>
            <div className="flex">
              <input type="email" placeholder="Enter your email" className="px-4 py-2 rounded-l-md w-full text-black" />
              <button className="bg-secondary px-4 py-2 rounded-r-md text-white font-medium hover:bg-yellow-600 transition-colors">Subscribe</button>
            </div>
          </div>
        </div>
        <div className="border-t border-green-800 mt-8 pt-8 text-center text-sm text-green-100">
          &copy; 2026 DeliDrop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
