export default function WhyCustomProduct() {
  return (
    <section className="py-16 lg:py-24 bg-[#F5F5F7]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <div className="w-full lg:w-1/2">
            <img
              src="/images/bag1.png"
              alt="Custom Product Builder"
              className="w-full h-auto object-contain"
            />
          </div>
          <div className="w-full lg:w-1/2">
            <h2
              className="
    font-medium
    text-[36px]
    leading-[46px]
    tracking-[0px]
    text-gray-900
  "
              style={{
                fontFamily: "GT Walsheim Trial, sans-serif",
              }}
            >
              Why Custom Product Building
              <br />
              Matters Today
            </h2>

            <p
              style={{
                fontFamily: "GT Walsheim Trial, sans-serif",
                fontWeight: 400,
                fontSize: "clamp(16px, 2.5vw, 20px)",
                lineHeight: "30px",
                letterSpacing: "0px",
                fontStyle: "normal",
                color: "#6B7280",
              }}
            >
              Shopping isn't what it used to be. Picking from a basic list
              bores most people. You want something customized, whether you're
              in Texas or Toronto. You wish to alter colors and textures live
              on screen.
              <br />
              Giving people that control is a total game-changer. If a shopper
              can't make a product fit their own style, they'll just head to a
              different site. This is exactly why custom builders are such a
              big deal now. With KR Customizer, you're turning a dull product
              page into a fun, hands-on experience.
            </p>

            <button className="mt-8 bg-[#FDE105] hover:bg-yellow-400 text-black font-semibold px-8 py-4 rounded-lg transition">
              GET STARTED FREE
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}