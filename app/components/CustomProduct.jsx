const features = [
  {
    title: "The Design Phase",
    description:
      "A shopper in Texas lands on your page and starts playing with options. Instead of one boring photo, they see a live workshop. They can swap colors or tweak parts with a tap. KR Customizer makes it feel like a game.",
    image:
      "/images/custom1.png",
  },
  {
    title: "No Price Surprises",
    description:
      "As your customer in Toronto adds a better fabric or a cool upgrade, the price updates instantly. No one likes surprises at checkout. Seeing the price move helps them feel in control. It builds trust because everything is out in the open.",
    image:
      "/images/custom2.png",
  },
  {
    title: "Hitting the Buy Button",
    description:
      "By the time a buyer in Ohio finishes, they’re sure of their choice. They aren't guessing what the product looks like anymore. They’ve built it, seen it, and loved it. This confidence is exactly what turns a casual browser into a happy customer.",
    image:
      "/images/custom3.png",
  },
];

export default function CustomProduct() {
  return (
    <section className="py-8 lg:py-24 bg-[#F5F5F7];
">
      <div className="max-w-7xl mx-auto px-4">
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto mb-14">
          <h2
            className="
    font-medium
    text-[28px]
    md:text-[32px]
    lg:text-[36px]
    leading-[38px]
    md:leading-[42px]
    lg:leading-[46px]
    tracking-[0]
    text-center
    text-[#180F4F]
  "
            style={{
              fontFamily: "GT Walsheim Trial, sans-serif",
            }}
          >
            How a Custom Product Builder Works
          </h2>
          <small
            className="
    block
    mt-3
    text-center
    font-normal
    text-[24px]
    md:text-[28px]
    lg:text-[32px]
    leading-[36px]
    lg:leading-[46px]
    text-[#180F4F]
  "
            style={{
              fontFamily: "GT Walsheim Trial, sans-serif",
              fontStyle: "oblique",
            }}
          >
            From Click to Checkout
          </small>

          <p
            className="
    mt-6
    font-normal
    text-[20px]
    md:text-[22px]
    lg:text-[24px]
    leading-[30px]
    md:leading-[33px]
    lg:leading-[36px]
    tracking-[0px]
    text-center
    text-gray-600
  "
            style={{
              fontFamily: "GT Walsheim Trial, sans-serif",
            }}
          >
            Ever wondered how someone gets from "just looking" to "bought it"?
            Making the process natural and entertaining is key.
          </p>
        </div>
        <div className="space-y-12">
          {features.map((item, index) => (
            <div
              key={index}
              className={`${index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
                } flex flex-col bg-white rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-6 md:p-8 gap-8`}
            >
              <div className="w-full lg:w-1/2 rounded-2xl overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
              <div className="w-full lg:w-1/2 flex flex-col justify-center px-2 md:px-4">
                <h3
                  className="
    font-medium
    text-[24px]
    md:text-[28px]
    lg:text-[32px]
    leading-[34px]
    md:leading-[38px]
    lg:leading-[42px]
    tracking-[0px]
    text-[#180F4F]
  "
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                  }}
                >
                  {item.title}
                </h3>

                <p
                  className="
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
                  {item.description}
                </p>

                <button className="w-fit bg-[#FDE105] hover:bg-yellow-500 px-8 py-3 rounded-lg font-semibold transition">
                  GET STARTED FREE
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}