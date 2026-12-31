import "../styles.css";
import "./editorial.css";
import { SectionReveals } from "./motion-details";

const sitePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata = {
  title: "Infant Child Care in Toledo, Ohio | Toledo Care Guide",
  description: "Find licensed infant care in Toledo and Lucas County. Get a free local referral, compare quotes and find help with costs.",
  alternates: { canonical: "https://dieumercimaki.github.io/toledo-infant-care/" },
};

export const viewport = { themeColor: "#f6f1e7" };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="masthead shell">
          <a className="brand" href={sitePath + "/"}><span className="mark" aria-hidden="true">✳</span> Toledo Care Guide</a>
          <nav aria-label="Main navigation">
            <a href={sitePath + "/#find"}>Find care</a>
            <a href={sitePath + "/#questions"}>What to ask</a>
            <a href={sitePath + "/#costs"}>Help with costs</a>
            <a href={sitePath + "/#compare"}>Compare quotes</a>
          </nav>
        </header>
        {children}
        <footer className="shell site-footer">
          <div><strong>Toledo Care Guide</strong><p>Independent resource for families in Lucas County.</p></div>
          <a className="link" href={sitePath + "/#find"}>Find licensed care <span aria-hidden="true">↗</span></a>
        </footer>
        <SectionReveals />
      </body>
    </html>
  );
}
