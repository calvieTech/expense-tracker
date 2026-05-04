function AccountManagement({ transactions }) {
	const firstDate =
		transactions.length > 0
			? new Date(
					transactions[0].date,
				).toLocaleDateString('en-US', {
					year: 'numeric',
					month: 'long',
					day: 'numeric',
				})
			: '—';

	const totalIncome = transactions
		.filter((t) => t.type === 'income')
		.reduce((sum, t) => sum + t.amount, 0);

	const totalExpenses = transactions
		.filter((t) => t.type === 'expense')
		.reduce((sum, t) => sum + t.amount, 0);

	const stats = [
		{
			label: 'Total Transactions',
			value: transactions.length,
		},
		{ label: 'Tracking Since', value: firstDate },
		{
			label: 'Total Income Recorded',
			value: `$${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
		},
		{
			label: 'Total Expenses Recorded',
			value: `$${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}`,
		},
	];

	return (
		<div className='space-y-6'>
			<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
				<div className='flex items-center gap-5'>
					<div className='w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center'>
						<svg
							className='w-8 h-8 text-indigo-600'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'
							/>
						</svg>
					</div>
					<div>
						<h2 className='text-xl font-bold text-slate-900'>
							My Account
						</h2>
						<p className='text-slate-500 text-sm mt-0.5'>
							Personal Finance Dashboard
						</p>
					</div>
				</div>
			</div>

			<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
				<h3 className='text-base font-semibold text-slate-900 mb-5'>
					Account Statistics
				</h3>
				<div className='grid grid-cols-2 gap-4'>
					{stats.map((stat) => (
						<div
							key={stat.label}
							className='bg-slate-50 rounded-xl p-4'
						>
							<p className='text-xs font-medium text-slate-500 mb-1'>
								{stat.label}
							</p>
							<p className='text-lg font-bold text-slate-900'>
								{stat.value}
							</p>
						</div>
					))}
				</div>
			</div>

			<div className='bg-white rounded-2xl p-6 shadow-sm border border-slate-100'>
				<h3 className='text-base font-semibold text-slate-900 mb-5'>
					Preferences
				</h3>
				<div className='space-y-4'>
					{[
						{
							label: 'Currency',
							value: 'USD — US Dollar',
						},
						{
							label: 'Date Format',
							value: 'YYYY-MM-DD',
						},
						{ label: 'Theme', value: 'Light' },
					].map((pref) => (
						<div
							key={pref.label}
							className='flex items-center justify-between py-3 border-b border-slate-50 last:border-0'
						>
							<span className='text-sm text-slate-600'>
								{pref.label}
							</span>
							<span className='text-sm font-medium text-slate-800 bg-slate-100 px-3 py-1 rounded-lg'>
								{pref.value}
							</span>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default AccountManagement;
