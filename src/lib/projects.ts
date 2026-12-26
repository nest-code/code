export type ProjectSlug = 'trackfleet' | 'autocount-vision' | 'chickenhouse-management';

export const projectSlugs: ProjectSlug[] = ['trackfleet', 'autocount-vision', 'chickenhouse-management'];

export const projects = {
	trackfleet: {
		slug: 'trackfleet',
		name: 'TRACKFLEET',
		category: 'Fleet operations',
		idCategory: 'Operasional armada',
		tagline: 'Vehicle tracking for clearer day-to-day operations.',
		idTagline: 'Pemantauan armada untuk operasional harian yang lebih terarah.',
		status: 'SIMULATION',
		role: 'Product design and full-stack prototype',
		idRole: 'Perancangan produk dan purwarupa full-stack',
		stack: ['SvelteKit', 'TypeScript', 'Cloudflare Workers', 'Map interface'],
		features: ['Vehicle status and last known position', 'Route history and trip summary', 'Fleet overview with clear status indicators', 'Jambi area map for geographic context'],
		idFeatures: ['Status kendaraan dan posisi terakhir', 'Riwayat rute dan ringkasan perjalanan', 'Ringkasan armada dengan indikator status', 'Peta area Jambi sebagai konteks geografis'],
		problem: 'When vehicle updates sit in separate channels, operators have to piece together where a vehicle is and what happened during a trip.',
		idProblem: 'Saat kabar kendaraan tersebar di berbagai kanal, operator perlu merangkai sendiri informasi posisi dan perjalanan armada.',
		solution: 'Bring vehicle status, trip history, and a geographic overview into one operational screen. The current portfolio display uses clearly labelled sample data.',
		idSolution: 'Satukan status kendaraan, riwayat perjalanan, dan gambaran lokasi dalam satu layar operasional. Tampilan portofolio ini menggunakan data contoh yang diberi label simulasi.',
		process: ['Map the operator’s daily questions', 'Organize the overview around status and exceptions', 'Prototype the route and trip summary views', 'Review clarity on desktop and mobile'],
		idProcess: ['Petakan informasi yang dibutuhkan operator setiap hari', 'Susun ringkasan berdasarkan status dan kondisi yang perlu ditindaklanjuti', 'Buat purwarupa tampilan rute dan ringkasan perjalanan', 'Tinjau keterbacaan pada desktop dan ponsel'],
		outcome: 'Portfolio concept and interface simulation. No live vehicle devices, customer deployment, or measured operational outcomes are connected.',
		idOutcome: 'Konsep portofolio dan simulasi antarmuka. Belum terhubung ke perangkat kendaraan, operasional pelanggan, maupun hasil pengukuran lapangan.',
		map: true
	},
	'autocount-vision': {
		slug: 'autocount-vision',
		name: 'AUTOCOUNT VISION',
		category: 'Computer vision',
		idCategory: 'Visi komputer',
		tagline: 'A camera review workspace for counting road traffic.',
		idTagline: 'Ruang pemantauan kamera untuk menghitung lalu lintas.',
		status: 'SIMULATION',
		role: 'Product design and interface prototype',
		idRole: 'Perancangan produk dan purwarupa antarmuka',
		stack: ['SvelteKit', 'TypeScript', 'Canvas overlays', 'Computer vision concept'],
		features: ['Detection overlay with object classes', 'Vehicle counts by class', 'Camera health and review status', 'Time-window summary for operators'],
		idFeatures: ['Penanda deteksi dan kategori objek', 'Hitungan kendaraan berdasarkan jenis', 'Status kamera dan peninjauan', 'Ringkasan jumlah pada rentang waktu tertentu'],
		problem: 'Reviewing long camera footage manually makes it difficult to get a quick, consistent count of passing vehicles.',
		idProblem: 'Mengamati rekaman kamera yang panjang secara manual menyulitkan petugas memperoleh hitungan kendaraan dengan cepat dan konsisten.',
		solution: 'Present a camera view, detection labels, and a count summary together so an operator can review a simulated detection session at a glance.',
		idSolution: 'Tampilkan rekaman kamera, label deteksi, dan ringkasan hitungan dalam satu layar agar sesi deteksi simulasi mudah ditinjau.',
		process: ['Define the review information operators need', 'Design a legible detection overlay', 'Pair the camera frame with a count summary', 'Keep sample detections visibly marked as demo data'],
		idProcess: ['Tentukan informasi yang dibutuhkan saat meninjau kamera', 'Rancang penanda deteksi yang mudah dibaca', 'Satukan tampilan kamera dengan ringkasan hitungan', 'Beri penanda DEMO yang jelas pada data contoh'],
		outcome: 'Interface simulation only. No trained model, camera feed, or verified detection accuracy is included.',
		idOutcome: 'Hanya simulasi antarmuka. Belum menyertakan model terlatih, siaran kamera, atau akurasi deteksi yang sudah diuji.',
		map: false
	},
	'chickenhouse-management': {
		slug: 'chickenhouse-management',
		name: 'CHICKENHOUSE MANAGEMENT',
		category: 'Connected operations',
		idCategory: 'Operasional terhubung',
		tagline: 'A single view of the conditions inside a poultry house.',
		idTagline: 'Satu tampilan untuk memantau kondisi kandang ayam.',
		status: 'SIMULATION',
		role: 'Product design and interface prototype',
		idRole: 'Perancangan produk dan purwarupa antarmuka',
		stack: ['SvelteKit', 'TypeScript', 'IoT dashboard concept', 'Responsive interface'],
		features: ['Temperature and humidity readings', 'Air quality indicator', 'Feed and drinking water overview', 'House status and alert summary'],
		idFeatures: ['Pembacaan suhu dan kelembapan', 'Indikator kualitas udara', 'Ringkasan pakan dan air minum', 'Status kandang dan rangkuman peringatan'],
		problem: 'Important environment and supply readings can be hard to compare when they are checked across separate devices or records.',
		idProblem: 'Data lingkungan dan persediaan sulit dibandingkan jika petugas harus memeriksanya lewat perangkat atau catatan yang terpisah.',
		solution: 'Group key environment readings and daily supply indicators in a clear monitoring view. Values shown here are illustrative demo readings.',
		idSolution: 'Kelompokkan data lingkungan dan indikator persediaan harian dalam tampilan pemantauan yang jelas. Nilai yang ditampilkan merupakan data ilustrasi.',
		process: ['Identify the readings to review each day', 'Group environment and supply information', 'Use clear units, ranges, and status labels', 'Mark every illustrative value as demo data'],
		idProcess: ['Tentukan data yang perlu ditinjau setiap hari', 'Kelompokkan informasi lingkungan dan persediaan', 'Gunakan satuan, rentang, dan status yang jelas', 'Tandai setiap nilai ilustrasi sebagai data demo'],
		outcome: 'Interface simulation only. No sensors, farm records, or live monitoring service are connected.',
		idOutcome: 'Hanya simulasi antarmuka. Belum terhubung ke sensor, catatan peternakan, maupun layanan pemantauan langsung.',
		map: false
	}
} as const;

export type Project = (typeof projects)[ProjectSlug];

export function getProject(slug: string): Project | undefined {
	return projects[slug as ProjectSlug];
}
