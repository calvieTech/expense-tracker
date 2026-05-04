const navItems = [
	{
		id: 'tracking',
		label: 'Tracking',
		icon: (
			<svg
				className='w-5 h-5'
				fill='none'
				viewBox='0 0 24 24'
				stroke='currentColor'
			>
				<path
					strokeLinecap='round'
					strokeLinejoin='round'
					strokeWidth={2}
					d='M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
				/>
			</svg>
		),
	},
	{
		id: 'budgeting',
		label: 'Budgeting System',
		icon: (
			<svg
				className='w-5 h-5'
				fill='none'
				viewBox='0 0 24 24'
				stroke='currentColor'
			>
				<path
					strokeLinecap='round'
					strokeLinejoin='round'
					strokeWidth={2}
					d='M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z'
				/>
				<path
					strokeLinecap='round'
					strokeLinejoin='round'
					strokeWidth={2}
					d='M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z'
				/>
			</svg>
		),
	},
	{
		id: 'history',
		label: 'Transaction History',
		icon: (
			<svg
				className='w-5 h-5'
				fill='none'
				viewBox='0 0 24 24'
				stroke='currentColor'
			>
				<path
					strokeLinecap='round'
					strokeLinejoin='round'
					strokeWidth={2}
					d='M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
				/>
			</svg>
		),
	},
	{
		id: 'account',
		label: 'Account Management',
		icon: (
			<svg
				className='w-5 h-5'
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
		),
	},
];

function Sidebar({ activeView, onNavigate }) {
	return (
		<aside className='w-64 min-w-64 bg-slate-900 min-h-screen flex flex-col'>
			<div className='px-6 py-8 border-b border-slate-700/50'>
				<div className='flex items-center gap-3'>
					<div className='w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center'>
						<svg
							className='w-5 h-5 text-white'
							fill='none'
							viewBox='0 0 24 24'
							stroke='currentColor'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
							/>
						</svg>
					</div>
					<div>
						<h1 className='text-white font-bold text-base leading-tight'>
							Finance Tracker
						</h1>
						<p className='text-slate-500 text-xs'>
							Personal Finance
						</p>
					</div>
				</div>
			</div>

			<nav className='flex-1 px-3 py-6 space-y-1'>
				{navItems.map((item) => (
					<button
						key={item.id}
						onClick={() => onNavigate(item.id)}
						className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-150 ${
							activeView === item.id
								? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/40'
								: 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'
						}`}
					>
						{item.icon}
						<span className='text-sm font-medium'>
							{item.label}
						</span>
					</button>
				))}
			</nav>

			<div className='px-6 py-5 border-t border-slate-700/50'>
				<p className='text-slate-600 text-xs'>
					© 2025 Finance Tracker
				</p>
			</div>
		</aside>
	);
}

export default Sidebar;
