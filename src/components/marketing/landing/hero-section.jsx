import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Check, FileText } from 'lucide-react';

export function HeroSection() {
	return <section id="home" className="hero" aria-labelledby="hero-title">
		<div className="hero-glow" aria-hidden="true" />
		<div className="container hero-grid">
			<div className="hero-copy">
				<p className="eyebrow-pill"><span className="pulse-dot" aria-hidden="true" /> School management, simplified</p>
				<h1 id="hero-title">A <span className="highlight">simpler</span> way to run your school.</h1>
				<p className="hero-sub">
					Attendance, report cards, fees and parent updates — one calm platform for Nigerian schools.
				</p>
				<div className="hero-actions">
					<Link className="btn btn-gold btn-lg" to="/contact">
						Book a school walkthrough
						<ArrowRight className="icon" aria-hidden="true" />
					</Link>
					<a className="btn btn-ghost btn-lg" href="#features">See how it works</a>
				</div>
				<ul className="hero-trust" role="list">
					<li><span className="tick"><Check className="icon" aria-hidden="true" /></span> Live in 2–4 weeks</li>
					<li><span className="tick"><Check className="icon" aria-hidden="true" /></span> Works on low data</li>
					<li><span className="tick"><Check className="icon" aria-hidden="true" /></span> Training included</li>
				</ul>
			</div>

			<div className="hero-visual" aria-label="EduConnect product preview">
				<div className="gold-tile" aria-hidden="true" />
				<figure className="photo-card">
					<img src="/images/students-at-laptop.webp" alt="Two Nigerian schoolboys in uniform sharing a laptop" width="480" height="685" />
				</figure>

				<div className="float-card toast-card">
					<span className="round-icon round-icon--green"><Bell className="icon" aria-hidden="true" /></span>
					<div>
						<strong>Parent notified</strong>
						<span>Absence alert sent · 8:05 AM</span>
					</div>
				</div>

				<div className="float-card fee-card">
					<div className="fc-top">
						<div>
							<span className="fc-kicker">Term 2 fees · JSS 2B</span>
							<span className="fc-label">Collected so far</span>
						</div>
						<span className="tag tag-green">78% paid</span>
					</div>
					<div className="fc-amount">₦1,240,000 <span>of ₦1,600,000</span></div>
					<div className="progress" aria-hidden="true"><span /></div>
					<ul className="fc-list" role="list">
						<li><span>Chidinma O.</span><span className="paid">₦45,000 · Receipt #0231</span></li>
						<li><span>Ibrahim A.</span><span>₦60,000 · Paid</span></li>
					</ul>
				</div>

				<div className="float-card report-chip">
					<span className="round-icon"><FileText className="icon" aria-hidden="true" /></span>
					<div>
						<strong>Report cards ready</strong>
						<span>JSS 2A · 40 pupils</span>
					</div>
				</div>
			</div>
		</div>
	</section>;
}
