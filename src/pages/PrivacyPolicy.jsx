
import { Link } from 'react-router-dom'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import '../style/pages/LegalPages.css'

export default function PrivacyPolicy() {
  return (
    <main className="legal-page">
      <div className="legal-container">
        <Link to="/" className="legal-back">
          <ArrowLeft size={17} />
          Back to home
        </Link>

        <header className="legal-header">
          <div className="legal-icon">
            <ShieldCheck size={25} />
          </div>
          <span className="legal-eyebrow">SPAREHVAC / LEGAL</span>
          <h1>Privacy Policy</h1>
          <p>
            Your privacy matters to us. This policy explains how
            information may be collected, used, and protected when you
            use SpareHVAC.
          </p>
          <span className="legal-updated">Last updated: December 28, 2026</span>
        </header>

        <article className="legal-content">
          <section>
            <h2>1. Introduction</h2>
            <p>
              This Privacy Policy explains how SpareHVAC handles personal
              information when you visit our website, create an account,
              contact us, or submit a product inquiry or quotation request.
            </p>
          </section>

          <section>
            <h2>2. Information We May Collect</h2>
            <p>Depending on how you use the website, we may collect:</p>
            <ul>
              <li>
                <strong>Account information:</strong> full name, email
                address, phone number, and company name if provided.
              </li>
              <li>
                <strong>Inquiry information:</strong> messages, product
                interests, quotation requests, and other details you
                voluntarily submit.
              </li>
              <li>
                <strong>Technical information:</strong> browser type,
                device information, IP address, and website usage data
                where applicable.
              </li>
            </ul>
          </section>

          <section>
            <h2>3. How We Use Information</h2>
            <p>We may use collected information to:</p>
            <ul>
              <li>Create and manage customer accounts.</li>
              <li>Respond to questions and quotation requests.</li>
              <li>Provide information about products and services.</li>
              <li>Maintain website security and prevent misuse.</li>
              <li>Improve website functionality and user experience.</li>
              <li>Meet applicable legal obligations.</li>
            </ul>
          </section>

          <section>
            <h2>4. Sharing of Information</h2>
            <p>
              We do not intend to sell your personal information.
              Information may be shared with service providers who help
              operate the website, where necessary to respond to your
              requests, or when disclosure is required by applicable law.
            </p>
            <p>
              Where information is shared with service providers, it
              should be limited to what is reasonably necessary for
              the relevant service.
            </p>
          </section>

          <section>
            <h2>5. Data Security</h2>
            <p>
              We take reasonable technical and organizational measures
              to protect information against unauthorized access, loss,
              alteration, or disclosure. However, no online system can
              be guaranteed to be completely secure.
            </p>
          </section>

          <section>
            <h2>6. Data Retention</h2>
            <p>
              We retain personal information for as long as necessary
              to provide requested services, maintain account records,
              resolve inquiries, and meet applicable legal requirements.
              Retention periods may vary depending on the type of
              information and its purpose.
            </p>
          </section>

          <section>
            <h2>7. Cookies and Similar Technologies</h2>
            <p>
              The website may use cookies or similar technologies to
              support essential functionality, remember preferences,
              improve performance, and understand website usage.
              You can manage cookies through your browser settings.
              Disabling certain cookies may affect website functionality.
            </p>
          </section>

          <section>
            <h2>8. Your Privacy Rights</h2>
            <p>
              Subject to applicable law, you may have the right to
              request access to, correction of, or deletion of your
              personal information, and to raise concerns about how
              it is used.
            </p>
            <p>
              You may contact us to submit a privacy-related request.
              We may need to verify your identity before responding.
            </p>
          </section>

          <section>
            <h2>9. Third-Party Websites</h2>
            <p>
              Our website may link to external websites and services.
              Their privacy policies and practices are independent
              of SpareHVAC. We encourage you to review their policies
              before sharing personal information with them.
            </p>
          </section>

          <section>
            <h2>10. Children's Privacy</h2>
            <p>
              SpareHVAC is intended for business and general customer
              use, not for children. We do not knowingly request
              personal information from children where such collection
              is prohibited by applicable law.
            </p>
          </section>

          <section>
            <h2>11. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time.
              Any changes will be published on this page with an
              updated revision date.
            </p>
            <p>
              We encourage you to review this page periodically.
            </p>
          </section>

          <section>
            <h2>12. Contact Us</h2>
            <p>
              For questions, requests, or concerns about this Privacy
              Policy or your personal information, please contact
              the SpareHVAC team.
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
