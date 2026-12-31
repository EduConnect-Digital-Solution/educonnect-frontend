import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { company, schoolApp } from '@/content/marketing/site';

export function CtaBand() {
	return <section className="cta-band" id="contact" aria-labelledby="cta-title">
		<div className="container cta-grid">
			<div className="cta-copy" data-reveal>
				<p className="eyebrow eyebrow--gold">Simple, term-based pricing</p>
				<h2 id="cta-title">Ready to run a simpler school?</h2>
				<p>See EduConnect with your own classes and fee structure. We'll show you the whole flow with your own school in mind.</p>
				<div className="cta-actions">
					<Link className="btn btn-gold btn-lg" to="/contact">
						Book a walkthrough
						<ArrowRight className="icon" aria-hidden="true" />
					</Link>
					<a className="btn btn-ghost btn-lg" href={schoolApp.register}>Start school setup</a>
				</div>
				<p className="cta-note">{company.email} · {company.location} · Usually replies within one working day</p>
			</div>

			<div className="price-card" data-reveal style={{ '--reveal-delay': '120ms' }}>
				<div className="price-row">
					<div>
						<strong>Basic</strong>
						<span>Core records, portals, attendance &amp; gradebook</span>
					</div>
					<div className="price"><span>₦</span>150,000 <em>/term</em></div>
				</div>
				<div className="price-row price-row--featured">
					<div>
						<strong>Premium <em className="tag tag-gold">Most popular</em></strong>
						<span>Report cards, fees, timetable, analytics &amp; more</span>
					</div>
					<div className="price"><span>₦</span>350,000 <em>/term</em></div>
				</div>
				<p className="price-foot">Both plans include onboarding, training and a real human to talk to.</p>
			</div>
		</div>
	</section>;
}
