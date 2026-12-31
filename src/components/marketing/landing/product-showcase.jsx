import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { features } from '@/content/marketing/features';
import { ProductPreview } from './product-preview';

export function ProductShowcase() {
	const [active, setActive] = useState(0);
	const tabs = useRef([]);
	const tablist = useRef(null);

	function activate(index) {
		setActive(index);
		const selected = tabs.current[index];
		const container = tablist.current;
		if (!selected || !container) return;
		// Centre the active tab within the horizontal strip on narrow phones.
		// Do not scroll the entire page when visitors switch features.
		const left = selected.offsetLeft - (container.clientWidth - selected.clientWidth) / 2;
		container.scrollTo({
			left,
			behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
		});
	}

	function onKey(event, index) {
		const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
		if (!direction && event.key !== 'Home' && event.key !== 'End') return;
		event.preventDefault();
		const next = event.key === 'Home' ? 0 : event.key === 'End' ? features.length - 1 : (index + direction + features.length) % features.length;
		activate(next);
		tabs.current[next]?.focus();
	}

	return <section id="features" className="section features" aria-labelledby="features-title">
		<div className="container">
			<div className="section-heading section-heading--center" data-reveal>
				<p className="eyebrow">Everything in one place</p>
				<h2 id="features-title">Everything your school needs, together.</h2>
				<p>Run the whole school day from one place — and keep parents in the loop.</p>
			</div>

			<div className="tabs" role="tablist" aria-label="Explore EduConnect features" ref={tablist} data-reveal style={{ '--reveal-delay': '90ms' }}>
				{features.map((feature, index) => <button
					key={feature.id}
					ref={(element) => { tabs.current[index] = element; }}
					id={`tab-${feature.id}`}
					className="tab"
					role="tab"
					type="button"
					aria-selected={active === index}
					aria-controls={`panel-${feature.id}`}
					tabIndex={active === index ? 0 : -1}
					onClick={() => activate(index)}
					onKeyDown={(event) => onKey(event, index)}
				>
					<span className="tab-num">0{index + 1}</span>
					{feature.label}
				</button>)}
			</div>

			{features.map((feature, index) => <div
				key={feature.id}
				id={`panel-${feature.id}`}
				className="panel"
				role="tabpanel"
				aria-labelledby={`tab-${feature.id}`}
				hidden={active !== index}
				tabIndex={0}
			>
				<div className="panel-grid">
					<div className="panel-copy">
						<p className="panel-eyebrow">{feature.audience}</p>
						<h3>{feature.heading}</h3>
						<p>{feature.description}</p>
						<ul className="check-list" role="list">
							{feature.highlights.map((highlight) => <li key={highlight}>
								<span className="tick tick--gold"><Check className="icon" aria-hidden="true" /></span>
								{highlight}
							</li>)}
						</ul>
						<Link className="panel-link" to="/contact">
							{feature.ctaLabel}
							<ArrowRight className="icon" aria-hidden="true" />
						</Link>
					</div>
					<div className="panel-preview">
						<ProductPreview view={feature.id} />
					</div>
				</div>
			</div>)}
		</div>
	</section>;
}
