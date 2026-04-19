export default function Boundaries() {
  return (
    <section className="dark-section px-6 py-40">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12">
        <h2 className="text-[10vw] leading-[0.85] font-black uppercase tracking-tighter">
          Push The <br /> Boundaries <br />
          <span className="text-[#a3ff12]">Of What's <br /> Possible</span>
        </h2>

        <div className="flex flex-col space-y-12 max-w-sm mt-8 md:mt-0 font-mono text-[10px] uppercase text-[#a3ff12] tracking-widest">
          <p className="flex items-start gap-2">
            <span className="block w-2 h-2 bg-[#a3ff12] mt-1 shrink-0"></span>
            Ready to experience the future of digital commerce?
          </p>
          <p className="flex items-start gap-2">
            <span className="block w-2 h-2 bg-[#a3ff12] mt-1 shrink-0"></span>
            Transform the way you interact with the spatial world.
          </p>
          
          <button className="border border-[#a3ff12] text-[#a3ff12] hover:bg-[#a3ff12] hover:text-black transition-colors px-6 py-4 w-fit flex items-center gap-4">
            Discover E-Com_OS &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}