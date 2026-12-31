import "../styles.css";

export const metadata = {
  title: "Infant Child Care in Toledo, Ohio | Toledo Care Guide",
  description: "Find licensed infant care in Toledo and Lucas County. Get a free local referral, compare quotes and find help with costs.",
  alternates: { canonical: "https://dieumercimaki.github.io/toledo-infant-care/" },
};

export const viewport = { themeColor: "#f6f1e7" };

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
