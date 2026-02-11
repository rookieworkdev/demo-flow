import ApplicationForm from './components/ApplicationForm'

export default function Home() {
	return (
		<div className='flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black'>
			<main className='flex min-h-screen w-full max-w-3xl flex-col items-center gap-16 py-32 px-16 bg-white dark:bg-black sm:items-start'>
				<div className='text-4xl font-bold tracking-tight text-black dark:text-zinc-50'>ROOKIE</div>
				<div className='flex flex-col items-center gap-6 text-center sm:items-start sm:text-left'>
					<h1 className='max-w-lg text-6xl font-semibold leading-tight tracking-tight text-green-600 dark:text-green-400'>
						Welcome to Rookie Recruitment
					</h1>
					<p className='max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400'>
						We connect talented professionals with great opportunities. Our mission is to help
						companies find their next star player and help candidates take the next step in their
						career.
					</p>
					<div className='flex flex-col gap-3 text-base text-zinc-600 dark:text-zinc-400'>
						<div>📍 Based in Stockholm</div>
						<div>👥 50+ successful placements</div>
						<div>🚀 Growing fast</div>
					</div>
				</div>

				<div className='w-full'>
					<ApplicationForm />
				</div>

				<div className='flex flex-col gap-4 text-base font-medium sm:flex-row'>
					<a
						className='flex h-12 w-full items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc] md:w-[180px]'
						href='#'>
						View Open Roles
					</a>
					<a
						className='flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[180px]'
						href='#'>
						Contact Us
					</a>
				</div>
			</main>
		</div>
	)
}
