export interface ExperienceItem {
  role: string;
  organization: string;
  department: string;
  program?: string;
  type: "social" | "internship" | "organization";
  period: string;
  duration: string;
  location: string;
  image: string;
  subtitle?: string;
  highlights?: string[];
  description: string[];
  achievements: string[];
  impact?: string;
  technicalDoc?: string[];
  tools?: string[];
  skills: string[];
  insights?: string[];
  links?: {
    web?: string;
    instagram?: string;
  };
  color: string;
}

export interface ProjectItem {
  iconKey: "trending-up" | "database" | "bar-chart";
  name: string;
  type: string;
  tools: string[];
  primaryTool: "visualparadigm" | "powerbi" | "excel" | "tableau";
  year: string;
  duration: string;
  image: string;
  organization?: string;
  department?: string;
  location?: string;
  hasScrapbook?: boolean;
  highlights: string[];
  description: string | string[];
  responsibilities?: string[];
  subtitle?: string;
  impact: string;
  achievements?: string[];
  documentation: string;
  technicalSkills: string[];
  keyInsights?: string[];
  color: string;
  links: Record<string, string>;
}

export interface WebProjectItem {
  name: string;
  description: string;
  tech: string[];
  year: string;
  image: string;
  highlights: string[];
  businessAnalysis: {
    title: string;
    highlights: string[];
    impact: string;
    documentation: string;
    skills: string[];
    insights: string[];
  };
  color: string;
  links: {
    live?: string;
  };
}

export interface CertificationItem {
  name: string;
  provider: string;
  certificateNo?: string;
  period?: string;
  year: string;
  grade?: string;
  category: string;
  color: string;
  image: string;
  documentation: string;
  duration?: string;
  modules?: string[];
  skills: string[];
}

export interface SkillCategoryData {
  iconKey: "database" | "trending-up" | "wrench";
  title: string;
  color: string;
  skills: string[];
}

export const SITE_IDENTITY = {
  name: "Ahmad Zidan Arifin",
  headline: "Business Analyst & Data Enthusiast",
  subtitle: "Data Enthusiast",
  email: "ahmaadzidann@gmail.com",
  phone: "+62 821-1858-0994",
  whatsappUrl:
    "https://wa.me/6282118580994?text=Halo%20Ahmad%2C%20saya%20sempat%20melihat%20portofolio%20Anda.%20Karya-karya%20Anda%20terlihat%20menarik%20sekali.%20Jika%20berkenan%2C%20saya%20ingin%20tahu%20lebih%20banyak%20tentang%20pengalaman%20Anda.",
  age: "20 Years Old",
  location: "Bekasi, Indonesia",
  linkedinUrl: "https://www.linkedin.com/in/ahmad-zidan-arifin-71426b316",
  linkedinDisplay: "www.linkedin.com/in/ahmad-zidan-arifin-71426b316",
  portfolioUrl: "https://ahmadzidanarifin.site",
  cvUrl: "https://drive.google.com/file/d/1QtppdTqZjWDxQD6fvoJCTYtIAUr8fpxz/preview",
  portfolioDriveUrl: "https://drive.google.com/file/d/1LBCD0b0M2wA2LuGbAVutiEKmvJnZs-DH/preview",
  photoUrl: "https://i.imgur.com/MeWK8H5.png",
  summary:
    "Mahasiswa S1 Sistem Informasi (Semester 4) Telkom University yang detail-oriented dan analitis dengan fokus pada Business Analysis, pengolahan dan visualisasi data skala besar, pemodelan proses bisnis (BPMN 2.0), perancangan database relasional, serta pengembangan aplikasi web responsif.",
  education: [
    {
      institution: "Telkom University",
      degree: "S1 Sistem Informasi",
      status: "Mahasiswa Aktif • Semester 4",
      location: "Bandung, Indonesia",
    },
  ],
  lastUpdated: "2026",
} as const;

export const SKILL_CATEGORIES: SkillCategoryData[] = [
  {
    iconKey: "database",
    title: "Data Skills",
    color: "bg-amber-100 text-amber-700 border-amber-200",
    skills: [
      "Microsoft Excel (Pivot Table, IF, SUMIFS, Data Cleaning)",
      "Data Reporting & Dashboard",
      "Spreadsheet Management",
      "Data Visualization",
    ],
  },
  {
    iconKey: "trending-up",
    title: "Business Skills",
    color: "bg-orange-100 text-orange-700 border-orange-200",
    skills: [
      "Business Analysis Basic",
      "Process Monitoring",
      "Data Documentation",
      "Stakeholder Management",
    ],
  },
  {
    iconKey: "wrench",
    title: "Tools & Technology",
    color: "bg-red-100 text-red-700 border-red-200",
    skills: [
      "Excel",
      "Google Sheets",
      "SAP (MM & FI - Basic)",
      "Tableau (Basic)",
      "Power BI (Basic)",
      "Visual Paradigm",
      "Figma",
      "Canva",
    ],
  },
];

export const ADDITIONAL_COMPETENCIES: string[] = [
  "Critical Thinking & Problem Solving",
  "Data Governance & Documentation",
  "Communication & Presentation",
  "Team Collaboration",
  "Time Management",
  "Adaptability",
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Data & Research Analyst",
    organization: "Proyek Sosial CAKRA",
    department: "Research & Data Analysis",
    program: "CAKRA: AI Literacy & Character Building",
    type: "social",
    period: "2026",
    duration: "8 weeks",
    location: "SMPK Kalam Kudus, Bandung",
    image: "https://i.imgur.com/PUoU2lj.jpeg",
    subtitle:
      "Ekosistem edukasi yang mengintegrasikan Generative AI dengan nilai Pancasila sebagai filter etika bagi siswa menengah di Bandung",
    highlights: [
      "Multidisciplinary Collaboration: Memimpin riset dalam tim lintas fungsi (8 orang) untuk menyelenggarakan workshop intensif bagi 50 siswa",
      "Data-Driven Strategy: Merancang instrumen evaluasi (pre/post-test) dan survei kepuasan yang terintegrasi dalam alur acara",
      "High Engagement: Mencapai partisipasi survei 100% melalui pendekatan komunikasi yang ringan dan teknik gamification",
      "Ethical Framework: Mengembangkan CAKRA Compass sebagai standar etika penggunaan AI bagi pelajar",
    ],
    description: [
      "Melakukan riset awal terkait literasi digital siswa SMA di Bandung",
      "Bertanggung jawab pada pengumpulan data survei dan evaluasi dampak proyek sosial edukasi",
      "Mengelola fase Persiapan (Minggu 1–2) dan Evaluasi & Serah Terima (Minggu 11–12)",
      "Mendukung implementasi proyek yang berfokus pada SDG 4 (Quality Education) dengan nilai-nilai Pancasila",
    ],
    achievements: [
      "Berhasil meningkatkan literasi digital dan pemahaman etika AI berbasis Pancasila pada 50 peserta",
      "Data menunjukkan 80%+ siswa mampu mengimplementasikan prinsip citing dan cross-check pada output AI",
      "Proyek menghasilkan komunitas aktif CAKRA Care untuk mentorship berkelanjutan",
    ],
    impact:
      "Berhasil meningkatkan literasi digital dan pemahaman etika AI berbasis Pancasila pada 50 peserta. Data menunjukkan 80%+ siswa mampu mengimplementasikan prinsip citing dan cross-check pada output AI. Proyek menghasilkan komunitas aktif CAKRA Care untuk mentorship berkelanjutan.",
    technicalDoc: [
      "Landing Page responsif (HTML/CSS/JS)",
      "E-Book Panduan interaktif",
      "Automated Feedback System (Google Forms)",
      "Komunitas Digital via WhatsApp/Telegram",
    ],
    tools: ["Google Forms", "Gemini AI", "NotebookLM", "Figma", "HTML/CSS/JS"],
    skills: [
      "Data & Research Analysis",
      "Survey Design",
      "Event Coordination",
      "Team Collaboration",
      "Stakeholder Engagement",
    ],
    insights: [
      "User-Centric: Analogi nilai Pancasila terbukti lebih efektif dalam menanamkan etika digital pada remaja dibandingkan teori formal",
      "Productivity: Penggunaan prompting yang terarah meningkatkan efisiensi riset akademik siswa tanpa mengurangi integritas hasil karya",
    ],
    links: {
      web: "https://www.cakra-edu.site/",
      instagram: "https://www.instagram.com/cakraproject.id?igsh=dTBmZ2szNnFlbmJ6",
    },
    color: "bg-teal-600",
  },
  {
    role: "BKN Intern",
    organization: "BKN Pusat",
    department: "Direktorat PDPI",
    type: "internship",
    period: "Aug 2025 - Sep 2025",
    duration: "1 month",
    location: "Jakarta, Indonesia",
    image: "https://i.imgur.com/7qoUkjZ.png",
    description: [
      "Mengolah dan menganalisis data kependudukan dan ASN periode 2021–2024 dari 548 instansi pemerintah",
      "Menyusun dashboard visualisasi data menggunakan Excel dan tools BI untuk penyajian data yang informatif",
      "Mempelajari dan mendokumentasikan alur pemrosesan database ASN skala nasional",
      "Berkolaborasi dengan tim untuk memastikan akurasi dan konsistensi data",
    ],
    achievements: [
      "Berhasil memproses 548 dataset instansi dengan tingkat akurasi 99%",
      "Membuat 5+ dashboard interaktif untuk monitoring data ASN",
      "Mengurangi waktu processing data sebesar 30% melalui optimasi workflow",
    ],
    skills: ["Excel", "Data Processing", "Dashboard", "Data Visualization", "Government Data"],
    color: "bg-blue-600",
  },
  {
    role: "Fundraising PIC",
    organization: "UKM Search",
    department: "Fundraising",
    program: "Java Business Contest 2025",
    type: "organization",
    period: "Apr 2025 - Dec 2025",
    duration: "9 months",
    location: "Bandung, Indonesia",
    image: "https://i.imgur.com/7qgTAlR.png",
    description: [
      "Mengelola database perusahaan sponsor secara terstruktur dan terintegrasi",
      "Membuat dashboard monitoring fundraising untuk tracking progress real-time",
      "Berhasil memperoleh fresh money senilai Rp2.250.000 dari sponsor",
      "Melakukan koordinasi dengan tim internal dan komunikasi dengan perusahaan sponsor",
    ],
    achievements: [
      "Berhasil memperoleh fresh money senilai Rp2.250.000 dari sponsor",
      "Mengelola database 100+ perusahaan dengan zero data loss",
      "Meningkatkan response rate sponsor melalui systematic follow-up",
    ],
    skills: [
      "Database Management",
      "Excel",
      "Business Development",
      "Communication",
      "Project Management",
    ],
    color: "bg-green-600",
  },
  {
    role: "Anggota",
    organization: "UKM Search Tel-U",
    department: "Study Club Essay",
    program: "Study Club Essay",
    type: "organization",
    period: "2024 - 2025",
    duration: "1 year",
    location: "Bandung, Indonesia",
    image: "https://i.imgur.com/NN6UTlP.png",
    description: [
      "Aktif mengikuti kegiatan pengembangan kompetensi menulis dan diskusi akademik",
      "Berkontribusi sebagai anggota tim fundraising dalam mendukung pendanaan lomba Java Business Contest (JBC) 2025",
      "Berpartisipasi dalam program pelatihan essay writing dan critical thinking",
      "Mendukung kegiatan organisasi melalui kontribusi aktif dalam event dan fundraising",
    ],
    achievements: [
      "Terlibat aktif dalam tim fundraising JBC 2025",
      "Mengembangkan kemampuan writing dan academic discussion",
      "Berkontribusi dalam mendukung event skala universitas",
    ],
    skills: ["Academic Writing", "Teamwork", "Fundraising", "Critical Thinking", "Communication"],
    color: "bg-purple-600",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    iconKey: "trending-up",
    name: "Business Process Redesign & Optimization (DPMPTSP 02.01.01)",
    type: "Academic & Government Project",
    tools: ["Visual Paradigm Enterprise", "Google Forms", "Microsoft Word", "Gemini AI"],
    primaryTool: "visualparadigm",
    year: "2026",
    duration: "Selesai",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHByb2Nlc3MlMjBvcHRpbWl6YXRpb258ZW58MHx8fHwxNzAzMjUwMDAwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    organization: "Tugas Besar Semester 4 — Rekayasa Proses Bisnis (RPB), Telkom University",
    department: "Process Excellence & System Analysis",
    location: "Bekasi / Bandung, Indonesia",
    hasScrapbook: true,
    highlights: [
      "Cross-Sector Modeling: Memetakan interaksi 5 aktor lintas sektor dengan BPMN 2.0",
      "Empirical Data Validation: Merancang kuesioner validasi operasional digital untuk data riil",
      "Quantitative Simulation Base: Menyusun parameter simulasi berbasis biaya operasional & kapasitas sumber daya",
      "Regulatory Compliance: Menganalisis alur bisnis sesuai Perwal Kota Bekasi",
    ],
    description:
      "Tugas Besar Semester 4 (RPB): Perancangan ulang proses bisnis perizinan DPMPTSP (As-Is ke To-Be) dengan BPMN 2.0 untuk efisiensi lead time 30–40%.",
    responsibilities: [
      "Mengumpulkan data & wawancara stakeholder DPMPTSP terkait lead time dan biaya",
      "Memodelkan Basic & Advance CFM dengan Visual Paradigm",
      "Mengidentifikasi pemborosan dan hambatan birokrasi (As-Is)",
      "Merancang perbaikan proses (To-Be) dengan otomatisasi pelaporan & standardisasi komitmen kerja antar instansi",
    ],
    impact:
      "Berhasil mengidentifikasi akar masalah utama yang menyebabkan total lead time proses mencapai 2 hingga 3 bulan hingga sistem go-live. Proyek ini memproyeksikan efisiensi waktu siklus hingga 30-40% pada usulan proses To-Be melalui pemotongan latency (jeda) rekapitulasi data manual dan minimalisasi miskomunikasi teknis antar instansi.",
    achievements: [
      "Berhasil memetakan visualisasi 7 aktivitas utama beserta sub-task operasional dari Start hingga End Event secara presisi",
      "Menemukan titik pemborosan finansial pada rapat offline berkisar Rp 1.500.000 - Rp 2.000.000 per pertemuan yang berpotensi dialihkan secara digital",
      "Berhasil memodelkan alur perulangan (looping) penanganan cacat fatal (major bugs) dan sistem keamanan menggunakan Exclusive Gateway (XOR) yang tervalidasi secara akademis",
    ],
    documentation:
      "(1) Basic Cross Functional Map (CFM), (2) Advance BPMN Diagram (Data Object, Data Store, & Text Annotation), (3) BPMN Process Simulation Profile (Resource Allocation & Cost Matrix), (4) Automated Questionnaire Tools (Google Forms)",
    technicalSkills: [
      "Business Process Mapping",
      "BPMN 2.0",
      "Data & Requirement Gathering",
      "Qualitative & Quantitative Process Analysis",
      "Process Simulation",
      "Resource Staffing Analysis",
    ],
    keyInsights: [
      "Inter-Agency Bottleneck: Hambatan utama pada integrasi sistem pemerintahan bukan terletak pada infrastruktur TI (karena server/hosting sudah digratiskan oleh Diskominfo), melainkan pada celah komunikasi koordinasi (silo mentality) antar Perangkat Daerah (OPD)",
      "Resource Constraints: Keterbatasan jumlah tim pengawal (3 staf internal dan 2 tenaga ahli) membuat fase krusial seperti integrasi API sangat rentan terhadap delay jika tidak didukung oleh komitmen staf standby dari pihak eksternal",
    ],
    color: "bg-orange-600",
    links: {
      documentation: "#",
    },
  },
  {
    iconKey: "database",
    name: "Massive Data Mining & Sentiment Analysis",
    type: "Academic Data Science Project",
    tools: [
      "Python",
      "Pandas",
      "Scikit-Learn (Sklearn)",
      "Jupyter/VS Code",
      "TF-IDF Vectorizer",
      "Min-Max Scaler",
    ],
    primaryTool: "powerbi",
    year: "2026",
    duration: "Selesai",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwc2NpZW5jZSUyMGFuYWx5c2lzfGVufDB8fHx8MTcwMzI1MDAwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    organization: "Tugas Besar Semester 4 — Data Mining & Sentiment Analysis, Telkom University",
    department: "Data Science & Analytics",
    location: "Bekasi, Indonesia",
    hasScrapbook: true,
    highlights: [
      "Big Data Processing: Mengelola dataset hampir 1 juta ulasan smartphone",
      "End-to-End Pipeline: Merancang alur kerja Data Mining dengan CRISP-DM",
      "Memory Optimization: Optimasi teknis untuk mencegah MemoryError",
      "Text Normalization: Pipeline NLP untuk membersihkan teks dari noise",
    ],
    description:
      "Tugas Besar Semester 4: Pipeline NLP & analisis sentimen pada ~1 juta ulasan smartphone menggunakan TF-IDF, Logistic Regression, Naive Bayes, dan XGBoost.",
    responsibilities: [
      "Melakukan pembersihan data dengan menangani 20,4% nilai hilang dan duplikasi",
      "Mengeksekusi rekayasa fitur (feature engineering) dan One-Hot Encoding pada fitur nominal",
      "Mengolah data teks dengan TF-IDF Vectorization dan menormalisasi fitur numerik menggunakan Min-Max Scaling",
      "Menyiapkan skenario pemodelan menggunakan Logistic Regression, Multinomial Naive Bayes, dan XGBoost",
    ],
    impact:
      "Berhasil men-transformasi 1 juta baris data mentah yang tidak terstruktur menjadi dataframe 50 kolom utama (features) yang sepenuhnya bersih dan siap latih. Proses optimasi memori memungkinkan seluruh tahapan komputasi berjalan lancar pada perangkat standar.",
    achievements: [
      "Pembersihan data (20,4% missing values, duplikasi)",
      "Rekayasa fitur (jumlah_kata, total_engagement)",
      "One-Hot Encoding untuk fitur nominal",
      "TF-IDF Vectorization & Min-Max Scaling",
      "Pemodelan dengan Logistic Regression, Naive Bayes, dan XGBoost",
    ],
    documentation:
      "(1) Python Script & Jupyter Notebooks (.ipynb), (2) Data Cleaning & Preprocessing Report, (3) Feature Engineering & EDA Documentation, (4) Machine Learning Modeling Architecture",
    technicalSkills: [
      "Big Data Handling",
      "Natural Language Processing (NLP)",
      "Data Preprocessing",
      "Feature Engineering",
      "Categorical Encoding",
      "Exploratory Data Analysis (EDA)",
    ],
    keyInsights: [
      "Data Quality: Pembersihan teks (menghilangkan tanda baca dan case folding) secara signifikan mereduksi dimensi fitur pada model Text Mining, mencegah terjadinya ledakan memori saat proses vektorisasi",
      "Computational Efficiency: Mengubah tipe data hasil pengkodean kategorikal dari int64 (8 byte) ke uint8 (1 byte) mampu menghemat alokasi memori RAM hingga 87%, sebuah teknik krusial dalam memproses jutaan baris data",
    ],
    color: "bg-indigo-600",
    links: {
      documentation: "#",
    },
  },
  {
    iconKey: "database",
    name: "MANG OLIN: Transformasi Layanan Konsultasi Online Kepegawaian",
    type: "System Analysis & UI/UX Design",
    tools: ["Figma", "Visual Paradigm", "Google Forms"],
    primaryTool: "visualparadigm",
    year: "2025",
    duration: "September - Desember 2025",
    image:
      "https://images.unsplash.com/photo-1619243142206-381c5aeda31c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnb3Zlcm5tZW50JTIwZGlnaXRhbCUyMHNlcnZpY2UlMjB0cmFuc2Zvcm1hdGlvbnxlbnwxfHx8fDE3NzI2OTg0NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    description:
      "Perancangan sistem informasi layanan digital terpadu (SIOLIN) untuk mengotomatisasi verifikasi data, routing tiket, dan pengelolaan konsultasi ASN di lingkungan Kanreg III BKN Bandung guna mendukung tata kelola lembaga yang akuntabel (SDG 16).",
    subtitle: "Space untuk scrapbook akan ditambahkan di sini",
    highlights: [
      "End-to-End System Modeling: Merancang arsitektur sistem komprehensif melalui Use Case, 3 Activity Diagram, dan 3 Sequence Diagram untuk alur fungsional kritis (pengajuan jadwal, rating, dan unggah berkas)",
      "High-Fidelity UI/UX Development: Mendesain antarmuka publik Landing Page (Beranda, Statistik, Validator, Bank Permasalahan), alur Autentikasi, serta fungsionalitas penuh untuk Dashboard Konselor",
    ],
    impact:
      "Menghasilkan dokumen cetak biru (blueprint) perancangan sistem informasi yang memodernisasi workflow verifikasi data kepegawaian untuk ±300 instansi. Desain sistem berhasil memangkas birokrasi manual lewat fitur otomatisasi notifikasi multi-saluran (WhatsApp/Email API) dan validasi terdesentralisasi. Pengujian awal via System Usability Scale (SUS) menunjukkan tingkat kepuasan yang tinggi dari kacamata fungsionalitas dan kemudahan penggunaan.",
    documentation:
      "Dokumentasi teknis menyeluruh yang mentransformasikan proses bisnis berjalan menjadi sistem digital terintegrasi. Kontribusi mencakup pemodelan logika interaksi sistem server-side (Express.js Service Gateway & CMS) untuk trigger event pengingat otomatis Google Calendar. Desain antarmuka memprioritaskan arsitektur informasi user-centric melalui implementasi dropdown list pada Bank Permasalahan dan visualisasi data performa layanan pada komponen dashboard.",
    technicalSkills: [
      "Object-Oriented Analysis & Design (OOAD)",
      "Unified Modeling Language (UML)",
      "System Architecture Design (Three-Tier)",
      "High-Fidelity Prototyping",
      "Requirement Elicitation",
      "Usability Evaluation",
    ],
    keyInsights: [
      "Architectural Alignment: Sinkronisasi yang ketat antara diagram perilaku (behavioral diagrams) dan desain antarmuka secara drastis mengurangi potensi logic-gap pada tahap implementasi coding backend",
      "Multi-Channel Strategy: Integrasi repositori data lokal (SIDIGI) dengan gateway pesan eksternal menjadi solusi krusial untuk mengatasi hambatan keterlambatan komunikasi antar-PIC instansi",
      "Targeted UX: Penggunaan tema visual hijau tua yang segar dipadukan dengan tata letak minimalis terbukti mampu menjembatani kebutuhan aksesibilitas pengguna lintas generasi (pelajar hingga pensiunan ASN)",
    ],
    color: "bg-teal-600",
    links: {
      documentation: "https://youtu.be/b8WFEXJAEww?si=XXnVjq8ZCbccdjoD",
    },
  },
  {
    iconKey: "database",
    name: "Beasiswa Tracker Spreadsheet",
    type: "Excel Tool",
    tools: ["Excel", "Google Sheets", "Spreadsheet"],
    primaryTool: "excel",
    year: "2025",
    duration: "1 month",
    image: "https://i.imgur.com/v51DQoY.png",
    description:
      "Template spreadsheet beasiswa terstruktur yang membantu pelajar/mahasiswa memonitor proses pendaftaran beasiswa secara end-to-end dari pencatatan hingga reminder deadline.",
    highlights: [
      "Kolom lengkap: Nama Beasiswa, Link, Deadline, Status, Catatan",
      "Pantauan progres real-time dengan tanggal seleksi & pengumuman",
      "Dilengkapi panduan penggunaan untuk user-friendly",
      "Database Beasiswa untuk menyimpan informasi lengkap",
    ],
    impact:
      "Memberikan solusi praktis untuk membantu pengguna lebih fokus, konsisten, dan strategis dalam berburu beasiswa tanpa melewatkan deadline penting.",
    documentation:
      "All-in-One Tool untuk scholarship hunting dengan fitur tracking komprehensif. Template mencakup system reminder otomatis, status monitoring, dan database beasiswa yang dapat difilter dan dicari dengan mudah.",
    technicalSkills: [
      "Excel Template Design",
      "Data Organization",
      "Conditional Formatting",
      "Date & Reminder System",
      "User Interface Design",
      "Documentation Writing",
    ],
    color: "bg-purple-600",
    links: {
      template: "#",
      guide: "#",
    },
  },
  {
    iconKey: "trending-up",
    name: "Analisis Kinerja Stockbit 2024",
    type: "Financial Analysis",
    tools: ["Power BI", "Power Query", "DAX"],
    primaryTool: "powerbi",
    year: "2024",
    duration: "1 month",
    image: "https://i.imgur.com/jVineTK.png",
    description:
      "Dashboard interaktif Power BI yang mengintegrasikan data Kinerja Keuangan (Realisasi vs Target), Pertumbuhan Nasabah, dan Analisis SDM untuk mengungkap gap Laba Bersih.",
    highlights: [
      "Data Modeling: Transpose data Keuangan & Unpivot data Demografi multi-tahun",
      "DAX Lanjutan: MAXX, VALUE, SUBSTITUTE untuk konversi data teks/persen",
      "Gap Analysis: Laba Bersih 38.4% dari target",
      "HR Analytics: Turnover Rate tenaga kerja muda (Gen Z/Milenial)",
    ],
    impact:
      "Mengidentifikasi root cause gap Laba Bersih: Biaya Operasional membengkak 3x lipat dari rencana meskipun revenue melampaui target. Validasi stabilitas tenaga kerja muda dengan Turnover Rate rendah mendukung pertumbuhan nasabah akseleratif.",
    documentation:
      "Dashboard Power BI comprehensive dengan 3 fokus analisis: (1) Financial Performance - Realisasi vs Target dengan variance analysis, (2) Customer Growth - time-series nasabah dengan trend analysis, (3) HR Demographics - distribusi usia karyawan dan turnover metrics. Advanced Power Query: Transpose untuk time-series keuangan, Unpivot untuk multi-year demografi. DAX Functions: MAXX untuk agregasi, VALUE & SUBSTITUTE untuk data cleaning (konversi '7.95%' string ke numeric).",
    technicalSkills: [
      "Power BI Desktop",
      "Power Query (Transpose, Unpivot)",
      "DAX (MAXX, VALUE, SUBSTITUTE)",
      "Data Modeling (Time-Series)",
      "Financial Analysis",
      "Variance Analysis",
    ],
    keyInsights: [
      "Financial: Laba Bersih 38.4% dari target karena OpEx 3x lipat (revenue exceed target)",
      "Growth: Pertumbuhan nasabah akseleratif year-over-year",
      "HR: Workforce didominasi Gen Z/Milenial dengan Turnover Rate rendah",
    ],
    color: "bg-blue-600",
    links: {
      portfolio:
        "https://drive.google.com/drive/u/0/folders/1j3mhPm9xWPVEF0FoeCKCWFJAlUc7rsRv",
    },
  },
  {
    iconKey: "bar-chart",
    name: "Korelasi Korupsi, Pengangguran, & Kekayaan",
    type: "Data Visualization",
    tools: ["Tableau", "Data Analysis"],
    primaryTool: "tableau",
    year: "2024",
    duration: "1 month",
    image: "https://i.imgur.com/NT4U4Wi.png",
    description:
      "Menyajikan korelasi antara tiga metrik ekonomi dan tata kelola (Korupsi, Pengangguran, dan Kekayaan/GDP) di tingkat global menggunakan Tableau Public.",
    highlights: [
      "Three-Way Correlation dengan Bubble Chart (3 dimensi)",
      "Custom Ranking menggunakan RANK_UNIQUE untuk top 3 negara terkorup",
      "KPI Cards dengan Measure Names/Values untuk statistik",
      "Interactive global data visualization",
    ],
    impact:
      "Mengungkap korelasi positif antara kekayaan negara dan tata kelola yang baik. Negara dengan GDP Per Capita tinggi konsisten berada di area korupsi & pengangguran rendah.",
    documentation:
      "Dashboard Tableau dengan Three-Way Correlation Analysis menggunakan Bubble Chart multi-dimensi. Implementasi Calculated Fields untuk dynamic ranking (highlight top 3 negara terkorup dengan warna merah). Teknik advanced: Measure Names/Values untuk KPI summary cards yang menampilkan Average (59.20) dan Max Corruption Index (89).",
    technicalSkills: [
      "Tableau Public",
      "Bubble Chart (Multi-dimensional)",
      "Calculated Fields & RANK_UNIQUE",
      "Measure Names/Values",
      "Conditional Formatting",
      "KPI Design",
    ],
    keyInsights: [
      "Korelasi Kekayaan-Korupsi: GDP Per Capita tinggi = korupsi & pengangguran rendah",
      "Max Corruption Index: 89 (jauh di atas rata-rata global 59.20)",
      "Visual outliers untuk anomali yang perlu analisis lanjutan",
    ],
    color: "bg-amber-600",
    links: {
      tableau:
        "https://public.tableau.com/app/profile/ahmad.zidan8536/viz/analisiscorruption/Dashboard1?publish=yes",
      linkedin: "https://www.linkedin.com/in/ahmad-zidan-arifin-71426b316",
    },
  },
];

export const WEB_PROJECTS: WebProjectItem[] = [
  {
    name: "Website TK Balqis Cendekia 🎓",
    description:
      "Website berbasis React dengan desain ceria dan responsif, memudahkan orang tua mencari info dan mendaftarkan anak secara online. Fitur utama: form terintegrasi WhatsApp, tabel perbandingan program TK A & TK B, galeri prestasi interaktif (25+ pencapaian 2022–2025), serta floating WhatsApp button.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Lucide Icons", "React Router"],
    year: "2025",
    image: "https://i.imgur.com/QZtTB7P.png",
    highlights: [
      "Modern & Interactive: React + Tailwind CSS dengan desain ceria",
      "WhatsApp Integration: Form pendaftaran langsung ke WhatsApp",
      "Program Comparison: Tabel perbandingan TK A & TK B yang informatif",
      "Interactive Gallery: 25+ prestasi (2022–2025) dengan animasi Framer Motion",
      "Floating WhatsApp Button: Akses cepat untuk konsultasi",
      "Fully Responsive: Optimized untuk mobile & desktop",
    ],
    businessAnalysis: {
      title: "Business Analysis & Process Improvement",
      highlights: [
        "Identifikasi kebutuhan orang tua: akses info cepat, pendaftaran mudah, transparansi program",
        "Solusi strategis: WhatsApp integration untuk pendaftaran instan",
        "Interactive gallery dengan 25+ prestasi (2022-2025) untuk brand trust",
        "Otomatisasi komunikasi & pendaftaran mengurangi bottleneck administrasi",
      ],
      impact:
        "Prototipe digital transformasi bisnis pendidikan yang mengubah cara TK Balqis berinteraksi dengan orang tua. Mengurangi beban administrasi manual, meningkatkan engagement melalui website responsif & interaktif, serta memperkuat brand trust dengan visualisasi prestasi yang menarik.",
      documentation:
        "Website dirancang dengan pendekatan Business Analysis untuk menangkap pain points (administrasi rumit & kurang transparansi) dan merancang solusi value-driven berbasis teknologi. Implementasi comparison table TK A/B untuk transparansi program, WhatsApp integration untuk komunikasi instan, dan interactive gallery dengan Framer Motion untuk engagement. Platform ini bukan sekadar media informasi, tapi ecosystem digital yang mendukung efisiensi proses dan kepercayaan orang tua.",
      skills: [
        "Business Requirements Analysis",
        "Process Improvement & Automation",
        "User Experience Design",
        "Stakeholder Communication",
        "AI-Assisted Prototyping",
        "Value-Driven Solution Design",
      ],
      insights: [
        "User-Centric Growth: Website responsif & interaktif meningkatkan engagement orang tua",
        "Value-Driven Outcomes: Visualisasi prestasi memperkuat brand trust & transparansi",
        "Operational Efficiency: Otomatisasi pendaftaran mengurangi bottleneck administrasi",
        "Scalable Future: Potensi ekspansi ke reminder akademik, laporan anak, payment online",
      ],
    },
    color: "bg-green-600",
    links: {
      live: "https://tkbalqiscendekia.sch.id/",
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    name: "Digicamp vol.1: Crack The Business Code",
    provider: "Digistar Club (Telkom Indonesia)",
    certificateNo: "1777/SC-BILA/DIGICLUB/VIII/2026",
    period: "29 Juli – 14 Agustus 2026",
    year: "2026",
    grade: "Certificate of Participation",
    category: "Business & Analytics",
    color: "bg-amber-600",
    image: "/assets/certificates/digicamp-2026.png",
    documentation:
      'Program bootcamp intensif "Digicamp vol.1: Crack The Business Code" (29 Juli – 14 Agustus 2026) untuk mengasah pemecahan masalah bisnis, analisis data, dan perumusan strategi berbasis kasus nyata.',
    duration: "29 Juli – 14 Agustus 2026",
    skills: [
      "Business Analysis",
      "Data-Driven Decision Making",
      "Strategic Problem Solving",
    ],
  },
  {
    name: "Fundamental SQL Using FUNCTION and GROUP BY",
    provider: "DQLab",
    year: "2026",
    grade: "Sertifikat kelulusan Fundamental SQL",
    category: "Data Skills",
    color: "bg-teal-600",
    image: "https://i.imgur.com/LY0iO8C.png",
    documentation:
      "Telah menyelesaikan modul Fundamental SQL Using FUNCTION and GROUP BY. Sertifikat ini mencakup pemahaman dasar SQL dengan fokus pada penggunaan fungsi agregasi dan perintah GROUP BY untuk analisis data.",
    modules: [
      "Fungsi Agregasi: SUM, COUNT, AVG, MIN, MAX",
      "GROUP BY: Pengelompokan data untuk analisis",
      "Kombinasi Fungsi & GROUP BY: Interpretasi hasil query",
      "Praktik Query Dasar: SELECT, WHERE, ORDER BY",
    ],
    skills: [
      "SQL SELECT & WHERE",
      "Fungsi Agregasi (SUM, COUNT, AVG, MIN, MAX)",
      "GROUP BY",
      "ORDER BY",
      "Data Query & Interpretation",
    ],
  },
  {
    name: "Master Data Analysis with Microsoft Excel & Power BI",
    provider: "Udemy",
    year: "2025",
    grade: "Certificate of Completion",
    category: "Data Analysis & Business Intelligence",
    color: "bg-blue-600",
    image: "https://i.imgur.com/9Ml2MKa.png",
    documentation:
      "Telah menyelesaikan kursus Master Data Analysis with Microsoft Excel & Power BI dengan total durasi 32,5 jam. Sertifikat ini mencakup keterampilan lanjutan dalam pengolahan data menggunakan Excel dan visualisasi data dengan Power BI.",
    duration: "32.5 hours",
    modules: [
      "Advanced Excel Functions: Lookup, PivotTable, Conditional Formatting",
      "Power BI: Data Modeling, DAX Functions, Interactive Dashboards",
      "Data Analysis: Cleaning, Transformation, Visualization, Interpretation",
    ],
    skills: [
      "Microsoft Excel",
      "Advanced Functions",
      "PivotTable",
      "Data Cleaning",
      "Power BI",
      "Data Modeling",
      "DAX",
      "Dashboard Design",
      "Data Visualization",
      "Reporting",
    ],
  },
  {
    name: "Intermediate Excel",
    provider: "PT Learnbyte Edukarya Nusantara",
    year: "2025",
    grade: "Grade A",
    category: "Data Skills",
    color: "bg-amber-600",
    image: "https://i.imgur.com/95x2O5i.png",
    documentation:
      "Telah menyelesaikan proyek akhir Intermediate Excel dengan predikat Grade A. Sertifikat ini mencakup pelatihan lanjutan Excel dengan fokus pada fungsi lookup, PivotTable, dan analisis data.",
    modules: [
      "Fungsi Lookup Lanjutan: VLOOKUP, HLOOKUP, INDEX MATCH, dan kombinasi logika TRUE/FALSE",
      "PivotTable & Data Visualization: Slicer, Calculated Field, Timeline, Conditional Formatting",
      "Analisis Data: Show Value As, Lookup kiri-kanan, interpretasi hasil",
    ],
    skills: [
      "VLOOKUP",
      "HLOOKUP",
      "INDEX MATCH",
      "PivotTable",
      "Slicer",
      "Calculated Field",
      "Conditional Formatting",
      "Data Analysis",
    ],
  },
  {
    name: "Data Visualization with Microsoft Excel",
    provider: "MySkill",
    year: "2025",
    category: "Data Visualization",
    color: "bg-orange-600",
    image: "https://i.imgur.com/GJ8MTDJ.png",
    documentation:
      "Pelatihan komprehensif tentang teknik visualisasi data menggunakan Excel, termasuk pembuatan dashboard interaktif, chart optimization, dan storytelling dengan data.",
    skills: ["Dashboard Creation", "Chart Design", "Data Storytelling", "Interactive Viz"],
  },
  {
    name: "English Conversation Program",
    provider: "LPIA",
    year: "2024",
    category: "Language",
    color: "bg-red-600",
    image: "https://i.imgur.com/2TO6BWr.png",
    documentation:
      "Program pelatihan bahasa Inggris untuk meningkatkan kemampuan komunikasi verbal dan tertulis dalam konteks profesional dan bisnis.",
    skills: ["Business Communication", "Presentation Skills", "Professional Writing"],
  },
];
