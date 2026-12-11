import Icon from '../components/Icons.jsx';
import usePageTitle from '../components/usePageTitle.js';
import HeroBackdrop from '../components/HeroBackdrop.jsx';
import Reveal from '../components/Reveal.jsx';
import ClosingBand from '../components/ClosingBand.jsx';

const MAIL = 'mailto:denzel@tuyeni.app?subject=AI%20training%20enquiry';

const outcomes = [
  ['Write and summarise faster', 'Reports, letters, emails and meeting notes drafted in minutes, then checked and finished by you.'],
  ['Read your own numbers', 'Ask plain questions of a spreadsheet or a month of sales, and get an answer you can check.'],
  ['Hand routine work to an agent', 'An AI agent does a repeated job for you, such as preparing a weekly file or sorting incoming requests.'],
  ['Know what not to share', 'What must never go into an AI tool: customer details, prices before they are announced, anything confidential.'],
];
const roles = [
  ['Owners and directors', 'What AI can and cannot do for the business, where it saves time first, and what it costs to run.'],
  ['Head office and admin', 'Drafting, summarising long documents, working with spreadsheets, and keeping records tidy.'],
  ['Managers and supervisors', 'Incident reports, rosters and shift notes from a phone, and daily summaries for the people above them.'],
  ['Front-line staff', 'Short, practical sessions in plain language, built around the tasks they already do.'],
];
const steps = [
  ['A free first session', 'One team of your choice, about ninety minutes, on your premises. People bring their own real tasks.'],
  ['Training by role', 'Sessions shaped for each group, using your documents and your way of working, not generic examples.'],
  ['An agent built for you', 'Where a task repeats every week, we set up an AI agent to do it and teach your team to run and check it.'],
  ['Follow-up', 'We come back after a few weeks to see what stuck, answer questions and fix what did not work.'],
];
const agent = [
  ['An assistant answers questions', 'You ask, it replies. Useful, but you do every step yourself.'],
  ['An agent does the job', 'You give it a task. It works through the steps, uses your files and tools, and brings back the result for you to check.'],
];

function Head({ label, title, lede }) {
  return (
    <Reveal className="grid gap-6 pb-14 lg:grid-cols-12">
      <p className="label lg:col-span-3 lg:pt-4">{label}</p>
      <div className="lg:col-span-9">
        <h2 className="h2">{title}</h2>
        {lede && <p className="lede mt-6 max-w-2xl">{lede}</p>}
      </div>
    </Reveal>
  );
}

export default function Training() {
  usePageTitle('AI training');
  return (
    <main className="pt-[72px]">
      <section className="relative overflow-hidden">
        <HeroBackdrop intensity="soft" />
        <div className="wrap relative z-10 pb-20 pt-12 sm:pb-28 sm:pt-20">
          <p className="label flex items-center gap-3"><span className="jewel h-px w-8" />AI training</p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h1 className="display text-[40px] text-white sm:text-[64px] lg:col-span-8 lg:text-[68px] xl:text-[76px]">
              Teach your team to work with AI, <span className="text-white/45">on the work they already do.</span>
            </h1>
            <div className="lg:col-span-4 lg:pb-3">
              <p className="lede">Hands-on training in AI tools and AI agents for Namibian businesses. We start with one free session.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={MAIL} className="btn-solid">Book the free session <Icon name="arrow" /></a>
                <a href="#how-it-works" className="btn-line">How it works</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-ink py-24 sm:py-32">
        <div className="wrap">
          <Head label="What people leave with" title="Skills they use the next morning." />
          <div className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {outcomes.map(([t, d], i) => (
              <Reveal key={t} delay={i * 70} className="border-b border-line py-10 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <h3 className="font-display text-[21px] font-semibold tracking-[-0.015em] text-white">{t}</h3>
                <p className="body mt-3">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-24 sm:py-32">
        <div className="wrap">
          <Head label="Assistants and agents" title="The difference, in plain language" lede="Most people have tried an AI assistant. Fewer have put an agent to work. We teach both." />
          <div className="grid border-t border-line md:grid-cols-2 md:divide-x md:divide-line">
            {agent.map(([t, d], i) => (
              <Reveal key={t} delay={i * 80} className="border-b border-line py-12 md:border-b-0 md:px-10 md:first:pl-0 md:last:pr-0">
                <h3 className="font-display text-[26px] font-medium tracking-[-0.02em] text-white">{t}</h3>
                <p className="body mt-5">{d}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-14 max-w-3xl">
            <p className="body">We use agents in our own company. One of ours prepares the settlement file for driver fuel each period, so the figures are ready to check, not built by hand. We teach what we use.</p>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-ink py-24 sm:py-32">
        <div className="wrap">
          <Head label="Who it is for" title="Shaped for each role" />
          <dl className="grid gap-x-16 border-t border-line lg:grid-cols-2">
            {roles.map(([t, d]) => (
              <div key={t} className="grid gap-2 border-b border-line py-6 sm:grid-cols-5 sm:gap-6">
                <dt className="text-[15px] font-medium text-white sm:col-span-2">{t}</dt>
                <dd className="body sm:col-span-3">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-[72px] border-t border-line py-24 sm:py-32">
        <div className="wrap">
          <Head label="How it works" title="Start small, then build." />
          <ol className="grid border-t border-line sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {steps.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 70} className="border-b border-line py-10 lg:border-b-0 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                <span className="font-mono text-[11px] text-white/45">0{i + 1}</span>
                <h3 className="mt-8 font-display text-[21px] font-semibold tracking-[-0.015em] text-white">{t}</h3>
                <p className="body mt-3">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <ClosingBand
        label="AI training"
        title="Start with one session."
        text="Tell us which team you would start with and what their week looks like. The first session is free."
      />
    </main>
  );
}
