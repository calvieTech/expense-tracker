import { useState, useMemo } from 'react';

const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2 });

function TransactionHistory({ transactions, onDeleteRequest, onEdit, categories }) {
	const [search, setSearch] = useState('');
	const [filterType, setFilterType] = useState('all');
	const [filterCategory, setFilterCategory] = useState('all');
	const [filterRecurring, setFilterRecurring] = useState('all');
	const [dateFrom, setDateFrom] = useState('');
	const [dateTo, setDateTo] = useState('');
	const [amountMin, setAmountMin] = useState('');
	const [amountMax, setAmountMax] = useState('');
	const [sortBy, setSortBy] = useState('date-desc');
	const [viewMode, setViewMode] = useState('timeline');

	const hasActiveFilters =
		search || filterType !== 'all' || filterCategory !== 'all' ||
		filterRecurring !== 'all' || dateFrom || dateTo || amountMin || amountMax;

	const clearFilters = () => {
		setSearch('');
		setFilterType('all');
		setFilterCategory('all');
		setFilterRecurring('all');
		setDateFrom('');
		setDateTo('');
		setAmountMin('');
		setAmountMax('');
	};

	const filtered = useMemo(() => {
		let result = [...transactions];

		if (search) result = result.filter((t) => t.description.toLowerCase().includes(search.toLowerCase()));
		if (filterType !== 'all') result = result.filter((t) => t.type === filterType);
		if (filterCategory !== 'all') result = result.filter((t) => t.category === filterCategory);
		if (filterRecurring === 'recurring') result = result.filter((t) => t.recurring);
		else if (filterRecurring === 'one-time') result = result.filter((t) => !t.recurring);
		if (dateFrom) result = result.filter((t) => t.date >= dateFrom);
		if (dateTo) result = result.filter((t) => t.date <= dateTo);
		if (amountMin !== '') result = result.filter((t) => t.amount >= parseFloat(amountMin));
		if (amountMax !== '') result = result.filter((t) => t.amount <= parseFloat(amountMax));

		result.sort((a, b) => {
			if (sortBy === 'date-asc') return a.date.localeCompare(b.date);
			if (sortBy === 'date-desc') return b.date.localeCompare(a.date);
			if (sortBy === 'amount-asc') return a.amount - b.amount;
			if (sortBy === 'amount-desc') return b.amount - a.amount;
			return 0;
		});

		return result;
	}, [transactions, search, filterType, filterCategory, filterRecurring, dateFrom, dateTo, amountMin, amountMax, sortBy]);

	// Group by month for timeline (groups always sorted chronologically)
	const grouped = useMemo(() => {
		const groups = {};
		filtered.forEach((t) => {
			const d = new Date(t.date + 'T00:00:00');
			const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
			if (!groups[key]) groups[key] = [];
			groups[key].push(t);
		});
		const dir = sortBy === 'date-asc' ? 1 : -1;
		return Object.entries(groups).sort((a, b) => dir * a[0].localeCompare(b[0]));
	}, [filtered, sortBy]);

	const totalIncome = filtered.filter((t) => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
	const totalExpenses = filtered.filter((t) => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);
	const net = totalIncome - totalExpenses;

	const inputCls = 'px-3 py-2 text-sm text-slate-600 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition w-full';

	const monthLabel = (key) =>
		new Date(key + '-01T00:00:00').toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

	const groupNet = (txns) =>
		txns.reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0);

	return (
		<div className='space-y-4'>
			{/* Search + view toggle */}
			<div className='flex items-center gap-3'>
				<div className='relative flex-1'>
					<svg className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
						<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z' />
					</svg>
					<input
						type='text'
						placeholder='Search transactions...'
						value={search}
						onChange={(e) => setSearch(e.target.value)}
						className='w-full pl-10 pr-4 py-2.5 text-sm text-slate-800 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition shadow-sm'
					/>
				</div>
				<div className='flex bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm'>
					<button
						onClick={() => setViewMode('timeline')}
						className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition ${viewMode === 'timeline' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
					>
						<svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M4 6h16M4 12h16M4 18h7' />
						</svg>
						Timeline
					</button>
					<button
						onClick={() => setViewMode('table')}
						className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition border-l border-slate-200 ${viewMode === 'table' ? 'bg-indigo-600 text-white' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50'}`}
					>
						<svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M3 10h18M3 14h18M10 6v12M14 6v12M5 6h14a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z' />
						</svg>
						Table
					</button>
				</div>
			</div>

			{/* Filters */}
			<div className='bg-white rounded-2xl p-5 shadow-sm border border-slate-100'>
				<div className='flex items-center justify-between mb-4'>
					<span className='text-xs font-semibold text-slate-500 uppercase tracking-wider'>Filters</span>
					{hasActiveFilters && (
						<button
							onClick={clearFilters}
							className='text-xs font-medium text-indigo-600 hover:text-indigo-700 transition'
						>
							Clear all
						</button>
					)}
				</div>
				<div className='grid grid-cols-4 gap-3 mb-3'>
					<div>
						<label className='block text-xs text-slate-400 mb-1'>Type</label>
						<select value={filterType} onChange={(e) => setFilterType(e.target.value)} className={inputCls}>
							<option value='all'>All Types</option>
							<option value='income'>Income</option>
							<option value='expense'>Expense</option>
						</select>
					</div>
					<div>
						<label className='block text-xs text-slate-400 mb-1'>Category</label>
						<select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className={inputCls}>
							<option value='all'>All Categories</option>
							{categories.map((cat) => (
								<option key={cat} value={cat}>{cat}</option>
							))}
						</select>
					</div>
					<div>
						<label className='block text-xs text-slate-400 mb-1'>Schedule</label>
						<select value={filterRecurring} onChange={(e) => setFilterRecurring(e.target.value)} className={inputCls}>
							<option value='all'>All Schedules</option>
							<option value='recurring'>Recurring</option>
							<option value='one-time'>One-time</option>
						</select>
					</div>
					<div>
						<label className='block text-xs text-slate-400 mb-1'>Sort By</label>
						<select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={inputCls}>
							<option value='date-desc'>Date: Newest First</option>
							<option value='date-asc'>Date: Oldest First</option>
							<option value='amount-desc'>Amount: High to Low</option>
							<option value='amount-asc'>Amount: Low to High</option>
						</select>
					</div>
				</div>
				<div className='grid grid-cols-4 gap-3'>
					<div>
						<label className='block text-xs text-slate-400 mb-1'>From Date</label>
						<input type='date' value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className={inputCls} />
					</div>
					<div>
						<label className='block text-xs text-slate-400 mb-1'>To Date</label>
						<input type='date' value={dateTo} onChange={(e) => setDateTo(e.target.value)} className={inputCls} />
					</div>
					<div>
						<label className='block text-xs text-slate-400 mb-1'>Min Amount</label>
						<input type='number' placeholder='0' value={amountMin} onChange={(e) => setAmountMin(e.target.value)} className={inputCls} />
					</div>
					<div>
						<label className='block text-xs text-slate-400 mb-1'>Max Amount</label>
						<input type='number' placeholder='Any' value={amountMax} onChange={(e) => setAmountMax(e.target.value)} className={inputCls} />
					</div>
				</div>
			</div>

			{/* Stats bar */}
			<div className='flex items-center gap-6 px-1 text-sm'>
				<span className='text-slate-500'>
					<span className='font-semibold text-slate-800'>{filtered.length}</span> transaction{filtered.length !== 1 ? 's' : ''}
				</span>
				<span className='text-slate-300'>|</span>
				<span className='text-emerald-600 font-medium'>+${fmt(totalIncome)}</span>
				<span className='text-rose-500 font-medium'>-${fmt(totalExpenses)}</span>
				<span className='text-slate-300'>|</span>
				<span className={`font-semibold ${net >= 0 ? 'text-indigo-600' : 'text-rose-500'}`}>
					Net {net >= 0 ? '+' : '-'}${fmt(Math.abs(net))}
				</span>
			</div>

			{/* Results */}
			{filtered.length === 0 ? (
				<div className='bg-white rounded-2xl border border-slate-100 shadow-sm px-8 py-16 text-center'>
					<div className='w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3'>
						<svg className='w-6 h-6 text-slate-400' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z' />
						</svg>
					</div>
					<p className='text-slate-500 font-medium'>No transactions found</p>
					<p className='text-slate-400 text-sm mt-1'>Try adjusting your search or filters.</p>
				</div>
			) : viewMode === 'timeline' ? (
				/* ── Timeline view ── */
				<div className='relative'>
					{grouped.map(([key, txns], gi) => {
						const gNet = groupNet(txns);
						return (
							<div key={key} className='relative pl-10 mb-8'>
								{/* Vertical connector line */}
								{gi < grouped.length - 1 && (
									<div className='absolute left-3.5 top-8 bottom-0 w-0.5 bg-slate-100' />
								)}

								{/* Month marker */}
								<div className='flex items-center gap-3 mb-4'>
									<div className='absolute left-0 w-7 h-7 bg-indigo-600 rounded-full flex items-center justify-center shadow-md shadow-indigo-200'>
										<div className='w-2.5 h-2.5 bg-white rounded-full' />
									</div>
									<h3 className='font-bold text-slate-800 text-base'>{monthLabel(key)}</h3>
									<span className='text-xs text-slate-400'>{txns.length} transaction{txns.length !== 1 ? 's' : ''}</span>
									<span className={`ml-auto text-sm font-semibold ${gNet >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>
										{gNet >= 0 ? '+' : '-'}${fmt(Math.abs(gNet))}
									</span>
								</div>

								{/* Transaction cards */}
								<div className='space-y-2'>
									{txns.map((t, ti) => (
										<div key={t.id} className='relative'>
											{/* Dot connector */}
											<div className='absolute -left-6 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full border-2 border-slate-300 bg-white' />

											<div className='bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-slate-200 transition-all px-5 py-3.5 flex items-center gap-4'>
												{/* Date */}
												<div className='w-14 shrink-0 text-center'>
													<p className='text-lg font-bold text-slate-800 leading-none'>
														{new Date(t.date + 'T00:00:00').getDate()}
													</p>
													<p className='text-xs text-slate-400 mt-0.5'>
														{new Date(t.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short' })}
													</p>
												</div>

												{/* Divider */}
												<div className='w-px h-8 bg-slate-100 shrink-0' />

												{/* Description + badges */}
												<div className='flex-1 min-w-0'>
													<div className='flex items-center gap-2 flex-wrap'>
														<span className='text-sm font-semibold text-slate-800 truncate'>{t.description}</span>
														{t.recurring && (
															<span className='inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-600 capitalize shrink-0'>
																{t.frequency}
															</span>
														)}
													</div>
													<span className='inline-block mt-1 px-2 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-500 capitalize'>
														{t.category}
													</span>
												</div>

												{/* Amount */}
												<span className={`text-base font-bold shrink-0 ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-500'}`}>
													{t.type === 'income' ? '+' : '-'}${fmt(t.amount)}
												</span>

												{/* Actions */}
												<div className='flex items-center gap-1.5 shrink-0'>
													<button
														onClick={() => onEdit(t)}
														className='px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition'
													>
														Edit
													</button>
													<button
														onClick={() => onDeleteRequest(t)}
														className='px-3 py-1.5 text-xs font-medium text-rose-500 bg-rose-50 rounded-lg hover:bg-rose-100 transition'
													>
														Delete
													</button>
												</div>
											</div>
										</div>
									))}
								</div>
							</div>
						);
					})}
				</div>
			) : (
				/* ── Table view ── */
				<div className='bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden'>
					<table className='w-full'>
						<thead>
							<tr className='bg-slate-50'>
								<th className='px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider'>Date</th>
								<th className='px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider'>Description</th>
								<th className='px-6 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider'>Category</th>
								<th className='px-6 py-3 text-right text-xs font-semibold text-slate-400 uppercase tracking-wider'>Amount</th>
								<th className='px-6 py-3' />
							</tr>
						</thead>
						<tbody className='divide-y divide-slate-50'>
							{filtered.map((t) => (
								<tr key={t.id} className='hover:bg-slate-50/60 transition-colors'>
									<td className='px-6 py-4 text-sm text-slate-500 whitespace-nowrap'>{t.date}</td>
									<td className='px-6 py-4'>
										<div className='flex items-center gap-2'>
											<span className='text-sm font-medium text-slate-800'>{t.description}</span>
											{t.recurring && (
												<span className='inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-indigo-50 text-indigo-600 capitalize'>
													{t.frequency}
												</span>
											)}
										</div>
									</td>
									<td className='px-6 py-4'>
										<span className='inline-block px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 text-slate-600 capitalize'>
											{t.category}
										</span>
									</td>
									<td className='px-6 py-4 text-right'>
										<span className={`text-sm font-semibold ${t.type === 'income' ? 'text-emerald-600' : 'text-rose-500'}`}>
											{t.type === 'income' ? '+' : '-'}${fmt(t.amount)}
										</span>
									</td>
									<td className='px-6 py-4'>
										<div className='flex items-center justify-end gap-2'>
											<button
												onClick={() => onEdit(t)}
												className='px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition'
											>
												Edit
											</button>
											<button
												onClick={() => onDeleteRequest(t)}
												className='px-3 py-1.5 text-xs font-medium text-rose-500 bg-rose-50 rounded-lg hover:bg-rose-100 transition'
											>
												Delete
											</button>
										</div>
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}

export default TransactionHistory;
