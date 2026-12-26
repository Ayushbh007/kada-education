<script lang="ts">
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { Navbar, Footer, CompanyLogo } from '$components';
	import { mbaSpecializations, type MbaSpecialization } from '$lib/data/mbaSpecializations';

	// URL Query param handling (?c1=finance&c2=marketing)
	$: c1Param = $page.url.searchParams.get('c1') || 'finance';
	$: c2Param = $page.url.searchParams.get('c2') || 'marketing';

	$: course1 = mbaSpecializations.find((s) => s.id === c1Param) || mbaSpecializations[0];
	$: course2 = mbaSpecializations.find((s) => s.id === c2Param) || mbaSpecializations[1];

	function updateComparison(newC1: string, newC2: string) {
		const url = new URL($page.url);
		url.searchParams.set('c1', newC1);
		url.searchParams.set('c2', newC2);
		goto(url.toString(), { keepFocus: true, noScroll: true });
	}

	function swapCourses() {
		updateComparison(course2.id, course1.id);
	}

	function handleCourse1Change(event: Event) {
		const target = event.target as HTMLSelectElement;
		let nextC2 = course2.id;
		if (target.value === nextC2) {
			const fallback = mbaSpecializations.find((s) => s.id !== target.value);
			if (fallback) nextC2 = fallback.id;
		}
		updateComparison(target.value, nextC2);
	}

	function handleCourse2Change(event: Event) {
		const target = event.target as HTMLSelectElement;
		let nextC1 = course1.id;
		if (target.value === nextC1) {
			const fallback = mbaSpecializations.find((s) => s.id !== target.value);
			if (fallback) nextC1 = fallback.id;
		}
		updateComparison(nextC1, target.value);
	}

	function openLeadForm() {
		if (typeof window !== 'undefined') {
			window.dispatchEvent(new Event('openFormPopup'));
		}
	}

	// Curated popular comparisons for quick navigation
	const popularComparisons = [
		{ label: 'Finance vs Marketing', c1: 'finance', c2: 'marketing' },
		{ label: 'Business Analytics vs Data Science', c1: 'business-analytics', c2: 'data-science-analytics' },
		{ label: 'Marketing vs Digital Marketing', c1: 'marketing', c2: 'digital-marketing' },
		{ label: 'Operations vs Supply Chain', c1: 'operations-management', c2: 'supply-chain-management' },
		{ label: 'AI vs IT Management', c1: 'artificial-intelligence', c2: 'it-management' },
		{ label: 'Fintech vs Finance', c1: 'fintech', c2: 'finance' },
		{ label: 'HRM vs Strategic Management', c1: 'human-resource-management', c2: 'strategic-management' },
		{ label: 'Healthcare vs Hospital', c1: 'healthcare-management', c2: 'hospital-management' },
		{ label: 'Banking vs Risk Management', c1: 'banking-financial-services', c2: 'risk-management' }
	];
</script>

<svelte:head>
	<title>Online MBA Specializations: Compare Courses | Kada</title>
	<meta
		name="description"
		content="Compare online MBA specializations such as Finance, Marketing and HR, and choose the one that suits your career goals."
	/>
	<meta property="og:title" content="Online MBA Specializations: Compare Courses | Kada" />
	<meta
		property="og:description"
		content="Compare online MBA specializations such as Finance, Marketing and HR, and choose the one that suits your career goals."
	/>
	<meta name="twitter:title" content="Online MBA Specializations: Compare Courses | Kada" />
	<meta
		name="twitter:description"
		content="Compare online MBA specializations such as Finance, Marketing and HR, and choose the one that suits your career goals."
	/>
</svelte:head>

<main class="min-h-screen bg-slate-50 text-gray-900 flex flex-col selection:bg-orange-500 selection:text-white">
	<!-- Fixed Navbar -->
	<Navbar />

	<!-- Top Spacing & Hero Header -->
	<section class="relative overflow-hidden pt-28 pb-10 sm:pt-36 sm:pb-14">
		<!-- Ambient Background Gradients -->
		<div class="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
			<div class="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-blue-400/15 blur-3xl"></div>
			<div class="absolute top-1/3 right-10 h-96 w-96 rounded-full bg-orange-400/15 blur-3xl"></div>
			<div class="absolute -bottom-10 left-1/3 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl"></div>
		</div>

		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<!-- Sub-nav Tabs: Switch between Compare Universities and Compare Specialization -->
			<div class="mb-8 flex justify-center">
				<div class="inline-flex rounded-2xl border border-gray-200/80 bg-white/90 p-1.5 shadow-sm backdrop-blur-md">
					<a
						href="/compare-online-mba-universities"
						class="flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold text-gray-600 transition-colors hover:text-gray-900"
					>
						<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
						</svg>
						Compare Universities
					</a>
					<div
						class="flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-md shadow-orange-500/20"
					>
						<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
						</svg>
						Compare Specialization
					</div>
				</div>
			</div>

			<!-- Main Title & Badges -->
			<div class="text-center max-w-4xl mx-auto">
				<div class="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-50 px-4 py-1.5 text-xs font-bold tracking-wider text-orange-600 uppercase shadow-xs">
					<span class="h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
					23 Online MBA Specializations • Compare Specialization
				</div>

				<h1 class="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
					Compare <span class="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">Online MBA</span> Specializations
				</h1>

				<h2 class="mt-4 text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl lg:text-3xl">
					<span class="text-blue-700">{course1.name}</span>
					<span class="mx-2 inline-block rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-3.5 py-1 text-base sm:text-lg font-black text-white shadow-md align-middle">VS</span>
					<span class="bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">{course2.name}</span>
				</h2>

				<p class="mt-4 text-base sm:text-lg leading-relaxed text-gray-600 max-w-3xl mx-auto">
					Confused between <strong>{course1.name}</strong> and <strong>{course2.name}</strong>? Here is a detailed comparison of syllabus, indicative salary packages, key roles, and career trajectories to help you choose the right MBA specialization for your career.
				</p>
			</div>

			<!-- Interactive Specialization Switcher Bar -->
			<div class="mt-10 mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-white p-4 sm:p-6 shadow-xl">
				<div class="grid grid-cols-1 gap-4 sm:grid-cols-11 sm:items-center">
					<!-- Specialization 1 Selector -->
					<div class="sm:col-span-5">
						<label for="course1-select" class="block text-xs font-bold uppercase tracking-wider text-blue-700 mb-1.5 flex items-center gap-1.5">
							<span class="h-2.5 w-2.5 rounded-full bg-blue-600"></span>
							Specialization 1
						</label>
						<select
							id="course1-select"
							value={course1.id}
							on:change={handleCourse1Change}
							class="w-full rounded-2xl border-2 border-blue-200 bg-blue-50/50 px-4 py-3.5 text-sm sm:text-base font-bold text-gray-900 focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all cursor-pointer shadow-xs"
						>
							{#each mbaSpecializations as spec}
								<option value={spec.id} disabled={spec.id === course2.id}>
									MBA in {spec.name} {spec.id === course2.id ? '(Selected as Spec 2)' : ''}
								</option>
							{/each}
						</select>
					</div>

					<!-- Swap Button -->
					<div class="sm:col-span-1 flex justify-center">
						<button
							type="button"
							on:click={swapCourses}
							title="Swap Specializations"
							class="group flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 text-gray-700 shadow-sm transition-all hover:scale-110 hover:border-orange-500 hover:bg-orange-500 hover:text-white focus:outline-none focus:ring-4 focus:ring-orange-200"
							aria-label="Swap courses"
						>
							<svg class="h-5 w-5 transition-transform duration-300 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
							</svg>
						</button>
					</div>

					<!-- Specialization 2 Selector -->
					<div class="sm:col-span-5">
						<label for="course2-select" class="block text-xs font-bold uppercase tracking-wider text-orange-700 mb-1.5 flex items-center gap-1.5">
							<span class="h-2.5 w-2.5 rounded-full bg-orange-500"></span>
							Specialization 2
						</label>
						<select
							id="course2-select"
							value={course2.id}
							on:change={handleCourse2Change}
							class="w-full rounded-2xl border-2 border-orange-200 bg-orange-50/50 px-4 py-3.5 text-sm sm:text-base font-bold text-gray-900 focus:border-orange-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-orange-100 transition-all cursor-pointer shadow-xs"
						>
							{#each mbaSpecializations as spec}
								<option value={spec.id} disabled={spec.id === course1.id}>
									MBA in {spec.name} {spec.id === course1.id ? '(Selected as Spec 1)' : ''}
								</option>
							{/each}
						</select>
					</div>
				</div>

				<!-- Quick Preset Pills -->
				<div class="mt-5 border-t border-gray-100 pt-4">
					<div class="flex items-center gap-2 mb-2.5">
						<span class="text-xs font-bold uppercase tracking-wider text-gray-400">Popular Comparisons:</span>
					</div>
					<div class="flex flex-wrap gap-2">
						{#each popularComparisons as preset}
							<button
								type="button"
								on:click={() => updateComparison(preset.c1, preset.c2)}
								class="rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-700 transition-all hover:border-orange-500 hover:bg-orange-50 hover:text-orange-700"
								class:border-orange-500={course1.id === preset.c1 && course2.id === preset.c2}
								class:bg-orange-50={course1.id === preset.c1 && course2.id === preset.c2}
								class:text-orange-800={course1.id === preset.c1 && course2.id === preset.c2}
							>
								{preset.label}
							</button>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Quick Comparison Matrix (Center Table matching Infographic style) -->
	<section class="py-8">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
				<!-- Header Strip -->
				<div class="bg-gradient-to-r from-slate-900 via-gray-900 to-slate-900 px-6 py-4 text-white text-center">
					<h2 class="text-lg sm:text-xl font-bold tracking-tight">Quick Comparison Matrix</h2>
					<p class="text-xs text-gray-300">High-level parameters at a glance</p>
				</div>

				<div class="overflow-x-auto">
					<table class="w-full border-collapse text-left">
						<thead>
							<tr class="border-b border-gray-200 bg-gray-50/80">
								<th class="w-1/4 p-4 text-xs sm:text-sm font-bold uppercase tracking-wider text-gray-500 sm:p-5">Parameter</th>
								<th class="w-[37.5%] border-l border-gray-200 bg-blue-50/40 p-4 text-sm sm:text-base font-extrabold text-blue-900 sm:p-5">
									<div class="flex items-center gap-2">
										<span class="h-3 w-3 rounded-full bg-blue-600"></span>
										<span>MBA in {course1.name}</span>
									</div>
								</th>
								<th class="w-[37.5%] border-l border-gray-200 bg-orange-50/40 p-4 text-sm sm:text-base font-extrabold text-orange-900 sm:p-5">
									<div class="flex items-center gap-2">
										<span class="h-3 w-3 rounded-full bg-orange-500"></span>
										<span>MBA in {course2.name}</span>
									</div>
								</th>
							</tr>
						</thead>
						<tbody class="divide-y divide-gray-100 text-xs sm:text-sm">
							<!-- Main Focus -->
							<tr class="hover:bg-gray-50/50 transition-colors">
								<td class="p-4 font-bold text-gray-900 sm:p-5">
									<div class="flex items-center gap-2">
										<div class="h-8 w-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center font-bold">🎯</div>
										<span>Main Focus</span>
									</div>
								</td>
								<td class="border-l border-gray-100 p-4 font-medium text-gray-800 sm:p-5 bg-blue-50/10">
									{course1.mainFocus}
								</td>
								<td class="border-l border-gray-100 p-4 font-medium text-gray-800 sm:p-5 bg-orange-50/10">
									{course2.mainFocus}
								</td>
							</tr>

							<!-- Work Style -->
							<tr class="hover:bg-gray-50/50 transition-colors">
								<td class="p-4 font-bold text-gray-900 sm:p-5">
									<div class="flex items-center gap-2">
										<div class="h-8 w-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">⚙️</div>
										<span>Work Style</span>
									</div>
								</td>
								<td class="border-l border-gray-100 p-4 font-medium text-gray-800 sm:p-5 bg-blue-50/10">
									{course1.workStyle}
								</td>
								<td class="border-l border-gray-100 p-4 font-medium text-gray-800 sm:p-5 bg-orange-50/10">
									{course2.workStyle}
								</td>
							</tr>

							<!-- Key Skills -->
							<tr class="hover:bg-gray-50/50 transition-colors">
								<td class="p-4 font-bold text-gray-900 sm:p-5">
									<div class="flex items-center gap-2">
										<div class="h-8 w-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">💡</div>
										<span>Key Skills</span>
									</div>
								</td>
								<td class="border-l border-gray-100 p-4 sm:p-5 bg-blue-50/10">
									<div class="flex flex-wrap gap-1.5">
										{#each course1.keySkills as skill}
											<span class="rounded-lg bg-blue-100/70 border border-blue-200 px-2.5 py-1 text-xs font-semibold text-blue-800">
												{skill}
											</span>
										{/each}
									</div>
								</td>
								<td class="border-l border-gray-100 p-4 sm:p-5 bg-orange-50/10">
									<div class="flex flex-wrap gap-1.5">
										{#each course2.keySkills as skill}
											<span class="rounded-lg bg-orange-100/70 border border-orange-200 px-2.5 py-1 text-xs font-semibold text-orange-800">
												{skill}
											</span>
										{/each}
									</div>
								</td>
							</tr>

							<!-- Top Hiring Companies -->
							<tr class="hover:bg-gray-50/50 transition-colors">
								<td class="p-4 font-bold text-gray-900 sm:p-5">
									<div class="flex items-center gap-2">
										<div class="h-8 w-8 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">🏢</div>
										<div>
											<span class="block">Top Hiring Companies</span>
											<span class="text-[11px] font-normal text-gray-500">Major corporate recruiters</span>
										</div>
									</div>
								</td>
								<td class="border-l border-gray-100 p-4 sm:p-5 bg-blue-50/10">
									<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
										{#each course1.topCompanies.slice(0, 6) as company}
											<CompanyLogo {company} size="table" />
										{/each}
									</div>
								</td>
								<td class="border-l border-gray-100 p-4 sm:p-5 bg-orange-50/10">
									<div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
										{#each course2.topCompanies.slice(0, 6) as company}
											<CompanyLogo {company} size="table" />
										{/each}
									</div>
								</td>
							</tr>

							<!-- Placement Rate -->
							<tr class="hover:bg-gray-50/50 transition-colors">
								<td class="p-4 font-bold text-gray-900 sm:p-5">
									<div class="flex items-center gap-2">
										<div class="h-8 w-8 rounded-lg bg-rose-100 text-rose-600 flex items-center justify-center font-bold">🎓</div>
										<span>Placement Rate*</span>
									</div>
								</td>
								<td class="border-l border-gray-100 p-4 sm:p-5 bg-blue-50/10">
									<span class="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-3.5 py-1 font-bold text-white shadow-xs">
										{course1.placementRate}
									</span>
								</td>
								<td class="border-l border-gray-100 p-4 sm:p-5 bg-orange-50/10">
									<span class="inline-flex items-center gap-1.5 rounded-full bg-orange-500 px-3.5 py-1 font-bold text-white shadow-xs">
										{course2.placementRate}
									</span>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</section>

	<!-- Deep-Dive Comparison: Side-by-Side Dual Column Layout -->
	<section class="py-10 sm:py-16">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="mb-8 text-center">
				<h2 class="text-2xl sm:text-3xl font-extrabold text-gray-900">
					Detailed Side-by-Side Curriculum & Career Breakdown
				</h2>
				<p class="mt-2 text-sm sm:text-base text-gray-600">
					Explore syllabus, salary structures, scope, and key job titles for both specializations.
				</p>
			</div>

			<div class="grid grid-cols-1 gap-8 lg:grid-cols-2">
				<!-- COURSE 1 COLUMN (Blue Theme) -->
				<div class="flex flex-col gap-6">
					<!-- Hero Badge Card -->
					<div class="relative overflow-hidden rounded-3xl border-2 border-blue-600 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-900 p-6 sm:p-8 text-white shadow-xl">
						<div class="absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"></div>
						<div class="relative z-10">
							<div class="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold backdrop-blur-md mb-4 border border-white/30">
								<span>Specialization 1</span>
							</div>
							<h3 class="text-2xl sm:text-3xl font-black tracking-tight">MBA in {course1.name}</h3>
							<p class="mt-3 text-sm sm:text-base text-blue-100 leading-relaxed">
								{course1.shortTagline}
							</p>
						</div>
					</div>

					<!-- Section: What is [Course 1]? -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-3">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">What is {course1.name}?</h4>
						</div>
						<p class="text-sm leading-relaxed text-gray-600">
							{course1.overview}
						</p>
					</div>

					<!-- Section: Scope of [Course 1] -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-4">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">Scope of {course1.name}</h4>
						</div>
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
							{#each course1.scope as item}
								<div class="rounded-2xl border border-blue-100 bg-blue-50/50 p-4 transition-all hover:bg-blue-50 hover:shadow-xs">
									<h5 class="text-xs sm:text-sm font-bold text-blue-900">{item.title}</h5>
									<p class="mt-1 text-xs text-gray-600 leading-normal">{item.desc}</p>
								</div>
							{/each}
						</div>
					</div>

					<!-- Section: Key Areas -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-4">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">Key Focus Areas</h4>
						</div>
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
							{#each course1.keyAreas as area}
								<div class="flex items-start gap-2 text-gray-700">
									<svg class="h-4 w-4 shrink-0 text-blue-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
									</svg>
									<span>{area}</span>
								</div>
							{/each}
						</div>
					</div>

					<!-- Section: Job Roles -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-4">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">Career & Job Roles</h4>
						</div>
						<div class="flex flex-wrap gap-2">
							{#each course1.jobRoles as role}
								<span class="rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-800 hover:border-blue-500 hover:text-blue-800 transition-colors">
									💼 {role}
								</span>
							{/each}
						</div>
					</div>

					<!-- Section: Syllabus - Key Subjects -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-4">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">Syllabus – Core Subjects</h4>
						</div>
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
							{#each course1.syllabus as subject}
								<div class="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 text-gray-700 font-medium">
									<span class="h-1.5 w-1.5 rounded-full bg-blue-600 shrink-0"></span>
									<span class="truncate">{subject}</span>
								</div>
							{/each}
						</div>
					</div>

					<!-- Section: Salary Packages (Indicative) -->
					<div class="rounded-3xl border-2 border-blue-200 bg-gradient-to-br from-blue-50/70 to-indigo-50/40 p-6 sm:p-7 shadow-sm">
						<div class="flex items-center justify-between mb-4">
							<div class="flex items-center gap-2.5">
								<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-sm">
									₹
								</div>
								<div>
									<h4 class="text-base sm:text-lg font-bold text-blue-950">Indicative Salary Packages</h4>
									<p class="text-xs text-blue-700 font-medium">Based on recent recruiter benchmarks</p>
								</div>
							</div>
						</div>
						<div class="grid grid-cols-3 gap-2.5 sm:gap-3 text-center">
							<div class="rounded-2xl border border-blue-200 bg-white p-3 shadow-xs">
								<span class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">Entry-Level</span>
								<span class="mt-1 block text-sm sm:text-base font-extrabold text-blue-900">{course1.salaryPackages.entry}</span>
							</div>
							<div class="rounded-2xl border border-blue-200 bg-white p-3 shadow-xs">
								<span class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">Mid-Level</span>
								<span class="mt-1 block text-sm sm:text-base font-extrabold text-blue-900">{course1.salaryPackages.experienced}</span>
							</div>
							<div class="rounded-2xl border border-blue-200 bg-white p-3 shadow-xs">
								<span class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">Senior Roles</span>
								<span class="mt-1 block text-sm sm:text-base font-extrabold text-blue-900">{course1.salaryPackages.specialized}</span>
							</div>
						</div>
					</div>

					<!-- Section: Top Hiring Companies -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-2.5 mb-4">
							<div class="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
								<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
								</svg>
							</div>
							<h4 class="text-sm sm:text-base font-extrabold text-gray-900">Top Hiring Companies – {course1.name}</h4>
						</div>
						<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
							{#each course1.topCompanies as company}
								<CompanyLogo {company} size="md" />
							{/each}
						</div>
					</div>

					<!-- Section: Choose Course 1 If You -->
					<div class="rounded-3xl border-2 border-blue-300 bg-blue-50/60 p-6 sm:p-7">
						<h4 class="text-base sm:text-lg font-extrabold text-blue-950 mb-3 flex items-center gap-2">
							<span>📊 Choose {course1.name} if you:</span>
						</h4>
						<ul class="space-y-2.5 text-xs sm:text-sm text-blue-900">
							{#each course1.chooseIf as point}
								<li class="flex items-start gap-2">
									<svg class="h-4 w-4 shrink-0 text-blue-600 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
									</svg>
									<span>{point}</span>
								</li>
							{/each}
						</ul>

						<!-- Top Universities offering Course 1 -->
						<div class="mt-5 border-t border-blue-200/60 pt-4">
							<span class="block text-xs font-bold uppercase tracking-wider text-blue-800 mb-2">Available At Accredited Universities:</span>
							<div class="flex flex-wrap gap-1.5 mb-4">
								{#each course1.topUniversities as uni}
									<span class="rounded-lg bg-white border border-blue-200 px-2.5 py-1 text-xs font-semibold text-gray-800">
										{uni}
									</span>
								{/each}
							</div>
							<button
								type="button"
								on:click={openLeadForm}
								class="w-full rounded-xl bg-blue-700 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-blue-700/25 transition-all hover:bg-blue-800 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
							>
								Check {course1.name} Fees & Eligibility
							</button>
						</div>
					</div>
				</div>

				<!-- COURSE 2 COLUMN (Orange Theme) -->
				<div class="flex flex-col gap-6">
					<!-- Hero Badge Card -->
					<div class="relative overflow-hidden rounded-3xl border-2 border-orange-500 bg-gradient-to-br from-orange-600 via-orange-500 to-rose-600 p-6 sm:p-8 text-white shadow-xl">
						<div class="absolute -right-10 -bottom-10 h-44 w-44 rounded-full bg-white/10 blur-2xl"></div>
						<div class="relative z-10">
							<div class="inline-flex items-center gap-2 rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold backdrop-blur-md mb-4 border border-white/30">
								<span>Specialization 2</span>
							</div>
							<h3 class="text-2xl sm:text-3xl font-black tracking-tight">MBA in {course2.name}</h3>
							<p class="mt-3 text-sm sm:text-base text-orange-100 leading-relaxed">
								{course2.shortTagline}
							</p>
						</div>
					</div>

					<!-- Section: What is [Course 2]? -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-3">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">What is {course2.name}?</h4>
						</div>
						<p class="text-sm leading-relaxed text-gray-600">
							{course2.overview}
						</p>
					</div>

					<!-- Section: Scope of [Course 2] -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-4">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">Scope of {course2.name}</h4>
						</div>
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
							{#each course2.scope as item}
								<div class="rounded-2xl border border-orange-100 bg-orange-50/50 p-4 transition-all hover:bg-orange-50 hover:shadow-xs">
									<h5 class="text-xs sm:text-sm font-bold text-orange-950">{item.title}</h5>
									<p class="mt-1 text-xs text-gray-600 leading-normal">{item.desc}</p>
								</div>
							{/each}
						</div>
					</div>

					<!-- Section: Key Areas -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-4">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">Key Focus Areas</h4>
						</div>
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
							{#each course2.keyAreas as area}
								<div class="flex items-start gap-2 text-gray-700">
									<svg class="h-4 w-4 shrink-0 text-orange-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
									</svg>
									<span>{area}</span>
								</div>
							{/each}
						</div>
					</div>

					<!-- Section: Job Roles -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-4">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">Career & Job Roles</h4>
						</div>
						<div class="flex flex-wrap gap-2">
							{#each course2.jobRoles as role}
								<span class="rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5 text-xs font-semibold text-gray-800 hover:border-orange-500 hover:text-orange-800 transition-colors">
									💼 {role}
								</span>
							{/each}
						</div>
					</div>

					<!-- Section: Syllabus - Key Subjects -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-3 mb-4">
							<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
								<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
								</svg>
							</div>
							<h4 class="text-base sm:text-lg font-bold text-gray-900">Syllabus – Core Subjects</h4>
						</div>
						<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
							{#each course2.syllabus as subject}
								<div class="flex items-center gap-2 rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 text-gray-700 font-medium">
									<span class="h-1.5 w-1.5 rounded-full bg-orange-500 shrink-0"></span>
									<span class="truncate">{subject}</span>
								</div>
							{/each}
						</div>
					</div>

					<!-- Section: Salary Packages (Indicative) -->
					<div class="rounded-3xl border-2 border-orange-200 bg-gradient-to-br from-orange-50/70 to-rose-50/40 p-6 sm:p-7 shadow-sm">
						<div class="flex items-center justify-between mb-4">
							<div class="flex items-center gap-2.5">
								<div class="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white font-bold text-sm">
									₹
								</div>
								<div>
									<h4 class="text-base sm:text-lg font-bold text-orange-950">Indicative Salary Packages</h4>
									<p class="text-xs text-orange-700 font-medium">Based on recent recruiter benchmarks</p>
								</div>
							</div>
						</div>
						<div class="grid grid-cols-3 gap-2.5 sm:gap-3 text-center">
							<div class="rounded-2xl border border-orange-200 bg-white p-3 shadow-xs">
								<span class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">Entry-Level</span>
								<span class="mt-1 block text-sm sm:text-base font-extrabold text-orange-950">{course2.salaryPackages.entry}</span>
							</div>
							<div class="rounded-2xl border border-orange-200 bg-white p-3 shadow-xs">
								<span class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">Mid-Level</span>
								<span class="mt-1 block text-sm sm:text-base font-extrabold text-orange-950">{course2.salaryPackages.experienced}</span>
							</div>
							<div class="rounded-2xl border border-orange-200 bg-white p-3 shadow-xs">
								<span class="block text-[11px] font-bold text-gray-500 uppercase tracking-wider">Senior Roles</span>
								<span class="mt-1 block text-sm sm:text-base font-extrabold text-orange-950">{course2.salaryPackages.specialized}</span>
							</div>
						</div>
					</div>

					<!-- Section: Top Hiring Companies -->
					<div class="rounded-3xl border border-gray-200 bg-white p-6 sm:p-7 shadow-sm">
						<div class="flex items-center gap-2.5 mb-4">
							<div class="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
								<svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
								</svg>
							</div>
							<h4 class="text-sm sm:text-base font-extrabold text-gray-900">Top Hiring Companies – {course2.name}</h4>
						</div>
						<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
							{#each course2.topCompanies as company}
								<CompanyLogo {company} size="md" />
							{/each}
						</div>
					</div>

					<!-- Section: Choose Course 2 If You -->
					<div class="rounded-3xl border-2 border-orange-300 bg-orange-50/60 p-6 sm:p-7">
						<h4 class="text-base sm:text-lg font-extrabold text-orange-950 mb-3 flex items-center gap-2">
							<span>🚀 Choose {course2.name} if you:</span>
						</h4>
						<ul class="space-y-2.5 text-xs sm:text-sm text-orange-950">
							{#each course2.chooseIf as point}
								<li class="flex items-start gap-2">
									<svg class="h-4 w-4 shrink-0 text-orange-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
									</svg>
									<span>{point}</span>
								</li>
							{/each}
						</ul>

						<!-- Top Universities offering Course 2 -->
						<div class="mt-5 border-t border-orange-200/60 pt-4">
							<span class="block text-xs font-bold uppercase tracking-wider text-orange-800 mb-2">Available At Accredited Universities:</span>
							<div class="flex flex-wrap gap-1.5 mb-4">
								{#each course2.topUniversities as uni}
									<span class="rounded-lg bg-white border border-orange-200 px-2.5 py-1 text-xs font-semibold text-gray-800">
										{uni}
									</span>
								{/each}
							</div>
							<button
								type="button"
								on:click={openLeadForm}
								class="w-full rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 py-3 text-xs sm:text-sm font-bold text-white shadow-md shadow-orange-500/25 transition-all hover:from-orange-600 hover:to-amber-600 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-orange-200"
							>
								Check {course2.name} Fees & Eligibility
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Final Takeaway Section (Matching Infographic Bottom Banner) -->
	<section class="py-6 sm:py-10">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-gray-900 to-zinc-900 p-8 sm:p-10 text-white shadow-2xl">
				<div class="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl"></div>
				<div class="absolute -left-16 -bottom-16 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl"></div>

				<div class="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
					<div class="max-w-3xl">
						<div class="inline-flex items-center gap-2 rounded-full bg-orange-500/20 border border-orange-500/30 px-3 py-1 text-xs font-bold text-orange-400 mb-3">
							🎯 Counselor's Final Takeaway
						</div>
						<h3 class="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight">
							Which Specialization Is Truly Right For You?
						</h3>
						<p class="mt-2 text-sm sm:text-base text-gray-300 leading-relaxed">
							There is no universally "better" specialization. The best choice is the one that aligns with your innate strengths, prior undergraduate background, and long-term 5-year career ambitions. Both <strong>{course1.name}</strong> and <strong>{course2.name}</strong> offer high job security, substantial salary growth, and top-tier university accreditation in India.
						</p>
					</div>

					<div class="shrink-0 w-full md:w-auto">
						<button
							type="button"
							on:click={openLeadForm}
							class="w-full md:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-sm sm:text-base font-bold text-white shadow-xl shadow-orange-500/30 transition-all hover:scale-105 hover:from-orange-600 hover:to-amber-600 focus:outline-none focus:ring-4 focus:ring-orange-400/30"
						>
							<span>Talk to an Expert Counselor (Free)</span>
							<svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
							</svg>
						</button>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- All 23 Specializations Grid (Browse All) -->
	<section class="py-12 bg-white border-t border-gray-200">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="text-center max-w-3xl mx-auto mb-8">
				<h3 class="text-xl sm:text-2xl font-bold text-gray-900">
					Explore All 23 Online MBA Specializations
				</h3>
				<p class="mt-1 text-xs sm:text-sm text-gray-500">
					Click on any specialization below to compare it with {course1.name} or {course2.name}.
				</p>
			</div>

			<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
				{#each mbaSpecializations as spec}
					<button
						type="button"
						on:click={() => updateComparison(spec.id, course1.id === spec.id ? course2.id : course1.id)}
						class="flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all hover:shadow-md hover:-translate-y-0.5"
						class:border-orange-500={spec.id === course1.id || spec.id === course2.id}
						class:bg-orange-50={spec.id === course1.id || spec.id === course2.id}
						class:border-gray-200={spec.id !== course1.id && spec.id !== course2.id}
						class:bg-gray-50={spec.id !== course1.id && spec.id !== course2.id}
					>
						<span class="text-xs font-bold text-gray-900 line-clamp-2">
							{spec.name}
						</span>
						{#if spec.id === course1.id}
							<span class="mt-1 inline-block text-[10px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.5 rounded-md">Selected (1)</span>
						{:else if spec.id === course2.id}
							<span class="mt-1 inline-block text-[10px] font-bold text-orange-700 bg-orange-100 px-1.5 py-0.5 rounded-md">Selected (2)</span>
						{:else}
							<span class="mt-1 inline-block text-[10px] text-gray-400">Compare</span>
						{/if}
					</button>
				{/each}
			</div>
		</div>
	</section>

	<!-- Footer -->
	<Footer />
</main>
