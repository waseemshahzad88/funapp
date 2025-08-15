import bgImage from "../assets/images/bg-img.png";
import bgImage2 from "../assets/images/main-bg.png";
import waseemImage from "../assets/images/waseem.jpg";
import Clock from "../components/Clock";
import chartImage from "../assets/images/graph.png";
import peopleImage from "../assets/images/user.png";
import moneyImage from "../assets/images/dollar.png";

export default function Home() {
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed bg-[#0F021B] p-4 sm:p-8 md:p-12 lg:p-20"
      // style={{
      //   backgroundImage: `url(${bgImage2.src})`,
      // }}
    >
      {/* Main Border Container */}
      <div className="rounded-2xl sm:rounded-3xl bg-[#1D1129] backdrop-blur-sm px-3 sm:px-6">
        {/* Hero Section with Title and Subtitle */}
        <section className="py-8 sm:py-12 md:py-16 lg:py-20 px-3 sm:px-6">
          <div className="container mx-auto text-center">
            <div className="mx-auto">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[47px] font-black text-white mb-4 sm:mb-6 leading-tight font-['Playfair_Display']">
                OWN A PIECE OF <span className="text-gold">MASTERY</span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg lg:text-[22px] text-white/90 leading-relaxed font-normal max-w-2xl sm:max-w-3xl lg:max-w-4xl mx-auto font-['Inter']">
                Democratizing art investment through secure blockchain
                fractional ownership
              </p>
            </div>
          </div>
        </section>

        {/* Artwork Section with Overlay Button */}
        <section className="py-3 sm:py-5 px-3 sm:px-6">
          <div className="container mx-auto">
            <div className="relative mx-auto">
              <div className="relative w-full h-[200px] sm:h-[300px] md:h-[350px] lg:h-[422px] overflow-hidden">
                {/* Background Image */}
                <div
                  className="w-full h-full bg-cover bg-center bg-no-repeat resize-contain"
                  style={{
                    backgroundImage: `url(${bgImage.src})`,
                  }}
                >
                  {/* Overlay Button - Above Checkerboard */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 rounded-xl sm:rounded-2xl md:rounded-[60px] overflow-hidden shadow-2xl shadow-yellow-400">
                    <div className="bg-gradient-to-r from-gold via-gold-light to-yellow-400 w-[200px] h-[40px] sm:w-[250px] sm:h-[45px] md:w-[320px] md:h-[55px] lg:w-[400px] lg:h-[65px] xl:w-[427px] xl:h-[76px] flex flex-col items-center justify-center px-2 sm:px-3 md:px-4">
                      <div className="text-center w-full">
                        <div className="text-black font-black text-sm sm:text-base md:text-lg lg:text-xl xl:text-[34px] mb-0.5 sm:mb-1 font-['Playfair_Display'] font-bold leading-tight">
                          5$ Share{" "}
                          <span className="underline decoration-1 sm:decoration-2 underline-offset-2 sm:underline-offset-4 md:underline-offset-6 lg:underline-offset-8">
                            Price
                          </span>
                        </div>
                        <div className="text-black/90 text-xs sm:text-sm md:text-base font-semibold font-['Playfair_Display'] text-center leading-tight">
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
        <section className="py-8 sm:py-12 md:py-16 px-3 sm:px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Left Column - Pie Chart and Financial Metrics */}
              <div className="bg-[#181029] p-3 sm:p-4 rounded-xl sm:rounded-2xl w-full h-full flex flex-col items-center justify-center border border-gold/30">
                {/* Pie Chart */}
                <div className="relative w-[150px] h-[150px] sm:w-[180px] sm:h-[180px] md:w-[220px] md:h-[220px] lg:w-[280px] lg:h-[280px] xl:w-[384px] xl:h-[384px] mb-3 sm:mb-4 rounded-full">
                  <div className="w-full h-full rounded-full bg-[#0A0518] flex items-center justify-center border-4 sm:border-6 md:border-8 lg:border-12 xl:border-[18px] border-gold/28">
                    <div className="text-center px-2 sm:px-3 md:px-4">
                      <div className="text-gold text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight">
                        40%
                      </div>
                      <div className="text-white text-xs sm:text-sm md:text-base lg:text-lg xl:text-md leading-tight">
                        Available
                      </div>
                    </div>
                  </div>

                  <div
                    className="absolute w-1.5 h-16 sm:w-2 sm:h-20 md:w-2.5 md:h-24 lg:w-3 lg:h-32 xl:w-3 xl:h-48 bg-gold origin-bottom"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: `translate(-50%, -100%) rotate(70deg)`,
                      transformOrigin: "bottom center",
                    }}
                  />

                  <div
                    className="absolute w-1.5 h-16 sm:w-2 sm:h-20 md:w-2.5 md:h-24 lg:w-3 lg:h-32 xl:w-3 xl:h-48 bg-gold origin-bottom"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: `translate(-50%, -100%) rotate(144deg)`,
                      transformOrigin: "bottom center",
                    }}
                  />
                </div>

                {/* Financial Metrics - At Bottom */}
                <div className="text-center w-full space-y-3 sm:space-y-4">
                  <div className="flex justify-between items-center w-full px-2 sm:px-4">
                    <span className="text-white/80 text-sm sm:text-base">
                      Share Price
                    </span>
                    <span className="text-base sm:text-lg text-gold font-semibold">
                      $8,500
                    </span>
                  </div>
                  <div className="flex justify-between items-center w-full px-2 sm:px-4">
                    <span className="text-white/80 text-sm sm:text-base">
                      12-Month Return
                    </span>
                    <span className="text-base sm:text-lg text-cyan-400 font-semibold">
                      +12.5%
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column - Featured Investment Details */}
              <div className="space-y-4 sm:space-y-6">
                {/* Title */}
                <h3 className="text-white text-xl sm:text-2xl font-semibold font-['Inter']">
                  Featured Investment:{" "}
                  <span className="text-gold">Al-Andalus Dreams</span>
                </h3>

                {/* Description */}
                <p className="text-white/90 text-sm sm:text-base md:text-lg lg:text-[22px] leading-[140%] font-normal font-['Inter']">
                  Invest in blue-chip art with complete transparency. Each
                  fraction represents verified ownership backed by blockchain
                  certificates, AI authentication, and IoT monitoring sensors.
                </p>

                {/* Key Features */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-teal-400 rounded-full"></div>
                      <span className="text-teal-400 text-xs sm:text-sm leading-[140%] font-normal font-['Inter']">
                        AI Fraud Detection
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-yellow-400 rounded-full"></div>
                      <span className="text-yellow-400 text-xs sm:text-sm leading-[140%] font-normal font-['Inter']">
                        Smart Contract Royalties
                      </span>
                    </div>
                  </div>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-400 rounded-full"></div>
                      <span className="text-purple-400 text-xs sm:text-sm leading-[140%] font-normal font-['Inter']">
                        IoT Condition Tracking
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 sm:space-x-3">
                      <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-400 rounded-full"></div>
                      <span className="text-blue-400 text-xs sm:text-sm leading-[140%] font-normal font-['Inter']">
                        Real-time Valuation
                      </span>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="bg-purple-medium/30 p-3 sm:p-4 rounded-lg sm:rounded-xl text-left border border-[#45E3D3]/30">
                    <div className="text-teal-400 text-lg sm:text-2xl mb-2 flex items-start">
                      <img
                        src={chartImage.src}
                        alt="chart"
                        className="w-6 h-6 sm:w-8 sm:h-8 md:w-[32px] md:h-[32px]"
                      />
                    </div>
                    <div className="text-white text-lg sm:text-xl md:text-2xl font-semibold font-['Inter'] leading-[28px]">
                      12.5%
                    </div>
                    <div className="text-white/70 font-['Inter'] font-normal leading-[140%] text-xs sm:text-sm md:text-[14px] mt-1">
                      Avg. Annual Return
                    </div>
                  </div>
                  <div className="bg-purple-medium/30 p-3 sm:p-4 rounded-lg sm:rounded-xl text-left border border-gold/30">
                    <div className="text-orange-400 text-lg sm:text-2xl mb-2 flex items-start">
                      <img
                        src={peopleImage.src}
                        alt="people"
                        className="w-6 h-6 sm:w-8 sm:h-8 md:w-[32px] md:h-[32px]"
                      />
                    </div>
                    <div className="text-white text-lg sm:text-xl md:text-2xl font-semibold font-['Inter'] leading-[28px]">
                      127
                    </div>
                    <div className="text-white/70 font-['Inter'] font-normal leading-[140%] text-xs sm:text-sm md:text-[14px] mt-1">
                      Active Investors
                    </div>
                  </div>
                </div>

                {/* Minimum Investment */}
                <div className="bg-purple-medium/30 p-3 sm:p-4 rounded-lg sm:rounded-xl border border-gold/30">
                  <div className="flex items-start space-x-2 sm:space-x-3">
                    <div className="text-gold text-lg sm:text-2xl">
                      <img
                        src={moneyImage.src}
                        alt="money"
                        className="w-5 h-5 sm:w-6 sm:h-6 md:w-[24px] md:h-[24px]"
                      />
                    </div>
                    <div>
                      <div className="text-white text-lg sm:text-xl md:text-2xl font-semibold font-['Inter'] leading-[28px]">
                        Minimum Investment: $500
                      </div>
                      <div className="text-white/70 font-['Inter'] font-normal text-xs sm:text-sm md:text-[14px] leading-[140%] mt-1">
                        Start your art investment journey with as little as
                        $500. Full KYC compliance and investor protection
                        guaranteed.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action Button */}
        <section className="px-3 sm:px-6 pb-8 sm:pb-12 md:pb-16">
          <div className="container mx-auto text-center">
            <button className="bg-gradient-to-r from-gold to-gold-light text-black px-4 sm:px-6 md:px-8 lg:px-12 rounded-xl sm:rounded-2xl font-black text-base sm:text-lg md:text-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 shadow-2xl w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl h-10 sm:h-12 md:h-14 lg:h-[60px] rounded-[30px] sm:rounded-[45px] lg:rounded-[60px] border-2 border-gold/30 font-['Inter'] font-semibold leading-[28px] text-sm sm:text-base md:text-lg lg:text-[18px]">
              Invest in Fractions
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
