import { useState, useEffect } from 'react';

function TransactionForm({ onAdd, onUpdate, editingTransaction, categories, onAddCategory }) {
	const [description, setDescription] = useState('');
	const [amount, setAmount] = useState('');
	const [type, setType] = useState('expense');
	const [category, setCategory] = useState('food');
	const [newCategory, setNewCategory] = useState('');
	const [recurring, setRecurring] = useState(false);
	const [frequency, setFrequency] = useState('monthly');

	useEffect(() => {
		if (editingTransaction) {
			setDescription(editingTransaction.description);
			setAmount(String(editingTransaction.amount));
			setType(editingTransaction.type);
			setCategory(editingTransaction.category);
			setRecurring(editingTransaction.recurring ?? false);
			setFrequency(editingTransaction.frequency ?? 'monthly');
		} else {
			setDescription('');
			setAmount('');
			setType('expense');
			setCategory('food');
			setRecurring(false);
			setFrequency('monthly');
		}
	}, [editingTransaction]);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!description || !amount) return;

		const recurringFields = recurring ? { recurring: true, frequency } : { recurring: false };

		if (editingTransaction) {
			onUpdate({ ...editingTransaction, description, amount: parseFloat(amount), type, category, ...recurringFields });
		} else {
			onAdd({
				id: Date.now(),
				description,
				amount: parseFloat(amount),
				type,
				category,
				date: new Date().toISOString().split('T')[0],
				...recurringFields,
			});
		}
	};

	const handleAddCategory = () => {
		const trimmed = newCategory.trim().toLowerCase();
		if (!trimmed || categories.includes(trimmed)) return;
		onAddCategory(trimmed);
		setCategory(trimmed);
		setNewCategory('');
	};

	const inputCls = 'w-full px-3 py-2.5 text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition';
	const labelCls = 'block text-xs font-medium text-slate-500 mb-1.5';

	return (
		<form onSubmit={handleSubmit} className='space-y-4'>
			<div className='grid grid-cols-2 gap-4'>
				<div>
					<label className={labelCls}>Description</label>
					<input
						type='text'
						placeholder='e.g. Netflix'
						value={description}
						onChange={(e) => setDescription(e.target.value)}
						className={inputCls}
					/>
				</div>
				<div>
					<label className={labelCls}>Amount</label>
					<input
						type='number'
						placeholder='0.00'
						value={amount}
						onChange={(e) => setAmount(e.target.value)}
						className={inputCls}
					/>
				</div>
			</div>

			<div className='grid grid-cols-2 gap-4'>
				<div>
					<label className={labelCls}>Type</label>
					<select value={type} onChange={(e) => setType(e.target.value)} className={inputCls}>
						<option value='income'>Income</option>
						<option value='expense'>Expense</option>
					</select>
				</div>
				<div>
					<label className={labelCls}>Category</label>
					<select value={category} onChange={(e) => setCategory(e.target.value)} className={inputCls}>
						{categories.map((cat) => (
							<option key={cat} value={cat}>{cat}</option>
						))}
					</select>
				</div>
			</div>

			<div>
				<label className={labelCls}>New Category</label>
				<div className='flex gap-2'>
					<input
						type='text'
						placeholder='Enter category name'
						value={newCategory}
						onChange={(e) => setNewCategory(e.target.value)}
						className={`${inputCls} flex-1`}
					/>
					<button
						type='button'
						onClick={handleAddCategory}
						className='px-4 py-2.5 text-sm font-medium text-indigo-600 bg-indigo-50 border border-indigo-200 rounded-xl hover:bg-indigo-100 transition whitespace-nowrap'
					>
						Add
					</button>
				</div>
			</div>

			<div className='flex items-center gap-4 py-1'>
				<label className='flex items-center gap-2.5 cursor-pointer select-none'>
					<div className='relative'>
						<input
							type='checkbox'
							checked={recurring}
							onChange={(e) => setRecurring(e.target.checked)}
							className='sr-only'
						/>
						<div className={`w-10 h-6 rounded-full transition-colors ${recurring ? 'bg-indigo-600' : 'bg-slate-200'}`} />
						<div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow transition-transform ${recurring ? 'translate-x-5' : 'translate-x-1'}`} />
					</div>
					<span className='text-sm font-medium text-slate-700'>Recurring</span>
				</label>
				{recurring && (
					<select
						value={frequency}
						onChange={(e) => setFrequency(e.target.value)}
						className='px-3 py-2 text-sm text-slate-700 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition'
					>
						<option value='weekly'>Weekly</option>
						<option value='monthly'>Monthly</option>
						<option value='yearly'>Yearly</option>
					</select>
				)}
			</div>

			<div className='pt-1'>
				<button
					type='submit'
					className='w-full py-2.5 text-sm font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition shadow-sm shadow-indigo-200'
				>
					{editingTransaction ? 'Update Transaction' : 'Add Transaction'}
				</button>
			</div>
		</form>
	);
}

export default TransactionForm;
