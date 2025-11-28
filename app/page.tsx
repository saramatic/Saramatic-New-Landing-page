import Image from "next/image";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#FFF9F9]">
      <div className="mx-auto max-w-6xl px-4 py-8 lg:py-12">
        {/* HEADER */}
        <header className="mb-10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Image
              src="/Logo.png"
              alt="Saramatic logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="leading-tight">
              <p className="text-sm font-semibold text-[#0B4F6C]">Saramatic</p>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#A3769F]">
                The Saramatic Way
              </p>
            </div>
          </div>

          <a
            href="https://saramatic.com"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0B4F6C] px-5 py-2 text-xs font-medium text-white shadow-md hover:bg-[#006D6F] transition"
          >
            Order Your Planner
          </a>
        </header>

        {/* HERO */}
        <section className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
          <div>
            <p className="text-xs font-semibold tracking-[0.3em] text-[#A3769F] uppercase mb-4">
              A different kind of affirmation journal
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#0B4F6C] leading-tight mb-4">
              A yearly affirmation practice that holds both your light and your
              shadow.
            </h1>

            <p className="text-base sm:text-lg text-[#514241] mb-6">
              Affirmations for real life — not just your “best self” days.
            </p>

            <p className="text-sm sm:text-base text-slate-700 mb-6 max-w-xl">
              The Saramatic Way helps you grow at a pace that feels human —
              grounded, honest, and steady. Each day pairs a Light and Shadow
              affirmation with a guided ChatGPT prompt and journaling space, so
              you&apos;re not just saying affirmations — you&apos;re actually
              becoming them.
            </p>

            <ul className="space-y-2 text-sm sm:text-base text-slate-700 mb-8">
              <li className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#A3769F]" />
                <span>Daily Light + Shadow affirmations that tell the truth</span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#0B4F6C]" />
                <span>
                  Built-in ChatGPT prompts so you can have a real conversation with
                  yourself
                </span>
              </li>
              <li className="flex gap-2">
                <span className="mt-1 h-2 w-2 rounded-full bg-[#F7C9C9]" />
                <span>
                  Full planner structure — yearly, quarterly, monthly, weekly, and
                  daily
                </span>
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
              <a
                href="https://saramatic.com"
                className="inline-flex items-center justify-center rounded-full bg-[#0B4F6C] px-6 py-2.5 text-sm font-medium text-white shadow-md hover:bg-[#006D6F] transition"
              >
                Order Your Copy Today
              </a>
              <p className="text-xs sm:text-sm text-slate-600 max-w-xs">
                One Light, one Shadow, and one small step at a time — supported by
                a planner that fits your actual life.
              </p>
            </div>
          </div>

          {/* Product card with journal cover */}
          <div className="relative">
            <div className="rounded-[2rem] bg-gradient-to-b from-[#F9EFF2] via-[#F7C9C9] to-[#F3E7E7] p-6 shadow-xl border border-[#F3E7E7]">
              <p className="text-center text-[11px] font-semibold tracking-[0.3em] text-[#A3769F] uppercase mb-4">
                Real growth · No toxic positivity
              </p>

              <div className="rounded-[1.75rem] overflow-hidden bg-white shadow-md flex justify-center px-4 py-6">
                <Image
                  src="/planner-cover.png"
                  alt="The Saramatic Affirmation Journal & Daily Planner cover"
                  width={540}
                  height={700}
                  priority
                  className="h-auto w-full max-w-[320px] object-contain"
                />
              </div>

              <div className="mt-4 text-center text-xs text-slate-600">
                <h3 className="font-semibold text-sm text-[#0B4F6C]">
                  The Saramatic Affirmation Journal &amp; Daily Planner
                </h3>
                <p className="mt-1">
                  A full 2026 planner built around quarterly seasons — Seed, Bloom,
                  Flourish, and Harvest — with monthly themes, weekly sub-themes,
                  and daily Light + Shadow affirmations.
                </p>

                <a
                  href="https://saramatic.com"
                  className="mt-3 inline-flex items-center justify-center rounded-full bg-[#0B4F6C] px-4 py-2 text-xs font-medium text-white shadow hover:bg-[#006D6F] transition"
                >
                  See details &amp; order
                </a>
              </div>
            </div>
          </div>
        </section>


        {/* THE SARAMATIC WAY + LIGHT/SHADOW DEFINITIONS */}
        <section className="mt-16 lg:mt-20">
          <div className="rounded-[2rem] bg-gradient-to-b from-[#F9EFF2] via-[#F7C9C9] to-[#F3E7E7] shadow-sm px-6 py-8 sm:px-10 sm:py-10">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#0B4F6C] mb-3">
              The Saramatic Way
            </h2>
            <p className="text-sm sm:text-base text-slate-700 mb-4 max-w-3xl">
              The Saramatic Way is an approach to affirmations and self-growth
              built on honesty, reflection, and emotional balance. Real change
              doesn&apos;t come from pretending everything&apos;s fine — it comes
              from meeting yourself where you actually are and choosing to grow
              through it with compassion.
            </p>
            <p className="text-sm sm:text-base text-slate-700 mb-8 max-w-3xl">
              Every page is crafted to make self-reflection feel approachable,
              structured, and human. It&apos;s more than a journal — it&apos;s a
              daily practice of awareness, acceptance, and authentic growth, one
              week, one truth, one breakthrough at a time.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-[#FFF9F9] border border-[#F3E7E7] p-5">
                <h3 className="text-sm font-semibold text-[#783B5A] mb-1">
                  What is a Light Affirmation?
                </h3>
                <p className="text-sm text-slate-700">
                  The Light affirmation represents your intention — the part of you
                  that&apos;s stretching toward clarity, confidence, or possibility.
                  It&apos;s the direction you&apos;re moving. Light shows you what&apos;s
                  possible and anchors your day in hope, courage, and self-trust.
                </p>
              </div>

              <div className="rounded-2xl bg-[#FFF9F9] border border-[#F3E7E7] p-5">
                <h3 className="text-sm font-semibold text-[#783B5A] mb-1">
                  What is a Shadow Affirmation?
                </h3>
                <p className="text-sm text-slate-700">
                  The Shadow affirmation represents the challenge, resistance, or
                  fear that naturally rises when you try to grow. It isn&apos;t the
                  enemy — it&apos;s information. Shadow work helps you understand
                  what&apos;s blocking the path instead of ignoring it, so you can
                  respond with awareness instead of reacting from autopilot.
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm text-slate-700 max-w-3xl">
              Together, Light and Shadow create emotional contrast — the most
              powerful way to build real, lasting change. You&apos;re not forcing
              yourself to &quot;stay positive&quot;; you&apos;re learning to hold
              the whole truth of your experience and move forward anyway.
            </p>
          </div>
        </section>

        {/* WHY SARAMATIC FEELS DIFFERENT */}
        <section className="mt-16 lg:mt-20">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#0B4F6C] mb-6">
            Why Saramatic feels different
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4 rounded-2xl bg-white/80 border border-[#F3E7E7] p-5">
              <div className="mt-1 h-9 w-9 flex items-center justify-center rounded-full bg-[#F7C9C9] text-[#783B5A] text-sm font-semibold">
                01
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#514241] mb-1">
                  Built for real emotions, not forced positivity
                </h3>
                <p className="text-sm text-slate-700">
                  Instead of telling you to &quot;just think positive,&quot; the
                  journal makes space for doubt, fear, fatigue, and hope to sit at
                  the same table. You learn to move with compassion, not pressure.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl bg-white/80 border border-[#F3E7E7] p-5">
              <div className="mt-1 h-9 w-9 flex items-center justify-center rounded-full bg-[#F9EFF2] text-[#A3769F] text-sm font-semibold">
                02
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#514241] mb-1">
                  ChatGPT prompts that deepen, not distract
                </h3>
                <p className="text-sm text-slate-700">
                  Each day includes a gentle system + user prompt you can paste
                  into ChatGPT. Instead of repeating the same line all day, you get
                  a guided conversation that helps you unpack what the affirmation
                  really means in your life — then you can capture what resonates
                  on the journaling page.
                </p>
              </div>
            </div>

            <div className="flex gap-4 rounded-2xl bg-white/80 border border-[#F3E7E7] p-5">
              <div className="mt-1 h-9 w-9 flex items-center justify-center rounded-full bg-[#CFB4A1] text-white text-sm font-semibold">
                03
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#514241] mb-1">
                  A planner and a practice in one
                </h3>
                <p className="text-sm text-slate-700">
                  Yearly vision, quarterly themes, monthly calendars, weekly
                  breakdowns, daily pages, goals, tasks, and time-blocking — all
                  woven together with your Light and Shadow work, so growth becomes
                  part of your actual schedule, not something you do on the side.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* HOW THE SYSTEM FLOWS (TEAL GRADIENT) */}
        <section className="mt-16 lg:mt-20">
          <div className="rounded-3xl bg-gradient-to-r from-[#0B4F6C] to-[#006D6F] px-6 py-8 sm:px-10 sm:py-10 text-white shadow-lg">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4">
              How the year unfolds inside the planner
            </h2>
            <p className="text-sm sm:text-base mb-4 max-w-3xl text-[#F9EFF2]">
              The entire system is designed to feel like a story arc — not a list
              of disconnected pages.
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <ul className="space-y-3 text-sm">
                <li>
                  <span className="font-semibold">Quarterly themes:</span> Seed,
                  Bloom, Flourish, Harvest — four seasons of growth that give your
                  year a clear emotional rhythm.
                </li>
                <li>
                  <span className="font-semibold">Monthly themes:</span> each month
                  sits inside its quarter, with a focus that carries the bigger
                  story forward.
                </li>
                <li>
                  <span className="font-semibold">Weekly sub-themes:</span> smaller
                  steps that make the month&apos;s theme practical and relatable.
                </li>
              </ul>

              <ul className="space-y-3 text-sm">
                <li>
                  <span className="font-semibold">Weekly Shadow affirmation:</span>{" "}
                  one honest challenge you work with all week long.
                </li>
                <li>
                  <span className="font-semibold">Daily Light affirmation:</span> a
                  new supportive truth each day that speaks directly to that
                  week&apos;s Shadow.
                </li>
                <li>
                  <span className="font-semibold">ChatGPT + journaling:</span>{" "}
                  prompts and writing space to turn those ideas into actual
                  insight, decisions, and habits.
                </li>
              </ul>
            </div>

            <p className="mt-5 text-xs sm:text-sm text-[#F9EFF2]/90 max-w-3xl">
              Over time, the repetition of Light + Shadow, plus the rhythm of
              quarterly and monthly themes, gently rewires how you talk to
              yourself — without ever asking you to pretend you&apos;re somewhere
              you&apos;re not.
            </p>
          </div>
        </section>

        {/* DAILY PAGE EXAMPLE */}
        <section className="mt-16 lg:mt-20 mb-14">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] items-center">

            {/* Unified gradient card matching planner cover card */}
            <div className="rounded-[2rem] bg-gradient-to-b from-[#F9EFF2] via-[#F7C9C9] to-[#F3E7E7] p-6 shadow-xl border border-[#F3E7E7]">

              <p className="text-center text-[11px] font-semibold tracking-[0.3em] text-[#A3769F] uppercase mb-4">
                Daily page example
              </p>

              <div className="flex justify-center">
                <Image
                  src="/example_of_affirmations_layout.png"
                  alt="Example layout of a Saramatic daily affirmation page"
                  width={1545}
                  height={2000}
                  className="h-auto w-full max-w-[460px] rounded-[1.2rem] object-contain shadow-md"
                />
              </div>

              <p className="mt-4 text-[11px] text-slate-500 text-center">
                Example layout for a daily page. Final artwork, themes, and dates will vary.
              </p>
            </div>

            {/* TEXT SECTION: perfectly centered */}
            <div className="flex flex-col justify-center h-full text-center lg:text-left">
              <h2 className="text-lg sm:text-xl font-semibold text-[#0B4F6C] mb-3">
                What a single day can hold
              </h2>

              <p className="text-sm sm:text-base text-slate-700 mb-4">
                Each daily spread weaves together your Light and Shadow affirmations,
                a short explanation, ChatGPT prompts, and space to capture what emerges —
                along with your normal planner details like tasks, notes, and schedule.
              </p>

              <ul className="space-y-3 text-sm text-slate-700 mb-4 text-left mx-auto lg:mx-0">
                <li>• A Light affirmation that points you toward possibility</li>
                <li>• A Shadow affirmation that names the real challenge</li>
                <li>• System + User prompts you can paste into ChatGPT</li>
                <li>• Journaling space to record insights or everyday life</li>
                <li>• Room for your plans, to-dos, and small wins</li>
              </ul>

              <p className="text-xs text-slate-500 mb-4">
                You can use the prompts daily, occasionally, or only when something big is stirring —
                the structure is there to support you, not overwhelm you.
              </p>

              <div className="flex justify-center lg:justify-start">
                <a
                  href="https://saramatic.com"
                  className="inline-flex items-center justify-center rounded-full bg-[#A3769F] px-6 py-2.5 text-sm font-medium text-white shadow-md hover:bg-[#783B5A] transition"
                >
                  Order Your Planner
                </a>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}
