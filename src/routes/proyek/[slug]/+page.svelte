<script lang="ts">
	import type { PageData } from './$types';
	import { language } from '../../../lib/i18n';
	let { data }: { data: PageData } = $props();
	const project = $derived(data.project);
	const isId = $derived($language === 'id');
	const title = $derived(isId ? project.idTagline : project.tagline);
	const problem = $derived(isId ? project.idProblem : project.problem);
	const solution = $derived(isId ? project.idSolution : project.solution);
	const features = $derived(isId ? project.idFeatures : project.features);
	const process = $derived(isId ? project.idProcess : project.process);
	const role = $derived(isId ? project.idRole : project.role);
	const outcome = $derived(isId ? project.idOutcome : project.outcome);
</script>

<svelte:head>
	<title>{project.name} — Ruang Kode</title>
	<meta name="description" content={title} />
	<meta property="og:title" content={`${project.name} — Ruang Kode`} />
	<meta property="og:description" content={title} />
</svelte:head>

<main class="project-detail shell">
	<a class="back-link" href="/#ruang-eksperimen">← {isId ? 'Semua proyek' : 'Back to projects'}</a>
	<header class="project-hero">
		<div class="project-hero-copy">
			<p class="section-index">{isId ? project.idCategory : project.category} · {isId ? 'STUDI KONSEP' : 'CONCEPT STUDY'}</p>
			<h1>{project.name}</h1>
			<p class="project-tagline">{title}</p>
			<div class="project-status"><span class="status-dot"></span>{isId ? 'SIMULASI' : 'SIMULATION'} · {isId ? 'DATA CONTOH' : 'DEMO DATA'}</div>
		</div>
		<a class="button button-primary" href="#project-demo">{isId ? 'Lihat demo simulasi' : 'View simulated demo'} <span>↓</span></a>
	</header>

	<section id="project-demo" class="project-demo" aria-label={isId ? `Pratinjau simulasi ${project.name}` : `${project.name} simulation preview`}>
		<div class="demo-shell">
			<aside class="demo-rail" aria-hidden="true"><span class="demo-logo">{project.name.slice(0, 1)}</span><i></i><i></i><i></i><i></i><span class="demo-avatar">RK</span></aside>
			<div class="demo-main">
				<div class="demo-topbar"><div><small>{isId ? 'RUANG OPERASIONAL' : 'OPERATIONS WORKSPACE'}</small><b>{project.name}</b></div><span class="demo-badge"><i></i> {isId ? 'DATA SIMULASI' : 'DEMO DATA'}</span></div>
				{#if project.slug === 'trackfleet'}
					<div class="fleet-demo-grid">
						<div class="demo-map-panel"><div class="panel-heading"><div><small>{isId ? 'PETA ARMADA' : 'FLEET MAP'}</small><b>{isId ? 'Area Jambi' : 'Jambi area'}</b></div><span>SIMULASI</span></div><iframe title={isId ? 'Peta OpenStreetMap area Kota Jambi' : 'OpenStreetMap map of Jambi city area'} src="https://www.openstreetmap.org/export/embed.html?bbox=103.545%2C-1.685%2C103.705%2C-1.535&amp;layer=mapnik&amp;marker=-1.6101%2C103.6131" loading="lazy"></iframe><div class="map-credit"><a href="https://www.openstreetmap.org/?mlat=-1.6101&amp;mlon=103.6131#map=12/-1.6101/103.6131" target="_blank" rel="noreferrer">OpenStreetMap · {isId ? 'Buka peta' : 'View map'} ↗</a><span>{isId ? 'Lokasi konteks studi, bukan lokasi penerapan' : 'Study context, not a deployment location'}</span></div></div>
						<div class="demo-side-panel"><div class="panel-heading"><div><small>{isId ? 'RINGKASAN ARMADA' : 'FLEET SUMMARY'}</small><b>{isId ? 'Hari ini' : 'Today'}</b></div><span>DEMO</span></div><div class="metric-cards"><div><small>{isId ? 'KENDARAAN' : 'VEHICLES'}</small><b>24</b><span>{isId ? 'dalam daftar demo' : 'in demo fleet'}</span></div><div><small>{isId ? 'BERGERAK' : 'MOVING'}</small><b>18</b><span>{isId ? 'status simulasi' : 'simulated status'}</span></div><div><small>{isId ? 'BERHENTI' : 'STOPPED'}</small><b>06</b><span>{isId ? 'status simulasi' : 'simulated status'}</span></div></div><div class="trip-list"><div class="trip-list-heading">{isId ? 'KENDARAAN TERAKHIR' : 'RECENT VEHICLES'} <span>{isId ? 'STATUS DEMO' : 'DEMO STATUS'}</span></div><div><i class="vehicle-dot moving"></i><b>JMB 01</b><span>{isId ? 'Bergerak' : 'Moving'}</span><strong>32 km/j</strong></div><div><i class="vehicle-dot idle"></i><b>JMB 04</b><span>{isId ? 'Berhenti' : 'Stopped'}</span><strong>14 mnt</strong></div><div><i class="vehicle-dot moving"></i><b>JMB 08</b><span>{isId ? 'Bergerak' : 'Moving'}</span><strong>28 km/j</strong></div></div></div>
					</div>
				{:else if project.slug === 'autocount-vision'}
					<div class="vision-demo-grid"><div class="vision-feed"><div class="panel-heading"><div><small>{isId ? 'PRATINJAU KAMERA' : 'CAMERA PREVIEW'}</small><b>{isId ? 'Simpang perkotaan' : 'Urban intersection'}</b></div><span><i></i> DEMO</span></div><div class="vision-scene"><div class="vision-sky"></div><div class="vision-buildings"></div><div class="vision-road"></div><i class="vision-car vc-one"></i><i class="vision-car vc-two"></i><i class="vision-car vc-three"></i><span class="bbox bbox-one"><b>MOBIL</b> 96%</span><span class="bbox bbox-two"><b>MOTOR</b> 91%</span><span class="bbox bbox-three"><b>MOBIL</b> 94%</span><span class="feed-timestamp">SIMULATED FEED · 00:14:32</span></div><div class="feed-caption">{isId ? 'Gambar ilustrasi antarmuka. Tidak terhubung ke kamera.' : 'Interface illustration. Not connected to a camera.'}</div></div><div class="vision-summary"><div class="panel-heading"><div><small>{isId ? 'RINGKASAN DETEKSI' : 'DETECTION SUMMARY'}</small><b>{isId ? 'Rentang demo' : 'Demo window'}</b></div><span>DEMO</span></div><div class="vision-total"><small>{isId ? 'OBJEK TERHITUNG' : 'OBJECTS COUNTED'}</small><strong>128</strong><span>{isId ? 'data simulasi' : 'simulated data'}</span></div><div class="count-row"><span><i class="count-key car-key"></i>{isId ? 'Mobil' : 'Cars'}</span><b>74</b><div><i style="width:58%"></i></div></div><div class="count-row"><span><i class="count-key motor-key"></i>{isId ? 'Sepeda motor' : 'Motorcycles'}</span><b>42</b><div><i style="width:33%"></i></div></div><div class="count-row"><span><i class="count-key truck-key"></i>{isId ? 'Kendaraan besar' : 'Heavy vehicles'}</span><b>12</b><div><i style="width:9%"></i></div></div><p class="vision-footnote">{isId ? 'Nilai dan penanda deteksi pada layar ini merupakan contoh visual.' : 'Counts and detection labels are illustrative demo values.'}</p></div></div>
				{:else if project.slug === 'chickenhouse-management'}
					<div class="chicken-demo"><div class="coop-summary"><div class="panel-heading"><div><small>{isId ? 'RINGKASAN KANDANG' : 'HOUSE OVERVIEW'}</small><b>{isId ? 'Unit kandang 04' : 'Poultry house 04'}</b></div><span class="healthy-pill"><i></i> {isId ? 'NORMAL · DEMO' : 'NORMAL · DEMO'}</span></div><div class="coop-environment"><div class="environment-card"><small>{isId ? 'SUHU' : 'TEMPERATURE'}</small><strong>28.4<span>°C</span></strong><div class="sparkline"><i></i></div><em>{isId ? 'data simulasi' : 'simulated reading'}</em></div><div class="environment-card"><small>{isId ? 'KELEMBAPAN' : 'HUMIDITY'}</small><strong>68<span>%</span></strong><div class="sparkline alt"><i></i></div><em>{isId ? 'data simulasi' : 'simulated reading'}</em></div><div class="environment-card"><small>{isId ? 'KUALITAS UDARA' : 'AIR QUALITY'}</small><strong class="quality-value">{isId ? 'Baik' : 'Good'}</strong><div class="quality-meter"><i></i></div><em>{isId ? 'indikator contoh' : 'illustrative status'}</em></div></div></div><div class="supply-panel"><div class="panel-heading"><div><small>{isId ? 'PERSIAPAN HARIAN' : 'DAILY SUPPLIES'}</small><b>{isId ? 'Pakan dan air' : 'Feed and water'}</b></div><span>DEMO</span></div><div class="supply-row"><span class="supply-icon">P</span><div><b>{isId ? 'Pakan' : 'Feed'}</b><small>{isId ? 'Persediaan ilustrasi' : 'Illustrative stock'}</small></div><strong>76%</strong><div class="supply-bar"><i style="width:76%"></i></div></div><div class="supply-row"><span class="supply-icon water-icon">A</span><div><b>{isId ? 'Air minum' : 'Drinking water'}</b><small>{isId ? 'Persediaan ilustrasi' : 'Illustrative stock'}</small></div><strong>84%</strong><div class="supply-bar"><i style="width:84%"></i></div></div><div class="sample-note"><i></i>{isId ? 'Semua nilai merupakan data demo, bukan pembacaan sensor.' : 'All values are demo data, not sensor readings.'}</div></div></div>
				{:else if project.slug === 'camera-flow'}
					<div class="camera-flow-demo"><div class="flow-workspace"><div class="panel-heading"><div><small>{isId ? 'ALUR OTOMATIS' : 'AUTOMATION FLOW'}</small><b>{isId ? 'Kejadian kamera' : 'Camera event'}</b></div><span>DEMO</span></div><div class="workflow-nodes"><div class="workflow-node"><span>01</span><b>{isId ? 'Kamera' : 'Camera'}</b><small>{isId ? 'Kirim gambar' : 'Send image'}</small></div><i>→</i><div class="workflow-node"><span>02</span><b>{isId ? 'Simpan' : 'Store'}</b><small>{isId ? 'Catat kejadian' : 'Save event'}</small></div><i>→</i><div class="workflow-node"><span>03</span><b>{isId ? 'Notifikasi' : 'Notify'}</b><small>Telegram · WhatsApp</small></div></div><div class="workflow-note"><i></i>{isId ? 'Alur contoh — tidak mengirim pesan sungguhan' : 'Sample flow — no real messages are sent'}</div></div><div class="notification-log"><div class="panel-heading"><div><small>{isId ? 'RIWAYAT KEJADIAN' : 'EVENT LOG'}</small><b>{isId ? 'Contoh pemberitahuan' : 'Sample notifications'}</b></div><span>SIMULASI</span></div><div class="camera-event"><span class="event-thumb">CAM</span><div><b>{isId ? 'Gerakan terdeteksi' : 'Motion detected'}</b><small>CAM-02 · 10:42:18</small></div><i>TERSIMPAN</i></div><div class="notification-status"><span class="telegram-mark">TG</span><div><b>Telegram</b><small>{isId ? 'Siap dikirim · demo' : 'Ready to send · demo'}</small></div><span class="status-queued">DEMO</span></div><div class="notification-status"><span class="whatsapp-mark">WA</span><div><b>WhatsApp</b><small>{isId ? 'Siap dikirim · demo' : 'Ready to send · demo'}</small></div><span class="status-queued">DEMO</span></div></div></div>
				{:else}
					<div class="notaris-demo"><div class="archive-summary"><div class="panel-heading"><div><small>{isId ? 'ARSIP KANTOR' : 'OFFICE ARCHIVE'}</small><b>{isId ? 'Daftar berkas' : 'Document register'}</b></div><span>DATA DEMO</span></div><div class="archive-toolbar"><span>⌕ &nbsp; {isId ? 'Cari nama atau nomor arsip' : 'Search name or archive number'}</span><b>+ {isId ? 'Catat berkas' : 'Add record'}</b></div><div class="archive-data-table"><div class="archive-data-row archive-data-head"><span>{isId ? 'NOMOR ARSIP' : 'REFERENCE'}</span><span>{isId ? 'JENIS BERKAS' : 'DOCUMENT TYPE'}</span><span>{isId ? 'TANGGAL' : 'DATE'}</span><span>{isId ? 'STATUS' : 'STATUS'}</span></div><div class="archive-data-row"><b>ARS-0241</b><span>{isId ? 'Akta' : 'Deed'}</span><span>12 Mar 2025</span><i>{isId ? 'Tersimpan' : 'Filed'}</i></div><div class="archive-data-row"><b>ARS-0240</b><span>{isId ? 'Surat kuasa' : 'Power of attorney'}</span><span>11 Mar 2025</span><i class="review-status">{isId ? 'Ditinjau' : 'In review'}</i></div><div class="archive-data-row"><b>ARS-0239</b><span>{isId ? 'Perjanjian' : 'Agreement'}</span><span>10 Mar 2025</span><i>{isId ? 'Tersimpan' : 'Filed'}</i></div></div><div class="archive-disclaimer">{isId ? 'Nama dan nomor di atas hanya data contoh.' : 'Names and reference numbers are sample data.'}</div></div><div class="archive-side"><div class="panel-heading"><div><small>{isId ? 'RINGKASAN' : 'OVERVIEW'}</small><b>{isId ? 'Status arsip' : 'Archive status'}</b></div><span>DEMO</span></div><div class="archive-stat"><small>{isId ? 'BERKAS TERCATAT' : 'SAMPLE RECORDS'}</small><b>248</b></div><div class="archive-stat"><small>{isId ? 'PERLU DITINJAU' : 'NEEDS REVIEW'}</small><b>06</b></div><div class="archive-history"><small>{isId ? 'AKTIVITAS TERAKHIR' : 'LATEST ACTIVITY'}</small><p>{isId ? 'ARS-0241 ditambahkan ke daftar' : 'ARS-0241 added to the register'}</p><span>{isId ? 'Hari ini · 10.42' : 'Today · 10:42'}</span></div></div></div>
				{/if}
			</div>
		</div>
	</section>
	<p class="demo-disclaimer"><span>i</span>{isId ? 'Angka di layar ini hanya contoh. Demo belum terhubung ke perangkat atau layanan operasional.' : 'Values shown here are samples. This demo is not connected to devices or live services.'}</p>

	<section class="project-overview">
		<div><p class="section-index">01 / {isId ? 'RINGKASAN' : 'PROJECT OVERVIEW'}</p><h2>{isId ? 'Tentang proyek' : 'Overview'}</h2></div>
		<div class="overview-copy"><p>{title}</p><div class="overview-meta"><div><small>{isId ? 'PERAN' : 'ROLE'}</small><b>{role}</b></div><div><small>{isId ? 'STATUS' : 'STATUS'}</small><b>{isId ? 'Konsep · simulasi' : 'Concept · simulation'}</b></div></div></div>
	</section>

	<section class="case-grid">
		<article class="case-block"><p class="section-index">02 / {isId ? 'MASALAH' : 'PROBLEM'}</p><h2>{isId ? 'Masalahnya.' : 'The challenge.'}</h2><p>{problem}</p></article>
		<article class="case-block"><p class="section-index">03 / {isId ? 'SOLUSI' : 'SOLUTION'}</p><h2>{isId ? 'Rancangan solusi.' : 'The approach.'}</h2><p>{solution}</p></article>
	</section>

	<section class="case-features"><div><p class="section-index">04 / {isId ? 'FITUR' : 'KEY FEATURES'}</p><h2>{isId ? 'Yang bisa dilakukan.' : 'Interface focus.'}</h2></div><ul>{#each features as feature}<li><span>↗</span>{feature}</li>{/each}</ul></section>

	<section class="tech-stack-section"><div><p class="section-index">05 / {isId ? 'TEKNOLOGI' : 'TECHNOLOGY STACK'}</p><h2>{isId ? 'Teknologi yang dipakai.' : 'Tools behind the concept.'}</h2><p>{isId ? 'Ini teknologi yang dipakai untuk membuat demo.' : 'These tools describe the portfolio prototype, not a live operational integration.'}</p></div><div class="tech-stack-list">{#each project.stack as technology, i}<div><span>0{i + 1}</span><b>{technology}</b><i>↗</i></div>{/each}</div></section>

	<section class="architecture-section"><div><p class="section-index">06 / {isId ? 'ALUR DATA' : 'CONCEPT ARCHITECTURE'}</p><h2>{isId ? 'Rancangan alur kerja.' : 'Proposed data flow.'}</h2><p>{isId ? 'Ini gambaran alur yang direncanakan. Belum ada layanan yang tersambung.' : 'This diagram describes a proposed flow, not a live integration.'}</p></div><div class="architecture-flow"><div><small>01</small><b>{project.slug === 'trackfleet' ? (isId ? 'Perangkat kendaraan' : 'Vehicle device') : project.slug === 'autocount-vision' ? (isId ? 'Sumber kamera' : 'Camera source') : project.slug === 'camera-flow' ? (isId ? 'Kamera' : 'Camera') : project.slug === 'notaris-arsip' ? (isId ? 'Berkas' : 'Documents') : (isId ? 'Sensor kandang' : 'House sensors')}</b><span>{isId ? 'SUMBER DATA' : 'DATA SOURCE'}</span></div><i>→</i><div><small>02</small><b>{isId ? 'Layanan data' : 'Data service'}</b><span>{isId ? 'PEMROSESAN' : 'PROCESSING'}</span></div><i>→</i><div><small>03</small><b>{isId ? 'Dasbor operasional' : 'Operations dashboard'}</b><span>{isId ? 'TAMPILAN DEMO' : 'DEMO INTERFACE'}</span></div></div></section>

	<section class="case-features process-section"><div><p class="section-index">07 / {isId ? 'CARA KERJA' : 'PROCESS'}</p><h2>{isId ? 'Langkah perancangan.' : 'Design process.'}</h2></div><ol>{#each process as step, i}<li><span>0{i + 1}</span>{step}</li>{/each}</ol></section>

	<section class="project-outcome"><p class="section-index">08 / {isId ? 'STATUS PROYEK' : 'PROJECT STATUS'}</p><h2>{isId ? 'Status pengerjaan.' : 'Implementation status.'}</h2><p>{outcome}</p></section>
	<div class="project-bottom"><a href="/#ruang-eksperimen">← {isId ? 'Lihat proyek lain' : 'Back to all projects'}</a><a href="/#kontak">{isId ? 'Diskusikan proyek serupa' : 'Discuss a similar project'} ↗</a></div>
</main>
