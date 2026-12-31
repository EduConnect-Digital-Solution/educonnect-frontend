import { MapPin, ShieldCheck, Smartphone } from 'lucide-react';

const items = [
	{ icon: MapPin, title: 'Built in Abuja', text: 'for Nigerian schools' },
	{ naira: true, title: 'Naira-first', text: 'fees, invoices & receipts' },
	{ icon: Smartphone, title: 'Low-data PWA', text: 'installs on any phone' },
	{ icon: ShieldCheck, title: 'Privacy-minded', text: 'NDPA-conscious by design' },
];

export function TrustStrip() {
	return <section className="trust-strip" id="benefits" aria-label="Why schools choose EduConnect">
		<div className="container trust-grid">
			{items.map(({ icon: Icon, naira, title, text }, index) => (
				<div className="trust-item" key={title} data-reveal style={{ '--reveal-delay': `${index * 70}ms` }}>
					<span className="trust-icon">{naira ? <span className="naira-icon" aria-hidden="true">₦</span> : <Icon className="icon" aria-hidden="true" />}</span>
					<div><strong>{title}</strong><span>{text}</span></div>
				</div>
			))}
		</div>
	</section>;
}
