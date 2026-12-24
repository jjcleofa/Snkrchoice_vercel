import type { Metadata } from "next";

export const metadata: Metadata = { title: "Delivery, payment and returns", description: "How delivery, payment, returns and sizing work at Snkrchoice on Curaçao." };

// DRAFT TEXT: check every section against how Snkrchoice really works before launch.
// Mollie reviews this page (terms, returns, contact) when activating the account.
export default function Info() {
  return (
    <>
      <div className="head page-head grid">
        <h1>Delivery, payment & returns</h1>
      </div>
      <div className="prose">
        <section className="grid" id="delivery">
          <h2>Delivery</h2>
          <p>Every pair on this site is in stock on Curaçao. Once your payment is confirmed, we contact you by phone or email to plan delivery to the address you gave at checkout.</p>
        </section>
        <section className="grid" id="payment">
          <h2>Payment</h2>
          <p>Prices are shown in Caribbean guilders (XCG). Payment runs through Mollie, a licensed payment provider. Because Mollie does not process XCG, the amount is converted at the fixed rate shown at checkout; your bank statement shows the converted amount.</p>
        </section>
        <section className="grid" id="returns">
          <h2>Returns</h2>
          <p>Wrong size or a problem with your pair? Email us before you send anything back and we will work it out with you. Pairs must be unworn and in their original box.</p>
        </section>
        <section className="grid" id="sizes">
          <h2>Sizing</h2>
          <p>All sizes are US. Each product page lists the sizes in stock; sold-out sizes are crossed out. Not sure? Email us with your usual size and the model you want.</p>
        </section>
        <section className="grid" id="terms">
          <h2>Terms</h2>
          <p>By placing an order you agree to pay the price shown at checkout. An order is confirmed once Mollie confirms the payment. If a pair turns out to be unavailable after payment, we refund the full amount.</p>
        </section>
        <section className="grid" id="privacy">
          <h2>Privacy</h2>
          <p>We use your name, email, phone and address only to process and deliver your order. Payment details are handled by Mollie and never reach our servers. We do not sell your data.</p>
        </section>
        <section className="grid" id="contact">
          <h2>Contact</h2>
          <p>
            Email <a href="mailto:orders@snkrchoice.example">orders@snkrchoice.example</a>.
          </p>
        </section>
      </div>
    </>
  );
}
