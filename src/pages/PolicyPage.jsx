import AnimatedBackground from "../components/common/AnimatedBackground";
import { business, letterPrice } from "../config/business";

const PAGES = {
  about: {
    title: "About HeartScript",
    sections: [
      ["What we do", "HeartScript helps you write a personal letter to someone you love. You tell us who it is for, the occasion and the memories you share, and AI drafts the letter for you to send."],
      ["Who runs it", `HeartScript is run by ${business.legalName}, India.`],
    ],
  },
  contact: {
    title: "Contact Us",
    sections: [
      ["Name", business.legalName],
      ["Address", business.address],
      ["Phone", business.phone],
      ["Email", business.email],
    ],
  },
  pricing: {
    title: "Pricing",
    sections: [
      ["Free preview", "Write your letter and read its opening without paying."],
      [`Full letter: ₹${letterPrice}`, "A one-time payment for one letter. It unlocks the full text and a private link you can send by WhatsApp or email. The link works for 24 hours after payment. There is no subscription."],
    ],
  },
  terms: {
    title: "Terms and Conditions",
    sections: [
      ["The service", "HeartScript uses AI to draft letters from the details you give. Please read your letter before you send it, because AI can make mistakes."],
      ["Your content", "You are responsible for the details you enter and for how you use the letter. Do not use HeartScript to harass, threaten, deceive or impersonate anyone."],
      ["Your letter", "Once you have paid, you may use your letter in any lawful personal way."],
      ["Payment", "Prices are in Indian rupees. Payments are processed by Razorpay. We never see or store your card or bank details."],
      ["Governing law", "These terms are governed by the laws of India."],
    ],
  },
  privacy: {
    title: "Privacy Policy",
    sections: [
      ["What we collect", "The names, relationship, occasion and memories you enter, the letter we create, and your payment reference. When you share a letter by WhatsApp or email, it goes from your own account, so we never see who you send it to."],
      ["Who processes it", "Your details are sent to Google's Gemini service to write the letter. Razorpay processes payments. We do not sell your information."],
      ["Who can read your letter", "Anyone who has your private letter link. The link you share stops working 24 hours after payment. Your own link keeps working so you can return to your letter."],
      ["On your device", "Your browser remembers which letters you wrote so it can list them for you."],
      ["Deleting your letter", `We keep letters until you ask us to delete them. Write to ${business.email} with your letter's link.`],
    ],
  },
  refunds: {
    title: "Cancellation and Refunds",
    sections: [
      ["Before you pay", "You can read the opening of your letter for free, so you know what you are buying."],
      ["When we refund", `If you paid and your letter did not unlock, or it is unusable because of a fault on our side, write to ${business.email} within 7 days with your payment reference and we will refund you in full.`],
      ["Other cases", "Letters are personal digital goods delivered immediately, so we cannot cancel or refund one after it has unlocked correctly."],
      ["Timing", "Approved refunds go back to your original payment method, usually within 5 to 7 working days."],
    ],
  },
  delivery: {
    title: "Shipping and Delivery",
    sections: [
      ["Digital delivery", "HeartScript letters are digital. Your full letter opens on screen as soon as your payment is confirmed, usually within a minute."],
      ["Nothing is posted", "We do not ship physical letters."],
    ],
  },
};

function PolicyPage({ page }) {
  const { title, sections } = PAGES[page];

  return (
    <div className="relative min-h-screen py-16 px-6">
      <AnimatedBackground />
      <article className="max-w-2xl mx-auto rounded-3xl bg-[#FAF4EE]/95 border border-[#603820]/20 p-8 md:p-12">
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#0B0908]">{title}</h1>
        {sections.map(([heading, text]) => (
          <section key={heading} className="mt-7">
            <h2 className="font-display text-lg font-bold text-[#751015]">{heading}</h2>
            <p className="font-serif text-xl leading-relaxed text-[#0B0908] mt-1.5">{text}</p>
          </section>
        ))}
        <p className="font-serif text-base text-[#603820] mt-10">Last updated: {business.lastUpdated}</p>
      </article>
    </div>
  );
}

export default PolicyPage;
