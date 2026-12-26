import { writable } from 'svelte/store';

export type Locale = 'en' | 'id';

export const language = writable<Locale>('en');

export const copy = {
	en: {
		nav: { about: 'About', work: 'Selected work', articles: 'Notes', stack: 'Technology', contact: 'Let’s talk', lightTheme: 'Switch to light theme', darkTheme: 'Switch to dark theme' },
		home: {
		eyebrow: 'SOFTWARE ENGINEER',
		heroTitle: 'I build practical software that helps solve everyday problems.',
		heroDescription: 'I turn ideas into useful applications, simplify complicated processes, and focus on building solutions that are reliable and easy to use.',
		primaryCta: 'Explore my work', secondaryCta: 'Get to know me', scroll: 'SCROLL TO EXPLORE', visualCaption: 'Calm in approach.\nClear in purpose.',
		aboutIndex: '01 / ABOUT', aboutKicker: 'Hello, I’m a Software Engineer.', aboutTitle: 'Technology should make life easier.',
		aboutBody: 'I enjoy understanding how things work, finding better ways to solve problems, and building software with a clear purpose. Good software helps people get things done with less friction.',
		workIndex: '02 / SELECTED WORK', workTitle: 'Problems worth solving.', workIntro: 'A few concepts and experiments exploring practical ways to make everyday tasks easier.',
		projects: [
			{ category: 'Fleet operations · Simulation', title: 'TRACKFLEET', description: 'A fleet monitoring concept that brings vehicle status, route history, and trip summaries into one view.', cta: 'View case study' },
			{ category: 'Computer vision · Simulation', title: 'AUTOCOUNT VISION', description: 'A camera review concept with vehicle detection overlays and an automatically organized count summary.', cta: 'View case study' },
			{ category: 'Connected operations · Simulation', title: 'CHICKENHOUSE MANAGEMENT', description: 'A poultry house monitoring concept for environment readings, feed, water, and house status.', cta: 'View case study' }
		], concept: 'SIMULATION / DEMO DATA', showcaseNote: 'These are portfolio simulations. They are not customer deployments, and no live devices or verified operational results are connected.',
		approachIndex: '03 / HOW I THINK', approachTitle: 'A thoughtful way to build.',
		principles: [
			{ title: 'Keep it simple.', description: 'Technology should make things easier to understand and use.' },
			{ title: 'Solve the real problem.', description: 'Understand what needs to change before choosing what to build.' },
			{ title: 'Build with care.', description: 'Pay attention to details and take responsibility for the result.' },
			{ title: 'Keep improving.', description: 'Use each project to learn, refine an idea, and find a better way.' }
		],
		stackIndex: '04 / TOOLKIT', stackTitle: 'Tools in motion.', stackBody: 'A moving snapshot of technologies I am exploring in personal experiments. The marks identify tools, not a claim of production experience.', stackNote: 'The flow is decorative. Every logo links to its official technology website.',
		articlesIndex: '05 / NOTES', articlesTitle: 'Ideas, written clearly.', articlesLink: 'Browse all notes', articlesEmpty: 'Notes and articles will appear here as they are published.', articlesOpen: 'Open the notes page',
		contactIndex: '06 / NEXT STEP', contactEyebrow: 'HAVE AN IDEA?', contactTitle: 'Let’s make something useful.', contactCta: 'Chat on WhatsApp', whatsappPhone: '+62 812-2535-3640',
		footer: 'Made with curiosity', backTop: 'Back to top', whatsappLabel: 'Message me on WhatsApp', whatsappMessage: 'Hello, I found your portfolio and would like to talk about a project.'
		},
		articles: {
			title: 'Notes & Articles', description: 'Ideas about technology, software, and the process of building useful things.', back: 'Back to home', emptyTitle: 'A space for notes.', emptyBody: 'Published articles will appear here. Each note is written to make technology easier to understand.', allNotes: 'All notes',
			notPublished: 'This article is not available.'
		}
	},
	id: {
		nav: { about: 'Profil', work: 'Proyek', articles: 'Tulisan', stack: 'Keahlian', contact: 'Hubungi saya', lightTheme: 'Gunakan tema terang', darkTheme: 'Gunakan tema gelap' },
		home: {
		eyebrow: 'PENGEMBANG PERANGKAT LUNAK',
		heroTitle: 'Saya merancang dan membangun perangkat lunak yang berguna.',
		heroDescription: 'Saya membantu mengubah kebutuhan menjadi aplikasi yang mudah dipakai, proses kerja yang lebih ringkas, dan solusi yang dapat diandalkan.',
		primaryCta: 'Lihat proyek', secondaryCta: 'Tentang saya', scroll: 'GULIR UNTUK MELIHAT', visualCaption: 'Dirancang dengan cermat.\nDibangun untuk berguna.',
		aboutIndex: '01 / PROFIL', aboutKicker: 'Halo, saya pengembang perangkat lunak.', aboutTitle: 'Teknologi yang baik membuat pekerjaan terasa lebih mudah.',
		aboutBody: 'Saya senang memahami kebutuhan di balik sebuah masalah, lalu mencari cara yang sederhana untuk menjawabnya. Dalam setiap proyek, saya mengutamakan tujuan yang jelas, pengalaman pengguna yang nyaman, dan hasil yang bisa diandalkan.',
		workIndex: '02 / PROYEK', workTitle: 'Gagasan yang bisa diwujudkan.', workIntro: 'Beberapa rancangan awal yang mengeksplorasi cara membuat pekerjaan sehari-hari lebih tertata.',
		projects: [
			{ category: 'Operasional armada · Simulasi', title: 'TRACKFLEET', description: 'Konsep pemantauan armada yang merangkum status kendaraan, riwayat rute, dan catatan perjalanan.', cta: 'Lihat studi kasus' },
			{ category: 'Visi komputer · Simulasi', title: 'AUTOCOUNT VISION', description: 'Konsep pemantauan kamera dengan penanda deteksi kendaraan dan ringkasan hasil hitung.', cta: 'Lihat studi kasus' },
			{ category: 'Operasional terhubung · Simulasi', title: 'CHICKENHOUSE MANAGEMENT', description: 'Konsep pemantauan kandang untuk melihat kondisi udara, suhu, pakan, air, dan status kandang.', cta: 'Lihat studi kasus' }
		], concept: 'SIMULASI / DATA DEMO', showcaseNote: 'Ketiga proyek ini merupakan simulasi portofolio. Belum ada perangkat langsung, penerapan di pelanggan, atau hasil operasional terverifikasi.',
		approachIndex: '03 / PENDEKATAN', approachTitle: 'Membangun dengan tujuan yang jelas.',
		principles: [
			{ title: 'Utamakan kemudahan.', description: 'Buat fitur yang jelas dipahami dan nyaman digunakan.' },
			{ title: 'Pahami masalahnya.', description: 'Cari tahu kebutuhan pengguna sebelum menentukan solusi.' },
			{ title: 'Perhatikan kualitas.', description: 'Rancang dengan cermat dan pastikan setiap bagian bekerja semestinya.' },
			{ title: 'Terus belajar.', description: 'Tinjau hasil pekerjaan, ambil pelajaran, lalu perbaiki pendekatan berikutnya.' }
		],
		stackIndex: '04 / PERANGKAT', stackTitle: 'Teknologi yang saya gunakan.', stackBody: 'Berikut beberapa teknologi yang saya pelajari dan gunakan dalam eksperimen pribadi.', stackNote: 'Pilih logo untuk membuka situs resmi teknologi tersebut.',
		articlesIndex: '05 / TULISAN', articlesTitle: 'Catatan seputar teknologi.', articlesLink: 'Baca semua tulisan', articlesEmpty: 'Tulisan terbaru akan muncul di sini.', articlesOpen: 'Buka halaman tulisan',
		contactIndex: '06 / KONTAK', contactEyebrow: 'ADA YANG INGIN DIBANGUN?', contactTitle: 'Mari bicarakan kebutuhan Anda.', contactCta: 'Hubungi lewat WhatsApp', whatsappPhone: '+62 812-2535-3640',
		footer: 'Dibuat dengan rasa ingin tahu', backTop: 'Kembali ke atas', whatsappLabel: 'Hubungi saya lewat WhatsApp', whatsappMessage: 'Halo, saya menemukan situs Anda dan ingin membicarakan sebuah proyek.'
		},
		articles: {
			title: 'Tulisan', description: 'Catatan tentang teknologi dan proses membangun perangkat lunak yang berguna.', back: 'Kembali ke beranda', emptyTitle: 'Belum ada tulisan.', emptyBody: 'Tulisan baru akan ditampilkan di halaman ini setelah diterbitkan.', allNotes: 'Semua tulisan',
			notPublished: 'Tulisan ini belum tersedia.'
		}
	}
} as const;

export function setLanguage(value: Locale) {
	language.set(value);
	if (typeof localStorage !== 'undefined') localStorage.setItem('ruangkode-language', value);
	if (typeof document !== 'undefined') document.documentElement.lang = value;
}

export function whatsappUrl(message: string) {
	return `https://wa.me/6281225353640?text=${encodeURIComponent(message)}`;
}

export function formatDateLabel(value: string, locale: Locale) {
	const date = new Date(value);
	return new Intl.DateTimeFormat(locale === 'id' ? 'id-ID' : 'en-US', {
		day: 'numeric',
		month: 'long',
		year: 'numeric'
	}).format(date);
}
