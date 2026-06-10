export default function WhatCustom() {
    return (
        <section className="py-16 lg:py-24 bg-[#FFF7FF]">
            <div className="max-w-7xl mx-auto px-4">
                <div className="bg-white rounded-3xl p-6 md:p-8 lg:p-12">
                    <div className="flex flex-col-reverse lg:flex-row items-center gap-8 lg:gap-12">
                        <div className="w-full lg:w-[70%]">
                            <h2
                                className="
                  font-medium
                  text-[28px]
                  md:text-[32px]
                  lg:text-[36px]
                  leading-[38px]
                  md:leading-[42px]
                  lg:leading-[46px]
                  tracking-[0px]
                  text-[#180F4F]
                "
                                style={{
                                    fontFamily: "GT Walsheim Trial, sans-serif",
                                }}
                            >
                                What is a Custom Product Builder?
                            </h2>
                            <p
                                className="
                  mt-6
                  font-normal
                  text-[18px]
                  md:text-[20px]
                  leading-[28px]
                  md:leading-[30px]
                  tracking-[0px]
                  text-gray-600
                "
                                style={{
                                    fontFamily: "GT Walsheim Trial, sans-serif",
                                }}
                            >
                                Shopping online can feel a bit soulless. It’s usually just clicking a button and hoping for the best. But imagine a customer in Texas or Toronto actually building their own gear. A product builder makes that happen.
                                <br />
                                It’s like a digital workshop. Your shoppers in Ohio can swap colors or change fabrics with a tap. The image updates instantly, so they know exactly what they’re getting. KR Customizer handles the tech, so you can just focus on selling. It turns a boring transaction into something personal.
                            </p>
                            <button
                                className="mt-8 w-full bg-[#FDE105] hover:bg-yellow-400 text-black font-semibold py-4 rounded-xl transition duration-300"
                                style={{
                                    fontFamily: "GT Walsheim Trial, sans-serif",
                                }}
                            >
                                GET STARTED FREE
                            </button>
                        </div>
                        <div className="w-full lg:w-[30%] flex justify-center">
                            <img
                                src="/images/whatcustom.png"
                                alt="Location Friendly Product Builder"
                                className="w-full max-w-sm object-contain"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}