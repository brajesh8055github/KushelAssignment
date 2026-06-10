export default function Locate() {
  return (
    <section className="py-16 lg:py-24 bg-[#FFF7FF]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-white p-6 md:p-8">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 lg:items-start">
            <div className="w-full lg:w-1/2">
              <img
                src="/images/locate.png"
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
                Location-Friendly Custom Product Builder for Global Brands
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
                You don't need to live in a big city to sell like a pro. Even if you're in a quiet spot in Ontario or a studio in Toronto, the whole world is your market. Your location doesn't hold you back anymore.
                <br />
                A customer down in Texas can design their own gear just as fast as someone in Ohio or Missouri. Since KR Customizer is a web-based product customizer, it just works. It’s like having a storefront that never closes. You reach people across the globe without leaving your house. It makes your brand feel local to everyone, everywhere.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}