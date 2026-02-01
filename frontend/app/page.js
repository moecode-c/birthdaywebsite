"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ name: "", message: "" });
  const [status, setStatus] = useState("idle");
  const [noteOpen, setNoteOpen] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [sparkles, setSparkles] = useState([]);
  const [emojis, setEmojis] = useState([]);
  const [fireworks, setFireworks] = useState([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  const maxMessageLength = 500;
  const remainingMessageLength = maxMessageLength - form.message.length;

  const createHearts = (count, startId = 0) =>
    Array.from({ length: count }).map((_, index) => ({
      id: startId + index,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 6}s`,
      duration: `${8 + Math.random() * 6}s`,
    }));

  useEffect(() => {
    setHearts(createHearts(14));

    setSparkles(
      Array.from({ length: 12 }).map((_, index) => ({
        id: index,
        left: `${8 + Math.random() * 84}%`,
        top: `${10 + Math.random() * 60}%`,
        delay: `${Math.random() * 2}s`,
      }))
    );

    const emojiSet = ["🎉", "🎈", "🎂", "✨", "🥳"];
    setEmojis(
      Array.from({ length: 10 }).map((_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 6}s`,
        duration: `${10 + Math.random() * 6}s`,
        emoji: emojiSet[index % emojiSet.length],
      }))
    );

    setFireworks(
      Array.from({ length: 8 }).map((_, index) => ({
        id: index,
        left: `${10 + Math.random() * 80}%`,
        top: `${5 + Math.random() * 40}%`,
        delay: `${Math.random() * 2.5}s`,
      }))
    );
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? (window.scrollY / scrollHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.message.trim()) return;

    setStatus("loading");
    try {
      const response = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error("Request failed");

      setForm({ name: "", message: "" });
      setStatus("success");
      setTimeout(() => setStatus("idle"), 2400);
    } catch (error) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2400);
    }
  };

  const sprinkleCelebration = () => {
    const now = Date.now();
    const celebrationEmojis = ["🎉", "🎊", "🥳", "✨", "🎂", "🎈"];
    const randomEmoji =
      celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)];

    setHearts((prev) => [...prev, ...createHearts(6, now)]);
    setSparkles((prev) => [
      ...prev,
      ...Array.from({ length: 6 }).map((_, index) => ({
        id: now + index,
        left: `${8 + Math.random() * 84}%`,
        top: `${10 + Math.random() * 60}%`,
        delay: `${Math.random() * 2}s`,
      })),
    ]);
    setFireworks((prev) => [
      ...prev,
      ...Array.from({ length: 4 }).map((_, index) => ({
        id: now + index + 100,
        left: `${10 + Math.random() * 80}%`,
        top: `${5 + Math.random() * 40}%`,
        delay: `${Math.random() * 2.5}s`,
      })),
    ]);
    setEmojis((prev) => [
      ...prev,
      {
        id: now + 999,
        left: `${Math.random() * 100}%`,
        delay: "0s",
        duration: `${8 + Math.random() * 6}s`,
        emoji: randomEmoji,
      },
    ]);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-b from-pink-50 via-rose-100 to-amber-50">
      <div className="fixed left-0 top-0 z-20 h-1 w-full bg-transparent">
        <div
          className="scroll-progress"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
        {hearts.map((heart) => (
          <span
            key={heart.id}
            className="floating-heart"
            style={{
              left: heart.left,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
              bottom: "-20px",
            }}
          />
        ))}
        {sparkles.map((sparkle) => (
          <span
            key={sparkle.id}
            className="sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              animationDelay: sparkle.delay,
            }}
          />
        ))}
        {emojis.map((item) => (
          <span
            key={item.id}
            className="floating-emoji absolute select-none"
            style={{
              left: item.left,
              animationDelay: item.delay,
              animationDuration: item.duration,
              bottom: "-30px",
            }}
          >
            {item.emoji}
          </span>
        ))}
        {fireworks.map((item) => (
          <span
            key={item.id}
            className="firework absolute"
            style={{
              left: item.left,
              top: item.top,
              animationDelay: item.delay,
            }}
          />
        ))}
      </div>

      <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col gap-16 px-6 py-16">
        <section className="glass-card rounded-3xl p-10 shadow-xl">
          <div className="flex flex-col gap-6 text-center">
            <p className="mx-auto w-fit rounded-full bg-rose-100 px-4 py-1 text-sm font-semibold text-rose-600">
              ٢ فبراير ٢٠٢٦
            </p>
            <h1 className="floating-title text-4xl font-bold text-rose-900 sm:text-5xl">
              كل سنة وإنتِ طيبة يا احلي ام! 🎂
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-rose-700">
              كل سنة وإنتِ طيبة يا حبيبتي وإنتِ معانا، ربنا يخليكي لينا دايمًا.
              إنتِ فعلًا أعظم أم في العالم، وبسببك بجد بحاول أكون راجل أحسن
              ودايمًا بحاول أكون بحسن من نفسي. من غير دعمك ومساعدتك أنا ماكنتش
              حاجة، وأنا ممتن ليكي ومِدين ليكي طول عمري. مفيش حد طيب وحنين زيك،
              وباتمنالك سنين كتير جاية وذكريات أكتر سوا يا حبيبتي.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button
                onClick={() => setNoteOpen((prev) => !prev)}
                className="rounded-full bg-rose-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-rose-600"
              >
                {noteOpen ? "إغلاق المفاجأة" : "افتحي المفاجأة"}
              </button>
              <button
                onClick={sprinkleCelebration}
                className="rounded-full border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-rose-500 shadow-sm transition hover:-translate-y-1 hover:bg-rose-50"
              >
                Press me ✨
              </button>
              <span className="rounded-full border border-rose-200 bg-white px-6 py-3 text-sm font-semibold text-rose-500">
                🎉 بنحتفل بمنى
              </span>
            </div>
          </div>

          {noteOpen && (
            <div className="mt-8 rounded-2xl bg-gradient-to-r from-rose-100 to-amber-100 p-6 text-center text-rose-700 shadow-inner">
              <p className="text-lg font-semibold">
                منى، شكرًا على كل حضن وكل ضحكة وكل أكلة طعمها زي الشمس.
                إنتِ مخليانا الحياة أحلى. 💗
              </p>
            </div>
          )}
        </section>

        <section className="glass-card rounded-3xl p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-rose-800">صورنا الحلوة 📸</h2>
          <p className="mt-2 text-sm text-rose-600">لحظاتنا الحلوة سوا.</p>
          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="rounded-3xl border-4 border-rose-100 bg-rose-50 p-2 shadow-inner">
              <img
                src="/mona-photo-1.jpeg"
                alt="منى والعيلة"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
            <div className="rounded-3xl border-4 border-rose-100 bg-rose-50 p-2 shadow-inner">
              <img
                src="/mona-photo-2.jpeg"
                alt="منى والعيلة"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
            <div className="rounded-3xl border-4 border-rose-100 bg-rose-50 p-2 shadow-inner">
              <img
                src="/mona-photo-3.jpeg"
                alt="منى والعيلة"
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </div>
          <p className="mt-4 text-xs text-rose-400">منى، إنتِ أجمل احتفال.</p>
        </section>

        <section className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="glass-card rounded-3xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-rose-800">سيبي رسالة</h2>
            <p className="mt-2 text-sm text-rose-600">
              ابعت تهنئة حلوة أو ذكرى بتحبيها.
            </p>
            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-4"
            >
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="اسمك"
                className="rounded-2xl border border-rose-200 bg-white px-4 py-3 text-sm focus:border-rose-400 focus:outline-none"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="اكتب تهنئتك بعيد الميلاد..."
                rows={5}
                className="rounded-2xl border border-rose-200 bg-white px-4 py-3 text-sm focus:border-rose-400 focus:outline-none"
                maxLength={maxMessageLength}
              />
              <div className="flex items-center justify-between text-xs text-rose-400">
                <span>باقي {remainingMessageLength} حرف</span>
                <span>الحد الأقصى {maxMessageLength}</span>
              </div>
              <button
                type="submit"
                className="rounded-2xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:translate-y-[-2px] hover:bg-rose-600"
                disabled={status === "loading"}
              >
                {status === "loading" ? "جاري الإرسال..." : "ابعت محبة"}
              </button>
              {status === "success" && (
                <p className="text-sm font-semibold text-green-600">
                  الرسالة اتبعتت! ✨
                </p>
              )}
              {status === "error" && (
                <p className="text-sm font-semibold text-rose-600">
                  حصل خطأ، جرّب تاني.
                </p>
              )}
            </form>
          </div>

        </section>

        <section className="glass-card rounded-3xl p-8 text-center shadow-xl">
          <h3 className="text-2xl font-bold text-rose-800">
            إنتِ قلبنا وبيتنا 💗
          </h3>
          <p className="mt-3 text-rose-600">
            كل سنة وإنتِ طيبة يا أحلى وأحن منى في الدنيا.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {["ممتنين", "محبوبين", "مباركين", "ملهمين", "مقدّرين"].map(
              (word) => (
                <span
                  key={word}
                  className="rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-semibold text-rose-500"
                >
                  {word}
                </span>
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
