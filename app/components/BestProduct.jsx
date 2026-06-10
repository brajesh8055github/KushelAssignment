export default function BestProduct() {
    return (
        <section className="py-16 lg:py-24 bg-[#FFF7FF]">
            <div className="max-w-7xl mx-auto px-4">
                <div className="p-6 md:p-8">
                    <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 lg:items-start">
                        <div className="w-full lg:w-1/2">
                            <img
                                src="/images/best.png"
                                alt="Location"
                                className="w-full"
                            />
                        </div>
                        <div className="w-full lg:w-1/2">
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
                                Products That Work Best with a Custom Product Builder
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
                                A product customizer works for almost anything, but it really shines with visual items. Imagine a shopper in Texas designing a custom hoodie or a leather jacket. They can swap colors or add patches instantly. In Toronto, someone might use a 3D product builder to pick the perfect wood finish for a new dining table.
                                <br />
                                Even small items like jewelry in Ohio benefit. A customer can engrave a necklace and see the font before buying. Whether it’s personalized mugs or custom print-on-demand gear, KR Customizer makes it real. It turns a basic gift into something one-of-a-kind. If the look matters, a custom product builder is your best friend.
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}