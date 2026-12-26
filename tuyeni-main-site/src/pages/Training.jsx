import usePageTitle from '../components/usePageTitle.js';
import PageHead from '../components/PageHead.jsx';
import ClosingBand from '../components/ClosingBand.jsx';

const MAIL = `mailto:denzel@tuyeni.app?subject=${encodeURIComponent('AI training enquiry')}`;

// The same weekly job, done two ways. true = the AI does it.
const job = [
  ['Collect the sales file from each branch', false, true],
  ['Put them together in one sheet', false, true],
  ['Find what changed since last week', true, true],
  ['Write the summary', true, true],
  ['Check it before it goes out', false, false],
];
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

function Who({ ai }) {
  return <span className={`inline-flex min-h-[34px] min-w-[58px] items-center justify-center rounded-[4px] px-3 text-[15px] font-semibold ${ai ? 'bg-royal text-white' : 'bg-white text-navy ring-2 ring-inset ring-navy'}`}>{ai ? 'AI' : 'You'}</span>;
}

export default function Training() {
  usePageTitle('AI training');
  return (
    <main id="main">
      <PageHead wide title="Teach your team to work with AI, on the work they already do." lede="Hands-on training in AI tools and AI agents for Namibian businesses. We start with one free session.">
        <a href={MAIL} className="btn">Book the free session</a>
      </PageHead>

      <section className="bg-wash">
        <div className="section wrap grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
          <div>
            <h2 className="t2">An assistant answers. An agent does the job.</h2>
            <p className="lede mt-6">Most people have tried an AI assistant. Fewer have put an agent to work. Here is the same weekly job done both ways. We teach both, and in both a person checks the result.</p>
          </div>
          <table className="w-full self-start text-left text-navy">
            <caption className="sr-only">Who does each step of a weekly sales summary</caption>
            <thead><tr className="align-bottom text-[16px] leading-snug"><th className="pb-4 font-semibold">Weekly sales summary</th><th className="w-[96px] pb-4 pr-4 font-semibold sm:w-[170px]">With an assistant</th><th className="w-[70px] pb-4 font-semibold sm:w-[120px]">With an agent</th></tr></thead>
            <tbody>
              {job.map(([t, a, b]) => (
                <tr key={t} className="border-t border-line"><td className="py-4 pr-4 text-[17px] leading-snug">{t}</td><td className="py-4"><Who ai={a} /></td><td className="py-4"><Who ai={b} /></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="t2 max-w-[16ch]">Skills they use the next morning</h2>
        <div className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
          {outcomes.map(([t, d]) => <div key={t}><h3 className="t3">{t}</h3><p className="copy mt-3">{d}</p></div>)}
        </div>
      </section>

      <section className="on-blue bg-navy text-white/85">
        <div className="section wrap grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <h2 className="t2 !text-white">Shaped for each role</h2>
            <p className="mt-6 max-w-[42ch] text-[19px]">We teach what we use. We work with AI agents in our own company every week.</p>
          </div>
          <dl>
            {roles.map(([t, d]) => (
              <div key={t} className="grid gap-1 border-t border-white/25 py-6 sm:grid-cols-[210px_1fr] sm:gap-6"><dt className="text-[20px] font-semibold leading-snug text-white">{t}</dt><dd>{d}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section id="how-it-works" className="section wrap">
        <h2 className="t2">Start small, then build</h2>
        <ol className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t}>
              <span className="title tnum block text-[56px] !text-royal">{i + 1}</span>
              <h3 className="t3 mt-4">{t}</h3><p className="mt-3 text-[16px]">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <ClosingBand title="Start with one session." text="Tell us which team you would start with and what their week looks like. The first session is free." cta="Book the free session" subject="AI training enquiry" />
    </main>
  );
}
