import { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import GithubSlugger from 'github-slugger';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PublicLayout } from '@/components/marketing/layout/public-layout';
import termsOfService from '../Mds/terms_of_service.md?raw';
import infoSecurity from '../Mds/information_security_policy.md?raw';
import privacyPolicy from '../Mds/privacy_policy.md?raw';

const documents = {
  'privacy-policy': { title: 'Privacy Policy', subtitle: 'Our privacy policy', content: privacyPolicy },
  'terms-of-service': { title: 'Terms of Service', subtitle: 'Our terms of service', content: termsOfService },
  'information-security': { title: 'Information Security Policy', subtitle: 'Our information security policy', content: infoSecurity },
};

function extractHeadings(markdown) {
  const slugger = new GithubSlugger();
  return [...markdown.matchAll(/^(#{1,3})\s+(.+)$/gm)].map(([, hashes, text]) => ({
    level: hashes.length, text, slug: slugger.slug(text),
  }));
}

function TocLinks({ headings }) {
  return headings.map((heading) => <a
    key={heading.slug}
    href={`#${heading.slug}`}
    className={heading.level === 3 ? 'toc-h3' : undefined}
  >
    {heading.text}
  </a>);
}

export default function LegalDocuments() {
  const { docId = 'privacy-policy' } = useParams();
  const currentDoc = Object.hasOwn(documents, docId) ? documents[docId] : null;
  const activeDocRef = useRef(null);

  // On narrow screens the document switcher scrolls horizontally; keep the active tab in view.
  useEffect(() => {
    let active = true;
    const ensureVisible = () => {
      const link = activeDocRef.current;
      if (!link || !window.matchMedia('(max-width: 1023px)').matches) return;
      const nav = link.closest('.side-card');
      if (!nav) return;
      const navRect = nav.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      const gutter = 8;
      const overflowRight = linkRect.right - (navRect.right - gutter);
      const overflowLeft = (navRect.left + gutter) - linkRect.left;
      if (overflowRight > 0) nav.scrollLeft += overflowRight;
      else if (overflowLeft > 0) nav.scrollLeft -= overflowLeft;
    };
    ensureVisible();
    // Web fonts can change tab widths after the first paint; re-check once they are ready.
    document.fonts?.ready.then(() => { if (active) ensureVisible(); });
    window.addEventListener('resize', ensureVisible);
    return () => {
      active = false;
      window.removeEventListener('resize', ensureVisible);
    };
  }, [docId]);

  if (!currentDoc) return <PublicLayout title="Document not found">
    <section className="page-hero page-hero--center">
      <div className="container">
        <p className="eyebrow">Legal documents</p>
        <h1 className="page-title">Document not found</h1>
        <p className="page-lede">We couldn't find that legal document. Browse our Privacy Policy, Terms of Service and Information Security Policy instead.</p>
        <div className="not-found-actions">
          <Link className="btn btn-primary btn-lg" to="/legal-documents/privacy-policy">
            Privacy Policy
            <ArrowRight className="icon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  </PublicLayout>;

  const headings = extractHeadings(currentDoc.content);

  return <PublicLayout title={currentDoc.title}>
    <div className="legal-page">
      <section className="legal-shell">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link><span aria-hidden="true">/</span><Link to="/legal-documents">Legal</Link><span aria-hidden="true">/</span><span>{currentDoc.title}</span>
          </nav>
          <div className="legal-intro">
            <p className="eyebrow">Legal documents</p>
            <h1 className="page-title">Clear policies, written for schools.</h1>
            <p className="page-lede">How EduConnect handles school data, the terms of using the service, and the security controls we keep in place.</p>
          </div>

          <div className="legal-grid">
            <aside className="legal-side">
              <nav className="side-card" aria-label="Legal documents">
                <p className="side-label">Documents</p>
                {Object.entries(documents).map(([key, doc]) => <Link
                  key={key}
                  ref={key === docId ? activeDocRef : undefined}
                  to={`/legal-documents/${key}`}
                  className="doc-link"
                  aria-current={key === docId ? 'page' : undefined}
                >
                  {doc.title}
                  <ArrowUpRight className="icon" aria-hidden="true" />
                </Link>)}
              </nav>
              <nav className="side-card legal-toc" aria-label="On this page">
                <h3>On this page</h3>
                <TocLinks headings={headings} />
              </nav>
            </aside>

            <div className="legal-docs">
              <details className="side-card legal-toc-mobile">
                <summary>On this page</summary>
                <div className="toc-links"><TocLinks headings={headings} /></div>
              </details>
              <article className="legal-article" key={docId} data-reveal>
                <p className="doc-kicker">{currentDoc.subtitle}</p>
                <h1>{currentDoc.title}</h1>
                <div className="legal-prose">
                  <ReactMarkdown rehypePlugins={[rehypeSlug]}>{currentDoc.content}</ReactMarkdown>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="page-cta-wrap">
        <div className="container">
          <div className="page-cta" data-reveal>
            <div>
              <p className="eyebrow eyebrow--gold">Questions about a policy?</p>
              <h2>Talk to us before you sign up.</h2>
              <p>If your school needs clarity on data handling, verification documents or security controls, ask us directly.</p>
            </div>
            <div className="page-cta-actions">
              <Link className="btn btn-gold btn-lg" to="/contact">
                Contact us
                <ArrowRight className="icon" aria-hidden="true" />
              </Link>
              <a className="btn btn-ghost btn-lg" href="mailto:info@educonnect.com.ng">Email the team</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  </PublicLayout>;
}
