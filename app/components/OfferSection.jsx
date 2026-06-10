export default function OfferSection() {
    return (
        <section className="py-16 px-4 bg-white">
            <div className="max-w-6xl mx-auto">
                <div className="border border-gray-300 rounded-3xl bg-[#F8F5FF] px-6 py-12 md:px-12 md:py-16 text-center">
                    <h2
                        style={{
                            fontFamily: "GT Walsheim Trial, sans-serif",
                            fontWeight: 500,
                            fontSize: "clamp(24px, 4vw, 32px)",
                            lineHeight: "100%",
                            letterSpacing: "0px",
                            fontStyle: "normal",
                            color: "#180F4F",
                        }}
                    >
                        Start Offering Customized Apparel Today
                    </h2>

                    <p
                        className="text-center"
                        style={{
                            fontFamily: "GT Walsheim Trial, sans-serif",
                            fontWeight: 400,
                            fontSize: "clamp(14px, 2vw, 16px)",
                            lineHeight: "26px",
                            letterSpacing: "0px",
                            fontStyle: "normal",
                            color: "#6B7280",
                        }}
                    >
                        Turn standard fashion products into high-value personalized
                        experiences without operational complexity.
                    </p>

                    <button className="mt-8 bg-[#1E40AF] hover:bg-[#1D4ED8] text-white font-semibold px-8 py-4 rounded-xl transition duration-300">
                        Request a Demo
                    </button>

                </div>
            </div>
        </section>
    );
}