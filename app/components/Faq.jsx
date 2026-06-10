"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

const faqs = [
  {
    question: "What is product personalization software?",
    answer:
      "Customers are able to modify things online before making a purchase thanks to software that enables product customization. Customers can add text, upload photographs, and personalize products.",
  },
  {
    question: "Do I need technical skills to use KR Customizer?",
    answer:
      "No. KR Customizer is designed to be user-friendly and can be used without any technical knowledge.",
  },
  {
    question:
      "Does the use of product personalization software have the potential to boost sales?",
    answer:
      "Yes. Personalized products often increase customer engagement and conversion rates, leading to higher sales.",
  },
  {
    question: "What types of businesses can use KR Customizer?",
    answer:
      "Fashion, apparel, gifts, jewelry, bakery, print-on-demand, and many other industries can use KR Customizer.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(0);

  const toggleFAQ = (index) => {
    setOpen(open === index ? null : index);
  };

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <h2
            className="text-center"
            style={{
              fontFamily: "GT Walsheim Trial, sans-serif",
              fontWeight: 500,
              fontSize: "clamp(32px, 5vw, 48px)",
              lineHeight: "100%",
              letterSpacing: "0px",
              fontStyle: "normal",
              color: "#180F4F",
            }}
          >
            FAQs
          </h2>

          <p
            className="text-center"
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
            Product Personalization Software
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex items-center justify-between text-left px-6 py-5"
              >
                <span
                  className="text-gray-900"
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                    fontWeight: 500,
                    fontSize: "20px",
                    lineHeight: "100%",
                    letterSpacing: "0px",
                  }}
                >
                  {faq.question}
                </span>

                {open === index ? (
                  <ChevronUp size={20} />
                ) : (
                  <ChevronDown size={20} />
                )}
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${open === index
                    ? "max-h-40 opacity-100"
                    : "max-h-0 opacity-0"
                  }`}
              >
                <p
                  className="text-gray-600"
                  style={{
                    fontFamily: "GT Walsheim Trial, sans-serif",
                    fontWeight: 400,
                    fontSize: "16px",
                    lineHeight: "150%",
                    letterSpacing: "0px",
                    padding: "10px",
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}