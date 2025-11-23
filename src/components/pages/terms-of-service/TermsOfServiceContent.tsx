const TermsOfServiceContent = () => {
  return (
    <section className="w-full py-12 px-5 md:px-10 lg:px-20 customContainer mx-auto text-[#E5E5E5]">
      {/* Effective Date */}
      <p className="text-lg sm:text-xl font-semibold">
        Effective Date: 1st January 2026
      </p>

      {/* Intro */}
      <p className="mt-6 leading-relaxed text-sm sm:text-base text-[#C8C8C8]">
        Welcome to UAEPL8.com, an online platform that allows users to list and
        browse UAE vehicle number plates. By using this website, you agree to be
        bound by these Terms of Service (“Terms”). If you do not agree, please
        do not use the platform.
      </p>

      <hr className="border-[#333] my-10" />

      {/* 1. Eligibility */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        1. Eligibility and Account Access
      </h3>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        <li>You must be 18 years or older to use UAEPL8.com.</li>
        <li>
          To list an advert, you must verify your account using your mobile
          number via a One-Time Password (OTP). No password is required.
        </li>
        <li>
          You are responsible for maintaining the security of your mobile number
          and ensuring that only authorized persons have access to your account.
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 2. Advert Listings */}
      <h3 className="text-xl sm:text-2xl font-semibold">2. Advert Listings</h3>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        {/* Listing Free */}
        <li>
          <span className="font-semibold text-white">
            Listing an advert is currently free.
          </span>
          <p className="mt-2">
            We reserve the right to introduce paid listing options in the future
            — If this occurs:
          </p>
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>You will be notified in advance.</li>
            <li>
              You will have the option to remove your listing without any cost.
            </li>
          </ol>
        </li>

        {/* Listing Duration */}
        <li className="mt-4">
          <span className="font-semibold text-white">Listing Duration.</span>
          <br />
          Each advert remains live for 60 days, after which it will
          automatically expire.
          <p className="mt-2">You can:</p>
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>Renew your advert for free by logging in.</li>
            <li>Edit or delete your advert at any time.</li>
          </ol>
        </li>

        {/* Duplicate */}
        <li className="mt-4">
          <span className="font-semibold text-white">Duplicate Listings:</span>
          <br />
          You may not list the same number plate more than once. If a number is
          already live on the platform, duplicate adverts will be removed.
        </li>

        {/* Ad Limit */}
        <li className="mt-4">
          <span className="font-semibold text-white">Ad Limit:</span>
          <br />
          Each account may host up to 5 live adverts. We reserve the right to
          adjust this limit at any time.
        </li>
      </ul>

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

      {/* 4. Public Visibility */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        4. Public Visibility & Communication
      </h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        By submitting a listing, you agree that:
      </p>

      <ul className="list-disc ml-6 mt-2 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>
          Your mobile number will be publicly displayed on your advert to allow
          buyers to contact you directly.
        </li>
        <li>
          You consent to UAEPL8.com contacting you by phone, SMS, or WhatsApp
          to:
          <ol className="list-decimal ml-6 mt-2 space-y-1">
            <li>Share preferred plate suggestions</li>
            <li>Present offers or interest in your listing</li>
            <li>Notify you of platform changes or updates</li>
          </ol>
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 5. Liability */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        5. Liability & Disclaimer
      </h3>

      <ul className="list-disc ml-6 mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8] space-y-2">
        <li>
          UAEPL8.com acts only as a classifieds platform. We do not broker,
          verify, or guarantee the sale of any number plate listed.
        </li>
        <li>
          Plate transfers should only be conducted at Government authorised
          traffic departments. Money should not be exchanged until the transfer
          is complete. We do not recommend accepting cheques as a form of
          payment.
        </li>
        <li>
          We are not liable for any loss or damage resulting from your use of
          the platform.
        </li>
      </ul>

      <hr className="border-[#333] my-10" />

      {/* 6. Modifications */}
      <h3 className="text-xl sm:text-2xl font-semibold">
        6. Modifications to the Terms
      </h3>

      <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#C8C8C8]">
        We may update these Terms from time to time to reflect changes in our
        services or applicable UAE law. Changes will be posted here and your
        continued use of the website constitutes acceptance.
      </p>

      <hr className="border-[#333] my-10" />

      {/* 7. Governing Law */}
      <h3 className="text-xl sm:text-2xl font-semibold">7. Governing Law</h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8] leading-relaxed">
        These Terms are governed by the laws of the United Arab Emirates. Any
        dispute arising shall be resolved in accordance with applicable UAE
        regulations.
      </p>

      <hr className="border-[#333] my-10" />

      {/* 8. Contact */}
      <h3 className="text-xl sm:text-2xl font-semibold">8. Contact Us</h3>

      <p className="mt-4 text-sm sm:text-base text-[#C8C8C8]">
        For any questions, please contact us at: <br />
        hello@uaepl8.com
      </p>
    </section>
  );
};

export default TermsOfServiceContent;
