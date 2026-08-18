"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SmsCard = {
  tag: string;
  title: string;
  desc: string;
  cta: string;
  sender: string;
  time: string;
  msg: string;
};

const CARDS: SmsCard[] = [
  {
    tag: "Promotional SMS",
    title: "Turn comments into conversations that sell",
    desc: "Broadcast flash sales, marketing offers, and discount campaigns across all local mobile networks to boost customer engagement and business revenue.",
    cta: "Get started",
    sender: "THE_ALERT",
    time: "Today at 6:12 PM",
    msg: "🏷️ Flash sale starts now — 30% off sitewide till midnight.",
  },
  {
    tag: "Transactional SMS",
    title: "Confirm every order the moment it happens",
    desc: "Send instant order confirmations, payment receipts, and delivery updates so customers always know exactly where things stand.",
    cta: "Send transactional SMS",
    sender: "NCELL_PAY",
    time: "Today at 2:47 PM",
    msg: "✅ Order #4821 confirmed. Rs. 2,450 charged. Arriving Thu.",
  },
  {
    tag: "OTP & Verification",
    title: "Keep every login secure, instantly",
    desc: "Deliver one-time passwords in under a second across NTC, Ncell, and Smart Cell, with reliable routing built for high-volume verification.",
    cta: "Enable OTP routing",
    sender: "VERIFY",
    time: "Today at 9:03 AM",
    msg: "Your verification code is 482 913. Valid for 5 minutes.",
  },
  {
    tag: "Alerts & Notifications",
    title: "Reach everyone before it matters most",
    desc: "Push service outages, appointment reminders, and emergency alerts straight to a phone, no app or data connection required.",
    cta: "Set up alerts",
    sender: "CITY_ALERT",
    time: "Today at 7:30 AM",
    msg: "⚠️ Water supply maintenance in Baneshwor, 10 AM–2 PM.",
  },
  {
    tag: "Survey & Feedback",
    title: "Hear from customers right after they buy",
    desc: "Trigger short feedback and rating requests after every purchase or visit, and turn replies straight into a live satisfaction score.",
    cta: "Launch a survey",
    sender: "FEEDBACK",
    time: "Today at 4:16 PM",
    msg: "How was your visit today? Reply 1–5 to rate us.",
  },
];

export default function BulkSmsStack() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const cards = cardsRef.current;

    const ctx = gsap.context(() => {
      /*
       * Each card naturally stays in the document flow.
       *
       * CSS sticky handles the stacking.
       * GSAP only handles the scale effect.
       */

      cards.forEach((card, index) => {
        if (index === 0) return;

        const previousCard = cards[index - 1];

        gsap.fromTo(
          previousCard,
          {
            scale: 1,
          },
          {
            scale: 0.9,
            ease: "none",

            scrollTrigger: {
              trigger: card,

              /*
               * Start scaling the previous card
               * when the next card starts approaching it.
               */
              start: "top 70%",

              /*
               * Finish when the next card reaches
               * the sticky position.
               */
              end: "top 110px",

              scrub: true,

              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, section);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative overflow-visible">
      {/* --------------------------------
          Section Heading
      -------------------------------- */}

      <div className="px-6 pb-16 text-center">
        <h1 className="mb-3.5 text-[clamp(30px,4.4vw,50px)] leading-tight font-bold tracking-tight text-[#1a2540]">
          Types of Bulk SMS You Can Send in Nepal
        </h1>

        <p className="m-0 text-[18px] text-[#5b6478]">
          Send every type of message your business needs across all of Nepal.
        </p>
      </div>

      {/* --------------------------------
          Cards
      -------------------------------- */}

      <div className="relative mx-auto flex w-full flex-col gap-8">
        {CARDS.map((d, i) => (
          <div
            key={d.tag}
            ref={el => {
              if (el) {
                cardsRef.current[i] = el;
              }
            }}
            className="sticky top-[100px] z-10 w-full"
            style={{
              zIndex: i + 1,
            }}
          >
            <div className="relative mx-auto w-full max-w-7xl px-6">
              <div
                className={`relative grid w-full grid-cols-1 items-center gap-8 rounded-[22px] md:grid-cols-[1.05fr_0.95fr] ${
                  i % 2 === 0
                    ? "bg-[linear-gradient(180deg,#AACEFF_-34.5%,#FFF8EB_99.95%)]"
                    : "bg-[#0842C5] text-white"
                } min-h-105 overflow-hidden p-9 text-left md:p-13`}
              >
                {/* --------------------------------
                    Left Content
                -------------------------------- */}

                <div>
                  <div className="mb-5 flex gap-1.5">
                    <span className="h-1.5 w-4 rounded-sm bg-[#1a2540]/75" />
                    <span className="h-1.5 w-4 rounded-sm bg-[#1a2540]/75" />
                    <span className="h-1.5 w-4 rounded-sm bg-[#1a2540]/75" />
                    <span className="h-1.5 w-2 rounded-sm bg-[#1a2540]/75" />
                  </div>

                  <span className="mb-5 inline-block rounded-full border-[1.4px] px-4 py-1.5 text-[13px] font-semibold">
                    {d.tag}
                  </span>

                  <h2 className="mb-4 max-w-105 text-[clamp(24px,2.7vw,33px)] leading-[1.18] font-semibold">
                    {d.title}
                  </h2>

                  <p className="mb-7 max-w-120 text-lg leading-relaxed">
                    {d.desc}
                  </p>

                  <a
                    href="#"
                    className="inline-block rounded-[10px] bg-[#1e40cf] px-7 py-3 text-sm font-semibold text-white no-underline shadow-[0_10px_24px_-8px_rgba(30,64,207,0.55)]"
                  >
                    {d.cta}
                  </a>
                </div>

                {/* --------------------------------
                    Phone
                -------------------------------- */}

                <div className="relative flex h-full items-center justify-center">
                  <div className="mt-1.5 flex h-[320px] w-[170px] flex-col items-center rounded-[34px] bg-[#0e1320] px-4 py-5 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] md:mt-0 md:h-[400px] md:w-[210px]">
                    <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#4a5169] text-xl text-[#c9cede]">
                      ☺
                    </div>

                    <div className="mb-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-[11px] font-bold tracking-wider text-[#e8eaf1]">
                      {d.sender}
                    </div>

                    <div className="mb-auto pt-1 text-[10.5px] text-[#6b7180]">
                      {d.time}
                    </div>

                    <div className="max-w-[88%] self-start rounded-tl-2xl rounded-tr-2xl rounded-br-2xl rounded-bl-[4px] bg-[#e9ebf2] px-3.5 py-2.5 text-[12.5px] leading-snug text-[#1a2540] shadow-[0_4px_10px_rgba(0,0,0,0.25)]">
                      {d.msg}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
