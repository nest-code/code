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
			{ category: 'Fleet operations · Simulation', title: 'TRACKFLEET', description: 'A fleet dashboard concept for vehicle status, route history, and trip summaries.', cta: 'View project' },
			{ category: 'Computer vision · Simulation', title: 'AUTOCOUNT VISION', description: 'A camera review concept with vehicle labels and a count by vehicle type.', cta: 'View project' },
			{ category: 'Connected operations · Simulation', title: 'CHICKENHOUSE MANAGEMENT', description: 'A poultry monitoring concept for house conditions, feed, water, and daily status.', cta: 'View project' },
			{ category: 'Camera automation · Simulation', title: 'CAMERA FLOW', description: 'A workflow concept that records camera events and sends notifications to Telegram or WhatsApp.', cta: 'View project' },
			{ category: 'Document records · Simulation', title: 'NOTARIS ARSIP', description: 'A searchable archive register concept for recording and finding notarial office files.', cta: 'View project' }
		], concept: 'SIMULATION / DEMO DATA', showcaseNote: 'All five screens are portfolio demos. They are not connected to live devices, messaging services, or real office records.',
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
		heroTitle: 'Saya membuat aplikasi yang membantu pekerjaan sehari-hari.',
		heroDescription: 'Saya mencari tahu kebutuhan penggunanya, merancang alurnya, lalu membangun aplikasi yang mudah dipakai.',
		primaryCta: 'Lihat proyek', secondaryCta: 'Tentang saya', scroll: 'LIHAT PROYEK', visualCaption: 'Pahami prosesnya.\nBaru buat alatnya.',
		aboutIndex: '01 / PROFIL', aboutKicker: 'Halo, saya pengembang perangkat lunak.', aboutTitle: 'Perangkat lunak seharusnya membantu pekerjaan.',
		aboutBody: 'Saya suka merapikan proses yang terasa berbelit atau masih dikerjakan berulang kali. Biasanya saya mulai dengan memahami cara kerjanya, lalu mencari bagian yang bisa dibuat lebih sederhana.',
		workIndex: '02 / PROYEK', workTitle: 'Proyek dan eksperimen.', workIntro: 'Beberapa rancangan untuk kebutuhan operasional yang berbeda.',
		projects: [
			{ category: 'Operasional armada · Simulasi', title: 'TRACKFLEET', description: 'Konsep dasbor untuk melihat status kendaraan, riwayat rute, dan ringkasan perjalanan.', cta: 'Lihat proyek' },
			{ category: 'Visi komputer · Simulasi', title: 'AUTOCOUNT VISION', description: 'Konsep pemantauan kamera dengan penanda kendaraan dan hitungan menurut jenisnya.', cta: 'Lihat proyek' },
			{ category: 'Operasional terhubung · Simulasi', title: 'CHICKENHOUSE MANAGEMENT', description: 'Konsep pemantauan kondisi kandang, persediaan pakan, air, dan status harian.', cta: 'Lihat proyek' },
			{ category: 'Otomatisasi kamera · Simulasi', title: 'CAMERA FLOW', description: 'Alur untuk mencatat kejadian kamera dan mengirim kabar lewat Telegram atau WhatsApp.', cta: 'Lihat proyek' },
			{ category: 'Pencatatan dokumen · Simulasi', title: 'NOTARIS ARSIP', description: 'Konsep daftar arsip digital untuk mencatat dan mencari berkas kantor notaris.', cta: 'Lihat proyek' }
		], concept: 'SIMULASI / DATA DEMO', showcaseNote: 'Kelima tampilan ini masih berupa demo portofolio. Belum terhubung ke perangkat, layanan pesan, atau arsip kantor sungguhan.',
		approachIndex: '03 / CARA KERJA', approachTitle: 'Mulai dari kebutuhan yang jelas.',
		principles: [
			{ title: 'Pahami alurnya.', description: 'Lihat dulu bagaimana pekerjaan dilakukan sekarang.' },
			{ title: 'Kurangi langkah yang tidak perlu.', description: 'Buat alur yang singkat dan mudah diikuti.' },
			{ title: 'Uji bagian penting.', description: 'Pastikan fungsi utama berjalan dan informasinya mudah ditemukan.' },
			{ title: 'Perbaiki setelah dipakai.', description: 'Masukan pengguna membantu menentukan apa yang perlu dibenahi.' }
		],
		stackIndex: '04 / TEKNOLOGI', stackTitle: 'Teknologi yang saya pelajari.', stackBody: 'Beberapa alat yang saya pakai saat membuat proyek dan mencoba gagasan baru.', stackNote: 'Logo mengarah ke situs resmi masing-masing teknologi.',
		articlesIndex: '05 / TULISAN', articlesTitle: 'Tulisan dan catatan.', articlesLink: 'Lihat semua tulisan', articlesEmpty: 'Belum ada tulisan yang diterbitkan.', articlesOpen: 'Buka halaman tulisan',
		contactIndex: '06 / KONTAK', contactEyebrow: 'ADA PEKERJAAN YANG INGIN DIRAPIKAN?', contactTitle: 'Ceritakan kebutuhan Anda.', contactCta: 'Chat lewat WhatsApp', whatsappPhone: '+62 812-2535-3640',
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
