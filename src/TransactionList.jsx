import { useState } from 'react';

function TransactionList({ transactions, onDeleteRequest, onEdit, categories }) {
	const [filterType, setFilterType] = useState('all');
	const [filterCategory, setFilterCategory] = useState('all');
	const [filterRecurring, setFilterRecurring] = useState('all');

	let filtered = transactions;
	if (filterType !== 'all') filtered = filtered.filter((t) => t.type === filterType);
	if (filterCategory !== 'all') filtered = filtered.filter((t) => t.category === filterCategory);
	if (filterRecurring === 'recurring') filtered = filtered.filter((t) => t.recurring);
	else if (filterRecurring === 'one-time') filtered = filtered.filter((t) => !t.recurring);

	const selectCls = 'px-3 py-2 text-sm text-slate-600 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition';

	return (
		<div className='bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden'>
			<div className='px-6 py-4 border-b border-slate-100 flex items-center justify-between gap-4 flex-wrap'>
				<h2 className='text-base font-semibold text-slate-900'>Transactions</h2>
				<div className='flex items-center gap-2 flex-wrap'>
					<select value={filterType} onChange={(e) => setFilterType(e.target.value)} className={selectCls}>
						<option value='all'>All Types</option>
						<option value='income'>Income</option>
						<option value='expense'>Expense</option>
					</select>
					<select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className={selectCls}>
						<option value='all'>All Categories</option>
						{categories.map((cat) => (
							<option key={cat} value={cat}>{cat}</option>
						))}
					</select>
					<select value={filterRecurring} onChange={(e) => setFilterRecurring(e.target.value)} className={selectCls}>
						<option value='all'>All Schedules</option>
						<option value='recurring'>Recurring</option>
						<option value='one-time'>One-time</option>
					</select>
				</div>
			</div>

			{filtered.length === 0 ? (
				<div className='px-6 py-12 text-center'>
					<p className='text-slate-400 text-sm'>No transactions match the current filters.</p>
				</div>
			) : (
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
										{t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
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
			)}
		</div>
	);
}

export default TransactionList;
