import img1 from "../img/Group 6356097.png"
export default function Hero() {
  const links = ["Home", "About", "Features", "Contact"];
  const stats = [
    ["7", "Year Experience"],
    ["2", "Opened in the country"],
    ["10k+", "Furniture sold"],
    ["260+", "Variant Furniture"],
  ];

  return (
    <section className="relative min-h-[680px] overflow-hidden lg:min-h-[820px]">
      <img
        src={img1}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-black/45" />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="group py-6">
          <div className="flex cursor-pointer list-none items-center justify-between">
            <span className="text-2xl font-extrabold text-white">FurniShop</span>
            <span className="text-2xl text-white md:hidden">☰</span>
            <nav className="hidden gap-10 md:flex">
              {links.map((l) => (
                <a key={l} href="#" className="text-sm text-white/80 hover:text-white">
                  {l}
                </a>
              ))}
            </nav>
          </div>

          <nav className="mt-4 flex flex-col gap-3 rounded-xl bg-black/60 p-5 md:hidden  hidden sm:block">
            {links.map((l) => (
              <a key={l} href="#" className="text-sm text-white/85">
                {l}
              </a>
            ))}
          </nav>
        </div>

        <div className="mx-auto max-w-3xl pb-44 pt-16 text-center sm:pt-24">
          <h1 className="text-3xl font-extrabold text-white sm:text-5xl lg:text-6xl">
            Creative Home Simpify Your Furniture
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-sm text-white/80 sm:text-base">
            Do i have consent to record this meeting gain locaion, root-and-branch, review, nor game
            plan who's the goto
          </p>
          <button className="mt-8 rounded-lg bg-white/20 px-8 py-3 text-sm font-semibold text-white hover:bg-white/30">
            Shop Now
          </button>
        </div>

        <div className=" absolute inset-x-6 bottom-8 mx-auto grid max-w-5xl grid-cols-2 gap-6 rounded-2xl bg-teal-800 px-6 py-8 text-center text-white sm:grid-cols-4  sm:mt-60">
          {stats.map(([v, l]) => (
            <div key={v} >
              <div className="text-3xl font-bold sm:text-4xl">{v}</div>
              <div className="mt-1 text-sm text-white/85">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
