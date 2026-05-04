import { useState } from 'react';

const COLORS = ['#6366f1', '#8b5cf6', '#f43f5e', '#f59e0b', '#10b981', '#0ea5e9', '#ec4899', '#14b8a6'];
const BG_COLORS = ['bg-indigo-500', 'bg-violet-500', 'bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-sky-500', 'bg-pink-500', 'bg-teal-500'];

const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2 });

function polar(cx, cy, r, deg) {
	const rad = ((deg - 90) * Math.PI) / 180;
	return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function slicePath(cx, cy, oR, iR, start, end) {
	const sweep = end - start;
	if (sweep >= 359.99) {
		// Full circle — use two stacked circles via a compound path
		const top = { x: cx, y: cy - oR };
		const bot = { x: cx, y: cy + oR };
		const iTop = { x: cx, y: cy - iR };
		const iBot = { x: cx, y: cy + iR };
		return [
			`M ${top.x} ${top.y} A ${oR} ${oR} 0 1 1 ${bot.x} ${bot.y} A ${oR} ${oR} 0 1 1 ${top.x} ${top.y}`,
			`M ${iTop.x} ${iTop.y} A ${iR} ${iR} 0 1 0 ${iBot.x} ${iBot.y} A ${iR} ${iR} 0 1 0 ${iTop.x} ${iTop.y}`,
		].join(' ');
	}
	const oS = polar(cx, cy, oR, start);
	const oE = polar(cx, cy, oR, end);
	const iS = polar(cx, cy, iR, start);
	const iE = polar(cx, cy, iR, end);
	const large = sweep > 180 ? 1 : 0;
	return [
		`M ${oS.x} ${oS.y}`,
		`A ${oR} ${oR} 0 ${large} 1 ${oE.x} ${oE.y}`,
		`L ${iE.x} ${iE.y}`,
		`A ${iR} ${iR} 0 ${large} 0 ${iS.x} ${iS.y}`,
		'Z',
	].join(' ');
}

function DonutChart({ slices, total }) {
	const [hovered, setHovered] = useState(null);
	const cx = 120, cy = 120, oR = 104, iR = 66;

	const hoveredSlice = slices.find((s) => s.category === hovered) ?? null;

	return (
		<svg
			width='240'
			height='240'
			viewBox='0 0 240 240'
			style={{ overflow: 'visible' }}
		>
			{slices.map((s) => (
				<path
					key={s.category}
					d={slicePath(cx, cy, oR, iR, s.startAngle, s.endAngle)}
					fill={s.color}
					stroke='white'
					strokeWidth='2.5'
					style={{
						opacity: hovered === null || hovered === s.category ? 1 : 0.3,
						transition: 'opacity 0.15s, transform 0.15s',
						cursor: 'pointer',
						transform: hovered === s.category ? `scale(1.04)` : 'scale(1)',
						transformOrigin: `${cx}px ${cy}px`,
					}}
					onMouseEnter={() => setHovered(s.category)}
					onMouseLeave={() => setHovered(null)}
				/>
			))}

			{/* Center label */}
			{hoveredSlice ? (
				<>
					<text x={cx} y={cy - 16} textAnchor='middle' fontSize='12' fontWeight='600' fill='#64748b' fontFamily='system-ui, sans-serif' style={{ textTransform: 'capitalize' }}>
						{hoveredSlice.category}
					</text>
					<text x={cx} y={cy + 10} textAnchor='middle' fontSize='22' fontWeight='700' fill='#0f172a' fontFamily='system-ui, sans-serif'>
						${hoveredSlice.amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}
					</text>
					<text x={cx} y={cy + 28} textAnchor='middle' fontSize='12' fill='#94a3b8' fontFamily='system-ui, sans-serif'>
						{(hoveredSlice.pct * 100).toFixed(1)}%
					</text>
				</>
			) : (
				<>
					<text x={cx} y={cy + 6} textAnchor='middle' fontSize='24' fontWeight='700' fill='#0f172a' fontFamily='system-ui, sans-serif'>
						${total.toLocaleString('en-US', { maximumFractionDigits: 0 })}
					</text>
					<text x={cx} y={cy + 24} textAnchor='middle' fontSize='11' fill='#94a3b8' fontFamily='system-ui, sans-serif'>
						Total Expenses
					</text>
				</>
			)}
		</svg>
	);
}

function BudgetingSystem({ transactions }) {
	const expenses = transactions.filter((t) => t.type === 'expense');
	const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

	const byCategory = expenses.reduce((acc, t) => {
		acc[t.category] = (acc[t.category] ?? 0) + t.amount;
		return acc;
	}, {});

	const sorted = Object.entries(byCategory)
		.sort((a, b) => b[1] - a[1])
		.map(([category, amount], i) => ({
			category,
			amount,
			pct: totalExpenses > 0 ? amount / totalExpenses : 0,
			color: COLORS[i % COLORS.length],
			bgColor: BG_COLORS[i % BG_COLORS.length],
		}));

	// Build chart slices with start/end angles
	let cumAngle = 0;
	const slices = sorted.map((item) => {
		const angle = item.pct * 360;
		const s = { ...item, startAngle: cumAngle, endAngle: cumAngle + angle };
		cumAngle += angle;
		return s;
	});

	const recurringTotal = expenses.filter((t) => t.recurring).reduce((sum, t) => sum + t.amount, 0);
	const oneTimeTotal = expenses.filter((t) => !t.recurring).reduce((sum, t) => sum + t.amount, 0);

	return (
		<div className='space-y-6'>
			{/* Spending by Category — donut chart + breakdown */}
			<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
				<h3 className='text-base font-semibold text-slate-900 mb-6'>Spending by Category</h3>
				{sorted.length === 0 ? (
					<div className='py-10 text-center'>
						<p className='text-slate-400 text-sm'>No expense data yet.</p>
					</div>
				) : (
					<div className='flex items-center gap-8'>
						{/* Donut chart */}
						<div className='shrink-0'>
							<DonutChart slices={slices} total={totalExpenses} />
						</div>

						{/* Category breakdown */}
						<div className='flex-1 space-y-4'>
							{sorted.map((item) => (
								<div key={item.category}>
									<div className='flex items-center justify-between mb-1.5'>
										<div className='flex items-center gap-2'>
											<span
												className='w-2.5 h-2.5 rounded-full shrink-0'
												style={{ backgroundColor: item.color }}
											/>
											<span className='text-sm font-medium text-slate-700 capitalize'>{item.category}</span>
										</div>
										<div className='flex items-center gap-4'>
											<span className='text-xs text-slate-400 w-10 text-right'>{(item.pct * 100).toFixed(1)}%</span>
											<span className='text-sm font-semibold text-slate-800 w-24 text-right'>
												${fmt(item.amount)}
											</span>
										</div>
									</div>
									<div className='w-full bg-slate-100 rounded-full h-1.5'>
										<div
											className='h-1.5 rounded-full transition-all duration-500'
											style={{ width: `${item.pct * 100}%`, backgroundColor: item.color }}
										/>
									</div>
								</div>
							))}
						</div>
					</div>
				)}
			</div>

			{/* Recurring vs one-time summary */}
			<div className='grid grid-cols-2 gap-6'>
				<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
					<div className='flex items-start justify-between'>
						<div>
							<p className='text-sm font-medium text-slate-500 mb-1'>Recurring Expenses</p>
							<p className='text-3xl font-bold text-slate-900'>${fmt(recurringTotal)}</p>
							<p className='text-xs text-slate-400 mt-2'>Bills, subscriptions</p>
						</div>
						<div className='w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center shrink-0'>
							<svg className='w-5 h-5 text-indigo-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
								<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
							</svg>
						</div>
					</div>
				</div>
				<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
					<div className='flex items-start justify-between'>
						<div>
							<p className='text-sm font-medium text-slate-500 mb-1'>One-time Expenses</p>
							<p className='text-3xl font-bold text-slate-900'>${fmt(oneTimeTotal)}</p>
							<p className='text-xs text-slate-400 mt-2'>Discretionary spending</p>
						</div>
						<div className='w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center shrink-0'>
							<svg className='w-5 h-5 text-amber-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
								<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z' />
							</svg>
						</div>
					</div>
				</div>
			</div>

			{/* Recurring subscriptions list */}
			<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
				<h3 className='text-base font-semibold text-slate-900 mb-4'>Recurring Subscriptions & Bills</h3>
				{transactions.filter((t) => t.recurring).length === 0 ? (
					<p className='text-slate-400 text-sm'>No recurring transactions set up.</p>
				) : (
					<div className='divide-y divide-slate-50'>
						{transactions
							.filter((t) => t.recurring)
							.map((t) => (
								<div key={t.id} className='flex items-center justify-between py-3.5'>
									<div className='flex items-center gap-3'>
										<div className='w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center shrink-0'>
											<svg className='w-4 h-4 text-slate-500' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
												<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' />
											</svg>
										</div>
										<div>
											<p className='text-sm font-medium text-slate-800'>{t.description}</p>
											<p className='text-xs text-slate-400 capitalize mt-0.5'>
												{t.category}
												<span className='inline-flex items-center ml-2 px-1.5 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-600 capitalize'>
													{t.frequency}
												</span>
											</p>
										</div>
									</div>
									<span className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-500'}`}>
										{t.type === 'income' ? '+' : '-'}${fmt(t.amount)}
									</span>
								</div>
							))}
					</div>
				)}
			</div>
		</div>
	);
}

export default BudgetingSystem;
