const features = [
    {
        title: "It Just Works",
        description:
            "Software shouldn't be a headache. Whether you are in Texas or Toronto, our product customizer stays fast and stable. We focus on reliability so your store never misses a sale.",
        image: "/images/setting.png",
    },
    {
        title: "People Who Care",
        description:
            "If you hit a snag in Ohio, a real person is here to help. We don't do robot loops. Our team ensures your online product configurator runs perfectly every day.",
        image: "/images/group.png",
    },
    {
        title: "Getting Better Daily",
        description:
            "We never stop updating. Your business in Missouri stays ahead with new features and better tech. We listen to your feedback to keep KR Customizer the best in the game.",
        image: "/images/progress.png",
    },
];

export default function WhyBrand() {
    return (
        <section className="py-16 lg:py-24 bg-[#F5F5F7]">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center max-w-4xl mx-auto mb-14">
                    <h2
                        className="text-[28px] md:text-[32px] lg:text-[36px]"
                        style={{
                            fontFamily: "GT Walsheim Trial, sans-serif",
                            fontWeight: 500,
                            lineHeight: "46px",
                            letterSpacing: "0px",
                            fontStyle: "normal",
                            color: "#180F4F",
                        }}
                    >
                        Why Brands Trust KR Customizer Long-Term
                    </h2>

                    <p
                        className="text-gray-600"
                        style={{
                            fontFamily: "GT Walsheim Trial, sans-serif",
                            fontWeight: 400,
                            fontSize: "20px",
                            lineHeight: "30px",
                            letterSpacing: "0px",
                        }}
                    >
                        Brands stick with us because we focus on their growth. KR Customizer isn't <br /> just a tool; it's a long-term partner.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 h-full"
                        >

                            <div className="w-20 h-20 rounded-full bg-[#FDE105] flex items-center justify-center mb-6">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-10 h-10 object-contain"
                                />
                            </div>

                            <h2
                                className="text-[28px] md:text-[32px] lg:text-[36px]"
                                style={{
                                    fontFamily: "GT Walsheim Trial, sans-serif",
                                    fontWeight: 500,
                                    fontSize: "32px",
                                    lineHeight: "46px",
                                    letterSpacing: "0px",
                                    fontStyle: "mormal",
                                    color: "#180F4F",
                                }}
                            >
                                {item.title}
                            </h2>

                            <p
                                className="text-gray-600"
                                style={{
                                    fontFamily: "GT Walsheim Trial, sans-serif",
                                    fontWeight: 400,
                                    fontSize: "20px",
                                    lineHeight: "30px",
                                    letterSpacing: "0px",
                                }}
                            >
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}