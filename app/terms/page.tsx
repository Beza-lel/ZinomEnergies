import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Terms | Zinom Energies Ltd",
  description: "Terms for using the Zinom Energies Ltd website.",
};

export default function TermsPage() {
  return (
    <>
      <header className="legal-header">
        <div className="shell legal-header__inner">
          <a href="/" aria-label="Zinom Energies home"><Image src="/zinom-logo.svg" alt="Zinom Energies" width={180} height={70} priority /></a>
          <a className="legal-header__back" href="/">Back to home</a>
        </div>
      </header>
      <main className="legal-page">
        <div className="shell legal-page__content">
          <p className="eyebrow">Legal</p>
          <h1>Terms</h1>
          <p className="legal-page__updated">Last updated: October 13, 2026</p>
          <p className="legal-page__intro">By using this website, you agree to these terms. If you do not agree, please do not use the site.</p>
          <div className="legal-page__sections">
            <section><h2>Website information</h2><p>The information on this website is provided for general business and informational purposes. It is not a binding offer, professional advice or a guarantee that any particular service is available.</p></section>
            <section><h2>Acceptable use</h2><p>You may not misuse the website, interfere with its operation, attempt unauthorised access, introduce harmful code or use its content in a way that violates applicable law.</p></section>
            <section><h2>Intellectual property</h2><p>Unless otherwise stated, the website’s branding, text, graphics and other original content belong to Zinom Energies Ltd. You may not reproduce or distribute them for commercial purposes without written permission.</p></section>
            <section><h2>Third-party services</h2><p>The website may link to third-party services. We are not responsible for their content, availability or privacy practices.</p></section>
            <section><h2>Liability and changes</h2><p>We aim to keep the website accurate and available, but it is provided without guarantees. To the extent permitted by law, Zinom Energies Ltd is not liable for losses arising solely from use of, or reliance on, this website. We may update these terms when needed.</p></section>
            <section><h2>Contact us</h2><p>Questions about these terms may be sent to <a href="mailto:hello@zinomenergies.com">hello@zinomenergies.com</a>.</p></section>
          </div>
        </div>
      </main>
    </>
  );
}
