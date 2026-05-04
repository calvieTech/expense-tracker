function Summary({ transactions }) {
	const totalIncome = transactions
		.filter((t) => t.type === 'income')
		.reduce((sum, t) => sum + t.amount, 0);

	const totalExpenses = transactions
		.filter((t) => t.type === 'expense')
		.reduce((sum, t) => sum + t.amount, 0);

	const balance = totalIncome - totalExpenses;

	const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2 });

	return (
		<div className='grid grid-cols-3 gap-6 mb-8'>
			<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
				<div className='flex items-start justify-between'>
					<div>
						<p className='text-sm font-medium text-slate-500'>Total Income</p>
						<p className='text-3xl font-bold text-slate-900 mt-2'>${fmt(totalIncome)}</p>
					</div>
					<div className='w-11 h-11 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0'>
						<svg className='w-5 h-5 text-emerald-600' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M7 11l5-5m0 0l5 5m-5-5v12' />
						</svg>
					</div>
				</div>
				<p className='text-xs text-slate-400 mt-3'>All income sources</p>
			</div>

			<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
				<div className='flex items-start justify-between'>
					<div>
						<p className='text-sm font-medium text-slate-500'>Total Expenses</p>
						<p className='text-3xl font-bold text-slate-900 mt-2'>${fmt(totalExpenses)}</p>
					</div>
					<div className='w-11 h-11 bg-rose-100 rounded-xl flex items-center justify-center shrink-0'>
						<svg className='w-5 h-5 text-rose-500' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M17 13l-5 5m0 0l-5-5m5 5V6' />
						</svg>
					</div>
				</div>
				<p className='text-xs text-slate-400 mt-3'>All spending</p>
			</div>

			<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
				<div className='flex items-start justify-between'>
					<div>
						<p className='text-sm font-medium text-slate-500'>Balance</p>
						<p className={`text-3xl font-bold mt-2 ${balance >= 0 ? 'text-indigo-600' : 'text-rose-500'}`}>
							${fmt(Math.abs(balance))}
						</p>
					</div>
					<div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${balance >= 0 ? 'bg-indigo-100' : 'bg-rose-100'}`}>
						<svg className={`w-5 h-5 ${balance >= 0 ? 'text-indigo-600' : 'text-rose-500'}`} fill='none' viewBox='0 0 24 24' stroke='currentColor'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
						</svg>
					</div>
				</div>
				<p className='text-xs text-slate-400 mt-3'>{balance >= 0 ? 'Net positive' : 'Net negative'}</p>
			</div>
		</div>
	);
}

export default Summary;
