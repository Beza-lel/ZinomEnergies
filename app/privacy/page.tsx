import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Privacy | Zinom Energies Ltd",
  description: "How Zinom Energies Ltd handles information shared through its website.",
};

export default function PrivacyPage() {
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
          <h1>Privacy</h1>
          <p className="legal-page__updated">Last updated: October 13, 2026</p>
          <p className="legal-page__intro">This notice explains how Zinom Energies Ltd handles information you share when you contact us or use this website.</p>
          <div className="legal-page__sections">
            <section><h2>Information we receive</h2><p>We may receive your name, contact details, company information and the contents of messages you send to us. Our website and hosting providers may also process basic technical information such as browser type, device information and request logs needed to operate and secure the site.</p></section>
            <section><h2>How we use information</h2><p>We use information to respond to enquiries, provide requested services, manage business relationships, improve our website, protect our systems and meet legal or regulatory obligations.</p></section>
            <section><h2>Sharing and retention</h2><p>We do not sell personal information. We may share information with service providers that support our operations, or where disclosure is required by law. We retain information only for as long as it is reasonably needed for these purposes.</p></section>
            <section><h2>Your choices</h2><p>You may ask us to access, correct or delete personal information we hold about you, subject to applicable law and legitimate business requirements.</p></section>
            <section><h2>Contact us</h2><p>For privacy questions, email <a href="mailto:hello@zinomenergies.com">hello@zinomenergies.com</a>.</p></section>
          </div>
        </div>
      </main>
    </>
  );
}
