const PrivacyPolicyContent = () => {
  return (
    <section className="w-full py-12 px-5 md:px-10 lg:px-20 customContainer mx-auto text-[#E5E5E5]">
      {/* Effective Date */}
      <p className="text-lg sm:text-xl font-semibold">
        Effective Date: 1st January 2026
      </p>

      {/* Intro Paragraph */}
      <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        UAEPL8.com (“we”, “our”, or “the Website”) is committed to protecting
        your privacy and ensuring transparency in how we collect and use your
        information in compliance with the UAE laws on data protection and
        electronic transactions.
      </p>

      <hr className="border-[#333] my-10" />

      {/* 1. Information We Collect */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        1. Information We Collect
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        We only collect the minimum personal information required to operate our
        platform effectively:
      </p>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>
          <span className="font-semibold text-white">Mobile Phone Number:</span>{" "}
          Collected when you list a number plate or contact us.
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 2. How We Use Your Information */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        2. Information We Collect
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        By using UAEPL8.com, you agree to the following uses of your mobile
        number:
      </p>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed space-y-2">
        <li>
          <span className="font-semibold text-white">Public Display:</span> Your
          mobile number will be publicly visible on your advert to allow
          potential buyers to contact you directly.
        </li>

        <li>
          <span className="font-semibold text-white">Communication:</span> We
          may contact you via WhatsApp, SMS, or phone to:
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>Suggest preferred plate matches based on your activity.</li>
            <li>Present offers or interest from buyers.</li>
            <li>
              Share promotional or important updates related to your advert.
            </li>
          </ol>
        </li>
      </ul>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        We do not collect or store names, addresses, payment details, or any
        other sensitive personal information.
      </p>

      <hr className="border-[#333] my-10" />

      {/* 6. Data Protection */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        6. Data Protection & Hosting
      </h3>

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        Your phone number is stored securely in accordance with UAE regulations.
        We use industry-standard encryption and hosting within the UAE where
        possible.
      </p>

      <hr className="border-[#333] my-10" />

      {/* 3. Content Guidelines */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        3. Content Guidelines
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        By submitting a listing, you agree that:
      </p>

      <ul className="list-disc ml-6 mt-2 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>
          The information is accurate and you are legally allowed to sell or
          list the number plate.
        </li>
        <li>You will not post any misleading, false, or infringing content.</li>
        <li>
          UAEPL8.com reserves the right to moderate or remove any advert that
          violates these terms or applicable UAE laws.
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 4. Consent */}
      <h3 className="text-xl sm:text-2xl font-semibold">4. Consent</h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        By listing a plate or contacting us:
      </p>

      <ul className="list-disc ml-6 mt-2 text-sm sm:text-base text-[#C8C8C8] leading-relaxed space-y-2">
        <li>
          You explicitly consent to the public display of your mobile number.
        </li>
        <li>
          You acknowledge and agree to be contacted regarding offers, matches,
          or promotions.
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 5. Third Parties */}
      <h3 className="text-xl sm:text-2xl font-semibold">5. Third Parties</h3>

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        We do not sell, rent, or share your personal information with any third
        party unless required by UAE law or in response to legal requests by
        regulatory authorities.
      </p>

      <hr className="border-[#333] my-10" />

      {/* 6. Cookies */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        6. Cookies & Analytics
      </h3>

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        UAEPL8.com may use cookies and analytical tools to improve the user
        experience. No personal or identifiable data is shared or tracked beyond
        standard usage patterns.
      </p>

      <hr className="border-[#333] my-10" />

      {/* 6. Contact */}
      <h3 className="text-xl sm:text-2xl font-semibold">6. Contact Us</h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        If you have questions or concerns about your data, you can reach us at:{" "}
        <br />
        Support@uaepl8.com
      </p>
    </section>
  );
};

export default PrivacyPolicyContent;
