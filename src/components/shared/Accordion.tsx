/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useState } from "react";
import { FiMinusCircle, FiPlusCircle } from "react-icons/fi";
// react icons

const Accordion = ({
  bgColor = "bg-[#1b22e515]",
  title = "Frequently Asked Questions",
  subtitle = "Get answers to common questions about our services",
  showTitle = true,
}: {
  bgColor?: string;
  title?: string;
  subtitle?: string;
  showTitle?: boolean;
}) => {
  const faqData = [
    {
      question: "How do I book a support service on AbleAI?",
      answer:
        "Simply search for the type of service or support worker you need, select your preferred option, choose a time that works for you, and confirm the booking. You'll receive a confirmation email with all the details.",
    },
    {
      question: "Is AbleAI a registered NDIS provider?",
      answer:
        "Yes, AbleAI is a registered NDIS provider and fully complies with the NDIS Quality and Safeguards Commission standards.",
    },
    {
      question: "Can I use my NDIS funding with AbleAI?",
      answer:
        "Absolutely! Whether your plan is self-managed, plan-managed, or NDIA-managed, you can use your NDIS funding to access services through AbleAI.",
    },
    {
      question: "Can I use my Home Care Package with AbleAI?",
      answer:
        "Yes, you can. We accept Home Care Package (HCP) funding and can help you coordinate services that match your package level and care needs.",
    },
    {
      question: "How does AbleAI keep rates affordable?",
      answer:
        "We focus on keeping our platform efficient and reducing unnecessary overhead costs. This allows us to offer services at affordable rates while ensuring quality care and fair pay for support workers.",
    },
    {
      question: "Are there any services AbleAI does not provide?",
      answer:
        "Yes. While we cover a wide range of support, we don't provide highly specialised medical procedures or services that require licensed health professionals. If needed, we can guide you toward the right providers for those services.",
    },
  ];

  const [isAccordingOpen, setIsAccordingOpen] = useState(0);

  const handleClick = (index: any) =>
    setIsAccordingOpen((prevIndex) => (prevIndex === index ? null : index));

  return (
    <section className={`${bgColor} py-12 sm:py-16 lg:py-20`}>
      <div className="flex flex-col w-full customContainer mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
        {/* Title Section */}
        {showTitle && (
          <div className="text-center mb-8 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              {title}
            </h2>
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
              {subtitle}
            </p>
          </div>
        )}

        {/* FAQ Items */}
        {faqData?.map((according, index) => (
          <article
            key={index}
            className="border border-gray-300 px-4 sm:px-6 py-3 sm:py-4 first:rounded-t-sm last:rounded-b-sm"
          >
            <div
              className="flex gap-2 sm:gap-3 cursor-pointer items-start sm:items-center justify-between w-full"
              onClick={() => handleClick(index)}
            >
              <div className="flex items-start sm:items-center gap-2 sm:gap-3 bg-transparent flex-1 min-w-0">
                <span className="text-gray-600 font-semibold text-lg sm:text-xl flex-shrink-0 mt-1 sm:mt-0">
                  {index + 1}.{" "}
                </span>
                <h2 className="text-blue-700 font-[600] text-base sm:text-lg lg:text-[1.2rem] leading-tight sm:leading-normal">
                  {according.question}
                </h2>
              </div>
              <div className="flex-shrink-0 ml-2">
                {isAccordingOpen === index ? (
                  <FiMinusCircle className="text-xl sm:text-2xl" />
                ) : (
                  <FiPlusCircle className="text-xl sm:text-2xl" />
                )}
              </div>
            </div>
            <div
              className={`grid transition-all duration-300 overflow-hidden ease-in-out ${
                isAccordingOpen === index
                  ? "grid-rows-[1fr] opacity-100 mt-3 sm:mt-4"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <p className="text-black dark:text-[#abc2d3] text-sm sm:text-[0.9rem] lg:text-base overflow-hidden pl-6 sm:pl-7">
                {according.answer}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Accordion;
