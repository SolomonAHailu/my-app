"use client";
import Image from "next/image";
import { useState } from "react";
import { FiPlus } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { faqData } from "../../data/fraqData";
import Link from "next/link";

export default function BuyPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return (
    <div className="relative flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="p-4 relative flex flex-col items-center justify-center min-h-[400px]">
        {/* Background Image */}
        <Image
          src="/contact-img.png"
          alt="Contact Background"
          fill
          className="object-cover -z-10"
          priority
        />

        {/* Content */}
        <h1 className="text-3xl font-semibold text-[#ffffff] mb-2 drop-shadow text-center">
          Buy From Us
        </h1>
        <p className="mb-6 text-[#ffffff] drop-shadow text-center max-w-2xl">
          Blue Diamond Land Company works to make transactions as easy a
          spossible. In fact, our customers are typically surprised at how
          effortless we&apos;re able to make the process of purchasing land
          online. For those interested in purchasing land from us, there are two
          different ways a property can be conveyed or sold to you. They are as
          follows…
        </p>
      </div>

      {/* Escrow Close Section */}
      <div className="p-8 flex flex-col items-center justify-between text-center space-y-4">
        <h1 className="font-semibold text-[#1A5DC9]">Escrow Close</h1>
        <p className="text-xs text-[#777777] max-w-sm mb-6">
          This method involves paying only a small deposit at checkout –
          typically a $500 Non-Refundable “Earnest Money Deposit” – and funding
          the remainder of the purchase through a title company at “close of
          escrow.”
        </p>

        <div className="flex justify-between space-x-8">
          <div className="flex-1 flex flex-col space-y-4 text-left md:text-left">
            <div className="shadow-[0px_10px_40px_0px_#0000000A] bg-white p-6 rounded-xl border border-[#D9D9D9]">
              <h2 className="font-semibold text-[#000000] mb-2">
                What Properties Do We Recommend This For?
              </h2>
              <p className="text-xs text-[#777777]">
                Typically anything priced over $10,000.
              </p>
            </div>
            <div className="shadow-[0px_10px_40px_0px_#0000000A] bg-white p-6 rounded-xl border border-[#D9D9D9]">
              <h2 className="font-semibold text-[#000000] mb-2">
                How Does The Process Work?
              </h2>
              <p className="text-xs text-[#777777] ">
                Once you place your deposit you will be emailed a receipt.
                Within 24 hours we will draft a sale/purchase agreement which we
                will email you to review. Once you have signed the contract, we
                will submit it to a title company where they will begin the
                process of investigating title history and insuring the land.
                This normally takes anywhere from 30-45 days.
                <br />
                <br />
                After they have completed their work, they will request the
                remaining funds from you and a signed deed from us. Only once we
                have signed and submitted the new deed to the title company,
                will they record the property into your name and release your
                money to us.
              </p>
            </div>
          </div>
          <div className="flex-1 flex flex-col space-y-4 text-left md:text-left">
            <div className="shadow-[0px_10px_40px_0px_#0000000A] bg-white p-6 rounded-xl border border-[#D9D9D9]">
              <h2 className="font-semibold text-[#000000] mb-2">Benefits</h2>
              <p className="text-xs text-[#777777]">
                For the buyer seeking an extra degree of security in their
                purchase, this method involves employing a third-party
                intermediary to handle both the conveyance of the property as
                well as the disbursement of funds.
                <br />
                <br />
                Additionally, this third party, the title company, will also
                provide you with title insurance which can be especially
                beneficial to anyone looking to either take out a loan to
                develop the land or use the land as collateral against a loan.
              </p>
            </div>
            <div className="shadow-[0px_10px_40px_0px_#0000000A] bg-white p-6 rounded-xl border-[0.5px] border-[#D9D9D9]">
              <h2 className="font-semibold text-[#000000] mb-2">Drawbacks</h2>
              <p className="text-xs text-[#777777]">
                Employing the title company and acquiring title insurance means
                that you will also take on the added cost of paying the title
                company. This can range anywhere from $750-$2,000 depending on
                the state that the land is in.
                <br />
                <br />
                These costs will be the responsibility of you, the buyer.
                Additionally, title companies do not work quickly and will
                normally take a month or more before they&apos;re ready to
                “close” the transaction, request your funds and transfer the
                property into your name
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Purchasing On “Terms” Section */}
      <div className="p-8 flex flex-col items-center justify-between text-center space-y-4">
        <h1 className="font-semibold text-[#1A5DC9]">Purchasing On “Terms”</h1>
        <p className="text-xs text-[#777777] max-w-sm mb-6">
          Sometimes referred to as “terms”, sometimes referred to as “financing”
          or “owner financing”, this process involves purchasing a property
          slowly over time with a more manageable down payment and affordable
          monthly installments.
        </p>

        <div className="flex justify-between space-x-8">
          <div className="flex-1 flex flex-col space-y-4 text-left md:text-left">
            <div className="shadow-[0px_10px_40px_0px_#0000000A] bg-white p-6 rounded-xl border border-[#D9D9D9]">
              <h2 className="font-semibold text-[#000000] mb-2">
                What Properties Do We Recommend This For?{" "}
              </h2>
              <p className="text-xs text-[#777777]">
                While this is not something we can afford to do on all of our
                properties, the ones where this option is offered will be
                clearly indicated on their individual listing pages.
              </p>
            </div>
            <div className="shadow-[0px_10px_40px_0px_#0000000A] bg-white p-6 rounded-xl border border-[#D9D9D9]">
              <h2 className="font-semibold text-[#000000] mb-2">
                How Does The Process Work?
              </h2>
              <p className="text-xs text-[#777777] ">
                Once you make the down payment you will be emailed a receipt.
                Within 24 hours we will draft a land contract which we will
                email you to sign. This will be the document which demonstrates
                your “equitable interest” in the property until such a time as
                you&apos;ve paid for the land in full.
                <br />
                <br />
                Once you make the down payment you will be emailed a receipt.
                Within 24 hours we will draft a land contract which we will
                email you to sign. This will be the document which demonstrates
                your “equitable interest” in the property until such a time as
                you&apos;ve paid for the land in full. The card you used at
                checkout will be automatically billed each month until such a
                time as the remaining balance has been paid. Only once all the
                payments have been made will we deed the property into your
                name.
              </p>
            </div>
          </div>
          <div className="flex-1 flex flex-col space-y-4 text-left md:text-left">
            <div className="shadow-[0px_10px_40px_0px_#0000000A] bg-white p-6 rounded-xl border border-[#D9D9D9]">
              <h2 className="font-semibold text-[#000000] mb-2">Benefits</h2>
              <p className="text-xs text-[#777777]">
                This method allows the buyer who can not afford the entire
                purchase price of the property to more comfortably manage paying
                for the land while also paying for other costs needed to develop
                it.
              </p>
            </div>
            <div className="shadow-[0px_10px_40px_0px_#0000000A] bg-white p-6 rounded-xl border-[0.5px] border-[#D9D9D9]">
              <h2 className="font-semibold text-[#000000] mb-2">Drawbacks</h2>
              <p className="text-xs text-[#777777]">
                As with a home or car loan, paying for the property slowly over
                a longer period of time will cause the buyer to pay more than if
                they had purchased it in full.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Frequently Asked Questions Section */}
      <div className="p-8 bg-white flex flex-col items-center">
        <h1 className="text-[#000000] font-semibold pb-2">Common Questions</h1>

        <ul className="w-full p-8 max-w-2xl space-y-4">
          {faqData.slice(0, 4).map((faq, index) => (
            <li
              key={index}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleIndex(index)}
                className="flex justify-between items-center w-full px-4 py-3 text-left text-gray-700 font-medium hover:bg-gray-50 transition"
              >
                {faq.question}
                {openIndex === index ? (
                  <RxCross2 color="#1A5DC9" />
                ) : (
                  <FiPlus color="#1A5DC9" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-4 py-2 text-gray-600 text-sm ">
                  {faq.answer}
                </div>
              )}
            </li>
          ))}
        </ul>
        <button className="px-4 py-2 bg-blue-700 text-white rounded-lg hover:bg-blue-800 transition">
          <Link href="/all-faqs">View All FAQs</Link>
        </button>
      </div>
    </div>
  );
}
