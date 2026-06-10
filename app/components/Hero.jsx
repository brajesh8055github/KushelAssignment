export default function Hero() {
    return (
        <section className="py-12 lg:py-20 bg-[#FFF7FF]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col-reverse lg:flex-row items-center gap-12">
                    <div className="w-full lg:w-1/2 text-center lg:text-left">

                        <h1
                            className="
                font-medium
                text-[32px]
                md:text-[36px]
                lg:text-[40px]
                leading-[42px]
                md:leading-[46px]
                text-[#180F4F]
              "
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                            }}
                        >
                            Custom Product Builder That Lets Customers Create,
                            Not Just Click – KR Customizer
                        </h1>

                        <p
                            className="
                mt-6
                text-[18px]
                md:text-[20px]
                leading-[30px]
                font-normal
                text-gray-600
              "
                            style={{
                                fontFamily: "GT Walsheim Trial, sans-serif",
                            }}
                        >
                            Ever wonder why people leave without buying? Usually,
                            they're just unsure. They aren't sure if the color is
                            right or if the parts fit. A custom product builder
                            fixes that instantly. When someone sees their creation
                            change on the screen, that doubt goes away. It's not
                            just a fancy tool; it's a confidence builder.
                        </p>
                        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                            <button className="bg-[#FDE105] hover:bg-yellow-400 text-black font-semibold px-8 py-4 rounded-lg transition">
                                GET STARTED FREE
                            </button>

                            <button className="border border-[#FDE105] hover:bg-[#FDE105] text-[#180F4F] font-semibold px-8 py-4 rounded-lg transition">
                                BOOK FREE DEMO
                            </button>
                        </div>
                    </div>
                    <div className="w-full lg:w-1/2">
                        <img
                            src="/images/hero.png"
                            alt="Custom Product Builder"
                            className="w-full h-auto object-contain"
                        />
                    </div>

                </div>
            </div>
        </section>
    );
}