
import { Link } from 'react-router-dom'
import { ArrowLeft, FileText } from 'lucide-react'
import '../style/pages/LegalPages.css'

export default function TermsOfUse() {
  return (
    <main className="legal-page">
      <div className="legal-container">
        <Link to="/" className="legal-back">
          <ArrowLeft size={17} />
          Back to home
        </Link>

        <header className="legal-header">
          <div className="legal-icon">
            <FileText size={25} />
          </div>
          <span className="legal-eyebrow">SPAREHVAC / LEGAL</span>
          <h1>Terms of Use</h1>
          <p>
            Please read these terms carefully before using the SpareHVAC
            website and services.
          </p>
          <span className="legal-updated">Last updated: December 28, 2026</span>
        </header>

        <article className="legal-content">
          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing or using the SpareHVAC website, creating an
              account, or submitting a request through our platform, you
              agree to these Terms of Use. If you do not agree with these
              terms, please do not use the website.
            </p>
          </section>

          <section>
            <h2>2. About SpareHVAC</h2>
            <p>
              SpareHVAC provides an online platform for presenting HVAC
              products, spare parts, brands, and related information.
              The website may allow users to browse products, submit
              inquiries, request quotations, and create customer accounts.
            </p>
          </section>

          <section>
            <h2>3. User Accounts</h2>
            <p>
              When creating an account, you agree to provide accurate,
              complete, and up-to-date information. You are responsible
              for keeping your login credentials confidential and for
              activities performed through your account.
            </p>
            <p>
              Please notify us if you believe your account has been
              accessed without your permission.
            </p>
          </section>

          <section>
            <h2>4. Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the website for unlawful or fraudulent purposes.</li>
              <li>Submit false, misleading, or unauthorized information.</li>
              <li>Attempt to access restricted systems or other user accounts.</li>
              <li>Interfere with the security or operation of the website.</li>
              <li>Copy or misuse website content without permission.</li>
            </ul>
          </section>

          <section>
            <h2>5. Product Information and Availability</h2>
            <p>
              We aim to keep product descriptions, specifications, prices,
              and availability information accurate. However, information
              may change and occasional errors may occur. Product
              availability, specifications, and quotations should be
              confirmed with our team before making a purchase decision.
            </p>
          </section>

          <section>
            <h2>6. Quotations and Orders</h2>
            <p>
              Requests submitted through the website are inquiries and do
              not automatically constitute a confirmed order or a binding
              sales agreement. Pricing, delivery, payment, and other
              commercial conditions may require separate confirmation.
            </p>
          </section>

          <section>
            <h2>7. Intellectual Property</h2>
            <p>
              Website content, including text, graphics, logos, design
              elements, and other materials, is owned by SpareHVAC or
              used with permission. You may not reproduce, distribute,
              modify, or commercially exploit such content without
              prior authorization.
            </p>
          </section>

          <section>
            <h2>8. Third-Party Services and Links</h2>
            <p>
              The website may contain links to third-party websites or
              services. We do not control those services and are not
              responsible for their content, availability, or privacy
              practices.
            </p>
          </section>

          <section>
            <h2>9. Disclaimer and Limitation</h2>
            <p>
              The website is provided on an "as available" basis. To the
              extent permitted by applicable law, SpareHVAC does not
              guarantee uninterrupted or error-free access to the website.
              Nothing in these terms excludes rights or responsibilities
              that cannot legally be excluded.
            </p>
          </section>

          <section>
            <h2>10. Changes to These Terms</h2>
            <p>
              We may update these Terms of Use when our services or legal
              requirements change. The updated version will be published
              on this page with a revised update date.
            </p>
          </section>

          <section>
            <h2>11. Applicable Law</h2>
            <p>
              These terms are intended to be interpreted in accordance
              with applicable laws. Any mandatory consumer rights and
              legal protections remain unaffected.
            </p>
          </section>

          <section>
            <h2>12. Contact</h2>
            <p>
              If you have questions about these Terms of Use, please
              contact the SpareHVAC team through the Contact page.
            </p>
            <Link to="/contact" className="legal-inline-link">
              Contact SpareHVAC
            </Link>
          </section>
        </article>

        <footer className="legal-footer">
          <span>© {new Date().getFullYear()} SpareHVAC. All rights reserved.</span>
          <div>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-use">Terms of Use</Link>
          </div>
        </footer>
      </div>
    </main>
  )
}
