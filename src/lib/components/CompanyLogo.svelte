<script lang="ts">
	export let company: string = '';
	export let size: 'sm' | 'md' | 'lg' | 'table' = 'md';

	// Map company name to official local SVG in /Images/companies/
	function getLogoSrc(name: string): string {
		const n = name.toLowerCase().trim();

		// BFSI & Banking
		if (n.includes('hdfc')) return '/Images/companies/hdfc-bank.svg';
		if (n.includes('icici')) return '/Images/companies/icici-bank.svg';
		if (n.includes('axis')) return '/Images/companies/axis-bank.svg';
		if (n.includes('sbi') || n.includes('state bank')) return '/Images/companies/sbi.svg';
		if (n.includes('kotak')) return '/Images/companies/kotak.svg';
		if (n.includes('bajaj')) return '/Images/companies/bajaj-finance.svg';
		if (n.includes('standard chartered')) return '/Images/companies/standard-chartered.svg';
		if (n.includes('citibank') || n.includes('citi')) return '/Images/companies/citibank.svg';
		if (n.includes('hsbc')) return '/Images/companies/hsbc.svg';
		if (n.includes('jpmorgan') || n.includes('jp morgan')) return '/Images/companies/jpmorgan.svg';
		if (n.includes('goldman')) return '/Images/companies/goldman-sachs.svg';
		if (n.includes('morgan stanley')) return '/Images/companies/morgan-stanley.svg';
		if (n.includes('crisil')) return '/Images/companies/crisil.svg';

		// Big 4 & Strategy Consulting
		if (n.includes('deloitte')) return '/Images/companies/deloitte.svg';
		if (n.includes('ey') || n.includes('ernst')) return '/Images/companies/ey.svg';
		if (n.includes('kpmg')) return '/Images/companies/kpmg.svg';
		if (n.includes('pwc') || n.includes('pricewaterhouse')) return '/Images/companies/pwc.svg';
		if (n.includes('mckinsey')) return '/Images/companies/mckinsey.svg';
		if (n.includes('bcg') || n.includes('boston consulting')) return '/Images/companies/bcg.svg';
		if (n.includes('bain')) return '/Images/companies/bain.svg';
		if (n.includes('accenture')) return '/Images/companies/accenture.svg';

		// Tech MNCs
		if (n.includes('google')) return '/Images/companies/google.svg';
		if (n.includes('microsoft')) return '/Images/companies/microsoft.svg';
		if (n.includes('amazon')) return '/Images/companies/amazon.svg';
		if (n.includes('apple')) return '/Images/companies/apple.svg';
		if (n.includes('meta')) return '/Images/companies/meta.svg';
		if (n.includes('nvidia')) return '/Images/companies/nvidia.svg';
		if (n.includes('openai')) return '/Images/companies/openai.svg';
		if (n.includes('ibm')) return '/Images/companies/ibm.svg';
		if (n.includes('cisco')) return '/Images/companies/cisco.svg';

		// Indian IT Giants
		if (n.includes('tcs') || n.includes('tata consultancy')) return '/Images/companies/tcs.svg';
		if (n.includes('infosys')) return '/Images/companies/infosys.svg';
		if (n.includes('wipro')) return '/Images/companies/wipro.svg';
		if (n.includes('cognizant')) return '/Images/companies/cognizant.svg';
		if (n.includes('hcl')) return '/Images/companies/hcl.svg';

		// FMCG, Retail & Consumer
		if (n.includes('unilever') || n.includes('hul')) return '/Images/companies/unilever.svg';
		if (n.includes('itc')) return '/Images/companies/itc.svg';
		if (n.includes('nestle') || n.includes('nestlé')) return '/Images/companies/nestle.svg';
		if (n.includes('coca-cola') || n.includes('coke')) return '/Images/companies/coca-cola.svg';
		if (n.includes('pepsi')) return '/Images/companies/pepsi.svg';
		if (n.includes('procter') || n.includes('p&g')) return '/Images/companies/pg.svg';
		if (n.includes('reliance')) return '/Images/companies/reliance.svg';
		if (n.includes('tata')) return '/Images/companies/tata.svg';
		if (n.includes('flipkart')) return '/Images/companies/flipkart.svg';
		if (n.includes('walmart')) return '/Images/companies/walmart.svg';
		if (n.includes('ikea')) return '/Images/companies/ikea.svg';
		if (n.includes('zara')) return '/Images/companies/zara.svg';
		if (n.includes('dmart')) return '/Images/companies/dmart.svg';
		if (n.includes('titan')) return '/Images/companies/titan.svg';
		if (n.includes('aditya birla')) return '/Images/companies/aditya-birla.svg';

		// Logistics & Supply Chain
		if (n.includes('blue dart')) return '/Images/companies/blue-dart.svg';
		if (n.includes('delhivery')) return '/Images/companies/delhivery.svg';
		if (n.includes('fedex')) return '/Images/companies/fedex.svg';
		if (n.includes('dhl')) return '/Images/companies/dhl.svg';
		if (n.includes('maersk')) return '/Images/companies/maersk.svg';
		if (n.includes('concor')) return '/Images/companies/concor.svg';
		if (n.includes('allcargo')) return '/Images/companies/allcargo.svg';
		if (n.includes('shadowfax')) return '/Images/companies/shadowfax.svg';

		// Healthcare & Pharma
		if (n.includes('apollo')) return '/Images/companies/apollo.svg';
		if (n.includes('max')) return '/Images/companies/max-healthcare.svg';
		if (n.includes('fortis')) return '/Images/companies/fortis.svg';
		if (n.includes('medanta')) return '/Images/companies/medanta.svg';
		if (n.includes('narayana')) return '/Images/companies/narayana-health.svg';
		if (n.includes('cipla')) return '/Images/companies/cipla.svg';
		if (n.includes('sun pharma')) return '/Images/companies/sun-pharma.svg';
		if (n.includes('star health')) return '/Images/companies/star-health.svg';

		// Heavy Engineering & Industrial
		if (n.includes('larsen') || n.includes('l&t')) return '/Images/companies/larsen-toubro.svg';
		if (n.includes('maruti')) return '/Images/companies/maruti-suzuki.svg';
		if (n.includes('general electric') || n.includes('ge ')) return '/Images/companies/ge.svg';
		if (n.includes('siemens')) return '/Images/companies/siemens.svg';
		if (n.includes('adani')) return '/Images/companies/adani.svg';
		if (n.includes('mahindra')) return '/Images/companies/mahindra.svg';

		// Analytics & AI
		if (n.includes('fractal')) return '/Images/companies/fractal.svg';
		if (n.includes('mu sigma')) return '/Images/companies/mu-sigma.svg';

		// Fintech, Food & Ecommerce Startups
		if (n.includes('razorpay')) return '/Images/companies/razorpay.svg';
		if (n.includes('paytm')) return '/Images/companies/paytm.svg';
		if (n.includes('phonepe')) return '/Images/companies/phonepe.svg';
		if (n.includes('cred')) return '/Images/companies/cred.svg';
		if (n.includes('zerodha')) return '/Images/companies/zerodha.svg';
		if (n.includes('pine labs')) return '/Images/companies/pine-labs.svg';
		if (n.includes('stripe')) return '/Images/companies/stripe.svg';
		if (n.includes('mastercard')) return '/Images/companies/mastercard.svg';
		if (n.includes('zomato')) return '/Images/companies/zomato.svg';
		if (n.includes('swiggy')) return '/Images/companies/swiggy.svg';

		// Hospitality & Tourism
		if (n.includes('taj')) return '/Images/companies/taj-hotels.svg';
		if (n.includes('oberoi')) return '/Images/companies/oberoi.svg';
		if (n.includes('marriott')) return '/Images/companies/marriott.svg';
		if (n.includes('hyatt')) return '/Images/companies/hyatt.svg';
		if (n.includes('makemytrip')) return '/Images/companies/makemytrip.svg';
		if (n.includes('indigo')) return '/Images/companies/indigo.svg';
		if (n.includes('accor')) return '/Images/companies/accor.svg';

		// Agribusiness
		if (n.includes('bayer')) return '/Images/companies/bayer.svg';
		if (n.includes('amul')) return '/Images/companies/amul.svg';
		if (n.includes('godrej')) return '/Images/companies/godrej.svg';
		if (n.includes('upl')) return '/Images/companies/upl.svg';
		if (n.includes('cargill')) return '/Images/companies/cargill.svg';

		// VC & Agencies
		if (n.includes('ogilvy')) return '/Images/companies/ogilvy.svg';
		if (n.includes('peak xv') || n.includes('sequoia')) return '/Images/companies/peak-xv.svg';
		if (n.includes('y combinator')) return '/Images/companies/y-combinator.svg';

		return '';
	}

	$: logoSrc = getLogoSrc(company);
</script>

{#if size === 'table'}
	<!-- Compact Logo Tile for Quick Comparison Table -->
	<div
		class="inline-flex h-12 w-full items-center justify-center rounded-xl border border-gray-200/90 bg-white px-2.5 py-1.5 shadow-2xs transition-all hover:scale-[1.03] hover:border-orange-300 hover:shadow-xs"
	>
		{#if logoSrc}
			<img src={logoSrc} alt={company} class="h-6 sm:h-7 max-w-[105px] object-contain" loading="lazy" />
		{:else}
			<span class="text-xs font-bold text-gray-800 truncate max-w-[105px]">{company}</span>
		{/if}
	</div>
{:else if size === 'sm'}
	<div
		class="flex h-12 items-center justify-center rounded-xl border border-gray-200/90 bg-white px-3 py-1.5 shadow-2xs transition-all hover:scale-105 hover:border-gray-300 hover:shadow-xs"
	>
		{#if logoSrc}
			<img src={logoSrc} alt={company} class="h-6 sm:h-7 max-w-[110px] object-contain" loading="lazy" />
		{:else}
			<span class="text-xs font-bold text-gray-800 truncate">{company}</span>
		{/if}
	</div>
{:else}
	<!-- Standard Card View (Matching Infographic White Rectangular Logo Tile) -->
	<div
		class="flex h-14 sm:h-16 w-full items-center justify-center rounded-2xl border border-gray-200 bg-white p-2.5 shadow-xs transition-all hover:scale-105 hover:border-orange-400 hover:shadow-md"
	>
		{#if logoSrc}
			<img src={logoSrc} alt={company} class="h-8 sm:h-9 max-w-[125px] sm:max-w-[135px] object-contain" loading="lazy" />
		{:else}
			<span class="text-xs sm:text-sm font-extrabold text-gray-800 text-center line-clamp-1">{company}</span>
		{/if}
	</div>
{/if}
