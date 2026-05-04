import { useEffect } from 'react';

function Modal({ isOpen, onClose, title, children, size = 'md' }) {
	useEffect(() => {
		if (!isOpen) return;
		const onKey = (e) => { if (e.key === 'Escape') onClose(); };
		document.addEventListener('keydown', onKey);
		return () => document.removeEventListener('keydown', onKey);
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	const maxW = { sm: 'max-w-sm', md: 'max-w-lg', lg: 'max-w-2xl' }[size];

	return (
		<div className='fixed inset-0 z-50 flex items-center justify-center p-4'>
			<div className='absolute inset-0 bg-slate-900/60 backdrop-blur-sm' onClick={onClose} />
			<div className={`relative bg-white rounded-2xl shadow-2xl w-full ${maxW} flex flex-col`}>
				<div className='flex items-center justify-between px-6 py-4 border-b border-slate-100'>
					<h3 className='text-base font-semibold text-slate-900'>{title}</h3>
					<button
						onClick={onClose}
						className='w-8 h-8 flex items-center justify-center rounded-lg hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition'
					>
						<svg className='w-4 h-4' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
							<path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
						</svg>
					</button>
				</div>
				<div className='px-6 py-5'>{children}</div>
			</div>
		</div>
	);
}

export default Modal;
