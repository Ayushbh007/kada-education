export interface MbaSpecialization {
	id: string;
	name: string;
	shortTagline: string;
	overview: string;
	mainFocus: string;
	workStyle: string;
	keySkills: string[];
	opportunities: string;
	careerGrowth: string;
	placementRate: string;
	scope: { title: string; desc: string }[];
	keyAreas: string[];
	jobRoles: string[];
	syllabus: string[];
	salaryPackages: {
		entry: string;
		experienced: string;
		specialized: string;
	};
	topCompanies: string[];
	chooseIf: string[];
	topUniversities: string[];
}

export const mbaSpecializations: MbaSpecialization[] = [
	{
		id: 'finance',
		name: 'Finance',
		shortTagline:
			'A data-driven specialization that focuses on managing money, investments, financial planning, risk, and business profitability.',
		overview:
			'Finance is the study of how individuals, businesses, and organizations manage, raise, and invest capital. It deals with financial planning, budgeting, capital structure, risk management, asset allocation, and strategic investment decisions to maximize corporate valuation and ensure sustainable fiscal stability.',
		mainFocus: 'Money, investments, portfolio allocation & corporate capital decisions',
		workStyle: 'Analytical, quantitative, numbers-driven & risk-conscious',
		keySkills: ['Financial Modeling', 'Corporate Valuation', 'Advanced Excel', 'Risk Analysis', 'M&A Advisory'],
		opportunities: 'Investment banking, wealth management, corporate treasury, fintech, equity research',
		careerGrowth: 'Analyst → Senior Analyst → Finance Manager → VP Finance → CFO',
		placementRate: '88% – 96%',
		scope: [
			{ title: 'Banking & Financial Services', desc: 'Commercial banking, retail credit, investment solutions' },
			{ title: 'Investment & Wealth Management', desc: 'Hedge funds, portfolio optimization, private equity' },
			{ title: 'Risk & Regulatory Compliance', desc: 'Credit risk modeling, audit assurance, treasury compliance' },
			{ title: 'Corporate Finance & M&A', desc: 'Capital structuring, debt syndication, mergers & acquisitions' }
		],
		keyAreas: [
			'Financial Planning & Analysis (FP&A)',
			'Investment & Portfolio Management',
			'Risk Management & Hedging',
			'Corporate Finance & Fundraising',
			'Banking & Credit Appraisal',
			'Financial Modeling & Valuation',
			'Treasury & Working Capital Management',
			'Mergers & Acquisitions (M&A)'
		],
		jobRoles: [
			'Financial Analyst',
			'Investment Banker',
			'Corporate Finance Manager',
			'Risk & Compliance Analyst',
			'Credit Analyst',
			'Treasury Manager',
			'Equity Research Associate',
			'Financial Controller (F&C)',
			'Wealth Advisory Lead',
			'Chief Financial Officer (CFO)'
		],
		syllabus: [
			'Financial Management',
			'Corporate Finance & Valuation',
			'Financial Statement Analysis',
			'Investment & Portfolio Management',
			'Financial Markets & Institutions',
			'Risk Management & Derivatives',
			'Banking & Insurance Operations',
			'Financial Modeling with Python/Excel',
			'International Finance',
			'Taxation & Corporate Law'
		],
		salaryPackages: {
			entry: '₹7 – 10 LPA',
			experienced: '₹11 – 19 LPA',
			specialized: '₹20 – 35+ LPA'
		},
		topCompanies: ['HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Deloitte', 'EY', 'KPMG', 'PwC', 'JPMorgan Chase'],
		chooseIf: [
			'You have a strong passion for numbers, accounting, and quantitative financial analysis.',
			'You want to evaluate balance sheets, capital markets, and corporate valuation strategies.',
			'You aspire to work in investment banking, global asset management, or corporate finance.',
			'You prefer structured, logic-driven decision making and fiscal compliance.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'DY Patil Online', 'NMIMS CDOE', 'Shoolini University']
	},
	{
		id: 'marketing',
		name: 'Marketing',
		shortTagline:
			'A customer-centric specialization that builds iconic brands, drives market demand, and unlocks exponential business revenue.',
		overview:
			'Marketing is the strategic discipline of understanding customer psychology, market dynamics, and competitive positioning to create, communicate, and deliver superior value. It spans product design, omni-channel distribution, creative brand storytelling, and data-driven customer acquisition.',
		mainFocus: 'Customer acquisition, brand positioning, market research & sales growth',
		workStyle: 'Creative, persuasive, strategic, consumer-centric & dynamic',
		keySkills: ['Brand Strategy', 'Market Segmentation', 'Consumer Psychology', 'Campaign Planning', 'Customer Lifetime Value'],
		opportunities: 'FMCG, consumer tech, e-commerce, advertising agencies, retail conglomerates',
		careerGrowth: 'Marketing Executive → Brand Manager → Marketing Director → VP Marketing → CMO',
		placementRate: '87% – 95%',
		scope: [
			{ title: 'Brand & Product Positioning', desc: 'Category leadership, brand identity, product launch lifecycle' },
			{ title: 'Digital Growth & Analytics', desc: 'Performance ads, customer funnels, conversion optimization' },
			{ title: 'Sales & Channel Distribution', desc: 'Franchise management, partner ecosystems, retail sales' },
			{ title: 'Customer Experience & CRM', desc: 'Retention engineering, loyalty programs, client satisfaction' }
		],
		keyAreas: [
			'Brand Architecture & Storytelling',
			'Consumer Behavior & Neuro-marketing',
			'Integrated Marketing Communications',
			'Product Lifecycle Management',
			'Sales Strategy & Channel Distribution',
			'Digital Customer Acquisition',
			'Market Research & Competitive Intelligence',
			'Public Relations & Corporate Comms'
		],
		jobRoles: [
			'Marketing Manager',
			'Brand Manager',
			'Product Marketing Lead',
			'Market Research Analyst',
			'Business Development Manager',
			'Customer Retention Specialist',
			'Sales Strategy Manager',
			'Campaign Director',
			'Head of Growth',
			'Chief Marketing Officer (CMO)'
		],
		syllabus: [
			'Marketing Management',
			'Consumer Behavior',
			'Brand Management',
			'Digital Marketing Strategy',
			'Marketing Research & Insights',
			'Sales & Distribution Management',
			'Advertising & Media Planning',
			'Product & Category Management',
			'Customer Relationship Management (CRM)',
			'Strategic Marketing & Pricing'
		],
		salaryPackages: {
			entry: '₹7 – 10 LPA',
			experienced: '₹10 – 18 LPA',
			specialized: '₹18 – 32+ LPA'
		},
		topCompanies: ['Hindustan Unilever', 'ITC', 'Nestle', 'Amazon', 'Google', 'Flipkart', 'Coca-Cola', 'Reliance Retail'],
		chooseIf: [
			'You thrive on creativity, storytelling, interpersonal communication, and persuasion.',
			'You love decoding why consumers buy and how brands become cultural phenomena.',
			'You enjoy high-velocity environments covering digital campaigns, product launches, and brand growth.',
			'You aspire to lead revenue initiatives and become a Brand Manager or CMO.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'LPU Online', 'IGNOU', 'Uttaranchal University']
	},
	{
		id: 'human-resource-management',
		name: 'Human Resource Management (HRM)',
		shortTagline:
			'A leadership specialization dedicated to cultivating organizational talent, shaping corporate culture, and optimizing human potential.',
		overview:
			'Human Resource Management focuses on recruiting, developing, motivating, and retaining the most critical corporate asset—people. It bridges executive business strategy with employee productivity through workforce planning, organizational design, compensation engineering, and labour compliance.',
		mainFocus: 'Talent acquisition, workforce engagement, corporate culture & performance management',
		workStyle: 'Empathetic, interpersonal, dispute-resolution oriented & policy-focused',
		keySkills: ['Talent Acquisition', 'HR Analytics', 'Conflict Resolution', 'Employee Engagement', 'Labor Law Compliance'],
		opportunities: 'Global IT firms, MNCs, consulting firms, manufacturing giants, BFSI institutions',
		careerGrowth: 'HR Executive → HR Business Partner (HRBP) → HR Manager → Head of People → CHRO',
		placementRate: '86% – 94%',
		scope: [
			{ title: 'Talent Acquisition & Sourcing', desc: 'Executive hiring, campus recruitment, employer branding' },
			{ title: 'Learning & Organizational Dev', desc: 'Leadership coaching, upskilling modules, competency mapping' },
			{ title: 'Compensation & Benefits (C&B)', desc: 'Salary benchmarking, incentive structuring, stock options' },
			{ title: 'Employee Relations & Compliance', desc: 'Labor regulations, diversity & inclusion, grievance resolution' }
		],
		keyAreas: [
			'Strategic Talent Acquisition & Sourcing',
			'Organizational Culture & Change Management',
			'Performance Appraisal Systems (PMS)',
			'Compensation & Benefits Structuring',
			'Labor Law, Statutory Audits & Ethics',
			'HR Analytics & Workforce Planning',
			'Leadership Development Programs',
			'Diversity, Equity & Inclusion (DEI)'
		],
		jobRoles: [
			'HR Business Partner (HRBP)',
			'Talent Acquisition Manager',
			'Corporate Recruiter',
			'Compensation & Benefits Lead',
			'Learning & Development (L&D) Manager',
			'HR Analytics Specialist',
			'Employee Engagement Manager',
			'Labor Relations Officer',
			'Director of Talent',
			'Chief Human Resources Officer (CHRO)'
		],
		syllabus: [
			'Human Resource Management Fundamentals',
			'Organizational Behavior & Dynamics',
			'Strategic Talent Acquisition',
			'Performance & Reward Management',
			'Labor Laws & Industrial Relations',
			'HR Analytics & Metrics',
			'Learning & Talent Development',
			'International Human Resource Management',
			'Corporate Governance & Business Ethics',
			'Organizational Change Management'
		],
		salaryPackages: {
			entry: '₹7 – 9.5 LPA',
			experienced: '₹10 – 17 LPA',
			specialized: '₹18 – 28+ LPA'
		},
		topCompanies: ['Tata Consultancy Services', 'Infosys', 'Wipro', 'Accenture', 'Deloitte', 'Amazon', 'Reliance Industries', 'Maruti Suzuki'],
		chooseIf: [
			'You have strong emotional intelligence, interpersonal empathy, and dispute resolution skills.',
			'You want to lead corporate culture, hire top-tier talent, and shape high-performing teams.',
			'You are keen to leverage modern HR Analytics to forecast workforce productivity.',
			'You envision yourself leading people operations and rising to the C-suite as a CHRO.'
		],
		topUniversities: ['Amity University Online', 'Manipal University Online', 'NMIMS CDOE', 'DY Patil Online', 'Shoolini University']
	},
	{
		id: 'business-analytics',
		name: 'Business Analytics',
		shortTagline:
			'A high-demand intersection of data science and management that transforms raw business metrics into strategic competitive advantage.',
		overview:
			'Business Analytics equips leaders to extract actionable intelligence from complex enterprise datasets. Combining statistical modeling, predictive algorithms, business intelligence dashboards, and strategic management, it drives data-backed decision making across operations, finance, and marketing.',
		mainFocus: 'Data storytelling, predictive analytics, enterprise forecasting & KPI optimization',
		workStyle: 'Tech-savvy, analytical, detail-oriented & solution-driven',
		keySkills: ['SQL & Data Warehousing', 'Power BI & Tableau', 'Predictive Modeling', 'Python for Business', 'Statistical Testing'],
		opportunities: 'Management consulting, tech conglomerates, financial modeling, healthcare analytics, retail tech',
		careerGrowth: 'Business Analyst → Senior Analyst → Analytics Manager → Director of Analytics → Chief Analytics Officer (CAO)',
		placementRate: '90% – 97%',
		scope: [
			{ title: 'Descriptive & Diagnostic Analytics', desc: 'Historical pattern discovery, executive dashboarding' },
			{ title: 'Predictive Forecasting', desc: 'Machine learning models, customer churn forecasting, demand analysis' },
			{ title: 'Prescriptive Decision Science', desc: 'Optimization algorithms, scenario modeling, risk assessment' },
			{ title: 'Big Data & Cloud Integration', desc: 'Data lakes, cloud data pipelines, real-time KPI monitoring' }
		],
		keyAreas: [
			'Data Visualization & Executive Dashboards',
			'Predictive & Statistical Modeling',
			'Database Management & SQL Queries',
			'Supply Chain & Operations Analytics',
			'Customer & Marketing Analytics',
			'Financial & Risk Econometrics',
			'Machine Learning for Business Leaders',
			'Ethical AI & Data Governance'
		],
		jobRoles: [
			'Business Analyst',
			'Analytics Consultant',
			'Business Intelligence (BI) Developer',
			'Data Strategy Manager',
			'Marketing Analytics Lead',
			'Operations Research Analyst',
			'Risk Analytics Specialist',
			'Product Analytics Manager',
			'VP Enterprise Analytics',
			'Chief Analytics Officer (CAO)'
		],
		syllabus: [
			'Foundations of Business Analytics',
			'Applied Statistics for Managers',
			'Data Mining & Warehousing',
			'Predictive Modeling with Python & R',
			'Data Visualization with Tableau & Power BI',
			'Marketing & Customer Analytics',
			'Financial Analytics & Forecasting',
			'Supply Chain Analytics',
			'Big Data Technologies & Cloud AI',
			'Optimization Techniques for Business'
		],
		salaryPackages: {
			entry: '₹7.5 – 11 LPA',
			experienced: '₹12 – 22 LPA',
			specialized: '₹22 – 38+ LPA'
		},
		topCompanies: ['McKinsey & Company', 'Boston Consulting Group (BCG)', 'Deloitte', 'EY', 'Fractal Analytics', 'Amazon', 'Mu Sigma', 'Accenture'],
		chooseIf: [
			'You love finding hidden stories and trends inside complex numerical datasets.',
			'You want to bridge the technical engineering team with executive board-level decisions.',
			'You want to master tools like SQL, Tableau, Power BI, and Python in a business context.',
			'You seek one of the fastest growing, highest compensation trajectories in the MBA ecosystem.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'Shoolini University', 'LPU Online', 'DY Patil Online']
	},
	{
		id: 'operations-management',
		name: 'Operations Management',
		shortTagline:
			'A precision-oriented discipline that optimizes business processes, production efficiency, and operational excellence.',
		overview:
			'Operations Management focuses on orchestrating organizational resources to deliver goods and services with maximum speed, top quality, and minimum cost. It encompasses lean manufacturing, process re-engineering, capacity planning, quality assurance (Six Sigma), and end-to-end service delivery.',
		mainFocus: 'Process optimization, quality control, cost minimization & resource efficiency',
		workStyle: 'Systematic, methodical, metric-driven, pragmatic & execution-oriented',
		keySkills: ['Lean & Six Sigma', 'Process Mapping', 'Capacity Planning', 'Quality Assurance', 'ERP Systems (SAP)'],
		opportunities: 'Manufacturing, automotive, e-commerce fulfillment, logistics, healthcare delivery, aviation',
		careerGrowth: 'Operations Executive → Operations Manager → Plant/Hub Head → VP Operations → COO',
		placementRate: '86% – 94%',
		scope: [
			{ title: 'Lean Manufacturing & Kaizen', desc: 'Zero-waste production, continuous improvement workflows' },
			{ title: 'Quality Assurance & Six Sigma', desc: 'Defect elimination, ISO standard compliance, process capability' },
			{ title: 'Capacity & Facility Planning', desc: 'Plant layout, bottleneck elimination, throughput optimization' },
			{ title: 'Service Operations & Logistics', desc: 'SLA management, fulfillment engineering, vendor management' }
		],
		keyAreas: [
			'Total Quality Management (TQM) & Six Sigma',
			'Production Planning & Control (PPC)',
			'Supply Chain Coordination & ERP',
			'Lean Thinking & Waste Minimization',
			'Operations Research & Optimization',
			'Warehouse & Distribution Operations',
			'Service Blueprinting & Customer SLA Delivery',
			'Environmental Health & Safety (EHS) Compliance'
		],
		jobRoles: [
			'Operations Manager',
			'Process Improvement Consultant',
			'Plant Operations Head',
			'Quality Assurance (QA) Manager',
			'Six Sigma Black Belt Specialist',
			'Facility & Warehouse Manager',
			'Operations Strategy Associate',
			'Fulfillment Center Lead',
			'VP Global Operations',
			'Chief Operating Officer (COO)'
		],
		syllabus: [
			'Operations Management & Strategy',
			'Total Quality Management (TQM)',
			'Lean Six Sigma Methodologies',
			'Production & Inventory Management',
			'Operations Research & Decision Science',
			'ERP Implementation & Management (SAP)',
			'Service Operations Management',
			'Facility Location & Layout Design',
			'Supply Chain Risk & Resilience',
			'Project & Program Management'
		],
		salaryPackages: {
			entry: '₹7 – 10 LPA',
			experienced: '₹11 – 18 LPA',
			specialized: '₹19 – 30+ LPA'
		},
		topCompanies: ['Amazon', 'Flipkart', 'Tata Motors', 'Larsen & Toubro (L&T)', 'Procter & Gamble (P&G)', 'Unilever', 'Delhivery', 'General Electric'],
		chooseIf: [
			'You love streamlining chaotic systems and making processes run like well-oiled clockwork.',
			'You have an innate talent for problem-solving, quality control, and bottleneck elimination.',
			'You enjoy hands-on leadership roles with tangible, measurable real-world outcomes.',
			'You aspire to lead massive fulfillment, manufacturing, or service ecosystems as a COO.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'IGNOU', 'Uttaranchal University', 'LPU Online']
	},
	{
		id: 'international-business',
		name: 'International Business',
		shortTagline:
			'A global-scale specialization that prepares leaders to navigate cross-border trade, multinational strategy, and foreign market expansion.',
		overview:
			'International Business addresses the complexities of competing across borders. It covers multinational corporate strategy, foreign exchange risk, global supply chains, international trade law, cultural diplomacy, and geopolitical market entry strategies.',
		mainFocus: 'Cross-border trade, global market entry, foreign exchange & international diplomacy',
		workStyle: 'Culturally agile, diplomatic, macro-economic focused & globally mobile',
		keySkills: ['Export-Import Procedures', 'Forex Risk Management', 'Cross-Cultural Negotiation', 'Global Supply Networks', 'Trade Compliance'],
		opportunities: 'Export-import houses, international trading conglomerates, global consulting, diplomatic trade councils, multinational banks',
		careerGrowth: 'International Trade Analyst → Export Manager → Global Business Lead → Country Head → Managing Director (Global)',
		placementRate: '85% – 93%',
		scope: [
			{ title: 'Global Market Expansion', desc: 'Greenfield entries, joint ventures, international licensing' },
			{ title: 'Export-Import & Customs', desc: 'Incoterms, bill of lading, tariff compliance, port logistics' },
			{ title: 'International Financial Hedging', desc: 'Currency arbitrage, transfer pricing, sovereign risk' },
			{ title: 'Cross-Cultural Leadership', desc: 'Global stakeholder alignment, diverse team management' }
		],
		keyAreas: [
			'Foreign Trade Policy & Export Documentation',
			'International Financial Management & Forex',
			'Cross-Cultural Management & Negotiation',
			'Global Supply Chain & Freight Logistics',
			'International Marketing & Brand Localization',
			'Geopolitical Risk & Market Assessment',
			'WTO Regulations, Free Trade Agreements & Tariffs',
			'Foreign Direct Investment (FDI) Strategy'
		],
		jobRoles: [
			'International Business Consultant',
			'Export-Import (EXIM) Manager',
			'Global Trade Analyst',
			'Foreign Exchange (FX) Specialist',
			'International Marketing Manager',
			'Global Sourcing Associate',
			'International Business Development Lead',
			'Trade Compliance Officer',
			'Regional Country Manager',
			'Head of Global Expansion'
		],
		syllabus: [
			'International Business Environment',
			'Global Trade Policy & Frameworks',
			'International Financial Management',
			'Export-Import Management & Procedures',
			'Cross-Cultural Business Communication',
			'International Marketing Strategy',
			'Global Logistics & Maritime Trade',
			'International Commercial Law & Arbitration',
			'Foreign Exchange & Derivative Markets',
			'Geopolitical Strategy & FDI'
		],
		salaryPackages: {
			entry: '₹7 – 10.5 LPA',
			experienced: '₹11 – 19 LPA',
			specialized: '₹20 – 35+ LPA'
		},
		topCompanies: ['Maersk', 'DHL Global', 'Tata International', 'Adani Ports', 'HCL Technologies', 'Olam International', 'Standard Chartered Bank', 'ITC Global'],
		chooseIf: [
			'You have a passion for global travel, international trade economics, and diverse cultures.',
			'You want to help companies expand beyond domestic borders into international territories.',
			'You find foreign currency markets, customs regulations, and global treaties fascinating.',
			'You aspire to work with multinational giants or represent companies abroad as Country Head.'
		],
		topUniversities: ['Amity University Online', 'DY Patil Online', 'Manipal University Online', 'Shoolini University', 'NMIMS CDOE']
	},
	{
		id: 'it-management',
		name: 'Information Technology (IT) Management',
		shortTagline:
			'A powerhouse bridge combining computer engineering innovation with corporate IT governance, cybersecurity, and cloud leadership.',
		overview:
			'IT Management prepares techno-business professionals to direct enterprise information architecture, software delivery, cloud adoption, cybersecurity protocols, and digital transformation initiatives. It bridges technical teams with C-suite commercial priorities.',
		mainFocus: 'Enterprise technology architecture, software delivery, cloud systems & IT strategy',
		workStyle: 'Tech-fluent, structured, innovation-driven & security-conscious',
		keySkills: ['Agile / Scrum Leadership', 'Cloud Architecture (AWS/Azure)', 'Enterprise IT Governance', 'Cybersecurity Strategy', 'Vendor Management'],
		opportunities: 'Software MNCs, IT services firms, cloud providers, banking technology hubs, SaaS startups',
		careerGrowth: 'IT Business Analyst → Technical Project Manager → IT Delivery Manager → VP Technology → CIO / CTO',
		placementRate: '89% – 96%',
		scope: [
			{ title: 'Enterprise Digital Transformation', desc: 'Legacy modernization, cloud migrations, workflow automation' },
			{ title: 'Software Delivery & Agile Leadership', desc: 'DevOps practices, sprint execution, product roadmaps' },
			{ title: 'Cybersecurity & Risk Governance', desc: 'Data protection policies, ISO 27001, disaster recovery' },
			{ title: 'IT Vendor & Vendor SLA Management', desc: 'Software licensing, partner contracting, procurement' }
		],
		keyAreas: [
			'Enterprise Systems Architecture & Cloud Computing',
			'IT Strategy & Digital Transformation',
			'Software Project Management & Agile Methodologies',
			'Cybersecurity Governance & Data Privacy (GDPR)',
			'Database Management & Enterprise Data Lakes',
			'IT Infrastructure Library (ITIL) & Service Ops',
			'SaaS Product Roadmap & Commercialization',
			'Tech Budgeting, CAPEX/OPEX & Vendor Contracts'
		],
		jobRoles: [
			'IT Project Manager',
			'IT Business Analyst',
			'Technical Product Manager',
			'Cloud Solutions Consultant',
			'IT Operations Manager',
			'Enterprise Solutions Architect',
			'Information Security Manager',
			'Director of Enterprise IT',
			'Chief Information Officer (CIO)',
			'Chief Technology Officer (CTO)'
		],
		syllabus: [
			'Enterprise Information Systems',
			'IT Strategy & Governance',
			'Software Engineering & Agile Project Management',
			'Cloud Computing & Infrastructure Management',
			'Cybersecurity, Privacy & Compliance',
			'Database Systems & Big Data Architecture',
			'Digital Transformation & Innovation',
			'ITIL Service Management & SLA Delivery',
			'Technology Procurement & Vendor Management',
			'Artificial Intelligence for Enterprise Applications'
		],
		salaryPackages: {
			entry: '₹7.5 – 11 LPA',
			experienced: '₹12 – 21 LPA',
			specialized: '₹21 – 36+ LPA'
		},
		topCompanies: ['Microsoft', 'Google', 'Amazon Web Services (AWS)', 'Tata Consultancy Services', 'Infosys', 'Cognizant', 'Accenture', 'Cisco'],
		chooseIf: [
			'You have an engineering or computer science background and want to transition into high-paying executive management.',
			'You want to lead large-scale digital transformation and software delivery teams.',
			'You enjoy formulating technology roadmaps that generate massive operational savings.',
			'You aspire to become an enterprise CIO, CTO, or Technical VP.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'LPU Online', 'DY Patil Online', 'Uttaranchal University']
	},
	{
		id: 'supply-chain-management',
		name: 'Supply Chain Management',
		shortTagline:
			'An indispensable discipline engineering global logistics networks, vendor synchronization, and just-in-time product delivery.',
		overview:
			'Supply Chain Management oversees the entire flow of goods and services from raw material extraction to final consumer delivery. It harmonizes strategic procurement, inventory buffer science, freight transport, cross-docking warehousing, and demand sensing.',
		mainFocus: 'Procurement, inventory velocity, freight logistics & vendor synchronization',
		workStyle: 'Analytical, logistics-focused, agile problem-solver & network-oriented',
		keySkills: ['Strategic Sourcing', 'Inventory Optimization', 'Warehouse Management Systems (WMS)', 'Demand Forecasting', 'Logistics Contracting'],
		opportunities: 'E-commerce fulfillment, FMCG distribution, automotive supply chains, shipping lines, electronics assembly',
		careerGrowth: 'Supply Chain Analyst → Procurement Specialist → SCM Manager → Director Global SCM → Chief Supply Chain Officer (CSCO)',
		placementRate: '87% – 95%',
		scope: [
			{ title: 'Strategic Sourcing & Vendor Matrix', desc: 'Direct procurement, supplier risk evaluation, contract negotiation' },
			{ title: 'Inventory Engineering & Warehousing', desc: 'ABC analysis, automated racking, safety stock algorithms' },
			{ title: 'Freight & Multimodal Transportation', desc: 'Fleet routing, container shipping, last-mile hub logistics' },
			{ title: 'Digital SCM & Automation', desc: 'IoT tracking, RFID sensor networks, blockchain provenance' }
		],
		keyAreas: [
			'Global Sourcing & Supplier Relationship Management',
			'Inventory Theory & Warehouse Automation',
			'Transportation Logistics & Multimodal Freight',
			'Demand Planning & Sales & Operations Planning (S&OP)',
			'Supply Chain Risk, Resilience & Contingency',
			'Green & Sustainable Supply Chain Ecosystems',
			'ERP Supply Chain Integration (SAP MM/SD)',
			'Cold Chain & Perishable Logistics'
		],
		jobRoles: [
			'Supply Chain Analyst',
			'Procurement & Sourcing Manager',
			'Warehouse Operations Lead',
			'Logistics & Freight Coordinator',
			'Demand Planner / S&OP Analyst',
			'Inventory Control Specialist',
			'Vendor Development Manager',
			'Global Logistics Consultant',
			'Director of Supply Chain',
			'Chief Supply Chain Officer (CSCO)'
		],
		syllabus: [
			'Principles of Supply Chain Management',
			'Strategic Sourcing & Procurement',
			'Inventory Management & Material Requirement Planning',
			'Logistics & Multimodal Transport Management',
			'Warehouse Design & Material Handling',
			'Demand Forecasting & S&OP Planning',
			'Supply Chain Analytics & Optimization',
			'Global Trade & Customs Logistics',
			'Sustainable & Circular Supply Chains',
			'Supply Chain Information Systems (SAP)'
		],
		salaryPackages: {
			entry: '₹7 – 10 LPA',
			experienced: '₹11 – 19 LPA',
			specialized: '₹19 – 32+ LPA'
		},
		topCompanies: ['Amazon', 'Flipkart', 'DHL', 'FedEx', 'Maersk', 'Apple India', 'Unilever', 'Nestle'],
		chooseIf: [
			'You love optimizing complex networks, inventory flow, and global logistics puzzles.',
			'You are thrilled by real-time tracking, e-commerce next-day fulfillment, and warehouse robotics.',
			'You want to lead supplier negotiations and manage multi-crore procurement budgets.',
			'You want a recession-resilient career critical to every global manufacturer and retailer.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'Shoolini University', 'IGNOU', 'LPU Online']
	},
	{
		id: 'healthcare-management',
		name: 'Healthcare Management',
		shortTagline:
			'A noble yet lucrative management path directing healthcare delivery, health insurance ecosystems, and pharmaceutical business operations.',
		overview:
			'Healthcare Management blends public health awareness with rigorous corporate stewardship. Graduates lead private hospital systems, diagnostic networks, health insurance providers, wellness technology platforms, and clinical research organizations.',
		mainFocus: 'Clinical quality standards, healthcare finance, insurance policy & medical delivery operations',
		workStyle: 'Empathetic, compliance-focused, protocol-driven & patient-centered',
		keySkills: ['Healthcare Regulatory Laws', 'Clinical Quality Standards (NABH/JCI)', 'Health Informatics', 'Insurance TPA Operations', 'Hospital Budgeting'],
		opportunities: 'Hospital chains, health-tech startups, medical insurance firms, diagnostics conglomerates, public health NGOs',
		careerGrowth: 'Healthcare Administrator → Operations Lead → Healthcare Strategy Director → VP Healthcare → Chief Executive of Hospitals (CEO)',
		placementRate: '86% – 93%',
		scope: [
			{ title: 'Clinical Governance & Accreditation', desc: 'NABH/JCI standards, patient safety audits, medical ethics' },
			{ title: 'Health Insurance & Claims Ecosystems', desc: 'TPA settlements, cashless underwriting, medical billing' },
			{ title: 'Telehealth & Digital Health Services', desc: 'Remote consultations, EHR integrations, wellness portals' },
			{ title: 'Medical Supply & Pharma Partnerships', desc: 'Surgical procurement, drug formulary planning, device contracts' }
		],
		keyAreas: [
			'Hospital Organization & Clinical Administration',
			'Healthcare Quality & Patient Safety (NABH/JCI)',
			'Health Economics & Medical Insurance Financing',
			'Healthcare Information Systems (HIS) & EHR',
			'Medical Law, Bioethics & Patient Rights',
			'Pharmaceutical Supply Chains & Diagnostic Networks',
			'Epidemiology & Public Health Governance',
			'Emergency Preparedness & Disaster Healthcare'
		],
		jobRoles: [
			'Healthcare Operations Manager',
			'Clinical Quality & Safety Manager',
			'Health Insurance & Claims Specialist',
			'Health Informatics Coordinator',
			'Pharmaceutical Brand Associate',
			'Healthcare Strategy Consultant',
			'Telehealth Operations Lead',
			'Hospital Facility Director',
			'Public Health Project Director',
			'Chief Executive Officer (Hospital Chain)'
		],
		syllabus: [
			'Introduction to Healthcare Systems',
			'Healthcare Financial Management',
			'Clinical Quality Standards & Accreditations (NABH)',
			'Health Insurance, TPA & Billing Systems',
			'Healthcare Information Technology & EHR',
			'Hospital Operations & Facility Planning',
			'Medical Ethics, Bio-law & Patient Rights',
			'Pharmaceutical Marketing & Device Management',
			'Health Economics & Policy',
			'Strategic Leadership in Healthcare'
		],
		salaryPackages: {
			entry: '₹7 – 10 LPA',
			experienced: '₹11 – 18 LPA',
			specialized: '₹18 – 30+ LPA'
		},
		topCompanies: ['Apollo Hospitals', 'Max Healthcare', 'Fortis Healthcare', 'Manipal Hospitals', 'Cipla', 'Sun Pharma', 'Star Health Insurance', 'GE Healthcare'],
		chooseIf: [
			'You want a deeply rewarding career improving patient outcomes and human well-being.',
			'You come from a life science, pharmacy, or medical background and want an executive leadership track.',
			'You want to manage multi-specialty healthcare networks and health-tech innovations.',
			'You seek an industry experiencing unprecedented private capital investment and long-term expansion.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'DY Patil Online', 'Shoolini University', 'Uttaranchal University']
	},
	{
		id: 'hospital-management',
		name: 'Hospital Management',
		shortTagline:
			'A dedicated hospital administration discipline commanding day-to-day clinical workflows, patient care facilities, and medical staff coordination.',
		overview:
			'Hospital Management zeroes in on the operational and administrative heart of acute care medical centers. Leaders oversee patient admissions, bed occupancy, emergency triage efficiency, biomedical waste management, nurse/doctor scheduling, and patient satisfaction ratings.',
		mainFocus: 'Hospital bed occupancy, triage speed, biomedical logistics & medical staff coordination',
		workStyle: 'Crisis-responsive, procedural, highly organized & patient-welfare centered',
		keySkills: ['Inpatient/Outpatient Administration', 'NABH Audit Preparation', 'Biomedical Equipment Lifecycle', 'Triage Flow Management', 'Staff Scheduling'],
		opportunities: 'Tertiary care hospitals, multi-specialty clinics, diagnostic chains, trauma centers, maternity care hubs',
		careerGrowth: 'Floor Administrator → Assistant Hospital Superintendent → Hospital Administrator → Medical Center Director → COO of Hospitals',
		placementRate: '85% – 93%',
		scope: [
			{ title: 'Inpatient & Outpatient Operations', desc: 'OPD queue management, IPD admissions, discharge velocity' },
			{ title: 'Emergency Room & Trauma Management', desc: 'Triage protocols, code blue response, critical supply buffers' },
			{ title: 'Facility & Infection Control', desc: 'CSSD sterilization, bio-waste disposal, HVAC air filtration' },
			{ title: 'Doctor & Nursing Workflow Coordination', desc: 'Duty rosters, credentialing, clinical privilege mapping' }
		],
		keyAreas: [
			'Hospital Architecture, Planning & Facility Design',
			'Front Office, Admission & Discharge Workflows',
			'Biomedical Waste & Infection Control Management',
			'Critical Care & Emergency Ward Coordination',
			'Patient Safety & Hospital Accreditation (NABH)',
			'Medical Records Management & Digital EHR',
			'Healthcare Consumables & Pharmacy Inventory',
			'Hospital Legal Frameworks & Medico-legal Audits'
		],
		jobRoles: [
			'Hospital Administrator',
			'Patient Relations Executive / Manager',
			'Operations Floor Manager (IPD/OPD)',
			'NABH Quality Coordinator',
			'Biomedical Asset Manager',
			'Hospital Facility & Safety Officer',
			'Medical Billing & TPA Manager',
			'Hospital Superintendent',
			'Hospital Operations Director',
			'General Manager (Hospital Operations)'
		],
		syllabus: [
			'Hospital Organization & Management',
			'Clinical, Diagnostic & Therapeutic Services',
			'Hospital Facility Planning & Maintenance',
			'NABH Accreditations & Hospital Audits',
			'Hospital Information Systems (HIS)',
			'Medico-Legal Aspects & Bio-Waste Management',
			'Hospital Financial Management & Billing',
			'Materials & Pharmacy Inventory Management',
			'Patient Experience & Grievance Systems',
			'Crisis Management & Pandemic Preparedness'
		],
		salaryPackages: {
			entry: '₹7 – 9.5 LPA',
			experienced: '₹10 – 17 LPA',
			specialized: '₹18 – 28+ LPA'
		},
		topCompanies: ['Apollo Hospitals', 'Max Healthcare', 'Fortis Healthcare', 'Medanta - The Medicity', 'Narayana Health', 'Columbia Asia', 'Care Hospitals', 'KIMS'],
		chooseIf: [
			'You thrive in high-stakes environments where operational excellence directly impacts lives.',
			'You want to lead the clinical operations of large tertiary-care hospitals.',
			'You love streamlining inpatient logistics, patient admissions, and doctor consultations.',
			'You want an essential, highly respected management role with consistent corporate growth.'
		],
		topUniversities: ['DY Patil Online', 'Manipal University Online', 'Amity University Online', 'Uttaranchal University', 'IGNOU']
	},
	{
		id: 'project-management',
		name: 'Project Management',
		shortTagline:
			'An executive discipline that drives large initiatives from initiation to handover within strict time, budget, and scope boundaries.',
		overview:
			'Project Management equips leaders to plan, execute, and close complex projects across IT, infrastructure, energy, and corporate transformation. Grounded in PMP, Agile, and Prince2 philosophies, it teaches work breakdown structures, risk buffers, and stakeholder communication.',
		mainFocus: 'Budget adherence, timeline milestones, scope control & stakeholder alignment',
		workStyle: 'Disciplined, schedule-oriented, communicative & milestone-driven',
		keySkills: ['Agile / Scrum Methodologies', 'WBS & Gantt Charting (MS Project)', 'Risk Mitigation Planning', 'Earned Value Management (EVM)', 'Stakeholder Management'],
		opportunities: 'Infrastructure contractors, software delivery firms, aerospace engineering, EPC conglomerates, management consultancies',
		careerGrowth: 'Project Coordinator → Assistant Project Manager → Senior Project Manager → Program Director → Head of PMO (Portfolio)',
		placementRate: '88% – 95%',
		scope: [
			{ title: 'Scope & Deliverable Architecture', desc: 'Statement of work (SOW), scope baseline, work breakdown structures' },
			{ title: 'Schedule & Critical Path Engineering', desc: 'Gantt schedules, dependency mapping, buffer management' },
			{ title: 'Cost Engineering & EVM', desc: 'Cost variance tracking, cashflow forecasting, contractor payouts' },
			{ title: 'Cross-functional Team Governance', desc: 'Resource allocation, sprint ceremonies, client reporting' }
		],
		keyAreas: [
			'Project Initiation & Feasibility Modeling',
			'Work Breakdown Structures (WBS) & Scope Baseline',
			'Critical Path Method (CPM) & Project Scheduling',
			'Earned Value Analysis & Cost Accounting',
			'Agile, Scrum & Hybrid Delivery Methodologies',
			'Comprehensive Project Risk Management',
			'Contract Procurement, FIDIC & Vendor Management',
			'Portfolio Management Office (PMO) Setup'
		],
		jobRoles: [
			'Project Manager',
			'Scrum Master / Agile Coach',
			'Project Risk Analyst',
			'PMO Lead / Coordinator',
			'Program Manager',
			'Implementation Consultant',
			'Construction / EPC Project Lead',
			'Digital Transformation Project Head',
			'VP Portfolio Management',
			'Director of PMO'
		],
		syllabus: [
			'Project Management Fundamentals & PMBOK',
			'Agile, Scrum & Lean Project Execution',
			'Project Scope, Time & Cost Management',
			'Project Risk & Quality Assurance',
			'Contract Management & Commercial Law',
			'Project Financials & Capital Budgeting',
			'Leadership & Stakeholder Communications',
			'Project Tools (MS Project, Jira, Primavera)',
			'Program & Portfolio Governance',
			'Capstone Enterprise Project'
		],
		salaryPackages: {
			entry: '₹7.5 – 10.5 LPA',
			experienced: '₹12 – 20 LPA',
			specialized: '₹20 – 34+ LPA'
		},
		topCompanies: ['Larsen & Toubro (L&T)', 'Accenture', 'Tata Projects', 'Bechtel', 'Cognizant', 'IBM', 'Siemens', 'KPMG'],
		chooseIf: [
			'You get immense satisfaction turning strategic plans into completed, real-world milestones.',
			'You excel at orchestrating diverse teams, budgets, and deadlines under high pressure.',
			'You want to prepare for prestigious certifications like PMP, CSM, or Prince2 alongside your MBA.',
			'You want versatile leadership skills applicable across IT, construction, and global business.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'Shoolini University', 'LPU Online', 'NMIMS CDOE']
	},
	{
		id: 'digital-marketing',
		name: 'Digital Marketing',
		shortTagline:
			'A high-velocity modern marketing specialization mastering search algorithms, social commerce, and performance ad funnels.',
		overview:
			'Digital Marketing focuses on acquiring, converting, and retaining customers across the digital landscape. It trains professionals in search engine optimization (SEO), paid search (SEM), paid social ads, conversion rate optimization (CRO), marketing automation, and viral creator strategy.',
		mainFocus: 'Paid media ROAS, organic SEO rankings, conversion funnels & influencer commerce',
		workStyle: 'Fast-paced, creative, experiment-driven, analytical & trend-attuned',
		keySkills: ['Performance Marketing (Meta/Google Ads)', 'Technical SEO & Content Strategy', 'Google Analytics 4 (GA4)', 'Marketing Automation (HubSpot)', 'CRO & A/B Testing'],
		opportunities: 'E-commerce giants, digital media agencies, D2C brands, fintech apps, media production houses',
		careerGrowth: 'Digital Marketer → Performance Marketing Lead → Digital Growth Manager → Head of Digital → Chief Growth Officer (CGO)',
		placementRate: '88% – 96%',
		scope: [
			{ title: 'Search Engine Marketing & SEO', desc: 'Keyword strategy, algorithmic rank growth, Google Search Ads' },
			{ title: 'Paid Social & Performance Ads', desc: 'Meta Ads Manager, TikTok ads, YouTube discovery, ROAS scaling' },
			{ title: 'Inbound Content & Social Media', desc: 'Creator partnerships, video storytelling, brand engagement' },
			{ title: 'Marketing Automation & Email', desc: 'Drip campaigns, retention engineering, customer segmentation' }
		],
		keyAreas: [
			'Search Engine Optimization (SEO) & Semantic Web',
			'Pay-Per-Click Advertising (Google / Meta Ads)',
			'Web Analytics, Attribution Modeling & GA4',
			'Social Media Marketing & Influencer Relations',
			'Content Strategy & Omnichannel Storytelling',
			'Conversion Rate Optimization (CRO) & A/B Testing',
			'Email Marketing, CRM & Drip Automation',
			'E-commerce Growth & Marketplace Advertising'
		],
		jobRoles: [
			'Digital Marketing Manager',
			'Performance Marketing Lead',
			'SEO & Content Strategist',
			'Social Media & Community Lead',
			'Paid Media Specialist (PPC)',
			'Growth Hacker / Marketing Lead',
			'Email & Lifecycle Marketing Manager',
			'Digital Strategy Consultant',
			'Head of Digital Acquisition',
			'Chief Growth Officer (CGO)'
		],
		syllabus: [
			'Digital Marketing Fundamentals & Consumer Journey',
			'Search Engine Optimization (Technical & On-Page)',
			'Search Engine Marketing (PPC & Google Ads)',
			'Social Media Marketing & Creator Strategy',
			'Web Analytics, GA4 & Attribution Science',
			'Content Marketing & Brand Copywriting',
			'Email Marketing & Lifecycle Automation',
			'E-commerce & Marketplace Marketing (Amazon/Flipkart)',
			'Mobile App Marketing & Retention Engineering',
			'Digital Brand Strategy & Campaign ROI'
		],
		salaryPackages: {
			entry: '₹7 – 10 LPA',
			experienced: '₹11 – 19 LPA',
			specialized: '₹19 – 32+ LPA'
		},
		topCompanies: ['Google India', 'Meta', 'Amazon', 'Flipkart', 'Zomato', 'Swiggy', 'Ogilvy', 'Dentsu Webchutney'],
		chooseIf: [
			'You spend hours studying what makes campaigns go viral and how online funnels work.',
			'You want to master paid advertising tools (Meta Ads, Google Ads) with measurable ROI.',
			'You want to work with trendy D2C startups, e-commerce giants, or global digital agencies.',
			'You want a modern, dynamic specialization with exceptional remote and global work opportunities.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'LPU Online', 'Shoolini University', 'Uttaranchal University']
	},
	{
		id: 'entrepreneurship',
		name: 'Entrepreneurship',
		shortTagline:
			'An incubator-like specialization for visionary founders ready to launch startups, pitch investors, and scale new ventures.',
		overview:
			'Entrepreneurship is designed for founders, startup operators, and next-generation family business leaders. It covers ideation, minimum viable product (MVP) testing, venture capital pitching, equity term sheets, rapid scaling, and resilient entrepreneurial leadership.',
		mainFocus: 'Venture creation, investor pitching, MVP validation & rapid market traction',
		workStyle: 'High-risk tolerance, visionary, resourceful, agile & relentlessly persistent',
		keySkills: ['Business Model Canvas', 'Venture Capital Pitching', 'Financial Bootstrapping', 'MVP Validation', 'Go-To-Market Execution'],
		opportunities: 'Launching independent startups, joining early-stage VC-funded scaleups, corporate innovation incubators, family business expansion',
		careerGrowth: 'Founder / Co-Founder → Startup Chief of Staff → Venture Partner / Angel Investor → Executive Chairman',
		placementRate: '85% – 93%',
		scope: [
			{ title: 'Opportunity Discovery & Validation', desc: 'Problem-solution fit, customer interview science, MVP prototyping' },
			{ title: 'Venture Capital & Seed Funding', desc: 'Pitch decks, valuation modeling, cap table & term sheet design' },
			{ title: 'Go-to-Market & Early Traction', desc: 'Zero-budget marketing, first 1,000 customers, viral loops' },
			{ title: 'Legal, Patents & Corporate Structure', desc: 'Incorporation, IP protection, ESOP pools, founder agreements' }
		],
		keyAreas: [
			'Opportunity Recognition & Ideation Workshops',
			'Lean Startup Methodology & Rapid Prototyping',
			'Venture Capital, Seed Funding & Angel Networks',
			'Startup Financial Modeling & Burn Rate Economics',
			'Intellectual Property, Patents & Company Law',
			'Growth Hacking & Zero-to-One Marketing',
			'Founder Leadership, Team Building & Equity Pools',
			'Family Business Succession & Modernization'
		],
		jobRoles: [
			'Startup Founder / Co-Founder',
			'Chief of Staff to Founder',
			'Venture Capital (VC) Analyst',
			'Startup Incubation Manager',
			'Corporate Innovation Lead',
			'New Business Development Lead',
			'Family Business Director',
			'Growth & Scaling Manager',
			'Venture Builder',
			'Angel Investor / Startup Advisor'
		],
		syllabus: [
			'Entrepreneurial Mindset & Ideation',
			'Lean Startup & Business Model Innovation',
			'Venture Financing & Pitch Deck Mastery',
			'New Product Development & Design Thinking',
			'Startup Law, IP Rights & Term Sheets',
			'Early-Stage Marketing & Customer Discovery',
			'Managing Startup Operations & Burn Rates',
			'Building High-Performance Founding Teams',
			'Family Business Dynamics & Scaling',
			'Capstone: Live Venture Pitch to Investors'
		],
		salaryPackages: {
			entry: '₹7 – 10.5 LPA',
			experienced: '₹12 – 22 LPA',
			specialized: '₹22 – 40+ LPA (plus equity upside)'
		},
		topCompanies: ['Sequoia Capital / Peak XV', 'Y Combinator alumni', 'CRED', 'Razorpay', 'Zerodha', 'Reliance Innovations', 'Kada Ventures', 'InfoEdge'],
		chooseIf: [
			'You aspire to build your own company from scratch and disrupt traditional markets.',
			'You want to modernize and scale your family business using modern corporate frameworks.',
			'You are drawn to venture capital investing, startup accelerators, and angel networks.',
			'You thrive in ambiguity, take calculated risks, and hate routine corporate bureaucracy.'
		],
		topUniversities: ['Amity University Online', 'Manipal University Online', 'Shoolini University', 'DY Patil Online', 'NMIMS CDOE']
	},
	{
		id: 'retail-management',
		name: 'Retail Management',
		shortTagline:
			'A commercial specialization that harmonizes brick-and-mortar store operations, visual merchandising, and omnichannel retail networks.',
		overview:
			'Retail Management explores how commercial goods are sold directly to consumers across superstores, luxury boutiques, and omnichannel digital storefronts. It teaches store layout design, category merchandising, inventory shrinkage control, and customer loyalty retention.',
		mainFocus: 'Store sales density, visual merchandising, category margins & retail footprint',
		workStyle: 'Customer-facing, energetic, sales-driven, organized & inventory-aware',
		keySkills: ['Visual Merchandising', 'Category Assortment', 'Store Footfall Optimization', 'Inventory Shrinkage Control', 'POS Retail Analytics'],
		opportunities: 'Luxury fashion houses, hypermarket chains, electronics retailers, consumer lifestyle brands, mall management firms',
		careerGrowth: 'Store Department Manager → Store General Manager → Area Retail Manager → VP Retail Operations → Managing Director (Retail)',
		placementRate: '86% – 93%',
		scope: [
			{ title: 'Store Operations & Footfall Science', desc: 'Store atmosphere, checkout throughput, peak-hour staffing' },
			{ title: 'Category & Assortment Planning', desc: 'Planograms, cross-merchandising, private label margins' },
			{ title: 'Omnichannel & Unified Commerce', desc: 'BOPIS (buy online pick in store), seamless returns, app sync' },
			{ title: 'Retail Loss Prevention & Shrinkage', desc: 'Loss audits, anti-theft tagging, POS cash reconciliation' }
		],
		keyAreas: [
			'Retail Store Operations & Customer Flow',
			'Visual Merchandising & Store Aesthetics',
			'Merchandise Assortment & Category Planning',
			'Retail Pricing Strategies & Discount Economics',
			'Supply Chain for Fast-Moving Retail Goods',
			'Omnichannel Retail Integration (E-comm + Physical)',
			'Retail Analytics, POS Systems & Footfall Heatmaps',
			'Customer Loyalty Programs & In-Store Experience'
		],
		jobRoles: [
			'Retail Operations Manager',
			'Store General Manager',
			'Category Assortment Manager',
			'Visual Merchandiser Lead',
			'Retail Buyer / Sourcing Manager',
			'Area Retail Sales Manager',
			'Omnichannel Strategy Lead',
			'Retail Loss Prevention Manager',
			'Director of Retail Operations',
			'Chief Retail Officer (CRO)'
		],
		syllabus: [
			'Introduction to Modern Retailing',
			'Retail Store Operations & Logistics',
			'Visual Merchandising & Space Planning',
			'Merchandise Management & Planograms',
			'Retail Pricing, Promotion & Markdowns',
			'Customer Relationship Management in Retail',
			'Omnichannel & E-Retail Integration',
			'Retail Financials & Store Economics',
			'Mall Management & Real Estate Strategy',
			'Retail Tech & POS Data Analytics'
		],
		salaryPackages: {
			entry: '₹7 – 9.5 LPA',
			experienced: '₹10 – 17 LPA',
			specialized: '₹18 – 28+ LPA'
		},
		topCompanies: ['Reliance Retail', 'Tata Trent (Zudio / Westside)', 'Aditya Birla Fashion & Retail', 'Shoppers Stop', 'IKEA India', 'Zara (Inditex)', 'DMart', 'Titan Company'],
		chooseIf: [
			'You are fascinated by the excitement of shopping malls, flagship brand stores, and retail fashion.',
			'You enjoy visual merchandising, optimizing store floor plans, and studying customer shopping habits.',
			'You want to manage multi-crore store revenues and large retail sales teams.',
			'You want to lead the rapid transition into omnichannel unified retail.'
		],
		topUniversities: ['Amity University Online', 'Manipal University Online', 'IGNOU', 'Uttaranchal University', 'LPU Online']
	},
	{
		id: 'banking-financial-services',
		name: 'Banking & Financial Services',
		shortTagline:
			'A powerhouse specialization tailored for corporate banking, retail credit underwriting, and capital market advisory.',
		overview:
			'Banking & Financial Services (BFSI) prepares executives to lead modern commercial and investment banks, NBFCs, credit rating agencies, and wealth management firms. It covers asset-liability management (ALM), credit appraisal, regulatory compliance (RBI/Basel III), and mutual fund advisory.',
		mainFocus: 'Credit risk assessment, net interest margins (NIM), retail banking & wealth products',
		workStyle: 'Prudent, relationship-oriented, regulation-conscious & detail-sharp',
		keySkills: ['Credit Underwriting', 'Retail & Corporate Lending', 'Basel III Compliance', 'Wealth Advisory (AMFI/NISM)', 'Asset-Liability Management'],
		opportunities: 'Public & private commercial banks, investment advisory houses, NBFCs, housing finance firms, microfinance institutions',
		careerGrowth: 'Probationary Officer / Relationship Manager → Branch Manager → Regional Head → Senior VP Banking → Managing Director / CEO',
		placementRate: '88% – 95%',
		scope: [
			{ title: 'Commercial & Corporate Lending', desc: 'Working capital appraisal, term loans, debt syndication' },
			{ title: 'Retail Banking & Consumer Credit', desc: 'Home loans, auto finance, credit cards, deposit mobilization' },
			{ title: 'Wealth Management & Private Banking', desc: 'High net-worth portfolio advisory, mutual funds, estate planning' },
			{ title: 'Risk Governance & RBI Guidelines', desc: 'NPA recovery, anti-money laundering (AML), capital adequacy' }
		],
		keyAreas: [
			'Commercial Banking Operations & Lending Models',
			'Credit Risk Appraisal & Financial Statement Analysis',
			'Treasury Management & Money Markets',
			'Retail Banking, Consumer Loans & Credit Cards',
			'Banking Regulations, Basel III & RBI Guidelines',
			'Wealth Management, Mutual Funds & Insurance',
			'Non-Banking Financial Companies (NBFC) Ecosystem',
			'Digital Banking, UPI & Core Banking Solutions (CBS)'
		],
		jobRoles: [
			'Branch Banking Manager',
			'Corporate Relationship Manager',
			'Credit Underwriter / Credit Analyst',
			'Treasury & Forex Dealer',
			'Wealth Advisory Consultant',
			'Risk & Compliance Auditor',
			'SME / Corporate Loan Officer',
			'Zonal / Regional Banking Head',
			'Head of Corporate Credit',
			'Executive Director (Banking)'
		],
		syllabus: [
			'Principles & Practices of Modern Banking',
			'Corporate Credit Analysis & Lending',
			'Treasury Operations & Risk Hedging',
			'Financial Markets & Capital Institutions',
			'Banking Law, Regulations & Compliance (RBI/Basel)',
			'Retail Banking & Consumer Finance',
			'Wealth Management & Advisory Services',
			'International Banking & Trade Finance',
			'Digital Banking Platforms & Cyber Risk',
			'Strategic Management in Financial Institutions'
		],
		salaryPackages: {
			entry: '₹7 – 10.5 LPA',
			experienced: '₹11 – 19 LPA',
			specialized: '₹19 – 32+ LPA'
		},
		topCompanies: ['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Kotak Mahindra Bank', 'Axis Bank', 'Bajaj Finance', 'Standard Chartered', 'Citibank'],
		chooseIf: [
			'You want a secure, prestigious, and high-growth leadership career in banking and NBFCs.',
			'You enjoy evaluating credit proposals, corporate balances, and loan appraisals.',
			'You love managing wealth portfolios for elite investors and corporate clients.',
			'You aspire to rise to Branch Manager, Zonal Head, or Executive Director in the BFSI sector.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'DY Patil Online', 'NMIMS CDOE', 'Uttaranchal University']
	},
	{
		id: 'data-science-analytics',
		name: 'Data Science & Analytics',
		shortTagline:
			'An elite specialization combining algorithmic machine learning, statistical modeling, and data-driven management decision science.',
		overview:
			'Data Science & Analytics trains managers who can translate raw big data into breakthrough competitive insights. It covers machine learning algorithms, natural language processing, data pipelines, predictive intelligence, and visual executive storytelling.',
		mainFocus: 'Machine learning algorithms, big data lakes, statistical inference & predictive modeling',
		workStyle: 'Highly technical, scientific, exploratory, iterative & analytical',
		keySkills: ['Python & R for Data Science', 'Machine Learning Models', 'Deep Learning Concepts', 'Big Data (Spark / Hadoop)', 'Data Visualization (PowerBI)'],
		opportunities: 'Tech conglomerates, algorithmic trading desks, AI product labs, healthcare data hubs, top-tier strategy consultancies',
		careerGrowth: 'Data Scientist → Lead Data Scientist → Manager of Data Science → VP Data Science → Chief Data Officer (CDO)',
		placementRate: '91% – 97%',
		scope: [
			{ title: 'Supervised & Unsupervised ML', desc: 'Classification trees, clustering, recommendation engines' },
			{ title: 'Big Data Architecture & Lakes', desc: 'Distributed computing, real-time streaming, cloud ETL' },
			{ title: 'Natural Language & Text Analytics', desc: 'Sentiment scoring, document mining, LLM enterprise interfaces' },
			{ title: 'Executive Data Storytelling', desc: 'Translating statistical confidence into board-level strategic roadmaps' }
		],
		keyAreas: [
			'Applied Mathematics & Linear Algebra for Data Science',
			'Statistical Modeling & Hypothesis Testing',
			'Machine Learning Engineering for Business',
			'Data Wrangling & Pipeline Automation with Python',
			'Big Data Technologies (Spark, Hadoop, Hive)',
			'Deep Learning, Neural Networks & NLP Concepts',
			'Data Privacy, Algorithmic Ethics & Governance',
			'Data-Driven Strategic Decision Making'
		],
		jobRoles: [
			'Data Science Manager',
			'Lead Business Data Scientist',
			'Analytics Engagement Consultant',
			'Quantitative Business Analyst',
			'Machine Learning Product Manager',
			'Big Data Strategy Lead',
			'Director of Advanced Analytics',
			'Customer Intelligence Specialist',
			'VP Data Science & AI',
			'Chief Data Officer (CDO)'
		],
		syllabus: [
			'Mathematical Foundations of Data Science',
			'Advanced Python & R Programming',
			'Applied Machine Learning for Managers',
			'Big Data Engineering & Distributed Computing',
			'Deep Learning & Natural Language Processing',
			'Cloud Analytics Platforms (AWS/GCP/Azure)',
			'Predictive Modeling & Time Series Forecasting',
			'Data Visualization & Executive Reporting',
			'Data Ethics, Governance & Security',
			'Capstone Real-World Data Science Project'
		],
		salaryPackages: {
			entry: '₹7.5 – 11.5 LPA',
			experienced: '₹13 – 24 LPA',
			specialized: '₹24 – 42+ LPA'
		},
		topCompanies: ['Google', 'Microsoft', 'Amazon', 'Fractal Analytics', 'McKinsey QuantumBlack', 'Accenture AI', 'Tiger Analytics', 'Walmart Labs'],
		chooseIf: [
			'You have a strong passion for computer code, machine learning algorithms, and deep math.',
			'You want to lead engineering and data science teams as a high-compensation business strategist.',
			'You want to solve complex corporate forecasting puzzles using state-of-the-art predictive tools.',
			'You aim for prestigious roles like Chief Data Officer (CDO) or VP of Advanced Analytics.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'Shoolini University', 'LPU Online', 'DY Patil Online']
	},
	{
		id: 'logistics-management',
		name: 'Logistics Management',
		shortTagline:
			'A dynamic discipline dedicated to freight forwarding, fleet routing, cross-dock warehousing, and global shipping operations.',
		overview:
			'Logistics Management commands the physical transit and storage of commercial products across roadways, airways, maritime shipping lanes, and railways. It focuses on fleet dispatch optimization, multi-temperature cold chains, port clearances, and last-mile delivery economics.',
		mainFocus: 'Fleet routing, freight economics, cargo handling & last-mile delivery velocity',
		workStyle: 'Field-coordinated, pragmatic, responsive, deadline-sensitive & resource-smart',
		keySkills: ['Fleet Dispatch & GPS Routing', 'Freight Rate Contracting', 'Port & Customs Documentation', 'Cold Chain Integrity', 'Hub & Spoke Network Design'],
		opportunities: 'Third-party logistics (3PL/4PL) providers, express courier services, maritime container liners, air cargo carriers, e-commerce transport wings',
		careerGrowth: 'Logistics Executive → Fleet Operations Manager → Hub Logistics Head → VP Transportation → Chief Logistics Officer',
		placementRate: '87% – 94%',
		scope: [
			{ title: 'Multimodal Freight Transport', desc: 'Intermodal container transit, ocean shipping, air cargo charters' },
			{ title: 'Fleet Routing & Dispatch Science', desc: 'Real-time GPS telematics, driver utilization, fuel efficiency' },
			{ title: 'Port, CFS & Customs Handling', desc: 'Bill of entry, container freight stations, dry ports' },
			{ title: 'Express & Last-Mile Delivery', desc: 'Micro-warehousing hubs, hyperlocal couriers, reverse logistics' }
		],
		keyAreas: [
			'Freight Forwarding & Multimodal Logistics',
			'Fleet Management & Transportation Technology',
			'Port Operations, Shipping & Customs Clearing',
			'Warehousing, Cross-Docking & Distribution Hubs',
			'Last-Mile Delivery Logistics & Reverse Flows',
			'Cold Chain Logistics for Perishables & Pharma',
			'Logistics Information Systems & Telematics',
			'International Carriage Laws & Marine Insurance'
		],
		jobRoles: [
			'Logistics Operations Manager',
			'Fleet & Transportation Lead',
			'Freight Forwarding Specialist',
			'Distribution Hub Incharge',
			'Customs & Clearing Operations Head',
			'Last-Mile Logistics Manager',
			'Air Cargo Operations Specialist',
			'3PL/4PL Account Director',
			'Director of Global Logistics',
			'Chief Logistics Officer'
		],
		syllabus: [
			'Fundamentals of Logistics & Transportation',
			'Multimodal Freight & Cargo Operations',
			'Fleet Management & GPS Telematics',
			'Port Operations & Maritime Economics',
			'Customs Procedures & Export Clearance',
			'Warehouse Design & Material Flow',
			'Supply Chain & Logistics Analytics',
			'Cold Chain & Hazardous Cargo Management',
			'Reverse Logistics & Sustainable Transport',
			'Logistics Contracting & Marine Insurance'
		],
		salaryPackages: {
			entry: '₹7 – 10 LPA',
			experienced: '₹11 – 18 LPA',
			specialized: '₹18 – 30+ LPA'
		},
		topCompanies: ['Blue Dart', 'Delhivery', 'FedEx', 'Maersk Line', 'DHL Express', 'Container Corporation of India (CONCOR)', 'Allcargo Logistics', 'Shadowfax'],
		chooseIf: [
			'You love the adrenaline of fast-moving cargo, international shipping ports, and fleet operations.',
			'You want to lead large-scale freight networks connecting global suppliers with consumers.',
			'You are thrilled by solving real-world transit delays, routing bottlenecks, and fuel efficiencies.',
			'You want a critical industry whose demand continues expanding with international trade and e-commerce.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'IGNOU', 'Uttaranchal University', 'LPU Online']
	},
	{
		id: 'strategic-management',
		name: 'Strategic Management',
		shortTagline:
			'An executive strategy discipline preparing leaders for board-level corporate planning, competitive positioning, and M&A execution.',
		overview:
			'Strategic Management focuses on high-stakes executive leadership and corporate direction. It equips future CEOs, corporate planners, and management consultants with frameworks to analyze competitive industries, diversify corporate portfolios, execute acquisitions, and guide turnaround strategies.',
		mainFocus: 'Competitive advantage, corporate portfolio diversification, M&A & board-level vision',
		workStyle: 'Visionary, high-level, synthesis-oriented, conceptual & persuasive',
		keySkills: ['Industry Structure Analysis', 'Corporate Diversification', 'M&A Due Diligence', 'Executive Presentation', 'Scenario Planning'],
		opportunities: 'Management consulting firms, corporate strategy cells, private equity funds, sovereign wealth offices, executive leadership offices',
		careerGrowth: 'Strategy Analyst → Engagement Manager → Strategy Director → Chief Strategy Officer (CSO) → CEO',
		placementRate: '88% – 96%',
		scope: [
			{ title: 'Competitive Industry Strategy', desc: 'Porter’s five forces, game theory, blue ocean market creation' },
			{ title: 'Corporate Diversification & M&A', desc: 'Synergy evaluation, target screening, post-merger integration' },
			{ title: 'Corporate Turnarounds & Restructuring', desc: 'Divestitures, operational revitalization, debt restructuring' },
			{ title: 'Long-term Scenario Planning', desc: 'Geopolitical forecasting, technological disruption modeling' }
		],
		keyAreas: [
			'Strategic Analysis & Competitive Dynamics',
			'Corporate Portfolio Strategy & Restructuring',
			'Mergers, Acquisitions & Joint Venture Integration',
			'Game Theory & Strategic Decision Modeling',
			'Disruptive Innovation & Business Model Re-invention',
			'Corporate Governance, Boardroom Ethics & ESG',
			'Global Expansion & Transnational Strategy',
			'Strategic Change & Turnaround Management'
		],
		jobRoles: [
			'Strategy Consultant',
			'Corporate Strategy Manager',
			'Chief of Staff to CEO',
			'Mergers & Acquisitions (M&A) Analyst',
			'Business Transformation Specialist',
			'Director of Strategic Initiatives',
			'Private Equity Portfolio Associate',
			'Head of Corporate Planning',
			'Chief Strategy Officer (CSO)',
			'Chief Executive Officer (CEO)'
		],
		syllabus: [
			'Foundations of Strategic Management',
			'Competitive Dynamics & Industry Analysis',
			'Corporate Strategy & Portfolio Management',
			'Mergers, Acquisitions & Strategic Alliances',
			'Business Model Innovation & Blue Ocean Strategy',
			'Corporate Governance & Executive Leadership',
			'Game Theory & Advanced Strategic Thinking',
			'Global Strategy & International Competitiveness',
			'Strategic Change, Culture & Execution',
			'Advanced Strategy Simulation Capstone'
		],
		salaryPackages: {
			entry: '₹7.5 – 11.5 LPA',
			experienced: '₹13 – 23 LPA',
			specialized: '₹23 – 40+ LPA'
		},
		topCompanies: ['McKinsey & Company', 'Boston Consulting Group (BCG)', 'Bain & Company', 'Deloitte Strategy', 'Tata Strategic Management Group (TSMG)', 'EY-Parthenon', 'Aditya Birla Strategy Group', 'Reliance Strategy'],
		chooseIf: [
			'You want to work directly with CEOs and board members on the most critical business decisions.',
			'You love looking at the big picture and figuring out how companies beat competitors.',
			'You aspire to work at elite management consulting firms (MBB, Big 4 Strategy).',
			'You want the ultimate executive stepping-stone to becoming a Chief Strategy Officer or CEO.'
		],
		topUniversities: ['Amity University Online', 'Manipal University Online', 'Shoolini University', 'NMIMS CDOE', 'DY Patil Online']
	},
	{
		id: 'risk-management',
		name: 'Risk Management',
		shortTagline:
			'A critical defense specialization safeguarding institutions against market crashes, cyber threats, and regulatory collapses.',
		overview:
			'Risk Management equips professionals to identify, quantify, and mitigate catastrophic exposures facing corporate and financial institutions. It spans credit risk, market volatility, liquidity crunches, operational breakdowns, geopolitical conflicts, and enterprise cyber resilience.',
		mainFocus: 'Risk hedging, stress testing, capital buffers & regulatory compliance',
		workStyle: 'Prudent, skeptical, quantitative, regulation-sharp & risk-averse',
		keySkills: ['Value at Risk (VaR) Modeling', 'Stress Testing & Scenario Analysis', 'Credit Rating Methodologies', 'Internal Audit & SOX', 'Operational Risk Frameworks'],
		opportunities: 'Investment banks, insurance underwriting, rating agencies (Moody’s, CRISIL), hedge funds, corporate audit consultancies',
		careerGrowth: 'Risk Analyst → Senior Risk Officer → Enterprise Risk Manager → Head of Credit/Market Risk → Chief Risk Officer (CRO)',
		placementRate: '87% – 95%',
		scope: [
			{ title: 'Market & Liquidity Risk', desc: 'VaR modeling, interest rate sensitivity, forex exposure hedging' },
			{ title: 'Credit Risk & Counterparty Scoring', desc: 'Default probability, expected loss modeling, credit limits' },
			{ title: 'Operational & Cyber Risk Resilience', desc: 'Disaster recovery, fraud prevention, IT system redundancy' },
			{ title: 'Regulatory Compliance & Auditing', desc: 'Basel III, Solvency II, Sarbanes-Oxley (SOX), audit defense' }
		],
		keyAreas: [
			'Enterprise Risk Management (ERM) Frameworks',
			'Financial Risk Modeling & Value-at-Risk (VaR)',
			'Credit Risk Appraisal & Counterparty Exposure',
			'Operational Risk & Business Continuity Planning',
			'Cybersecurity Governance & Digital Risk Auditing',
			'Insurance, Underwriting & Risk Transfer Techniques',
			'Regulatory Standards: Basel III, Solvency II & IFRS 9',
			'Stress Testing, Scenario Analysis & Crisis Management'
		],
		jobRoles: [
			'Enterprise Risk Manager',
			'Credit Risk Analyst',
			'Market Risk Specialist',
			'Operational Risk Lead',
			'Regulatory Compliance Auditor',
			'Fraud Risk & Forensics Specialist',
			'Insurance Underwriter & Actuarial Lead',
			'Director of Internal Audit',
			'Head of Enterprise Risk',
			'Chief Risk Officer (CRO)'
		],
		syllabus: [
			'Fundamentals of Risk Management & ERM',
			'Quantitative Methods & Financial Econometrics',
			'Market Risk & Derivative Hedging',
			'Credit Risk Modeling & Portfolio Loss',
			'Operational Risk, Fraud & Internal Controls',
			'Banking Regulations & Global Standards (Basel)',
			'Cyber Risk, Data Security & Business Continuity',
			'Insurance & Alternative Risk Transfer',
			'Stress Testing & Economic Scenario Modeling',
			'Corporate Governance & Crisis Management'
		],
		salaryPackages: {
			entry: '₹7 – 10.5 LPA',
			experienced: '₹11 – 20 LPA',
			specialized: '₹20 – 35+ LPA'
		},
		topCompanies: ['CRISIL', 'Deloitte', 'EY', 'PwC', 'KPMG', 'Goldman Sachs', 'Morgan Stanley', 'Standard & Poor’s (S&P)'],
		chooseIf: [
			'You have a strong instinct for spotting hidden dangers, financial vulnerabilities, and corporate flaws.',
			'You want to build statistical models that protect billions in financial assets against economic turmoil.',
			'You seek a prestigious, recession-proof profession with rising regulatory demand globally.',
			'You aspire to sit on the executive board as the trusted Chief Risk Officer (CRO).'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'DY Patil Online', 'NMIMS CDOE', 'Shoolini University']
	},
	{
		id: 'tourism-hospitality',
		name: 'Tourism & Hospitality Management',
		shortTagline:
			'A globally vibrant specialization managing luxury hotel resorts, airline guest experiences, and international tourism circuits.',
		overview:
			'Tourism & Hospitality Management develops executives for the world’s largest service industries. It encompasses luxury hotel resort management, revenue yield management, airline guest relations, food & beverage commercialization, cruise tourism, and destination marketing.',
		mainFocus: 'Guest experience, hotel RevPAR, culinary asset management & travel circuits',
		workStyle: 'Hospitable, charismatic, culturally polished, detail-attuned & service-first',
		keySkills: ['Revenue & RevPAR Optimization', 'Hotel Property Management Systems (Opera)', 'Luxury Customer Service', 'Event & MICE Management', 'F&B Operations'],
		opportunities: 'Luxury hotel chains, international airline operations, luxury cruise liners, event/MICE agencies, state tourism boards',
		careerGrowth: 'Guest Relations Manager → Front Office Head → Hotel General Manager → Regional VP Hospitality → Managing Director (Hotels)',
		placementRate: '85% – 92%',
		scope: [
			{ title: 'Luxury Hotel & Resort Operations', desc: 'Front office luxury etiquette, housekeeping audits, guest delight' },
			{ title: 'Revenue Yield Management', desc: 'Dynamic room pricing, OTA distribution, occupancy optimization' },
			{ title: 'MICE & International Events', desc: 'Conferences, destination weddings, global exhibitions' },
			{ title: 'Aviation & Cruise Tourism', desc: 'Inflight customer experience, cruise ship guest logistics' }
		],
		keyAreas: [
			'Hospitality Operations & Luxury Brand Standards',
			'Revenue Management & Yield Optimization (RevPAR)',
			'Tourism Destination Marketing & Heritage Branding',
			'Food & Beverage (F&B) Management & Cost Control',
			'MICE (Meetings, Incentives, Conferences, Events)',
			'Aviation & Travel Agency Distribution Systems (GDS)',
			'Sustainable Tourism & Eco-Resort Planning',
			'Customer Relationship Management & Guest Loyalty'
		],
		jobRoles: [
			'Hotel General Manager',
			'Hospitality Revenue Manager',
			'Guest Experience Director',
			'Event & MICE Director',
			'Food & Beverage (F&B) Director',
			'Tourism Promotion Specialist',
			'Travel Channel Distribution Manager',
			'Luxury Resort Operations Head',
			'Regional Director of Operations',
			'Chief Hospitality Officer'
		],
		syllabus: [
			'Introduction to Hospitality & Tourism Industry',
			'Front Office & Accommodations Management',
			'Hospitality Financials & Yield Optimization',
			'Food & Beverage Management & Banqueting',
			'Tourism Planning, Heritage & Sustainability',
			'MICE & Event Management Strategies',
			'Hospitality Marketing & Brand Loyalty',
			'Travel Tech, GDS & OTA Channel Management',
			'Cross-Cultural Guest Relations & Etiquette',
			'Strategic Leadership in Luxury Hospitality'
		],
		salaryPackages: {
			entry: '₹7 – 9.5 LPA',
			experienced: '₹10 – 17 LPA',
			specialized: '₹18 – 28+ LPA'
		},
		topCompanies: ['Taj Hotels (IHCL)', 'Oberoi Group', 'Marriott International', 'Hyatt Hotels', 'MakeMyTrip', 'Indigo Airlines', 'Accor', 'ITC Hotels'],
		chooseIf: [
			'You love luxury travel, world-class culinary experiences, and international resort environments.',
			'You take pride in crafting unforgettable memories, warm hospitality, and elite guest experiences.',
			'You want a globally mobile career with opportunities in exotic tourist destinations worldwide.',
			'You aspire to manage iconic five-star properties as a Hotel General Manager or Hospitality Director.'
		],
		topUniversities: ['Amity University Online', 'DY Patil Online', 'Uttaranchal University', 'IGNOU', 'Manipal University Online']
	},
	{
		id: 'agribusiness-management',
		name: 'Agribusiness Management',
		shortTagline:
			'An impactful rural-tech specialization modernizing farm-to-fork supply chains, agricultural finance, and agri-commodity trading.',
		overview:
			'Agribusiness Management blends modern management with the agricultural economy. It prepares leaders to manage farm-to-fork food processing pipelines, seed & fertilizer distribution networks, agri-commodity futures trading, agricultural credit programs, and climate-smart farm technologies.',
		mainFocus: 'Farm-to-fork supply chains, agricultural credit, commodity trading & rural commerce',
		workStyle: 'Pragmatic, field-connected, sustainable, community-minded & commercial',
		keySkills: ['Agri-Commodity Trading', 'Rural Market Distribution', 'Agricultural Credit Appraisal', 'Cold Storage Logistics', 'Crop Insurance Systems'],
		opportunities: 'Agrochemical & seed MNCs, food processing giants, agri-tech startups, commodity exchanges (NCDEX), agricultural development banks',
		careerGrowth: 'Agri-Business Executive → Rural Marketing Manager → Agri-Supply Chain Head → VP Agribusiness → Managing Director (Agri-Enterprises)',
		placementRate: '86% – 93%',
		scope: [
			{ title: 'Agri-Inputs & Seed Distribution', desc: 'Dealer networks, farmer outreach programs, agronomy retail' },
			{ title: 'Commodity Trading & Warehousing', desc: 'Futures contracts, silo storage, mandi procurement logistics' },
			{ title: 'Rural Banking & Crop Insurance', desc: 'Kisan credit, micro-lending, weather-index insurance' },
			{ title: 'Agri-Tech & Precision Farming', desc: 'Drone analytics, soil IoT sensors, supply chain traceability' }
		],
		keyAreas: [
			'Agri-Input Marketing (Seeds, Fertilizers, Machinery)',
			'Agricultural Supply Chain & Cold Chain Storage',
			'Commodity Trading & Futures Markets (NCDEX/MCX)',
			'Rural Marketing & Micro-Credit Financing',
			'Food Processing & Quality Compliance (FSSAI)',
			'Precision Agriculture & Agri-Tech Innovations',
			'Agricultural Policy, Farm Laws & Export Trade',
			'Sustainable Farming, Organic Supply & ESG'
		],
		jobRoles: [
			'Agribusiness Manager',
			'Agri-Commodity Trader',
			'Rural Marketing Lead',
			'Agri-Procurement & Sourcing Manager',
			'Agricultural Credit Officer',
			'Food Processing Operations Lead',
			'Agri-Tech Product Manager',
			'Farm Supply Chain Director',
			'Head of Rural Business',
			'Director of Agribusiness Enterprises'
		],
		syllabus: [
			'Agricultural Economics & Rural Sociology',
			'Agri-Input Marketing & Distribution Networks',
			'Farm Business Management & Production Economics',
			'Agri-Supply Chain & Cold Storage Logistics',
			'Commodity Trading, Futures & Risk Hedging',
			'Rural Banking, Microfinance & Crop Insurance',
			'Food Processing Management & FSSAI Standards',
			'Agri-Tech, Precision Farming & Drone Applications',
			'Export-Import of Agricultural Commodities',
			'Sustainable Agribusiness & Climate Resilience'
		],
		salaryPackages: {
			entry: '₹7 – 9.5 LPA',
			experienced: '₹10 – 17 LPA',
			specialized: '₹18 – 28+ LPA'
		},
		topCompanies: ['ITC Agri Business', 'Bayer Crop Science', 'Godrej Agrovet', 'UPL Limited', 'Cargill India', 'Amul (GCMMF)', 'Mahindra Agri Solutions', 'Adani Wilmar'],
		chooseIf: [
			'You want to revolutionize India’s vital agricultural backbone using modern technology and business principles.',
			'You are drawn to food processing, dairy networks, commodity trading, and rural distribution.',
			'You have an interest in emerging agri-tech innovations like drone spraying and smart supply chains.',
			'You seek an industry with enormous government policy backing and massive untapped rural market growth.'
		],
		topUniversities: ['Amity University Online', 'Uttaranchal University', 'IGNOU', 'Shoolini University', 'LPU Online']
	},
	{
		id: 'artificial-intelligence',
		name: 'Artificial Intelligence (AI)',
		shortTagline:
			'The frontier executive specialization driving generative AI adoption, autonomous business workflows, and algorithmic enterprise strategy.',
		overview:
			'MBA in Artificial Intelligence prepares forward-looking leaders to commercialize AI, lead generative AI workflow transformations, and manage machine learning engineering teams. It equips managers with both high-level algorithmic literacy and corporate AI strategy, ethical guardrails, and ROI measurement.',
		mainFocus: 'Generative AI deployment, autonomous enterprise agents, algorithmic strategy & AI governance',
		workStyle: 'Visionary, deeply innovation-obsessed, tech-fluent & agile experimenter',
		keySkills: ['GenAI Enterprise Workflows', 'Prompt & LLM Strategy', 'AI Product Roadmapping', 'Ethical AI & Compliance', 'Machine Learning Economics'],
		opportunities: 'Big Tech giants, enterprise AI software labs, autonomous automation firms, frontier AI research startups, global consulting AI practices',
		careerGrowth: 'AI Product Manager → AI Strategy Lead → Director of Enterprise AI → VP Artificial Intelligence → Chief AI Officer (CAIO)',
		placementRate: '92% – 98%',
		scope: [
			{ title: 'Generative AI & LLM Deployment', desc: 'Enterprise chatbots, automated document generation, copilot workflows' },
			{ title: 'AI Product Management', desc: 'Model evaluation, user feedback loops, latency & cost optimization' },
			{ title: 'AI Ethics, Bias & Governance', desc: 'Responsible AI audits, copyright adherence, regulatory alignment' },
			{ title: 'Autonomous Process Automation', desc: 'Agentic workflows, computer vision quality control, predictive ops' }
		],
		keyAreas: [
			'Artificial Intelligence for Executive Leadership',
			'Generative AI & Large Language Model (LLM) Strategy',
			'AI Product Management & Agile Development',
			'Machine Learning Lifecycle & MLOps for Business',
			'Computer Vision & Natural Language Applications',
			'Ethical AI, Bias Mitigation & Data Privacy Laws',
			'AI ROI Modeling, Compute Costs & Infrastructure',
			'Autonomous Enterprise Agents & Robotic Automation'
		],
		jobRoles: [
			'AI Product Manager',
			'Enterprise AI Consultant',
			'Generative AI Solutions Lead',
			'AI Transformation Strategist',
			'Machine Learning Business Lead',
			'AI Ethics & Compliance Officer',
			'Director of AI Innovation',
			'VP Enterprise AI & Automation',
			'Head of Artificial Intelligence',
			'Chief AI Officer (CAIO)'
		],
		syllabus: [
			'Executive Foundations of Artificial Intelligence',
			'Generative AI & Large Language Models in Business',
			'Machine Learning Principles for Decision Makers',
			'AI Product Management & User Experience',
			'Deep Learning, Computer Vision & Speech Systems',
			'Ethical AI, Responsible Governance & Legalities',
			'AI Strategy, Compute Economics & Cloud Scaling',
			'Autonomous Agent Workflows & Automation',
			'Industry Case Studies: AI in Finance, Health & Retail',
			'Capstone: Enterprise AI Implementation Project'
		],
		salaryPackages: {
			entry: '₹8 – 12.5 LPA',
			experienced: '₹14 – 26 LPA',
			specialized: '₹26 – 48+ LPA'
		},
		topCompanies: ['Google DeepMind', 'Microsoft AI', 'Amazon Web Services', 'NVIDIA', 'OpenAI ecosystem', 'Accenture AI Practice', 'Infosys Topaz', 'Wipro Holmes'],
		chooseIf: [
			'You want to be at the absolute cutting edge of the largest technological revolution in human history.',
			'You want to lead generative AI adoption, autonomous agent workflows, and machine learning initiatives.',
			'You aspire to guide boardrooms on how to harness AI without falling victim to ethical or legal pitfalls.',
			'You seek the most coveted, highest-earning new-age executive role: Chief AI Officer (CAIO).'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'Shoolini University', 'LPU Online', 'DY Patil Online']
	},
	{
		id: 'fintech',
		name: 'Fintech',
		shortTagline:
			'A revolutionary financial technology specialization revolutionizing digital payments, blockchain assets, and automated neo-banking.',
		overview:
			'Fintech merges modern banking with software disruption. It prepares leaders to master UPI and cross-border digital payment gateways, neo-banking ecosystems, algorithmic credit underwriting, blockchain protocols, smart contracts, insurtech, and regulatory technology (RegTech).',
		mainFocus: 'Digital payments, neo-banking, algorithmic lending, blockchain & RegTech',
		workStyle: 'Disruptive, tech-forward, agile, financially sharp & customer-obsessed',
		keySkills: ['Digital Payment Gateways (UPI/Stripe)', 'Neo-Bank Business Models', 'Blockchain & Smart Contracts', 'Alternative Credit Scoring', 'RegTech & Open Banking APIs'],
		opportunities: 'Fintech unicorns, digital payment platforms, neo-banks, crypto & blockchain exchanges, traditional banks modernizing their fintech wings',
		careerGrowth: 'Fintech Product Manager → Growth Lead (Fintech) → Fintech Solutions Director → VP Digital Banking → Chief Fintech Officer',
		placementRate: '90% – 97%',
		scope: [
			{ title: 'Digital Payments & Open Banking', desc: 'UPI architecture, card network rails, payment gateway integrations' },
			{ title: 'Neo-Banking & Lending Automation', desc: 'Branchless banking, instant digital credit, peer-to-peer lending' },
			{ title: 'Blockchain & Decentralized Assets', desc: 'Smart contracts, tokenization, distributed ledger accounting' },
			{ title: 'RegTech & Algorithmic Compliance', desc: 'Automated KYC, AML transaction monitoring, fraud detection' }
		],
		keyAreas: [
			'Digital Payments Architecture & Wallets (UPI/Cards)',
			'Neo-Banking Models & Alternative Lending Platforms',
			'Blockchain Fundamentals, Smart Contracts & DeFi',
			'Open Banking, Financial APIs & BaaS (Banking-as-a-Service)',
			'Insurtech, Wealthtech & Robo-Advisory Platforms',
			'Fintech Regulation, RBI Sandbox & Compliance',
			'Algorithmic Underwriting & Alternative Credit Data',
			'Cybersecurity, Fraud Prevention & Anti-Money Laundering'
		],
		jobRoles: [
			'Fintech Product Manager',
			'Digital Payments Strategy Manager',
			'Neo-Banking Operations Lead',
			'Blockchain Business Strategist',
			'Fintech Growth & Partnerships Lead',
			'Credit Risk & Alternative Data Specialist',
			'RegTech Compliance Officer',
			'Director of Digital Lending',
			'VP Fintech Partnerships',
			'Chief Fintech Officer'
		],
		syllabus: [
			'Introduction to Fintech & Financial Disruption',
			'Digital Payments, Wallets & Payment Gateway Architecture',
			'Neo-Banking, Embedded Finance & Banking-as-a-Service',
			'Blockchain Technology, Smart Contracts & Cryptofinance',
			'Alternative Credit Underwriting & P2P Lending',
			'Robo-Advisory, Wealthtech & Insurtech Models',
			'Financial APIs, Open Banking & Data Interoperability',
			'Fintech Regulations, RBI Sandbox & Compliance',
			'Cybersecurity, Fraud Detection & AML in Fintech',
			'Capstone: Designing a Scalable Fintech Product'
		],
		salaryPackages: {
			entry: '₹8 – 12 LPA',
			experienced: '₹13 – 24 LPA',
			specialized: '₹24 – 42+ LPA'
		},
		topCompanies: ['Razorpay', 'Paytm', 'PhonePe', 'CRED', 'Pine Labs', 'Zerodha', 'Stripe', 'Mastercard'],
		chooseIf: [
			'You are thrilled by mobile payments, digital wallets, neo-banks, and the future of digital currency.',
			'You want to lead high-growth fintech startups or digital transformation divisions within major banks.',
			'You are fascinated by blockchain technology, decentralized finance, and automated lending algorithms.',
			'You want a cutting-edge career that blends high finance compensation with technology startup velocity.'
		],
		topUniversities: ['Manipal University Online', 'Amity University Online', 'DY Patil Online', 'Shoolini University', 'NMIMS CDOE']
	}
];
