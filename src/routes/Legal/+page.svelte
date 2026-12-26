<script lang="ts">
    import { Navbar, Footer } from '$components';
</script>

<svelte:head>
    <title>Legal Information | Kada Education</title>
</svelte:head>

<main class="min-h-screen flex flex-col">
    <!-- Navbar -->
    <div class="w-full">
        <Navbar />
    </div>

    <!-- Main Content -->
    <div class="flex-grow bg-gray-50 px-4 sm:px-6 py-12 md:py-16 pt-24 md:pt-28 relative overflow-hidden">
        <!-- Background Decorations -->
        <div class="absolute inset-0 overflow-hidden pointer-events-none">
            <div class="absolute -right-64 top-1/4 w-96 h-96 rounded-full bg-orange-100 opacity-20 blur-3xl"></div>
            <div class="absolute -left-64 top-3/4 w-96 h-96 rounded-full bg-blue-100 opacity-20 blur-3xl"></div>
        </div>

        <div class="max-w-4xl mx-auto relative prose prose-slate">
            <div class="text-center mb-16">
                <h1 class="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Legal <span class="text-blue-500">Information</span>
                </h1>
                <p class="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
                    Privacy Policy and Terms & Conditions for Kada Education.
                </p>
            </div>

            <div class="bg-white rounded-2xl shadow-sm p-8 md:p-12 mb-12">
                <h2 class="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Privacy Policy</h2>
                
                <div class="space-y-6 text-gray-700">
                    <div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-3">1. INTRODUCTION</h3>
                        <p>Kada Education (together with its subsidiaries, and affiliates, hereinafter "Kada Education", "us", "we", "our" or "the Company") is committed to the security and management of personal data, to function effectively and successfully for the benefit of our stakeholders who are primarily the students, academicians, and the institutions. In doing so, it is essential that people's privacy is protected through the lawful and appropriate means for handling the personal data. Therefore, we have implemented this Privacy Policy (hereinafter referred to as "Policy").</p>
                    </div>

                    <div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-3">2. PURPOSE</h3>
                        <p>The purpose of this policy is to describe how Kada Education collects, uses, and shares information about you through our online interfaces (e.g., websites and mobile applications) owned and controlled by us. This policy is also designed to provide information on how Kada Education ensures data security, conducts disclosures to third parties and processes requests from the Data Principals.</p>
                    </div>

                    <div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-3">3. SCOPE</h3>
                        <p>This Policy applies to all website visitors, including students, prospects, academia fraternity, affiliates and placement and loan partners. This policy is intended to inform about how these stakeholders gather, use, disclose and manage the related data information.</p>
                    </div>

                    <div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-3">4. PERSONAL DATA WE COLLECT</h3>
                        <p>We only collect relevant information about you if we have a reason to do so — for example, to provide our Services on the Platform, to gauge your interest for a specific program/institution, to communicate with you, to acquaint you with other value added services amicable for your education progression, and also to ascertain feedback for service improvisation.</p>
                        <ul class="list-disc pl-6 mt-2 space-y-2">
                            <li><strong>Basic Account Information:</strong> To access certain features of the Platform, we ask for basic information which may include your Full Name, Email address, Gender, State and City of residence, Phone/Mobile Number, Education history, etc.</li>
                            <li><strong>Information when you communicate with us:</strong> When you voluntarily write to us with a question or to ask for help, we will keep that correspondence, and the Email Address, for future reference.</li>
                            <li><strong>Information we collect automatically:</strong> Device and Log information, Usage information, and Information from Cookies & other technologies.</li>
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-3">5. HOW WE USE YOUR PERSONAL DATA</h3>
                        <ul class="list-disc pl-6 space-y-2">
                            <li>To provide you with our platform's core features and services in accordance with the legal & contractual obligations.</li>
                            <li>To enable you to customize or personalize your experience of our website.</li>
                            <li>To contact and communicate with you.</li>
                            <li>Improving our products and services.</li>
                            <li>Managing our operations with other companies that provide services to us and our customers.</li>
                            <li>Complying with laws, regulations and statutory compliances.</li>
                        </ul>
                    </div>

                    <div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-3">6. SECURITY OF YOUR PERSONAL DATA</h3>
                        <p>At Kada Education, the security of your data is of utmost importance. We take extensive measures to safeguard the information you provide, ensuring protection against loss, unauthorized access, disclosure, and misuse. These measures are designed to align with the sensitivity of the data we collect, process, and store, as well as the current advancements in technology.</p>
                    </div>

                    <div>
                        <h3 class="text-xl font-semibold text-gray-800 mb-3">7. PRIVACY GRIEVANCES</h3>
                        <p>If you have any questions about this Policy, wish to exercise your rights, have concerns about privacy of your data or any privacy related grievances in respect of the Website, then please write an email to <a href="mailto:info@kadaeducation.com" class="text-blue-600 hover:underline">info@kadaeducation.com</a>.</p>
                    </div>
                </div>
            </div>

            <div class="bg-white rounded-2xl shadow-sm p-8 md:p-12 mb-12">
                <h2 class="text-2xl font-bold text-gray-900 mb-6 border-b pb-4">Terms and Conditions</h2>
                
                <div class="space-y-6 text-gray-700">
                    <div>
                        <p>Further to the Terms of Use provided on Kada Education, we disclaim all liabilities and warranties with respect to payment of fees ("Fees") that is applicable to the programs you have opted for through our platform. Such Fee shall include but not be limited to course fee of the University / Institution's online degree / certificate program which the user/student directly pays to the university/Institution. Further the User agrees and understands that:</p>
                    </div>

                    <div>
                        <p>It shall be the responsibility of the User to make all necessary payments to the respective university / Institution directly and timely. Kada Education doesn't charge or claim any course fee except for nominal fee towards Career Counselling service.</p>
                    </div>

                    <div>
                        <p>The online payment facility provided by Kada Education is neither banking nor a financial service but is merely a facilitator for ease of payment ("Payment Gateway Service Provider"). The Payment Gateway Service Provider facilitates online payments, collection, and remittance of money for the transactions on the Kada Education platform using existing authorized banking infrastructure and credit card payment gateway networks. Further, by providing such payment facility through the Payment Gateway Service Provider, Kada Education is neither acting as a trustee nor acting in a fiduciary capacity with respect to the payments made by the User against the purchase of Services on the Website.</p>
                    </div>

                    <div>
                        <p>The User further understands and agrees that all payments made by the User through the Payment Gateway Service Provider shall take a minimum of one-two (1-2) working days to be effectively processed. The User shall make the payment of the applicable Fee through the Payment Gateway Service Provider at his/her own risk. Kada Education shall not be responsible for any failure or delay in processing the Fee paid by the User through the Payment Gateway Service Provider.</p>
                    </div>

                    <div>
                        <p>While availing any of the payment method/s available on the Website Kada Education will not be responsible or assume any liability, whatsoever in respect of any loss or damage arising directly or indirectly to the User due to (a) Lack of authorization for any transactions (b) Any payment issues arising out of the transaction; (c) decline of such transaction for any reason; or (d) use, or inability to use the payment page maintained by the Payment Gateway Service Provider.</p>
                    </div>

                    <div>
                        <p>To assure that the information in the Website/Course Brochure is accurate; every effort has been made. The Institution/University will take every step to provide the educational services as mentioned in the Prospectus/brochure/website. However, the curriculum content of individual program is under constant academic review and may change from time to time, with the modification in content, discontinuation, or replacement, however, human uncontrolled factors are exceptions to this.</p>
                    </div>

                    <div>
                        <p>The institution/University listed on the Kada Education platform reserves every right to discontinue any program, curriculum, facility or to bring variations in the content or method of the delivery of program. If the institution discontinues any program, it will take reasonable measures to minimize any disruption, caused as the result of changes.</p>
                    </div>
                </div>
            </div>

        </div>
    </div>

    <!-- Footer -->
    <Footer />
</main>
