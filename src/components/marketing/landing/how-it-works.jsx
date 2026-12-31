const steps = [
	{
		title: 'Tell us about your school',
		description: 'Share your classes, subjects, fees and priorities. We map the setup around how your school runs.',
		meta: 'Intro conversation',
	},
	{
		title: 'We import & configure',
		description: 'Students, guardians, classes, subjects and fee structures go in with you — check-first before anything goes live.',
		meta: 'Week 1–2',
	},
	{
		title: 'Go live',
		description: 'Teachers mark attendance and results, parents pay fees online and receive updates on their phones.',
		meta: 'Week 2–4',
	},
];

export function HowItWorks() {
	return <section id="how-it-works" className="section how" aria-labelledby="how-title">
		<div className="container">
			<div className="how-head" data-reveal>
				<div>
					<p className="eyebrow">How it works</p>
					<h2 id="how-title">From paper to live in 2–4 weeks.</h2>
				</div>
				<p className="how-intro">We set up with you, not just hand you a login. Training for your admins and teachers is included.</p>
			</div>
			<ol className="steps" role="list">
				{steps.map((step, index) => <li className="step" key={step.title} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}>
					<span className="step-num">0{index + 1}</span>
					<h3>{step.title}</h3>
					<p>{step.description}</p>
					<span className="step-meta">{step.meta}</span>
				</li>)}
			</ol>
		</div>
	</section>;
}
