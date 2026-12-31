const sitePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata = {
  title: "When Toledo Infant Care Waitlists Are Full | Toledo Care Guide",
  description: "What to do when Toledo infant daycares are full, including free referrals, follow-up questions and ways to widen your search.",
  alternates: { canonical: "https://dieumercimaki.github.io/toledo-infant-care/waitlists/" },
};

export default function Waitlists() {
  return (
    <main id="main" className="shell waitlist">
      <div className="waitlist-intro">
        <a className="link" href={sitePath + "/#find"}><span aria-hidden="true">←</span> Back to finding care</a>
        <h1>When infant programs <em>are full.</em></h1>
        <p className="lede">Keep your target start date in view. Give the next provider your baby’s age on that date and the days and hours you need.</p>
      </div>
      <ol className="waitlist-plan">
        <li data-reveal>
          <h2>Ask when to call back</h2>
          <p>Ask whether the program has an estimated opening, how it contacts families, and how much time you’ll have to accept. Before paying a waitlist fee, ask for the refund policy in writing.</p>
        </li>
        <li data-reveal>
          <h2>Look along your commute</h2>
          <p>Search ZIP codes near home and work. Include licensed family child care homes and centers. If your schedule allows it, ask whether a part-time start could lead to the days you need.</p>
          <a className="link" href="https://childcaresearch.ohio.gov/">Open Ohio Child Care Search <span aria-hidden="true">↗</span></a>
        </li>
        <li data-reveal>
          <h2>Call the local referral team</h2>
          <p>Tell YWCA Northwest Ohio which ZIP codes and schedules work for you. Ask for more programs that serve infants, then confirm any opening with the provider.</p>
          <a className="button" href="tel:+14192555519">Call 419-255-5519 <span aria-hidden="true">↗</span></a>
        </li>
      </ol>
      <a className="link" href={sitePath + "/#questions"}>Prepare your call sheet <span aria-hidden="true">→</span></a>
    </main>
  );
}
