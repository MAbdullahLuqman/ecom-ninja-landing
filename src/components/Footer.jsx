export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        <div className="col-span-1 md:col-span-1 space-y-4">
          <div className="flex items-center gap-3 mb-6">
             <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#0B1120] text-sm font-black">EN</div>
             <span className="text-lg font-extrabold text-white">E-Commerce Ninja</span>
          </div>
          <p className="text-slate-400 text-sm">
            Empowering individuals to build sustainable secondary income streams through expert e-commerce strategies.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Important Links</h4>
          <div className="flex flex-col space-y-3 text-sm text-slate-400">
            <a href="#" className="hover:text-white transition">Earnings Disclaimer</a>
            <a href="#" className="hover:text-white transition">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact Us</h4>
          <div className="flex flex-col space-y-3 text-sm text-slate-400">
            <p>Phone Number: <br/><span className="text-white">+447542870941</span></p>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Company Info</h4>
          <div className="flex flex-col space-y-3 text-sm text-slate-400">
            <p>Company Number: 13672137</p>
            <p>Shopping Solutions PVT Ltd</p>
            <p>Office #150, 22 Rickman Drive</p>
            <p>Birmingham, BA15 2AL</p>
          </div>
        </div>

      </div>
      
      <div className="border-t border-white/5 py-6 mt-6">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
           <p>© {new Date().getFullYear()} E-Commerce Ninja. All Rights Reserved.</p>
           <p className="mt-2 md:mt-0 uppercase tracking-widest">Designed by Klar AI</p>
        </div>
      </div>
    </footer>
  );
}