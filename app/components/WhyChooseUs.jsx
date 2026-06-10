const features = [
  {
    title: "Let AI Do the Work",
    description:
      "Whether your shop is in Texas or Toronto, our AI product customizer is like hiring a pro designer for every customer. Shoppers just type a simple idea, and the tool builds it.",
    image:
      "/images/choose1.png",

  },
  {
    title: "Built for Real People",
    description:
      "You shouldn't need a tech degree to use an online product configurator. Our plug-and-play solution makes setup simple with a drag-and-drop editor.",
    image:
      "/images/choose2.png",
  },
  {
    title: "Orders That Just Work",
    description:
      "The magic happens when the buy button is clicked. Orders are generated automatically with high-quality production files ready to fulfill.",
    image:
      "/images/choose3.png",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-[background: #D9D9D9]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2
            style={{
              fontFamily: "GT Walsheim Trial, sans-serif",
              fontWeight: 500,
              fontSize: "clamp(28px, 4vw, 36px)",
              lineHeight: "46px",
              letterSpacing: "0px",
              textAlign: "center",
              fontStyle: "normal",
              color: "#180F4F",
            }}
          >
            What Makes KR Customizer's Custom
            <br />
            Product Builder Different
          </h2>

          <p
            style={{
              fontFamily: "GT Walsheim Trial, sans-serif",
              fontWeight: 400,
              fontSize: "clamp(18px, 3vw, 24px)",
              lineHeight: "36px",
              letterSpacing: "0px",
              textAlign: "center",
              fontStyle: "normal",
              color: "#6B7280",
            }}
          >
            Most apps are just too fancy to us, but KR Customizer is different
            because it's a total engine that powers your whole business from
            start to finish.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 ">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-lg transition duration-300"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-72 object-cover"
              />

              <div className="p-6">
                <h3
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                    fontWeight: 500,
                    fontSize: "clamp(18px, 3vw, 24px)",
                    lineHeight: "100%",
                    letterSpacing: "0px",
                    fontStyle: "normal",
                    color: "#180F4F",
                  }}
                >
                  {item.title}
                </h3>
                <p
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
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}