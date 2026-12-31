import { Bell, Check, FileText } from 'lucide-react';

const feeLines = [
	['Tuition', '₦1,200,000'],
	['Books & materials', '₦240,000'],
	['School bus', '₦160,000'],
];

const classRows = [
	['Primary 4', '24'],
	['Primary 5', '28'],
	['Primary 6', '26'],
];

const assessmentRows = [
	['CA 1 · Test', '24 / 24', 'Ready', 'pill--green'],
	['CA 2 · Assignment', '24 / 24', 'Ready', 'pill--green'],
	['Examination', '18 / 24', 'Entering', 'pill--gold'],
];

const notices = [
	{ icon: Bell, tone: 'round-icon--green', title: 'Absence alert', text: 'Ada was marked absent at 8:05 AM · Tap to submit an excuse note' },
	{ icon: FileText, title: 'Report card ready', text: "Ada's Term 2 report card is ready to view and download" },
	{ icon: Check, title: 'School notice', text: 'Parent–teacher meeting holds Friday, 10:00 AM in the hall' },
];

const attendance = [
	['Mon', 92, 52, 72, 58],
	['Tue', 88, 140, 90, 76],
	['Wed', 96, 228, 54, 40],
	['Thu', 90, 316, 81, 67],
	['Fri', 94, 404, 63, 49],
];

function FeesPreview() {
	return <div className="mock">
		<div className="mock-head">
			<div><span className="mock-title">Term 2 fees · JSS 2B</span><span className="mock-sub">Fee structure · 3 line items</span></div>
			<span className="tag tag-green">78% collected</span>
		</div>
		<div className="fee-total">₦1,240,000 <span>of ₦1,600,000</span></div>
		<div className="progress" aria-hidden="true"><span /></div>
		<ul className="fee-lines" role="list">
			{feeLines.map(([label, amount]) => <li key={label}><span>{label}</span><span>{amount}</span></li>)}
		</ul>
		<div className="payment-row">
			<span className="round-icon round-icon--green"><Check className="icon" aria-hidden="true" /></span>
			<div><strong>Payment received · ₦45,000</strong><span>Chidinma Okafor · Receipt #0231</span></div>
			<span className="tag tag-blue">Sent</span>
		</div>
	</div>;
}

function AdministrationPreview() {
	return <div className="mock">
		<div className="mock-head">
			<div><span className="mock-title">School overview</span><span className="mock-sub">Term 2 · Week 6</span></div>
			<span className="tag tag-blue">Live</span>
		</div>
		<div className="stat-row">
			<div className="stat-box"><span>Students</span><strong>248</strong></div>
			<div className="stat-box"><span>Classes</span><strong>12</strong></div>
			<div className="stat-box"><span>Attendance</span><strong>94%</strong></div>
		</div>
		<div className="mini-table">
			<div className="mini-row mini-row--head"><span>Class</span><span>Students</span><span>Status</span></div>
			{classRows.map(([name, count]) => <div className="mini-row" key={name}>
				<span>{name}</span><span>{count}</span><span><em className="pill">Organised</em></span>
			</div>)}
		</div>
	</div>;
}

function AcademicsPreview() {
	return <div className="mock">
		<div className="mock-head">
			<div><span className="mock-title">Assessment records</span><span className="mock-sub">JSS 2B · Mathematics</span></div>
			<span className="tag tag-gold">In progress</span>
		</div>
		<div className="mini-table">
			<div className="mini-row mini-row--head"><span>Component</span><span>Scores</span><span>Status</span></div>
			{assessmentRows.map(([component, scores, status, tone]) => <div className="mini-row" key={component}>
				<span>{component}</span><span>{scores}</span><span><em className={`pill ${tone}`}>{status}</em></span>
			</div>)}
		</div>
		<div className="payment-row">
			<span className="round-icon"><FileText className="icon" aria-hidden="true" /></span>
			<div><strong>Report cards ready to publish</strong><span>JSS 2A · 40 pupils · Download PDF</span></div>
			<span className="tag tag-blue">Preview</span>
		</div>
	</div>;
}

function CommunicationPreview() {
	return <div className="mock">
		<div className="mock-head">
			<div><span className="mock-title">Parent updates</span><span className="mock-sub">Sent today</span></div>
			<span className="tag tag-blue">3 new</span>
		</div>
		<div className="notice-list">
			{notices.map(({ icon: Icon, tone, title, text }) => <div className="notice" key={title}>
				<span className={`round-icon${tone ? ` ${tone}` : ''}`}><Icon className="icon" aria-hidden="true" /></span>
				<div><strong>{title}</strong><span>{text}</span></div>
			</div>)}
		</div>
	</div>;
}

function AnalyticsPreview() {
	return <div className="mock">
		<div className="mock-head">
			<div><span className="mock-title">Attendance trend</span><span className="mock-sub">This week · whole school</span></div>
			<span className="tag tag-green">Weekly avg 92%</span>
		</div>
		<div className="chart-wrap">
			<svg viewBox="0 0 420 150" role="img" aria-label="Daily attendance: Monday 92, Tuesday 88, Wednesday 96, Thursday 90, Friday 94 percent">
				<g className="chart-grid">
					<line x1="30" y1="30" x2="410" y2="30" />
					<line x1="30" y1="75" x2="410" y2="75" />
					<line x1="30" y1="120" x2="410" y2="120" />
				</g>
				<polyline className="chart-line" points={attendance.map(([, , x, y]) => `${x},${y}`).join(' ')} />
				<g className="chart-dot">
					{attendance.map(([day, , x, y], index) => <circle key={day} cx={x} cy={y} r="5" className={index === 2 ? 'hot' : undefined} />)}
				</g>
				<g className="chart-label">
					{attendance.map(([day, , x]) => <text key={day} x={x} y="145" textAnchor="middle">{day}</text>)}
				</g>
				<g className="chart-value">
					{attendance.map(([day, value, x, , labelY]) => <text key={day} x={x} y={labelY} textAnchor="middle">{value}%</text>)}
				</g>
			</svg>
		</div>
	</div>;
}

export function ProductPreview({ view = 'fees' }) {
	if (view === 'administration') return <AdministrationPreview />;
	if (view === 'academics') return <AcademicsPreview />;
	if (view === 'communication') return <CommunicationPreview />;
	if (view === 'analytics') return <AnalyticsPreview />;
	return <FeesPreview />;
}
