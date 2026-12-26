<script lang="ts">
	import type { PageData } from './$types';
	import { copy, formatDateLabel, language, whatsappUrl } from '../lib/i18n';
	import { technologyBands } from '../lib/technologies';
	let { data }: { data: PageData } = $props();
	const t = $derived(copy[$language].home);

	type Experiment = {
		slug: string;
		className: string;
	};

	const experiments: Experiment[] = [
		{ slug: 'trackfleet', className: 'trackfleet-art' },
		{ slug: 'autocount-vision', className: 'autocount-art' },
		{ slug: 'chickenhouse-management', className: 'chickenhouse-art' },
		{ slug: 'camera-flow', className: 'camera-flow-art' },
		{ slug: 'notaris-arsip', className: 'notaris-art' }
	];
	let selectedProject = $state('all');
	const visibleExperiments = $derived(selectedProject === 'all' ? experiments : experiments.filter((item) => item.slug === selectedProject));

</script>

<svelte:head>
	<title>{$language === 'id' ? 'Ruang Kode — Software Engineer' : 'Ruang Kode — Software Engineer'}</title>
	<meta name="description" content={$language === 'id' ? 'Portofolio pengembang perangkat lunak dengan proyek dan rancangan untuk membantu pekerjaan operasional.' : 'Software engineer portfolio with projects and concepts for practical operations.'} />
	<meta property="og:title" content="Ruang Kode — Software Engineer" />
	<meta property="og:description" content={$language === 'id' ? 'Software praktis untuk membantu menyelesaikan masalah sehari-hari.' : 'Practical software that helps solve everyday problems.'} />
</svelte:head>

<main id="home">
	<section class="hero shell">
		<div class="hero-copy">
			<div class="eyebrow"><span class="status-dot"></span> {t.eyebrow}</div>
			<h1>{t.heroTitle}</h1>
			<p class="hero-description">{t.heroDescription}</p>
			<div class="hero-actions">
				<a class="button button-primary" href="#ruang-eksperimen">{t.primaryCta} <span>↘</span></a>
				<a class="text-link" href="#tentang">{t.secondaryCta} <span>↓</span></a>
			</div>
		</div>
		<div class="hero-visual" aria-label={$language === 'id' ? 'Ilustrasi proses kerja dan perangkat lunak' : 'Illustration of a workflow and software'} role="img">
			<div class="visual-grid"></div>
			<div class="orbit orbit-one"></div><div class="orbit orbit-two"></div>
			<div class="core"><span>{$language === 'id' ? 'alur' : 'flow'}</span><b>→</b><span>{$language === 'id' ? 'alat' : 'tool'}</span></div>
			<div class="float-card card-code"><span class="card-dot"></span> {$language === 'id' ? 'catat → proses → kabari' : 'record → process → notify'}</div>
			<div class="float-card card-stack"><span>✳</span> {$language === 'id' ? 'demo proyek' : 'project demos'}</div>
			<div class="visual-index">FIG. 01 <span>{$language === 'id' ? 'ALUR → APLIKASI' : 'FLOW → SOFTWARE'}</span></div>
			<div class="visual-caption">{t.visualCaption}</div>
		</div>
		<div class="hero-bottom"><span>{t.scroll}</span><span class="scroll-line"></span><span>01 — 06</span></div>
	</section>

	<section class="intro-band" id="tentang">
		<div class="shell intro-inner">
			<p class="section-index">{t.aboutIndex}</p>
			<div class="intro-content">
				<p class="intro-kicker">{t.aboutKicker}</p>
				<h2>{t.aboutTitle}</h2>
				<div class="intro-lower">
					<p>{t.aboutBody}</p>
					<a class="round-link" href="#ruang-eksperimen" aria-label={t.primaryCta}>↘</a>
				</div>
			</div>
		</div>
	</section>

	<section class="experiments-section shell" id="ruang-eksperimen">
		<div class="section-heading">
			<div><p class="section-index">{t.workIndex}</p><h2>{t.workTitle}<span class="accent-word">.</span></h2></div>
			<p class="section-aside">{t.workIntro}</p>
		</div>
		<div class="project-filter" role="group" aria-label={$language === 'id' ? 'Filter proyek' : 'Filter projects'}>
			<button class:active={selectedProject === 'all'} type="button" onclick={() => (selectedProject = 'all')}>{$language === 'id' ? 'Semua proyek' : 'All projects'}</button>
			{#each experiments as item}
				{@const project = t.projects[experiments.indexOf(item)]}
				<button class:active={selectedProject === item.slug} type="button" onclick={() => (selectedProject = item.slug)}>{project.title}</button>
			{/each}
		</div>
		<div class="experiment-grid">
			{#each visibleExperiments as item, i}
				{@const project = t.projects[experiments.indexOf(item)]}
				<article class="experiment-card">
					<a class="experiment-link" href={`/proyek/${item.slug}/`} aria-label={`${project.cta}: ${project.title}`}>
						<div class="experiment-art {item.className}">
							<div class="art-topline"><span>0{i + 1} / {$language === 'id' ? 'SIMULASI' : 'SIMULATION'}</span><span class="art-arrow">↗</span></div>
							{#if item.slug === 'trackfleet'}
								<div class="mock-dashboard fleet-preview"><div class="mock-toolbar"><span class="mock-brand"><i></i> TRACKFLEET</span><span>{$language === 'id' ? 'DATA CONTOH' : 'DEMO DATA'}</span></div><div class="mock-dash-body"><div class="mock-sidebar"><i></i><i></i><i></i></div><div class="mock-map"><span class="map-river"></span><i class="vehicle-pin pin-one">●</i><i class="vehicle-pin pin-two">●</i><i class="vehicle-pin pin-three">●</i><b>JAMBI</b><small>{$language === 'id' ? 'SUNGAI BATANGHARI' : 'BATANGHARI RIVER'}</small></div><div class="mock-statline"><span>ARMADA <b>24</b></span><span>BERGERAK <b>18</b></span><span>BERHENTI <b>06</b></span></div></div></div>
							{:else if item.slug === 'autocount-vision'}
								<div class="mock-dashboard vision-preview"><div class="mock-toolbar"><span class="mock-brand"><i></i> AUTOCOUNT VISION</span><span>{$language === 'id' ? 'KAMERA DEMO' : 'DEMO FEED'}</span></div><div class="camera-scene"><div class="camera-road"></div><i class="car-shape car-a"></i><i class="car-shape car-b"></i><span class="detect-box detect-a">{$language === 'id' ? 'MOBIL' : 'CAR'} · 0.96</span><span class="detect-box detect-b">{$language === 'id' ? 'MOTOR' : 'MOTORCYCLE'} · 0.91</span><span class="camera-label">{$language === 'id' ? 'TAMPILAN KAMERA SIMULASI' : 'SIMULATED CAMERA VIEW'}</span></div><div class="vision-count"><span>KENDARAAN TERHITUNG</span><b>128</b><small>{$language === 'id' ? 'data contoh' : 'demo data'}</small></div></div>
							{:else if item.slug === 'chickenhouse-management'}
								<div class="mock-dashboard chicken-preview"><div class="mock-toolbar"><span class="mock-brand"><i></i> CHICKENHOUSE</span><span>{$language === 'id' ? 'DATA CONTOH' : 'DEMO DATA'}</span></div><div class="coop-header"><div><small>KANDANG</small><b>Unit 04 <i>Normal</i></b></div><div class="coop-temp"><strong>28.4°</strong><small>SUHU</small></div></div><div class="coop-metrics"><div><small>KELEMBAPAN</small><b>68%</b><span class="mini-bar"><i style="width:68%"></i></span></div><div><small>KUALITAS UDARA</small><b>Baik</b><span class="mini-bar"><i style="width:74%"></i></span></div><div><small>PAKAN</small><b>76%</b><span class="mini-bar"><i style="width:76%"></i></span></div></div><div class="coop-footer"><i></i> DATA CONTOH · PEMBARUAN DEMO</div></div>
							{:else if item.slug === 'camera-flow'}
								<div class="mock-dashboard flow-preview"><div class="mock-toolbar"><span class="mock-brand"><i></i> CAMERA FLOW</span><span>{$language === 'id' ? 'ALUR DEMO' : 'DEMO WORKFLOW'}</span></div><div class="flow-preview-title"><small>ALUR NOTIFIKASI</small><b>Kejadian kamera</b></div><div class="flow-preview-steps"><div><i>01</i><b>Kamera</b><small>terima kejadian</small></div><span>→</span><div><i>02</i><b>Simpan</b><small>catat data</small></div><span>→</span><div><i>03</i><b>Kirim</b><small>beri kabar</small></div></div><div class="flow-channels"><span class="telegram-mark">TG</span><b>Telegram</b><span class="whatsapp-mark">WA</span><b>WhatsApp</b><small>SIMULASI</small></div></div>
							{:else}
								<div class="mock-dashboard notaris-preview"><div class="mock-toolbar"><span class="mock-brand"><i></i> NOTARIS ARSIP</span><span>DATA CONTOH</span></div><div class="archive-head"><div><small>DAFTAR ARSIP</small><b>Pencatatan berkas</b></div><span>+ Catat berkas</span></div><div class="archive-search">⌕ &nbsp; Cari nama atau nomor arsip</div><div class="archive-table"><div class="archive-row archive-label"><span>NOMOR</span><span>JENIS BERKAS</span><span>STATUS</span></div><div class="archive-row"><b>ARS-0241</b><span>Akta</span><i>Tersimpan</i></div><div class="archive-row"><b>ARS-0240</b><span>Surat kuasa</span><i>Ditinjau</i></div></div></div>
							{/if}
							<span class="concept-stamp">{t.concept}</span>
						</div>
						<div class="experiment-meta"><div><p class="experiment-category">{project.category}</p><h3>{project.title}</h3></div><span class="experiment-number">0{experiments.indexOf(item) + 1}</span></div>
						<p class="experiment-description">{project.description}</p>
						<span class="experiment-cta">{project.cta} <b>→</b></span>
					</a>
				</article>
			{/each}
		</div>
		<div class="showcase-note"><span class="note-mark">✳</span><p>{t.showcaseNote}</p></div>
	</section>

	<section class="approach-section shell">
		<div class="approach-heading"><p class="section-index">{t.approachIndex}</p><h2>{t.approachTitle}</h2></div>
		<div class="principle-list">
			{#each t.principles as principle, i}
				<article class="principle-row"><span>0{i + 1}</span><div><h3>{principle.title}</h3><p>{principle.description}</p></div></article>
			{/each}
		</div>
	</section>

	<section class="stack-section" id="teknologi">
		<div class="shell stack-inner">
			<div class="stack-intro"><p class="section-index">{t.stackIndex}</p><h2>{t.stackTitle}</h2><p>{t.stackBody}</p><p class="stack-footnote">{t.stackNote}</p></div>
			<div class="technology-flow" aria-label={t.stackTitle}>
				<svg class="flow-lines" viewBox="0 0 1000 370" preserveAspectRatio="none" aria-hidden="true">
					<path d="M-20 78 C 110 15, 210 145, 340 78 S 570 18, 700 78 S 890 145, 1020 78" />
					<path d="M-20 185 C 110 122, 210 252, 340 185 S 570 125, 700 185 S 890 252, 1020 185" />
					<path d="M-20 292 C 110 229, 210 359, 340 292 S 570 232, 700 292 S 890 359, 1020 292" />
				</svg>
				{#each technologyBands as band, bandIndex}
					<div class="technology-lane lane-{bandIndex + 1}" aria-label={`Technology group ${bandIndex + 1}`}>
						<div class="technology-track" style={`--flow-duration: ${34 + bandIndex * 5}s; --flow-delay: ${-bandIndex * 7}s`}>
							{#each [0, 1] as duplicate}
								<div class="technology-group" aria-hidden={duplicate === 1}>
									{#each band as technology}
										<a class="technology-pill" href={technology.icon?.source ?? 'https://elysiajs.com/'} target="_blank" rel="noreferrer" tabindex={duplicate === 1 ? -1 : 0} aria-label={technology.name}>
											<span class="technology-logo" aria-hidden="true">
												{#if technology.icon}
													<svg viewBox="0 0 24 24" focusable="false"><path d={technology.icon.path} /></svg>
												{:else if technology.imageUrl}
													<img src={technology.imageUrl} alt="" loading="lazy" decoding="async" />
												{/if}
											</span>
											<span>{technology.name}</span>
										</a>
									{/each}
								</div>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<section class="articles-section shell" id="artikel">
		<div class="section-heading">
			<div><p class="section-index">{t.articlesIndex}</p><h2>{t.articlesTitle}<span class="accent-word">.</span></h2></div>
			<a class="text-link" href="/artikel/">{t.articlesLink} <span>↗</span></a>
		</div>
		{#if data.articles.length}
			<div class="article-grid">
				{#each data.articles as article}
					<a class="article-card" href="/artikel/{article.slug}/">
						{#if article.cover}<img class="article-card-cover" src={article.cover} alt={article.coverAlt || article.title} loading="lazy" decoding="async" />{/if}
						<div class="article-card-top"><span class="article-card-meta"><span class="article-language">{article.language.toUpperCase()}</span>{#if article.category}<span>{article.category}</span>{/if}</span><span>↗</span></div>
						<h3 lang={article.language}>{article.title}</h3>
						<p lang={article.language}>{article.excerpt}</p>
						<div class="article-date">{formatDateLabel(article.date, $language)}{#if article.tags.length}<span class="article-card-tags">{article.tags.slice(0, 2).join(' · ')}</span>{/if}</div>
					</a>
				{/each}
			</div>
		{:else}
			<div class="article-empty"><span>✳</span><p>{t.articlesEmpty}</p><a href="/artikel/">{t.articlesOpen} <b>↗</b></a></div>
		{/if}
	</section>

	<section class="contact-section shell" id="kontak">
		<p class="section-index">{t.contactIndex}</p>
		<div class="contact-content"><p>{t.contactEyebrow}</p><h2>{t.contactTitle}</h2><a class="button button-primary" href={whatsappUrl(t.whatsappMessage)} target="_blank" rel="noreferrer" aria-label={t.whatsappLabel}>{t.contactCta} <span>↗</span></a><p class="contact-phone">{t.whatsappPhone}</p></div>
		<div class="contact-decoration">K<span>.</span></div>
	</section>
</main>
