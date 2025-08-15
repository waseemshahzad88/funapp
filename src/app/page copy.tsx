import bgImage from "../assets/images/bg-img.png";
import bgImage2 from "../assets/images/main-bg.png";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed bg-[#0F021B] p-20"
      // style={{
      //   backgroundImage: `url(${bgImage2.src})`,
      // }}
    >
      {/* Main Border Container */}
      <div className="rounded-3xl bg-[#1D1129] backdrop-blur-sm px-6">
        {/* Hero Section with Title and Subtitle */}
        <section className="py-20 px-6">
          <div className="container mx-auto text-center">
            <div className="mx-auto">
              <h1 className="text-[47px] font-black text-white mb-6 leading-tight font-['Playfair_Display']">
                OWN A PIECE OF <span className="text-gold">MASTERY</span>
              </h1>
              <p className="text-[22px] text-white/90 leading-relaxed font-normal max-w-4xl mx-auto font-['Inter']">
                Democratizing art investment through secure blockchain
                fractional ownership
              </p>
            </div>
          </div>
        </section>

        {/* Artwork Section with Overlay Button */}
        <section className="py-5 px-6">
          <div className="container mx-auto">
            <div className="relative mx-auto">
              <div className="relative w-full h-[422px] overflow-hidden">
                {/* Background Image */}
                <div
                  className="w-full h-full bg-cover bg-center bg-no-repeat resize-contain"
                  style={{
                    backgroundImage: `url(${bgImage.src})`,
                  }}
                >
                  {/* Overlay Button - Above Checkerboard */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 rounded-[60px] overflow-hidden shadow-2xl shadow-yellow-400">
                    <div className="bg-gradient-to-r from-gold via-gold-light to-yellow-400 w-[427px] h-[76px] flex flex-col items-center justify-center">
                      <div className="text-center">
                        <div className="text-black font-black text-[34px] mb-1 font-['Playfair_Display'] font-bold">
                          5$ Share{" "}
                          <span className="underline decoration-2 underline-offset-8">
                            Price
                          </span>
                        </div>
                        <div className="text-black/90 text-base font-semibold font-['Playfair_Display'] text-right">
                          70% Sold
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Investment Details Section */}
        <section className="py-16 px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Pie Chart and Financial Metrics */}
            <div className="bg-[#181029] p-4 rounded-2xl w-full h-full flex flex-col items-center justify-between border border-gold/30">
              {/* Pie Chart */}
              <div className="relative w-[384px] h-[384px] mb-4">
                <div className="w-full h-full rounded-full border-[6px] border-gold bg-[#020E27] flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-gold text-6xl font-bold">40%</div>
                    <div className="text-white text-xl">Available</div>
                  </div>
                </div>
                {/* Yellow Slice Overlay */}
                {/* <div className="absolute inset-0 w-full h-full rounded-full">
                  <div
                    className="w-full h-full bg-gold rounded-full"
                    style={{
                      clipPath:
                        "polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 50% 100%)",
                    }}
                  ></div>
                </div> */}
              </div>

              {/* Financial Metrics - At Bottom */}
              <div className="text-center w-full">
                <div className="flex justify-between items-center w-full px-4">
                  <span className="text-white/80 text-base">Share Price</span>
                  <span className="text-lg text-gold font-semibold">
                    $8,500
                  </span>
                </div>
                <div className="flex justify-between items-center w-full px-4">
                  <span className="text-white/80 text-base">
                    12-Month Return
                  </span>
                  <span className="text-lg text-cyan-400 font-semibold">
                    +12.5%
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column - Featured Investment Details */}
            <div className="space-y-6">
              {/* Title */}
              <h3 className="text-white text-3xl font-bold font-['Playfair_Display']">
                Featured Investment:{" "}
                <span className="text-gold">Al-Andalus Dreams</span>
              </h3>

              {/* Description */}
              <p className="text-white/90 text-lg leading-relaxed">
                Invest in blue-chip art with complete transparency. Each
                fraction represents verified ownership backed by blockchain
                certificates, AI authentication, and IoT monitoring sensors.
              </p>

              {/* Key Features */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-teal-400 rounded-full"></div>
                  <span className="text-white/90">AI Fraud Detection</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <span className="text-white/90">IoT Condition Tracking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                  <span className="text-white/90">
                    Smart Contract Royalties
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                  <span className="text-white/90">Real-time Valuation</span>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-purple-medium/30 p-4 rounded-xl text-center border border-gold/30">
                  <div className="text-teal-400 text-2xl mb-2">📈</div>
                  <div className="text-white text-2xl font-bold">12.5%</div>
                  <div className="text-white/70 text-sm">
                    Avg. Annual Return
                  </div>
                </div>
                <div className="bg-purple-medium/30 p-4 rounded-xl text-center border border-gold/30">
                  <div className="text-orange-400 text-2xl mb-2">👥</div>
                  <div className="text-white text-2xl font-bold">127</div>
                  <div className="text-white/70 text-sm">Active Investors</div>
                </div>
              </div>

              {/* Minimum Investment */}
              <div className="bg-purple-medium/30 p-4 rounded-xl border border-gold/30">
                <div className="flex items-center space-x-3">
                  <div className="text-gold text-2xl">💰</div>
                  <div>
                    <div className="text-gold text-xl font-bold">
                      Minimum Investment: $500
                    </div>
                    <div className="text-white/70 text-sm mt-1">
                      Start your art investment journey with as little as $500.
                      Full KYC compliance and investor protection guaranteed.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Button */}
        <section className="py-16 px-6">
          <div className="container mx-auto text-center">
            <button className="bg-gradient-to-r from-gold to-gold-light text-black px-12 rounded-2xl font-black text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-xl w-[644px] h-[60px] rounded-[60px] border-2 border-gold/30">
              Invest in Fractions
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
