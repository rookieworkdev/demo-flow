'use client'

import { useState, useRef } from 'react'

const STEPS = ['Personal', 'Experience', 'Skills', 'Upload', 'Review']

const SKILL_OPTIONS = [
	'JavaScript',
	'TypeScript',
	'React',
	'Next.js',
	'Node.js',
	'Python',
	'Go',
	'Rust',
	'SQL',
	'GraphQL',
	'AWS',
	'Docker',
	'Kubernetes',
	'Figma',
	'Product Management',
	'Agile/Scrum',
]

const ROLE_OPTIONS = [
	'Frontend Engineer',
	'Backend Engineer',
	'Full-Stack Engineer',
	'DevOps Engineer',
	'Data Scientist',
	'Product Manager',
	'UX Designer',
	'Engineering Manager',
]

const AVAILABILITY_OPTIONS = ['Immediately', '2 weeks', '1 month', '2-3 months', '3+ months']

const WORK_PREF_OPTIONS = ['Remote', 'Hybrid', 'On-site']

type FormData = {
	firstName: string
	lastName: string
	email: string
	phone: string
	linkedin: string
	portfolio: string
	currentRole: string
	currentCompany: string
	yearsExperience: number
	bio: string
	desiredRole: string
	skills: string[]
	workPreference: string
	salaryRange: number
	availability: string
	relocate: boolean
	resumeFile: File | null
	coverLetter: string
	referral: string
	agreedToTerms: boolean
}

const initialFormData: FormData = {
	firstName: '',
	lastName: '',
	email: '',
	phone: '',
	linkedin: '',
	portfolio: '',
	currentRole: '',
	currentCompany: '',
	yearsExperience: 1,
	bio: '',
	desiredRole: '',
	skills: [],
	workPreference: '',
	salaryRange: 50,
	availability: '',
	relocate: false,
	resumeFile: null,
	coverLetter: '',
	referral: '',
	agreedToTerms: false,
}

export default function ApplicationForm() {
	const [step, setStep] = useState(0)
	const [formData, setFormData] = useState<FormData>(initialFormData)
	const [direction, setDirection] = useState<'forward' | 'backward'>('forward')
	const [submitted, setSubmitted] = useState(false)
	const [dragOver, setDragOver] = useState(false)
	const fileInputRef = useRef<HTMLInputElement>(null)

	const update = (fields: Partial<FormData>) => setFormData((prev) => ({ ...prev, ...fields }))

	const toggleSkill = (skill: string) => {
		setFormData((prev) => ({
			...prev,
			skills: prev.skills.includes(skill)
				? prev.skills.filter((s) => s !== skill)
				: [...prev.skills, skill],
		}))
	}

	const next = () => {
		if (step < STEPS.length - 1) {
			setDirection('forward')
			setStep((s) => s + 1)
		}
	}

	const prev = () => {
		if (step > 0) {
			setDirection('backward')
			setStep((s) => s - 1)
		}
	}

	const handleSubmit = () => {
		setSubmitted(true)
	}

	const handleFileDrop = (e: React.DragEvent) => {
		e.preventDefault()
		setDragOver(false)
		const file = e.dataTransfer.files[0]
		if (file) update({ resumeFile: file })
	}

	const salaryDisplay = `${formData.salaryRange * 2}k SEK`

	if (submitted) {
		return (
			<div className='w-full max-w-2xl mx-auto'>
				<div className='relative overflow-hidden rounded-2xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-10 text-center dark:border-green-800 dark:from-green-950/40 dark:to-emerald-950/40'>
					<div className='absolute -top-10 -right-10 h-40 w-40 rounded-full bg-green-200/30 blur-3xl dark:bg-green-800/20' />
					<div className='absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-emerald-200/30 blur-3xl dark:bg-emerald-800/20' />
					<div className='relative'>
						<div className='mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/50'>
							<svg className='h-8 w-8 text-green-600 dark:text-green-400' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2.5}>
								<path strokeLinecap='round' strokeLinejoin='round' d='M5 13l4 4L19 7' />
							</svg>
						</div>
						<h3 className='text-2xl font-bold text-green-800 dark:text-green-200'>Application Submitted!</h3>
						<p className='mt-3 text-green-700 dark:text-green-300'>
							Thanks, {formData.firstName}! We&apos;ll review your application and get back to you within 48 hours.
						</p>
						<button
							onClick={() => {
								setSubmitted(false)
								setStep(0)
								setFormData(initialFormData)
							}}
							className='mt-6 rounded-full bg-green-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-green-700 hover:shadow-lg active:scale-95'>
							Submit Another
						</button>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className='w-full max-w-2xl mx-auto'>
			<div className='overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-zinc-200/50 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/30'>
				{/* Header */}
				<div className='relative overflow-hidden bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900 px-8 py-6 dark:from-zinc-800 dark:via-zinc-700 dark:to-zinc-800'>
					<div className='absolute inset-0 bg-[url("data:image/svg+xml,%3Csvg%20width%3D%2240%22%20height%3D%2240%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Ccircle%20cx%3D%221%22%20cy%3D%221%22%20r%3D%221%22%20fill%3D%22rgba(255%2C255%2C255%2C0.05)%22%2F%3E%3C%2Fsvg%3E")] opacity-60' />
					<div className='relative'>
						<h2 className='text-xl font-bold text-white'>Apply Now</h2>
						<p className='mt-1 text-sm text-zinc-400'>
							Step {step + 1} of {STEPS.length} &mdash; {STEPS[step]}
						</p>
					</div>

					{/* Progress bar */}
					<div className='relative mt-5 flex items-center gap-1'>
						{STEPS.map((label, i) => (
							<div key={label} className='flex flex-1 flex-col items-center gap-2'>
								<div className='relative h-1.5 w-full overflow-hidden rounded-full bg-white/10'>
									<div
										className='absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-green-400 to-emerald-400 transition-all duration-500 ease-out'
										style={{ width: i < step ? '100%' : i === step ? '50%' : '0%' }}
									/>
								</div>
								<span
									className={`hidden text-[10px] font-medium tracking-wide uppercase transition-colors sm:block ${
										i <= step ? 'text-green-400' : 'text-zinc-500'
									}`}>
									{label}
								</span>
							</div>
						))}
					</div>
				</div>

				{/* Form body */}
				<div className='relative min-h-[420px] overflow-hidden'>
					<div
						key={step}
						className={`p-8 ${
							direction === 'forward' ? 'animate-slide-in-right' : 'animate-slide-in-left'
						}`}>
						{step === 0 && <StepPersonal formData={formData} update={update} />}
						{step === 1 && <StepExperience formData={formData} update={update} />}
						{step === 2 && (
							<StepSkills
								formData={formData}
								update={update}
								toggleSkill={toggleSkill}
							/>
						)}
						{step === 3 && (
							<StepUpload
								formData={formData}
								update={update}
								dragOver={dragOver}
								setDragOver={setDragOver}
								handleFileDrop={handleFileDrop}
								fileInputRef={fileInputRef}
							/>
						)}
						{step === 4 && (
							<StepReview formData={formData} update={update} salaryDisplay={salaryDisplay} goToStep={(s) => { setDirection(s < step ? 'backward' : 'forward'); setStep(s) }} />
						)}
					</div>
				</div>

				{/* Footer */}
				<div className='flex items-center justify-between border-t border-zinc-100 bg-zinc-50/50 px-8 py-4 dark:border-zinc-800 dark:bg-zinc-900/50'>
					<button
						onClick={prev}
						disabled={step === 0}
						className='flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-100 disabled:pointer-events-none disabled:opacity-30 dark:text-zinc-400 dark:hover:bg-zinc-800'>
						<svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
							<path strokeLinecap='round' strokeLinejoin='round' d='M15 19l-7-7 7-7' />
						</svg>
						Back
					</button>

					{step < STEPS.length - 1 ? (
						<button
							onClick={next}
							className='flex items-center gap-2 rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-zinc-700 hover:shadow-lg active:scale-95 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200'>
							Continue
							<svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
								<path strokeLinecap='round' strokeLinejoin='round' d='M9 5l7 7-7 7' />
							</svg>
						</button>
					) : (
						<button
							onClick={handleSubmit}
							disabled={!formData.agreedToTerms}
							className='flex items-center gap-2 rounded-full bg-green-600 px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-green-700 hover:shadow-lg active:scale-95 disabled:pointer-events-none disabled:opacity-40'>
							Submit Application
							<svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={2}>
								<path strokeLinecap='round' strokeLinejoin='round' d='M5 13l4 4L19 7' />
							</svg>
						</button>
					)}
				</div>
			</div>
		</div>
	)
}

/* ─── Step Components ─── */

function InputField({
	label,
	icon,
	...props
}: { label: string; icon?: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
	return (
		<label className='group block'>
			<span className='mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
				{label}
			</span>
			<div className='relative'>
				{icon && (
					<div className='pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400'>
						{icon}
					</div>
				)}
				<input
					{...props}
					className={`w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-green-400 focus:bg-white focus:ring-2 focus:ring-green-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-green-500 dark:focus:bg-zinc-800 dark:focus:ring-green-500/20 ${icon ? 'pl-10' : ''}`}
				/>
			</div>
		</label>
	)
}

function StepPersonal({ formData, update }: { formData: FormData; update: (f: Partial<FormData>) => void }) {
	return (
		<div className='space-y-5'>
			<div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
				<InputField
					label='First Name'
					placeholder='Jane'
					value={formData.firstName}
					onChange={(e) => update({ firstName: e.target.value })}
					icon={
						<svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
							<path strokeLinecap='round' strokeLinejoin='round' d='M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0' />
						</svg>
					}
				/>
				<InputField
					label='Last Name'
					placeholder='Doe'
					value={formData.lastName}
					onChange={(e) => update({ lastName: e.target.value })}
				/>
			</div>
			<InputField
				label='Email'
				type='email'
				placeholder='jane@example.com'
				value={formData.email}
				onChange={(e) => update({ email: e.target.value })}
				icon={
					<svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
						<path strokeLinecap='round' strokeLinejoin='round' d='M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75' />
					</svg>
				}
			/>
			<InputField
				label='Phone'
				type='tel'
				placeholder='+46 70 123 45 67'
				value={formData.phone}
				onChange={(e) => update({ phone: e.target.value })}
				icon={
					<svg className='h-4 w-4' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
						<path strokeLinecap='round' strokeLinejoin='round' d='M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z' />
					</svg>
				}
			/>
			<div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
				<InputField
					label='LinkedIn URL'
					placeholder='linkedin.com/in/janedoe'
					value={formData.linkedin}
					onChange={(e) => update({ linkedin: e.target.value })}
				/>
				<InputField
					label='Portfolio / GitHub'
					placeholder='github.com/janedoe'
					value={formData.portfolio}
					onChange={(e) => update({ portfolio: e.target.value })}
				/>
			</div>
		</div>
	)
}

function StepExperience({ formData, update }: { formData: FormData; update: (f: Partial<FormData>) => void }) {
	return (
		<div className='space-y-5'>
			<div className='grid grid-cols-1 gap-5 sm:grid-cols-2'>
				<InputField
					label='Current Role'
					placeholder='Senior Engineer'
					value={formData.currentRole}
					onChange={(e) => update({ currentRole: e.target.value })}
				/>
				<InputField
					label='Current Company'
					placeholder='Acme Corp'
					value={formData.currentCompany}
					onChange={(e) => update({ currentCompany: e.target.value })}
				/>
			</div>

			<label className='block'>
				<span className='mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Years of Experience
				</span>
				<div className='flex items-center gap-4'>
					<input
						type='range'
						min={0}
						max={20}
						value={formData.yearsExperience}
						onChange={(e) => update({ yearsExperience: Number(e.target.value) })}
						className='h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-green-600 dark:bg-zinc-700'
					/>
					<span className='flex h-10 w-14 items-center justify-center rounded-lg bg-green-50 text-sm font-bold text-green-700 dark:bg-green-900/30 dark:text-green-400'>
						{formData.yearsExperience}y
					</span>
				</div>
			</label>

			<label className='block'>
				<span className='mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Desired Role
				</span>
				<select
					value={formData.desiredRole}
					onChange={(e) => update({ desiredRole: e.target.value })}
					className='w-full cursor-pointer rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition-all focus:border-green-400 focus:bg-white focus:ring-2 focus:ring-green-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:focus:border-green-500 dark:focus:bg-zinc-800 dark:focus:ring-green-500/20'>
					<option value=''>Select a role...</option>
					{ROLE_OPTIONS.map((r) => (
						<option key={r} value={r}>
							{r}
						</option>
					))}
				</select>
			</label>

			<label className='block'>
				<span className='mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Short Bio
				</span>
				<textarea
					rows={3}
					placeholder='Tell us about yourself and what you&apos;re looking for...'
					value={formData.bio}
					onChange={(e) => update({ bio: e.target.value })}
					className='w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-green-400 focus:bg-white focus:ring-2 focus:ring-green-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-green-500 dark:focus:bg-zinc-800 dark:focus:ring-green-500/20'
				/>
			</label>
		</div>
	)
}

function StepSkills({
	formData,
	update,
	toggleSkill,
}: {
	formData: FormData
	update: (f: Partial<FormData>) => void
	toggleSkill: (s: string) => void
}) {
	return (
		<div className='space-y-6'>
			<div>
				<span className='mb-3 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Select Your Skills
				</span>
				<div className='flex flex-wrap gap-2'>
					{SKILL_OPTIONS.map((skill) => {
						const selected = formData.skills.includes(skill)
						return (
							<button
								key={skill}
								type='button'
								onClick={() => toggleSkill(skill)}
								className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all active:scale-95 ${
									selected
										? 'border-green-300 bg-green-50 text-green-700 shadow-sm dark:border-green-700 dark:bg-green-900/30 dark:text-green-400'
										: 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600'
								}`}>
								{selected && (
									<span className='mr-1.5 inline-block text-green-500'>&#10003;</span>
								)}
								{skill}
							</button>
						)
					})}
				</div>
				{formData.skills.length > 0 && (
					<p className='mt-2 text-xs text-zinc-400'>
						{formData.skills.length} skill{formData.skills.length > 1 ? 's' : ''} selected
					</p>
				)}
			</div>

			<div>
				<span className='mb-3 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Work Preference
				</span>
				<div className='grid grid-cols-3 gap-2'>
					{WORK_PREF_OPTIONS.map((pref) => (
						<button
							key={pref}
							type='button'
							onClick={() => update({ workPreference: pref })}
							className={`rounded-xl border py-3 text-sm font-medium transition-all active:scale-95 ${
								formData.workPreference === pref
									? 'border-green-300 bg-green-50 text-green-700 shadow-sm dark:border-green-700 dark:bg-green-900/30 dark:text-green-400'
									: 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
							}`}>
							{pref}
						</button>
					))}
				</div>
			</div>

			<label className='block'>
				<span className='mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Salary Expectation (Monthly)
				</span>
				<div className='flex items-center gap-4'>
					<input
						type='range'
						min={20}
						max={100}
						value={formData.salaryRange}
						onChange={(e) => update({ salaryRange: Number(e.target.value) })}
						className='h-2 w-full cursor-pointer appearance-none rounded-full bg-zinc-200 accent-green-600 dark:bg-zinc-700'
					/>
					<span className='flex h-10 min-w-[5rem] items-center justify-center rounded-lg bg-green-50 text-sm font-bold text-green-700 dark:bg-green-900/30 dark:text-green-400'>
						{formData.salaryRange * 2}k SEK
					</span>
				</div>
			</label>

			<div>
				<span className='mb-3 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Availability
				</span>
				<div className='flex flex-wrap gap-2'>
					{AVAILABILITY_OPTIONS.map((a) => (
						<button
							key={a}
							type='button'
							onClick={() => update({ availability: a })}
							className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-all active:scale-95 ${
								formData.availability === a
									? 'border-green-300 bg-green-50 text-green-700 dark:border-green-700 dark:bg-green-900/30 dark:text-green-400'
									: 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400'
							}`}>
							{a}
						</button>
					))}
				</div>
			</div>

			<label className='flex items-center gap-3 cursor-pointer'>
				<div className='relative'>
					<input
						type='checkbox'
						checked={formData.relocate}
						onChange={(e) => update({ relocate: e.target.checked })}
						className='peer sr-only'
					/>
					<div className='h-6 w-11 rounded-full bg-zinc-200 transition-colors peer-checked:bg-green-500 dark:bg-zinc-700 dark:peer-checked:bg-green-600' />
					<div className='absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5' />
				</div>
				<span className='text-sm text-zinc-600 dark:text-zinc-400'>Open to relocation</span>
			</label>
		</div>
	)
}

function StepUpload({
	formData,
	update,
	dragOver,
	setDragOver,
	handleFileDrop,
	fileInputRef,
}: {
	formData: FormData
	update: (f: Partial<FormData>) => void
	dragOver: boolean
	setDragOver: (v: boolean) => void
	handleFileDrop: (e: React.DragEvent) => void
	fileInputRef: React.RefObject<HTMLInputElement | null>
}) {
	return (
		<div className='space-y-6'>
			<div>
				<span className='mb-3 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Resume / CV
				</span>
				<div
					onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
					onDragLeave={() => setDragOver(false)}
					onDrop={handleFileDrop}
					onClick={() => fileInputRef.current?.click()}
					className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed py-12 transition-all ${
						dragOver
							? 'border-green-400 bg-green-50 dark:border-green-500 dark:bg-green-900/20'
							: formData.resumeFile
							? 'border-green-300 bg-green-50/50 dark:border-green-700 dark:bg-green-900/10'
							: 'border-zinc-200 bg-zinc-50 hover:border-zinc-300 hover:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-600'
					}`}>
					<input
						ref={fileInputRef}
						type='file'
						accept='.pdf,.doc,.docx'
						className='hidden'
						onChange={(e) => {
							const file = e.target.files?.[0]
							if (file) update({ resumeFile: file })
						}}
					/>
					{formData.resumeFile ? (
						<>
							<div className='mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 dark:bg-green-900/40'>
								<svg className='h-6 w-6 text-green-600 dark:text-green-400' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
									<path strokeLinecap='round' strokeLinejoin='round' d='M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z' />
								</svg>
							</div>
							<p className='text-sm font-medium text-green-700 dark:text-green-400'>{formData.resumeFile.name}</p>
							<p className='mt-1 text-xs text-zinc-400'>Click or drop to replace</p>
						</>
					) : (
						<>
							<div className='mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-700'>
								<svg className='h-6 w-6 text-zinc-400' fill='none' viewBox='0 0 24 24' stroke='currentColor' strokeWidth={1.5}>
									<path strokeLinecap='round' strokeLinejoin='round' d='M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5' />
								</svg>
							</div>
							<p className='text-sm font-medium text-zinc-600 dark:text-zinc-300'>
								Drop your resume here or <span className='text-green-600 dark:text-green-400'>browse</span>
							</p>
							<p className='mt-1 text-xs text-zinc-400'>PDF, DOC, DOCX up to 10MB</p>
						</>
					)}
				</div>
			</div>

			<label className='block'>
				<span className='mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-400 dark:text-zinc-500'>
					Cover Letter (Optional)
				</span>
				<textarea
					rows={5}
					placeholder='Why are you interested in this opportunity? What makes you a great fit?'
					value={formData.coverLetter}
					onChange={(e) => update({ coverLetter: e.target.value })}
					className='w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm text-zinc-900 outline-none transition-all placeholder:text-zinc-400 focus:border-green-400 focus:bg-white focus:ring-2 focus:ring-green-400/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-green-500 dark:focus:bg-zinc-800 dark:focus:ring-green-500/20'
				/>
			</label>

			<InputField
				label='How did you hear about us?'
				placeholder='Referral, LinkedIn, Google...'
				value={formData.referral}
				onChange={(e) => update({ referral: e.target.value })}
			/>
		</div>
	)
}

function StepReview({
	formData,
	update,
	salaryDisplay,
	goToStep,
}: {
	formData: FormData
	update: (f: Partial<FormData>) => void
	salaryDisplay: string
	goToStep: (s: number) => void
}) {
	const Section = ({ title, step, children }: { title: string; step: number; children: React.ReactNode }) => (
		<div className='rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 dark:border-zinc-800 dark:bg-zinc-800/50'>
			<div className='mb-3 flex items-center justify-between'>
				<h4 className='text-xs font-semibold uppercase tracking-wider text-zinc-500'>{title}</h4>
				<button
					onClick={() => goToStep(step)}
					className='text-xs font-medium text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300'>
					Edit
				</button>
			</div>
			<div className='space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300'>{children}</div>
		</div>
	)

	return (
		<div className='space-y-4'>
			<Section title='Personal Information' step={0}>
				<p className='font-medium'>{formData.firstName} {formData.lastName}</p>
				<p>{formData.email}</p>
				<p>{formData.phone}</p>
				{formData.linkedin && <p className='text-zinc-500'>{formData.linkedin}</p>}
			</Section>

			<Section title='Experience' step={1}>
				<p>{formData.currentRole}{formData.currentCompany ? ` at ${formData.currentCompany}` : ''}</p>
				<p>{formData.yearsExperience} years of experience</p>
				{formData.desiredRole && <p>Looking for: {formData.desiredRole}</p>}
			</Section>

			<Section title='Skills & Preferences' step={2}>
				{formData.skills.length > 0 && (
					<div className='flex flex-wrap gap-1.5'>
						{formData.skills.map((s) => (
							<span key={s} className='rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-900/40 dark:text-green-400'>
								{s}
							</span>
						))}
					</div>
				)}
				<p>{formData.workPreference} &middot; {salaryDisplay}/mo &middot; {formData.availability}</p>
			</Section>

			<Section title='Documents' step={3}>
				<p>{formData.resumeFile ? formData.resumeFile.name : 'No resume uploaded'}</p>
				{formData.coverLetter && <p className='text-zinc-500 truncate'>{formData.coverLetter}</p>}
			</Section>

			<label className='flex items-start gap-3 cursor-pointer rounded-xl border border-zinc-200 bg-white p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:bg-zinc-800/80'>
				<input
					type='checkbox'
					checked={formData.agreedToTerms}
					onChange={(e) => update({ agreedToTerms: e.target.checked })}
					className='mt-0.5 h-4 w-4 rounded border-zinc-300 text-green-600 accent-green-600'
				/>
				<span className='text-sm text-zinc-600 dark:text-zinc-400'>
					I agree to the terms and conditions and consent to Rookie Recruitment processing my personal data for recruitment purposes.
				</span>
			</label>
		</div>
	)
}
