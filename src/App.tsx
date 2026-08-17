import { useEffect, useState } from 'react';
import { Star, Sparkles, Gift, ArrowRight, ShieldCheck, Clock, Heart, Coins, TrendingUp, Quote, ChevronDown } from 'lucide-react';

const AFFILIATE_URL = 'https://d2febkpj43zmbvb7zryeu2tx94.hop.clickbank.net';

const MILKY_WAY = 'https://images.pexels.com/photos/27730387/pexels-photo-27730387.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const ZODIAC = 'https://images.pexels.com/photos/7222056/pexels-photo-7222056.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';
const HORSE = 'https://images.pexels.com/photos/13083240/pexels-photo-13083240.jpeg?auto=compress&cs=tinysrgb&h=650&w=940';

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({ hours: 5, minutes: 47, seconds: 32 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) seconds -= 1;
        else {
          seconds = 59;
          if (minutes > 0) minutes -= 1;
          else {
            minutes = 59;
            if (hours > 0) hours -= 1;
            else hours = 5;
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, '0');

  return (
    <div className="flex items-center justify-center gap-2 text-gold-soft sm:gap-3">
      <div className="flex flex-col items-center">
        <span className="font-serif-display text-2xl font-semibold tabular-nums sm:text-4xl">{pad(timeLeft.hours)}</span>
        <span className="text-[9px] uppercase tracking-[0.15em] text-cream/50 sm:text-[10px] sm:tracking-[0.2em]">Hours</span>
      </div>
      <span className="font-serif-display text-2xl text-gold/40 sm:text-4xl">:</span>
      <div className="flex flex-col items-center">
        <span className="font-serif-display text-2xl font-semibold tabular-nums sm:text-4xl">{pad(timeLeft.minutes)}</span>
        <span className="text-[9px] uppercase tracking-[0.15em] text-cream/50 sm:text-[10px] sm:tracking-[0.2em]">Minutes</span>
      </div>
      <span className="font-serif-display text-2xl text-gold/40 sm:text-4xl">:</span>
      <div className="flex flex-col items-center">
        <span className="font-serif-display text-2xl font-semibold tabular-nums sm:text-4xl">{pad(timeLeft.seconds)}</span>
        <span className="text-[9px] uppercase tracking-[0.15em] text-cream/50 sm:text-[10px] sm:tracking-[0.2em]">Seconds</span>
      </div>
    </div>
  );
}

function CtaButton({ label, large = false }: { label: string; large?: boolean }) {
  return (
    <a
      href={AFFILIATE_URL}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`pulse-glow group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold font-semibold text-[#0a0f2c] transition-transform duration-300 hover:scale-[1.02] active:scale-95 sm:w-auto sm:hover:scale-[1.03] ${
        large ? 'px-8 py-4 text-base sm:px-10 sm:text-lg' : 'px-8 py-3.5 text-sm sm:text-base'
      }`}
    >
      <Sparkles className="h-5 w-5 flex-shrink-0" />
      <span>{label}</span>
      <ArrowRight className="h-5 w-5 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  );
}

function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="border-t border-gold/20 bg-[#060924]/95 px-4 py-3 backdrop-blur-md sm:px-6 sm:py-4">
        <div className="mx-auto flex max-w-2xl items-center gap-3">
          <div className="hidden flex-shrink-0 sm:block">
            <p className="font-serif-display text-sm italic text-gold-soft">Your gift is waiting</p>
            <p className="text-[10px] uppercase tracking-[0.15em] text-cream/40">Tap to claim now</p>
          </div>
          <a
            href={AFFILIATE_URL}
            target="_blank"
            rel="noopener noreferrer sponsored"
            className="pulse-glow flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-[#0a0f2c] transition-transform duration-200 active:scale-95 sm:flex-none"
          >
            <Sparkles className="h-5 w-5 flex-shrink-0" />
            <span className="text-sm sm:text-base">Claim Your Free Reading</span>
            <ArrowRight className="h-5 w-5 flex-shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#060924]">
      {/* Starfield background */}
      <div className="starfield pointer-events-none fixed inset-0 opacity-60" />
      <div className="pointer-events-none fixed inset-0 bg-gradient-to-b from-[#060924]/40 via-[#0a0f2c]/60 to-[#060924]" />

      {/* Floating decorative stars */}
      <div className="pointer-events-none fixed left-[8%] top-[20%] h-2 w-2 rounded-full bg-gold twinkle" />
      <div className="pointer-events-none fixed right-[12%] top-[35%] h-1.5 w-1.5 rounded-full bg-gold-soft twinkle-slow" />
      <div className="pointer-events-none fixed left-[15%] bottom-[30%] h-1 w-1 rounded-full bg-gold twinkle-slow" />
      <div className="pointer-events-none fixed right-[20%] bottom-[45%] h-1.5 w-1.5 rounded-full bg-gold-soft twinkle" />

      <main className="relative z-10 pb-20 sm:pb-0">
        {/* Hero */}
        <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 py-14 text-center sm:min-h-screen sm:py-16">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={MILKY_WAY}
              alt="Milky Way night sky"
              className="h-full w-full object-cover opacity-25"
              loading="eager"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#060924]/70 via-[#060924]/50 to-[#060924]" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="fade-up mb-5 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-soft sm:text-xs sm:tracking-[0.25em]">
              <Star className="h-3.5 w-3.5 flex-shrink-0 fill-gold text-gold" />
              Year of the Horse · 2026
            </div>

            <h1 className="fade-up-delay-1 font-serif-display text-[2.25rem] leading-[1.1] sm:text-6xl">
              A sweet gift has been
              <span className="shimmer block font-medium italic">left for you today</span>
            </h1>

            <p className="fade-up-delay-2 mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream/75 sm:mt-6 sm:text-lg">
              Someone very special is looking out for you. A kind angel has already covered the
              entire cost of your <em className="text-gold-soft not-italic">Year of the Horse 2026</em> reading —
              and cleared the way for a huge wave of luck, money, and true love to enter your life.
            </p>

            <div className="fade-up-delay-3 mt-8 flex flex-col items-center gap-4 sm:mt-9 sm:gap-5">
              <CtaButton label="Claim Your Free Reading" large />
              <p className="text-[10px] uppercase tracking-[0.2em] text-cream/40 sm:text-xs">
                Your angel is waiting right now
              </p>
            </div>

            <div className="fade-up-delay-4 mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2.5 text-[11px] text-cream/50 sm:mt-12 sm:gap-x-6 sm:gap-y-3 sm:text-xs">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 flex-shrink-0 text-gold/70" /> Private & confidential
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Gift className="h-4 w-4 flex-shrink-0 text-gold/70" /> Cost already covered
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 flex-shrink-0 text-gold/70" /> Ready in moments
              </span>
            </div>
          </div>

          {/* Scroll hint */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-cream/30 sm:bottom-8">
            <ChevronDown className="h-6 w-6 animate-bounce" />
          </div>
        </section>

        {/* The Message — Swipe 2 inspired */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-3xl">
            <div className="float-soft mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/5 sm:mb-8 sm:h-16 sm:w-16">
              <Quote className="h-6 w-6 text-gold sm:h-7 sm:w-7" />
            </div>

            <div className="rounded-2xl border border-gold/20 bg-[#0a0f2c]/60 p-6 backdrop-blur-sm sm:p-10">
              <p className="font-serif-display text-xl leading-relaxed text-cream/90 sm:text-2xl">
                Something strange showed up when I opened your chart this morning.
              </p>
              <p className="mt-5 text-base leading-relaxed text-cream/70">
                A debt on it had <span className="text-gold-soft">already been paid</span>.
                Not by you — by someone standing behind you, someone who has been watching your
                struggle far longer than you know.
              </p>
              <p className="mt-5 text-base leading-relaxed text-cream/70">
                An angel cleared the way for your luck, your money, and your love this year.
                The gift is sitting there right now, with <span className="text-gold-soft">your name on it</span>.
              </p>

              <div className="mt-8 flex items-center gap-3">
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
                <span className="font-serif-display text-lg italic text-gold">Sarah</span>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
              </div>
              <p className="mt-2 text-center text-[10px] uppercase tracking-[0.2em] text-cream/40 sm:text-xs">
                Master Sarah · Your Astrology Language
              </p>
            </div>

            <div className="mt-8 text-center sm:mt-10">
              <CtaButton label="Open Your Gift" />
            </div>
          </div>
        </section>

        {/* What's waiting for you */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-center font-serif-display text-3xl sm:text-4xl">
              What's waiting for you
            </h2>
            <div className="mx-auto mt-3 h-px w-24 bg-gradient-to-r from-transparent via-gold to-transparent" />

            <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-3 sm:gap-6">
              {[
                { icon: TrendingUp, title: 'A Wave of Luck', text: 'The path the stars have opened for you this year — and the exact moments to step through it.' },
                { icon: Coins, title: 'Money Cleared', text: 'The debt on your chart has been paid. See what abundance is already moving toward you.' },
                { icon: Heart, title: 'True Love', text: 'The energy someone special has been sending your way — and how to let it finally reach you.' },
              ].map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-gold/15 bg-[#0a0f2c]/50 p-6 text-center transition-all duration-300 hover:border-gold/40 hover:bg-[#0a0f2c]/80 sm:p-7"
                >
                  <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-gold/30 bg-gold/5 transition-colors duration-300 group-hover:bg-gold/10 sm:mb-5">
                    <Icon className="h-6 w-6 text-gold" />
                  </div>
                  <h3 className="font-serif-display text-xl text-gold-soft">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/65">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* The Horse — visual break */}
        <section className="relative overflow-hidden px-5 py-20 sm:py-24">
          <div className="absolute inset-0">
            <img
              src={HORSE}
              alt="Horse silhouette at sunset"
              className="h-full w-full object-cover opacity-30"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060924] via-[#060924]/60 to-[#060924]" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <p className="text-[10px] uppercase tracking-[0.25em] text-gold/70 sm:text-xs sm:tracking-[0.3em]">The Year of the Horse</p>
            <h2 className="mt-4 font-serif-display text-3xl leading-tight sm:text-5xl">
              The Horse carries luck to those
              <span className="block italic text-gold-soft">who are ready to receive it</span>
            </h2>
            <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-cream/70 sm:mt-6">
              2026 is the Year of the Horse — a year of momentum, freedom, and sudden fortune.
              But the Horse only delivers its gifts to those who open the door. Your reading
              shows you exactly where that door is.
            </p>
            <div className="mt-8 sm:mt-9">
              <CtaButton label="See Your Path Ahead" large />
            </div>
          </div>
        </section>

        {/* Urgency / countdown */}
        <section className="relative px-5 py-16 sm:py-20">
          <div className="mx-auto max-w-2xl rounded-2xl border border-gold/25 bg-gradient-to-b from-gold/[0.07] to-transparent p-6 text-center sm:p-12">
            <div className="mb-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-gold/80 sm:text-xs sm:tracking-[0.25em]">
              <Clock className="h-4 w-4 flex-shrink-0" /> Master Sarah can only hold this for a little longer
            </div>
            <h2 className="font-serif-display text-2xl sm:text-3xl">
              Your gift is reserved — but not for long
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-cream/60">
              The angel who covered your reading asked that it be claimed before the energy shifts.
            </p>
            <div className="mt-7 sm:mt-8">
              <CountdownTimer />
            </div>
            <div className="mt-8 sm:mt-9">
              <CtaButton label="Claim It Before It's Gone" large />
            </div>
          </div>
        </section>

        {/* Final testimonial-style reassurance */}
        <section className="relative px-5 py-14 sm:py-16">
          <div className="mx-auto max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-gold/15 bg-[#0a0f2c]/50">
              <div className="grid sm:grid-cols-2">
                <div className="relative min-h-[180px] sm:min-h-[200px]">
                  <img
                    src={ZODIAC}
                    alt="Astrology chart and zodiac symbols"
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 sm:p-8">
                  <div className="mb-3 flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 flex-shrink-0 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="font-serif-display text-lg italic leading-relaxed text-cream/85">
                    "I wasn't going to open it. Something told me to. Three weeks later the
                    call I'd been praying for came. I don't believe in coincidence anymore."
                  </p>
                  <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-cream/40 sm:text-xs">
                    — A reader who said yes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="relative px-5 pb-24 pt-8 text-center sm:pb-24">
          <div className="mx-auto max-w-xl">
            <Sparkles className="mx-auto mb-5 h-8 w-8 text-gold" />
            <h2 className="font-serif-display text-3xl sm:text-4xl">
              Your angel is waiting right now
              <span className="block italic text-gold-soft">to show you the beautiful path ahead</span>
            </h2>
            <p className="mt-5 text-sm text-cream/60">
              Just tap below to open your gift and let the good energy in.
            </p>
            <div className="mt-8">
              <CtaButton label="Claim Your Reading Gift" large />
            </div>
          </div>
        </section>

        {/* Footer / disclosure */}
        <footer className="border-t border-gold/10 px-5 py-10">
          <div className="mx-auto max-w-2xl text-center text-[11px] leading-relaxed text-cream/35">
            <p>
              Your Astrology Language provides personalized astrology readings for entertainment
              purposes only. Individual results may vary. This page contains affiliate links —
              if you choose to continue after your reading, we may receive a commission at no
              extra cost to you.
            </p>
            <p className="mt-3">
              © {new Date().getFullYear()} Your Astrology Language · Year of the Horse 2026
            </p>
          </div>
        </footer>
      </main>

      <StickyCta />
    </div>
  );
}

export default App;
