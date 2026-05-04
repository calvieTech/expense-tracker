import { useState } from 'react';
import './App.css';
import Sidebar from './Sidebar';
import Modal from './Modal';
import Summary from './Summary';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import TransactionHistory from './TransactionHistory';
import BudgetingSystem from './BudgetingSystem';
import AccountManagement from './AccountManagement';

const defaultCategories = [
	'food',
	'housing',
	'utilities',
	'transport',
	'entertainment',
	'salary',
	'other',
];

const viewTitles = {
	tracking: 'Tracking',
	budgeting: 'Budgeting System',
	history: 'Transaction History',
	account: 'Account Management',
};

function App() {
	const [activeView, setActiveView] =
		useState('tracking');
	const [isFormOpen, setIsFormOpen] = useState(false);
	const [editingTransaction, setEditingTransaction] =
		useState(null);
	const [deletingTransaction, setDeletingTransaction] =
		useState(null);
	const [formKey, setFormKey] = useState(0);
	const [categories, setCategories] = useState(
		defaultCategories,
	);
	const [transactions, setTransactions] = useState([
		{
			id: 1,
			description: 'Salary',
			amount: 5000,
			type: 'income',
			category: 'salary',
			date: '2025-01-01',
			recurring: false,
		},
		{
			id: 2,
			description: 'Rent',
			amount: 1200,
			type: 'expense',
			category: 'housing',
			date: '2025-01-02',
			recurring: true,
			frequency: 'monthly',
		},
		{
			id: 3,
			description: 'Groceries',
			amount: 150,
			type: 'expense',
			category: 'food',
			date: '2025-01-03',
			recurring: false,
		},
		{
			id: 4,
			description: 'Freelance Work',
			amount: 800,
			type: 'expense',
			category: 'salary',
			date: '2025-01-05',
			recurring: false,
		},
		{
			id: 5,
			description: 'Electric Bill',
			amount: 95,
			type: 'expense',
			category: 'utilities',
			date: '2025-01-06',
			recurring: true,
			frequency: 'monthly',
		},
		{
			id: 6,
			description: 'Dinner Out',
			amount: 65,
			type: 'expense',
			category: 'food',
			date: '2025-01-07',
			recurring: false,
		},
		{
			id: 7,
			description: 'Gas',
			amount: 45,
			type: 'expense',
			category: 'transport',
			date: '2025-01-08',
			recurring: false,
		},
		{
			id: 8,
			description: 'Netflix',
			amount: 15,
			type: 'expense',
			category: 'entertainment',
			date: '2025-01-10',
			recurring: true,
			frequency: 'monthly',
		},
	]);

	const openAddForm = () => {
		setEditingTransaction(null);
		setFormKey((k) => k + 1);
		setIsFormOpen(true);
	};

	const openEditForm = (transaction) => {
		setEditingTransaction(transaction);
		setFormKey((k) => k + 1);
		setIsFormOpen(true);
	};

	const closeForm = () => {
		setIsFormOpen(false);
		setEditingTransaction(null);
	};

	const handleAdd = (transaction) => {
		setTransactions([...transactions, transaction]);
		setIsFormOpen(false);
	};

	const handleUpdate = (updated) => {
		setTransactions(
			transactions.map((t) =>
				t.id === updated.id ? updated : t,
			),
		);
		setIsFormOpen(false);
		setEditingTransaction(null);
	};

	const handleDeleteConfirm = () => {
		setTransactions(
			transactions.filter(
				(t) => t.id !== deletingTransaction.id,
			),
		);
		setDeletingTransaction(null);
	};

	const handleAddCategory = (name) =>
		setCategories([...categories, name]);

	return (
		<div className='flex min-h-screen bg-slate-50'>
			<Sidebar
				activeView={activeView}
				onNavigate={setActiveView}
			/>

			<div className='flex-1 flex flex-col min-w-0'>
				<header className='bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between'>
					<div>
						<h2 className='text-lg font-semibold text-slate-900'>
							{viewTitles[activeView]}
						</h2>
						<p className='text-xs text-slate-400 mt-0.5'>
							{activeView === 'tracking' &&
								'Overview of your finances'}
							{activeView === 'budgeting' &&
								'Spending breakdown and recurring bills'}
							{activeView === 'history' &&
								'All transactions with filters'}
							{activeView === 'account' &&
								'Profile and preferences'}
						</p>
					</div>
					<button
						onClick={openAddForm}
						className='flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition shadow-sm shadow-indigo-200'
					>
						<svg
							className='w-4 h-4'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M12 4v16m8-8H4'
							/>
						</svg>
						Add Transaction
					</button>
				</header>

				<main className='flex-1 px-8 py-8 overflow-auto'>
					{activeView === 'tracking' && (
						<div>
							<Summary
								transactions={transactions}
							/>
							<TransactionList
								transactions={transactions
									.slice(-5)
									.reverse()}
								onDeleteRequest={
									setDeletingTransaction
								}
								onEdit={openEditForm}
								categories={categories}
							/>
						</div>
					)}

					{activeView === 'budgeting' && (
						<BudgetingSystem
							transactions={transactions}
						/>
					)}

					{activeView === 'history' && (
						<TransactionHistory
							transactions={transactions}
							onDeleteRequest={
								setDeletingTransaction
							}
							onEdit={openEditForm}
							categories={categories}
						/>
					)}

					{activeView === 'account' && (
						<AccountManagement
							transactions={transactions}
						/>
					)}
				</main>
			</div>

			{/* Add / Edit modal */}
			<Modal
				isOpen={isFormOpen}
				onClose={closeForm}
				title={
					editingTransaction
						? 'Edit Transaction'
						: 'Add Transaction'
				}
				size='lg'
			>
				<TransactionForm
					key={formKey}
					onAdd={handleAdd}
					onUpdate={handleUpdate}
					editingTransaction={editingTransaction}
					categories={categories}
					onAddCategory={handleAddCategory}
				/>
			</Modal>

			{/* Delete confirmation modal */}
			<Modal
				isOpen={!!deletingTransaction}
				onClose={() => setDeletingTransaction(null)}
				title='Delete Transaction'
				size='sm'
			>
				<p className='text-sm text-slate-600'>
					Are you sure you want to delete{' '}
					<span className='font-semibold text-slate-900'>
						"{deletingTransaction?.description}"
					</span>
					? This action cannot be undone.
				</p>
				<div className='flex gap-3 mt-6'>
					<button
						onClick={handleDeleteConfirm}
						className='flex-1 py-2.5 text-sm font-semibold text-white bg-rose-500 rounded-xl hover:bg-rose-600 transition'
					>
						Delete
					</button>
					<button
						onClick={() =>
							setDeletingTransaction(null)
						}
						className='flex-1 py-2.5 text-sm font-medium text-slate-600 bg-slate-100 rounded-xl hover:bg-slate-200 transition'
					>
						Cancel
					</button>
				</div>
			</Modal>
		</div>
	);
}

export default App;
