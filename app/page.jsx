import { Checklist, QuoteForm } from "./care-tools";

export default function Home() {
  return <>
<a className="skip" href="#main">Skip to content</a>
  <header className="masthead shell">
    <a className="brand" href="#" aria-label="Toledo Care Guide home"><span className="mark" aria-hidden="true">✳</span> Toledo Care Guide</a>
    <nav aria-label="Main navigation">
      <a href="#find">Find care</a>
      <a href="#costs">Help with costs</a>
      <a href="#questions">What to ask</a>
      <a href="#compare">Compare quotes</a>
    </nav>
  </header>
  <main id="main">
    <section className="hero shell" aria-labelledby="title">
      <div className="intro">
        <p className="location">Toledo &amp; Lucas County, Ohio</p>
        <h1 id="title">Find infant care <em>in Toledo.</em></h1>
        <p className="lede">See where to look for licensed infant care, what to ask about openings, and who can help you pay for it.</p>
        <a className="button" href="#find">Start your search <span aria-hidden="true">↘</span></a>
      </div>
      <img className="hero-image" src={(process.env.NEXT_PUBLIC_BASE_PATH || "") + "/assets/parent-and-baby.jpg"} alt="A mother holds her baby beside a crib" fetchPriority="high" />
    </section>

    <section className="steps shell" id="find" aria-labelledby="find-title">
      <div className="section-heading">
        <h2 id="find-title">Where to look first</h2>
        <p>Start with the state directory. If the programs on your list are full, call the local referral team.</p>
      </div>
      <div className="routes">
        <article>
          <h3>Search licensed programs</h3>
          <p>In Ohio Child Care Search, select <strong>Lucas County</strong> or enter your ZIP code. Compare centers and family child care homes, review inspection reports, and call to confirm the age range and openings.</p>
          <a className="link" href="https://childcaresearch.ohio.gov/">Open Ohio Child Care Search <span aria-hidden="true">↗</span></a>
        </article>
        <article>
          <h3>Talk to someone in Toledo</h3>
          <p>YWCA of Northwest Ohio offers free referrals. Have your start date, your baby’s age at that date, your schedule and the areas you can travel to ready.</p>
          <a className="link" href="tel:+14192555519">Call YWCA at 419-255-5519 <span aria-hidden="true">↗</span></a>
          <p className="small">Monday to Friday, 8:30 a.m.–5 p.m. <a href="https://www.ywcanwo.org/child-care-resource-referral">Referral details</a></p>
        </article>
      </div>
      <aside className="local-note">
        <p>The Ohio Department of Children and Youth estimated that Lucas County needed <strong>680 more licensed slots for children under two</strong>. Start your search early and ask each provider when its next infant spot may open.</p>
        <a href="https://dam.assets.ohio.gov/image/upload/v1794946615/childrenandyouth.ohio.gov/For%20Partners%20and%20Providers/Ohio_Child_Care_Needs_Assessment_-_06.02.26_Approved.pdf#page=29">2026 Ohio needs assessment, Appendix B ↗</a>
      </aside>
    </section>

    <section className="check-section" id="questions">
      <div className="shell split">
        <div>
          <h2>Before you call</h2>
          <p>Pick the questions you want on hand, then copy them into your notes. Ask about a specific start date so the provider can give you a more useful answer.</p>
        </div>
        <Checklist />
      </div>
    </section>

    <section className="steps shell" id="costs" aria-labelledby="costs-title">
      <div className="section-heading">
        <h2 id="costs-title">Help paying for care</h2>
        <p>Ohio’s Publicly Funded Child Care program may help eligible families cover part or all of the cost. Ask each provider if they accept it before you pay a deposit.</p>
      </div>
      <div className="routes">
        <article>
          <h3>Check benefits and apply</h3>
          <p>Use Ohio Benefits to apply. If your household income is above the limit for Publicly Funded Child Care, ask the county about the <a href="https://childrenandyouth.ohio.gov/for-families/early-care-education/child-care-choice-program">Child Care Choice voucher</a>.</p>
          <a className="link" href="https://benefits.ohio.gov/">Go to Ohio Benefits <span aria-hidden="true">↗</span></a>
        </article>
        <article>
          <h3>Get help from the county</h3>
          <p>See the child care section in the Lucas County resource guide for program details and application options.</p>
          <a className="link" href="https://lucascountyoh.gov/DocumentCenter/View/77361/LCDJFS-Resource-Guide-PDF#page=7">Read the Lucas County guide <span aria-hidden="true">↗</span></a>
        </article>
      </div>
    </section>

    <section className="steps shell" id="compare" aria-labelledby="compare-title">
      <div className="section-heading">
        <h2 id="compare-title">Compare two quotes</h2>
        <p>Enter two prices before you pay a deposit. Monthly averages use 52 weeks over 12 months. Enter recurring charges for the same care schedule.</p>
      </div>
      <QuoteForm />
      <noscript><p>Multiply weekly prices by 52 or monthly prices by 12, then add any one-time fees to compare the first year.</p></noscript>
    </section>
    <section className="faq shell" aria-labelledby="faq-title">
      <h2 id="faq-title">Questions parents ask</h2>
      <details><summary>Does a listing mean there’s an infant opening?</summary><p>Call to check. Confirm the start date, the age your baby will be at enrollment, and whether the schedule you need is available. Ask when to follow up if there’s a waitlist.</p></details>
      <details><summary>Where can I check licensing and inspection reports?</summary><p>Look up the program in <a href="https://childcaresearch.ohio.gov/">Ohio Child Care Search</a>. Review the program’s listing, licensing status and inspection reports before arranging a visit.</p></details>
      <details><summary>What if no one can take my baby by my start date?</summary><p>Ask the YWCA referral team about centers and licensed family homes along your commute. Ask providers if the infant room has a later opening or if a part-time start would be possible.</p></details>
      <details><summary>Is Early Head Start available in Lucas County?</summary><p><a href="https://www.glcap.org/programs/child-care-education/infant-toddler-care/">Great Lakes Community Action Partnership</a> works with providers in Lucas County to offer infant and toddler care through Early Head Start. Ask about eligibility, participating locations and current openings.</p></details>
    </section>
  </main>
  <footer className="shell site-footer">
    <div><strong>Toledo Care Guide</strong><p>Independent resource for families in Lucas County.</p></div>
    <p>Photo by <a href="https://www.pexels.com/photo/a-woman-carrying-her-newborn-baby-7491189/">MART PRODUCTION</a>. <a href="https://www.pexels.com/license/">Pexels license</a>.</p>
  </footer>
  </>;
}
