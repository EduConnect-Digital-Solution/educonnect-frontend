import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, MapPin, MessageSquare } from 'lucide-react';
import { PublicLayout } from '@/components/marketing/layout/public-layout';
import { company } from '@/content/marketing/site';
import { loadNeetoCalEmbed } from '../utils/functions';
import ContactPage from './ContactForm';

const nextSteps = [
  { title: 'We reply', text: 'Within one working day, with a few questions about your school.' },
  { title: 'Walkthrough', text: 'We show the flow with your classes and fee structure in mind.' },
  { title: 'Setup plan & pricing', text: 'Clear next steps, timeline and what your team needs to do.' },
];

export default function Contact() {
  useEffect(() => loadNeetoCalEmbed(), []);
  return <PublicLayout title="Contact">
    <section className="page-hero">
      <div className="container">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link><span aria-hidden="true">/</span><span>Contact</span>
        </nav>
        <p className="eyebrow">Contact EduConnect</p>
        <h1 className="page-title">Let's talk about your school.</h1>
        <p className="page-lede">Tell us what you need — we'll show you how EduConnect fits your classes, fees and results. Usually replies within one working day.</p>
        <div className="hero-tags">
          <span className="tag tag-green">Replies within one working day</span>
          <span className="tag tag-blue">{company.location}</span>
          <span className="tag tag-gold">Walkthroughs available</span>
        </div>
      </div>
    </section>

    <section id="enquiry" className="section contact-main">
      <div className="container contact-layout">
        <div className="form-card" data-reveal>
          <h2>Your school enquiry</h2>
          <p className="form-sub">Share a few details and we'll come back with next steps and a time to talk.</p>
          <ContactPage idPrefix="contact" />
        </div>

        <aside className="contact-aside">
          <div className="contact-card" data-reveal style={{ '--reveal-delay': '80ms' }}>
            <p className="eyebrow eyebrow--gold">Talk to a person</p>
            <h2>We'll help you plan your setup.</h2>
            <p>No pressure and no generic sales deck — we look at your classes, fees and priorities with you.</p>
            <ul className="contact-list" role="list">
              <li>
                <span className="ci"><Mail className="icon" aria-hidden="true" /></span>
                <div><strong>Email</strong><a href={`mailto:${company.email}`}>{company.email}</a></div>
              </li>
              <li>
                <span className="ci"><MapPin className="icon" aria-hidden="true" /></span>
                <div><strong>Office</strong><span>{company.location}</span></div>
              </li>
              <li>
                <span className="ci"><MessageSquare className="icon" aria-hidden="true" /></span>
                <div><strong>Walkthroughs</strong><span>Online (Jitsi) · WAT (Abuja time)</span></div>
              </li>
            </ul>
            <a className="btn btn-gold btn-lg contact-cta" href="#schedule-meet">
              Book a walkthrough
              <ArrowRight className="icon" aria-hidden="true" />
            </a>
            <p className="contact-small">Prefer email? Write to {company.email} — we usually reply within one working day.</p>
          </div>

          <div className="next-steps" data-reveal style={{ '--reveal-delay': '160ms' }}>
            <h3>What happens next</h3>
            <ol role="list">
              {nextSteps.map((step, index) => <li key={step.title}>
                <span>{index + 1}</span>
                <div><strong>{step.title}</strong><p>{step.text}</p></div>
              </li>)}
            </ol>
          </div>
        </aside>
      </div>
    </section>

    <section id="schedule-meet" className="section schedule-section-light">
      <div className="container">
        <div className="schedule-card" data-reveal>
          <div className="schedule-copy">
            <p className="eyebrow">Schedule a meeting</p>
            <h2>Pick a time that works.</h2>
            <p>The booking calendar loads right here. Choose a slot that works for your school — no obligation.</p>
            <ul className="sched-meta" role="list">
              <li>Online (Jitsi)</li>
              <li>WAT (Abuja time)</li>
              <li>No obligation</li>
            </ul>
          </div>
          <div className="calendar-mock">
            <div className="calendar-embed" id="inline-embed-container" />
          </div>
        </div>
      </div>
    </section>
  </PublicLayout>;
}
