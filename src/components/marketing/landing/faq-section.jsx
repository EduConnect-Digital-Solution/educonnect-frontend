import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { faqs } from '@/content/marketing/faq';

export function FaqSection() {
	return <section id="faqs" className="section faq" aria-labelledby="faq-title">
		<div className="container faq-grid">
			<div className="faq-intro" data-reveal>
				<p className="eyebrow">FAQs</p>
				<h2 id="faq-title">Questions school owners ask us.</h2>
				<p>Still unsure? Talk to us and we'll walk you through it with your own school in mind.</p>
				<Link className="panel-link" to="/contact">
					Book a walkthrough
					<ArrowRight className="icon" aria-hidden="true" />
				</Link>
			</div>
			<div className="faq-list">
				{faqs.map((faq, index) => <details className="faq-item" name="educonnect-faq" key={faq.question} open={index === 0} data-reveal style={{ '--reveal-delay': `${index * 55}ms` }}>
					<summary>
						{faq.question}
						<span className="faq-plus"><Plus className="icon" aria-hidden="true" /></span>
					</summary>
					<div className="faq-answer"><p>{faq.answer}</p></div>
				</details>)}
			</div>
		</div>
	</section>;
}
