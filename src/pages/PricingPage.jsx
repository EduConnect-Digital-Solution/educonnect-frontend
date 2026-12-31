import { ArrowRight, Check, Plus, ShieldCheck, TrendingUp, Zap } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from "@/components/marketing/layout/public-layout";
import { FaqMotion } from "@/components/marketing/ui/faq-motion";

const basicHighlights = [
    "Admin Dashboard & User Management",
    "Student & Parent Portals",
    "Class & Subject Management",
    "Basic Gradebook & Attendance",
    "Teacher Dashboard",
    "School Profile Management",
    "Basic Analytics",
    "Comprehensive Onboarding & Training"
];

const premiumHighlights = [
    "All Basic Plan Features",
    "Automated Report Cards & Transcripts",
    "Advanced Gradebook with Weighted Grading",
    "Online Assignments & Submissions",
    "Exam & Timetable Management",
    "Internal Messaging & Announcements",
    "Parent-Teacher Meeting Scheduler",
    "Advanced Analytics & Predictive Insights",
    "Custom Branding & Data Import/Export",
    "Dedicated Account Manager & Priority Support"
];

const comparisonData = [
    {
        title: "User Management & Access Control",
        items: [
            { name: "Admin Dashboard & User Accounts", basic: true, premium: true },
            { name: "Secure Registration & Authentication", basic: true, premium: true },
            { name: "Role-Based Access Control", basic: true, premium: true }
        ]
    },
    {
        title: "Student & Parent Portals",
        items: [
            { name: "Student Profile Management", basic: true, premium: true },
            { name: "Parent Dashboard", basic: true, premium: true },
            { name: "Multi-Child Access", basic: true, premium: true }
        ]
    },
    {
        title: "Academic Management",
        items: [
            { name: "Class & Subject Management", basic: true, premium: true },
            { name: "Basic Gradebook", basic: true, premium: "Advanced with Weighted Grading" },
            { name: "Attendance Tracking", basic: "Manual", premium: "Manual" },
            { name: "Automated Report Card Generation", basic: false, premium: true },
            { name: "Online Assignments & Submissions", basic: false, premium: true },
            { name: "Exam & Timetable Management", basic: false, premium: true },
            { name: "Transcript Generation", basic: false, premium: true }
        ]
    },
    {
        title: "Teacher Dashboard",
        items: [
            { name: "Class & Student Lists", basic: true, premium: true },
            { name: "Profile Management", basic: true, premium: true }
        ]
    },
    {
        title: "Communication & Collaboration",
        items: [
            { name: "Internal Messaging System", basic: false, premium: true },
            { name: "School-wide Announcements (Portal, Email, SMS)", basic: false, premium: true },
            { name: "Parent-Teacher Meeting Scheduler", basic: false, premium: true },
            { name: "Digital Notice Board", basic: false, premium: true }
        ]
    },
    {
        title: "Analytics & Insights",
        items: [
            { name: "Basic Analytics (Accounts, Activity, Enrollment)", basic: true, premium: true },
            { name: "Student Performance Analytics", basic: false, premium: true },
            { name: "Teacher Performance Review", basic: false, premium: true },
            { name: "Enrollment & Admissions Analytics", basic: false, premium: true },
            { name: "Predictive Analytics (AI-Driven)", basic: false, premium: true }
        ]
    },
    {
        title: "Customization & Data",
        items: [
            { name: "Custom Branding (Logo, Colors, Domain)", basic: false, premium: true },
            { name: "Data Import/Export", basic: false, premium: true }
        ]
    },
    {
        title: "Support & Onboarding",
        items: [
            { name: "Onboarding & Training", basic: true, premium: true },
            { name: "Dedicated Account Manager", basic: false, premium: true },
            { name: "Priority Support", basic: false, premium: true }
        ]
    }
];

const chooseBasic = [
    "You're transitioning from paper-based or spreadsheet management",
    "Your school has fewer than 500 students",
    "You need core features without advanced automation",
    "Affordability is a primary consideration"
];

const choosePremium = [
    "You want full automation of academic processes",
    "You need advanced analytics to drive decisions",
    "Parent-teacher communication is a priority",
    "You want a dedicated account manager and priority support"
];

const pricingFaqs = [
    {
        question: "Can I change my plan later?",
        answer: "Yes, you can upgrade or downgrade your plan at any time. If you upgrade, you'll pay a prorated amount for the remainder of the term. If you downgrade, the changes will take effect at the beginning of the next term. Our team can walk you through the transition process."
    },
    {
        question: "Is there a discount for annual billing?",
        answer: "We currently offer billing on a per-term basis. However, schools that commit to annual contracts may be eligible for special pricing. Please contact our sales team to discuss volume discounts and multi-year agreements that might benefit your institution."
    },
    {
        question: "Can we get a demo of both plans?",
        answer: "Absolutely! We would be happy to provide a personalized demo tailored to your school's specific needs. Our product team can showcase features most relevant to your administrative workflows. Please contact us to schedule a session at a time that works for you."
    },
    {
        question: "How long does implementation take?",
        answer: "Most schools are up and running within 2-4 weeks depending on data volume and customization needs. We handle the complete onboarding process and provide comprehensive training to ensure your team is confident using the platform."
    },
    {
        question: "Can parents and teachers access their portals on mobile?",
        answer: "Yes, both the Basic and Premium plans include fully responsive portals that work seamlessly on smartphones, tablets, and desktop computers. Teachers and parents can access their accounts anytime, anywhere."
    }
];

function PlanCard({ plan, price, description, note, features, isPremium = false }) {
    return <article className={`plan-card${isPremium ? ' plan-card--premium' : ''}`}>
        {isPremium && <span className="plan-badge">Most popular</span>}
        <div className="plan-top">
            <h2>{plan}</h2>
            <p>{description}</p>
        </div>
        <div className="plan-price"><span className="cur">₦</span>{price} <span className="per">/ term</span></div>
        <p className="plan-note">{note}</p>
        <Link className={`btn btn-lg plan-cta ${isPremium ? 'btn-gold' : 'btn-primary'}`} to="/contact">
            {isPremium ? 'Talk to us about Premium' : 'Start with Basic'}
            <ArrowRight className="icon" aria-hidden="true" />
        </Link>
        <ul className="plan-features" role="list">
            {features.map((feature) => <li key={feature}>
                <span className="tick"><Check className="icon" aria-hidden="true" /></span>
                {feature}
            </li>)}
        </ul>
    </article>;
}

function Cell({ value }) {
    if (value === true) return <span className="cell-yes"><Check className="icon" role="img" aria-label="Included" /></span>;
    if (value === false) return <span className="cell-no" role="img" aria-label="Not included">—</span>;
    return <span className="cell-text">{value}</span>;
}

function ComparisonView() {
    const [activeTab, setActiveTab] = useState('basic');

    return <div className="compare-wrap">
        <div className="compare-desktop">
            <div className="compare-head"><span>Feature</span><span>Basic</span><span>Premium</span></div>
            {comparisonData.map((section) => <div className="compare-group" key={section.title}>
                <div className="compare-group-head">{section.title}</div>
                {section.items.map((item) => <div className="compare-row" key={item.name}>
                    <span className="compare-name">{item.name}</span>
                    <span className="compare-cell"><Cell value={item.basic} /></span>
                    <span className="compare-cell"><Cell value={item.premium} /></span>
                </div>)}
            </div>)}
        </div>

        <div className="compare-toggle" role="group" aria-label="Choose plan to compare">
            <button type="button" aria-pressed={activeTab === 'basic'} onClick={() => setActiveTab('basic')}>Basic Plan</button>
            <button type="button" aria-pressed={activeTab === 'premium'} onClick={() => setActiveTab('premium')}>Premium Plan</button>
        </div>

        <div className="compare-mobile" key={activeTab}>
            {comparisonData.map((section) => <div className="compare-group" key={section.title}>
                <div className="compare-group-head">{section.title}</div>
                {section.items.map((item) => <div className="compare-mobile-item" key={item.name}>
                    <span className="compare-name">{item.name}</span>
                    <span className="compare-cell"><Cell value={activeTab === 'basic' ? item.basic : item.premium} /></span>
                </div>)}
            </div>)}
        </div>
    </div>;
}

export const PricingPage = () => {
    return (
        <PublicLayout title="Pricing" className="pricing-site">
            <section className="page-hero page-hero--center">
                <div className="container">
                    <nav className="crumbs" aria-label="Breadcrumb" style={{ justifyContent: 'center' }}>
                        <Link to="/">Home</Link><span aria-hidden="true">/</span><span>Pricing</span>
                    </nav>
                    <p className="eyebrow">Pricing</p>
                    <h1 className="page-title">The Right Plan for Your School</h1>
                    <p className="page-lede">EduConnect offers powerful, easy-to-use tools to streamline your school's administration, enhance communication, and improve learning outcomes. Choose the plan that best fits your institution's needs and budget.</p>
                    <div className="hero-tags">
                        <span className="tag tag-blue">Basic ₦150,000 / term</span>
                        <span className="tag tag-gold">Premium ₦350,000 / term</span>
                        <span className="tag tag-green">Training included</span>
                    </div>
                </div>
            </section>

            <section className="trust-strip" aria-label="Why schools choose EduConnect">
                <div className="container trust-grid trust-grid--3">
                    <div className="trust-item" data-reveal>
                        <span className="trust-icon"><Zap className="icon" aria-hidden="true" /></span>
                        <div><strong>Fast Implementation</strong><span>Onboarding and training support get your school up and running</span></div>
                    </div>
                    <div className="trust-item" data-reveal style={{ '--reveal-delay': '70ms' }}>
                        <span className="trust-icon"><ShieldCheck className="icon" aria-hidden="true" /></span>
                        <div><strong>Role-Based Security</strong><span>Granular role-based access control across all user types</span></div>
                    </div>
                    <div className="trust-item" data-reveal style={{ '--reveal-delay': '140ms' }}>
                        <span className="trust-icon"><TrendingUp className="icon" aria-hidden="true" /></span>
                        <div><strong>Scalable Solution</strong><span>Start with Basic and grow into Premium as your school's needs evolve</span></div>
                    </div>
                </div>
            </section>

            <section className="section plans-section">
                <div className="container">
                    <div className="plans-grid">
                        <div className="plan-reveal" data-reveal>
                            <PlanCard
                                plan="Basic"
                                price="150,000"
                                description="For schools needing core digital tools"
                                note="Core records, portals, attendance and gradebook."
                                features={basicHighlights}
                            />
                        </div>
                        <div className="plan-reveal" data-reveal style={{ '--reveal-delay': '90ms' }}>
                            <PlanCard
                                plan="Premium"
                                price="350,000"
                                description="Complete solution with automation and analytics"
                                note="Everything in Basic, plus automation and advanced insights."
                                features={premiumHighlights}
                                isPremium
                            />
                        </div>
                    </div>
                    <p className="plan-footnote">Prices are per term. Upgrade or downgrade between terms — our team walks you through the switch.</p>
                </div>
            </section>

            <section className="section compare-section">
                <div className="container">
                    <div className="section-head" data-reveal>
                        <p className="eyebrow">Detailed comparison</p>
                        <h2>Detailed Feature Comparison</h2>
                        <p>Everything you need to choose the right plan for your school</p>
                    </div>
                    <div data-reveal style={{ '--reveal-delay': '80ms' }}>
                        <ComparisonView />
                    </div>
                </div>
            </section>

            <section className="section choose-section">
                <div className="container">
                    <div className="section-head" data-reveal>
                        <p className="eyebrow">Plan guide</p>
                        <h2>How to Choose Your Plan</h2>
                    </div>
                    <div className="choose-grid">
                        <div className="choose-card" data-reveal>
                            <h3><span className="choose-letter">B</span> Choose Basic If...</h3>
                            <ul role="list">
                                {chooseBasic.map((item) => <li key={item}><span className="tick"><Check className="icon" aria-hidden="true" /></span>{item}</li>)}
                            </ul>
                        </div>
                        <div className="choose-card choose-card--premium" data-reveal style={{ '--reveal-delay': '90ms' }}>
                            <h3><span className="choose-letter">P</span> Choose Premium If...</h3>
                            <ul role="list">
                                {choosePremium.map((item) => <li key={item}><span className="tick"><Check className="icon" aria-hidden="true" /></span>{item}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="section faq" id="pricing-faq">
                <div className="container faq-narrow">
                    <div className="section-head" data-reveal>
                        <p className="eyebrow">Pricing FAQs</p>
                        <h2>Frequently Asked Questions</h2>
                    </div>
                    <div className="faq-list">
                        {pricingFaqs.map((faq, index) => <details className="faq-item" name="pricing-faq" key={faq.question} open={index === 0} data-reveal style={{ '--reveal-delay': `${index * 55}ms` }}>
                            <summary>
                                {faq.question}
                                <span className="faq-plus"><Plus className="icon" aria-hidden="true" /></span>
                            </summary>
                            <div className="faq-answer"><p>{faq.answer}</p></div>
                        </details>)}
                    </div>
                </div>
            </section>

            <section className="page-cta-wrap">
                <div className="container">
                    <div className="page-cta" data-reveal>
                        <div>
                            <p className="eyebrow eyebrow--gold">Still deciding?</p>
                            <h2>Let's map it to your school.</h2>
                            <p>Tell us your classes, fees and priorities. We'll recommend the right plan and show you the flow with your own school in mind.</p>
                        </div>
                        <div className="page-cta-actions">
                            <Link className="btn btn-gold btn-lg" to="/contact">
                                Book a walkthrough
                                <ArrowRight className="icon" aria-hidden="true" />
                            </Link>
                            <a className="btn btn-ghost btn-lg" href="mailto:info@educonnect.com.ng">Email the team</a>
                        </div>
                    </div>
                </div>
            </section>
            <FaqMotion />
        </PublicLayout>
    );
};
