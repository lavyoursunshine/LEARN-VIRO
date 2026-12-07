window.TIERS = [
  { key: 'pemula', label: 'Pemula', points: 100, badgeClass: 'tier-pemula', focus: 'Identifikasi Agen & Gejala Dasar' },
  { key: 'menengah', label: 'Menengah', points: 150, badgeClass: 'tier-menengah', focus: 'Patogenesis, Sampel & Uji Lab' },
  { key: 'mahir', label: 'Mahir', points: 200, badgeClass: 'tier-mahir', focus: 'Diagnosis Banding & Interpretasi Uji' },
  { key: 'master', label: 'Master', points: 250, badgeClass: 'tier-master', focus: 'Kontrol, Biosafety, DIVA & One Health' }
];

window.STAGES = [
  {
    id: 1,
    shortTitle: 'Herpesviridae / IBR',
    title: 'Kasus 1: Wabah "Red Nose" & Gangguan Reproduksi Sapi Perah',
    species: 'Sapi Perah & Pejantan',
    summaryDesc: 'Bovine Herpesvirus 1 (BHV-1), subtipe REA, latensi trigeminal, IPMA/PCR, dan strategi DIVA.',
    dossier: {
      caseName: 'Berkas #01 — Peternakan Sapi Perah Dataran Tinggi',
      field: 'Dalam 3 hari pasca kedatangan sapi impor baru tanpa karantina memadai, hampir 100% sapi dalam satu kandang mengalami demam, anoreksia, dan penurunan produksi susu drastis. Pada kelompok dara yang dikawinkan melalui Inseminasi Buatan (IB), muncul kasus vulvovaginitis pustular dan beberapa abortus.',
      clinical: 'Hidung tampak hiperemik ("red nose"), leleran hidung mukopurulen, hipersalivasi, dan konjungtivitis. Beberapa sapi jantan menunjukkan lesi pustular pada preputium (balanopostitis). Mortalitas rendah (<10%), tetapi morbiditas sangat tinggi.',
      lab: 'Swab hidung dan swab genital dikirim dingin pada suhu 4°C. Sampel semen pejantan diencerkan 10x dengan FBS sebelum inokulasi pada lini sel MDBK. Pada kultur sel tampak CPE berupa gerombolan sel seperti buah anggur (grape-like cluster) dan badan inklusi intranuklear.'
    },
    takeaways: [
      'BHV-1 (Varicellovirus, Alphaherpesvirinae) adalah virus dsDNA beramplop yang bereplikasi di nukleus dan menimbulkan latensi di ganglia saraf (trigeminal/sakral).',
      'Subtipe REA: 1.1 (respirasi), 1.2a (genital IPV/IPB & abortus), 1.2b (genital/respirasi, jarang abortus); BoHV-1.3/BHV-5 kini dipisah sebagai penyebab ensefalitis.',
      'Semen harus diencerkan 10x dengan FBS karena bersifat sitotoksik pada kultur sel; IPMA positif menunjukkan sitoplasma berwarna cokelat.',
      'Strategi DIVA memakai marker vaccine delesi gen gE: sapi vaksinasi tidak membentuk antibodi anti-gE, sedangkan sapi terinfeksi alami membentuk antibodi anti-gE (sensitivitas ELISA gE ~70%, terdeteksi tertunda hingga 42 hari). Pejantan tidak boleh divaksin karena risiko infeksi laten.'
    ],
    questions: [
      {
        tier: 'pemula',
        stepFocus: 'Langkah 1 (Pemula): Identifikasi Agen & Karakteristik Dasar',
        prompt: 'Berdasarkan laporan klinis "red nose", CPE grape-like cluster pada sel MDBK, dan temuan badan inklusi intranuklear, agen penyebab serta sifat replikasi yang tepat adalah...',
        options: [
          'Bovine Herpesvirus 1 (BHV-1), virus dsDNA beramplop (subfamili Alphaherpesvirinae) yang bereplikasi di dalam nukleus sel inang',
          'Bovine Viral Diarrhea Virus (BVDV), virus ssRNA beramplop (famili Flaviviridae) yang bereplikasi di sitoplasma',
          'Lumpy Skin Disease Virus (LSDV), virus dsDNA (famili Poxviridae) yang bereplikasi di sitoplasma membentuk viral factories',
          'Vesicular Stomatitis Virus (VSV), virus −ssRNA berbentuk peluru yang bereplikasi di sitoplasma'
        ],
        correct: 0,
        explanation: 'IBR ("red nose", dikenal sejak 1955 sebagai infectious necrotic rhinotracheitis) disebabkan oleh Bovine Herpesvirus 1 (BHV-1), genus Varicellovirus, subfamili Alphaherpesvirinae, famili Herpesviridae. Sebagai virus dsDNA ikosahedral beramplop, BHV-1 bereplikasi di nukleus sehingga menghasilkan badan inklusi intranuklear dan CPE khas grape-like cluster pada sel MDBK dalam 1–3 hari.',
        keyFact: 'Glikoprotein permukaan utama BHV-1: gB & gC (berikatan dengan reseptor heparan sulfat), gD (inisiasi infeksi & respons imun), dan gE (berhubungan dengan ikatan IgG).'
      },
      {
        tier: 'menengah',
        stepFocus: 'Langkah 2 (Menengah): Patogenesis, Latensi & Preparasi Sampel',
        prompt: 'Mengapa sampel semen pejantan yang dicurigai mengandung BHV-1 harus diencerkan 10x dengan Fetal Bovine Serum (FBS) sebelum diuji di kultur sel, dan di mana virus bertahan dalam fase laten setelah infeksi nasal?',
        options: [
          'Karena semen bersifat sitotoksik terhadap kultur sel; virus laten bertahan sebagai DNA virus di ganglion trigeminal melalui transpor aksonal neuronal',
          'Agar virus berubah menjadi non-sitopatik di sel MDBK; virus laten bertahan di limfosit T dan sumsum tulang',
          'Untuk menetralisir antibodi IgM dalam semen; virus laten bertahan di kelenjar saliva dan endotel kulit',
          'Agar PCR dapat melewati tahap denaturasi 94–95°C; virus laten terintegrasi permanen di epitel mukosa trakea'
        ],
        correct: 0,
        explanation: 'Pada penularan via nasal, BHV-1 bereplikasi di mukosa respirasi atas, tonsil, dan konjungtiva lalu menyebar lewat transpor aksonal neuronal ke ganglion trigeminal untuk menetap laten (diatur oleh Latency Related/LR gene yang menghambat siklus litik dan menginduksi status antiapoptotik). Pada preparasi sampel, swab dibawa pada suhu 4°C, sedangkan semen harus diencerkan 10x dengan FBS karena semen bersifat sitotoksik langsung bagi sel kultur.',
        keyFact: 'Reaktivasi virus laten dipicu oleh stres atau parturisi; pada uji PCR gen gB (primer Fuch et al., 1999), siklus terdiri dari denaturasi 94–95°C, annealing 50–65°C, dan ekstensi 72°C (20–40 siklus).'
      },
      {
        tier: 'mahir',
        stepFocus: 'Langkah 3 (Mahir): Subtipe Genetik (REA) & Konfirmasi IPMA',
        prompt: 'Hasil analisis enzim restriksi (REA) mengidentifikasi subtipe BHV-1.2a, sementara hasil uji IPMA (Immunoperoxidase Monolayer Assay) pada sel MDBK menunjukkan sitoplasma berwarna cokelat. Bagaimana interpretasi lengkap Detektif terhadap temuan ini?',
        options: [
          'Positif infeksi BHV-1 (sitoplasma cokelat pada IPMA); subtipe 1.2a berkaitan erat dengan gangguan genital (IPV/IPB) dan abortus, berbeda dengan subtipe 1.1 yang dominan respirasi',
          'Negatif infeksi BHV-1 karena hasil IPMA positif seharusnya berwarna transparan, sedangkan subtipe 1.2a adalah BoHV-5 penyebab ensefalitis murni',
          'Positif kontaminasi bakteri sekunder; subtipe 1.2a hanya ditemukan pada kasus respirasi tanpa pernah menyebabkan IPV atau abortus',
          'Hasil IPMA meragukan sehingga wajib diganti pewarnaan Congo Red untuk melihat plak intranuklear subtipe 1.2b'
        ],
        correct: 0,
        explanation: 'Pada IPMA, sel MDBK konfluen yang diinfeksi virus direaksikan dengan antibodi monoklonal anti-BHV-1 + protein G-HRP + substrat: hasil positif ditandai sitoplasma berwarna cokelat, sedangkan negatif tampak transparan. Berdasarkan REA: subtipe 1.1 dominan menyebabkan masalah pernapasan; subtipe 1.2a menyebabkan IPV, IPB, dan abortus; subtipe 1.2b terutama genital/respirasi dan jarang abortus; sedangkan subtipe 3 (BHV-5) terkait gangguan neurologis dan kini dipisahkan sebagai virus tersendiri.',
        keyFact: 'Pada uji serologi (ELISA/VN), infeksi aktif ditunjukkan oleh serokonversi dari negatif ke positif atau kenaikan titer antibodi ≥4 kali lipat.'
      },
      {
        tier: 'master',
        stepFocus: 'Langkah 4 (Master): Strategi DIVA, Kebijakan Vaksin & Karantina',
        prompt: 'Pemerintah menerapkan program pengendalian IBR dengan strategi DIVA (marker vaccine delesi gen gE). Namun, pada suatu peternakan, 10 ekor sapi yang baru divaksin dan terpapar virus lapangan menunjukkan hasil ELISA gE negatif pada hari ke-14 pasca paparan, dan pengelola ingin memvaksinasi pejantan unggul. Keputusan Master yang paling tepat adalah...',
        options: [
          'Melarang vaksinasi pada pejantan karena risiko menyamarkan infeksi laten; mengulang ELISA gE karena antibodi anti-gE dapat tertunda hingga 42 hari dan sensitivitasnya hanya ~70%',
          'Tetap memvaksinasi pejantan dengan vaksin live attenuated agar semen bebas virus dan langsung menyatakan seluruh ternak bebas infeksi berdasarkan ELISA hari ke-14',
          'Mengganti marker vaccine dengan vaksin inaktif konvensional agar DIVA dapat membedakan sapi terinfeksi dan sapi tervaksinasi dengan akurasi 100%',
          'Menyingkat masa karantina sapi impor menjadi 3 hari selama tidak ada leleran hidung meskipun hasil serologi belum keluar'
        ],
        correct: 0,
        explanation: 'Dalam strategi DIVA, marker vaccine menghapus gen gE sehingga sapi yang hanya divaksinasi tidak memiliki antibodi anti-gE, sementara hewan terinfeksi alami membentuk antibodi anti-gE (tanda infeksi laten dan potensi ekskresi virus). Namun, keterbatasan ELISA gen gE adalah sensitivitas spesifik ~70%, respons imun terhadap gE lemah, dan antibodi baru terdeteksi tertunda hingga 42 hari. Selain itu, sapi jantan tidak boleh divaksin (karena dapat menutupi status laten dan risiko penularan via semen), sapi impor dikarantina 2 minggu dan hanya masuk bila seronegatif.',
        keyFact: 'Vaksin inaktif maupun live attenuated konvensional TIDAK dapat dibedakan dari infeksi alami pada uji serologi standar; hanya marker vaccine (delesi gE) yang mendukung strategi DIVA.'
      }
    ]
  },
  {
    id: 2,
    shortTitle: 'BVDV - Mucosal Disease',
    title: 'Kasus 2: Pedet Ataksia Kongenital & Diare Berdarah Fatal',
    species: 'Sapi Bunting & Pedet',
    summaryDesc: 'Pestivirus (CP vs NCP), infeksi persisten (PI), hipoplasia serebelar, 4 kuadran ELISA Ag/Ab & Mucosal Disease.',
    dossier: {
      caseName: 'Berkas #02 — Peternakan Pembibitan Sapi Potong',
      field: 'Sebuah peternakan melaporkan kejadian berantai: beberapa bulan lalu sejumlah induk mengalami demam ringan dan batuk (morbiditas tinggi, kematian rendah). Kini lahir pedet yang lemah dan tidak mampu berdiri tegak (tremor/ataksia). Satu ekor pedet berumur 8 bulan yang tampak kurus mendadak mengalami diare encer berdarah profus, dehidrasi berat, dan mati dalam 6 hari.',
      clinical: 'Pedet baru lahir menunjukkan kelainan saraf pusat berupa ketidakmampuan berdiri (indikasi hipoplasia serebelar). Sementara pedet umur 8 bulan mengalami demam tinggi, anoreksia, lesi erosif pada mukosa mulut, dan diare berdarah yang sangat fatal.',
      lab: 'Hasil uji ELISA pada beberapa sapi tanpa gejala menunjukkan Antigen (+++) namun Antibodi (-). Isolasi dari kasus fatal berumur 8 bulan pada sel turbinata sapi menemukan dua biotipe sekaligus: satu menyebabkan vakuolisasi/kematian sel dalam 4 hari dan satu lagi tidak menimbulkan CPE.'
    },
    takeaways: [
      'BVDV (Pestivirus, Flaviviridae) adalah virus ssRNA beramplop (40–50 nm) yang bereplikasi di sitoplasma dengan reseptor sel CD46 dan heparan sulfat.',
      'Biotipe Non-Cytopathic (NCP) tidak merusak sel kultur (contoh: NY1, Draper, 650 Ind) dan menjadi penyebab Infeksi Persisten (PI) bila menginfeksi fetus di awal kebuntingan (<4 bulan / <100–120 hari). Biotipe Cytopathic (CP) memiliki insersi mirip ubiquitin yang mengaktifkan protease hingga menimbulkan CPE.',
      'Mucosal Disease (MD) terjadi jika sapi yang sudah terinfeksi persisten (PI) oleh strain NCP sebelum lahir mengalami superinfeksi dengan strain CP setelah lahir → diare profus berdarah, mortalitas sangat tinggi (mati 5–7 hari).',
      'Profil serologi hewan PI sangat khas: Antibodi (-), Antigen (+++). Pengendalian utama adalah identifikasi dan eliminasi hewan PI serta penggunaan semen bebas BVDV.'
    ],
    questions: [
      {
        tier: 'pemula',
        stepFocus: 'Langkah 1 (Pemula): Identifikasi Agen, Reseptor & Kelainan Fetus',
        prompt: 'Agen penyebab wabah ini adalah Bovine Viral Diarrhea Virus (BVDV). Manakah pasangan sifat virus dan dampak infeksi fetus pada umur kebuntingan 100–150 hari yang paling tepat?',
        options: [
          'ssRNA, genus Pestivirus (Flaviviridae), reseptor CD46 & heparan sulfat; infeksi pada 100–150 hari kebuntingan menyebabkan kelainan bawaan seperti hipoplasia serebelar dan cacat mata/SSP',
          'dsDNA, genus Varicellovirus (Herpesviridae), reseptor gB & gC; infeksi pada 100–150 hari menyebabkan nodul kulit nekrotik (sit-fast)',
          '−ssRNA bersegmen, genus Bandavirus; infeksi 100–150 hari menyebabkan ikterus berat dan trombositopenia pada induk tanpa kelainan janin',
          'dsRNA 10 segmen, genus Orbivirus; hanya menginfeksi pedet berumur >1 tahun setelah antibodi maternal hilang'
        ],
        correct: 0,
        explanation: 'BVDV termasuk genus Pestivirus, famili Flaviviridae (berkerabat dengan Classical Swine Fever pada babi dan Border Disease Virus pada domba). Virus ssRNA beramplop berdiameter 40–50 nm ini bereplikasi di sitoplasma dan menggunakan reseptor CD46 serta heparan sulfat. Infeksi transplasental pada umur kebuntingan <100 hari berisiko kematian fetus, mumifikasi, dan aborsi, sedangkan pada 100–150 hari kebuntingan (saat organogenesis SSP dan mata) menyebabkan kelainan bawaan seperti hipoplasia serebelar sehingga pedet gagal berdiri.',
        keyFact: 'Secara fisik BVDV stabil pada suhu <10°C (bertahan 26 hari di tanah dan 14 hari di air) serta rusak oleh eter, kloroform, iodofor, fenol, dan klorheksidin.'
      },
      {
        tier: 'menengah',
        stepFocus: 'Langkah 2 (Menengah): Patogenesis PI & Mucosal Disease (CP vs NCP)',
        prompt: 'Mengapa pada pedet umur 8 bulan yang mati mendadak akibat Mucosal Disease (diare berdarah fatal) dapat diisolasi dua biotipe virus sekaligus (CP dan NCP)?',
        options: [
          'Pedet tersebut mengalami Infeksi Persisten (PI) oleh biotipe NCP sejak masa fetus (imunotoleran), lalu mengalami superinfeksi oleh biotipe CP setelah lahir yang memicu Mucosal Disease fatal',
          'Induknya divaksin menggunakan vaksin BVDV CP saat bunting 7 bulan sehingga terjadi rekombinasi dengan virus herpes di sel limfosit B',
          'Biotipe CP selalu menyebabkan infeksi persisten seumur hidup pada embrio, kemudian berubah menjadi NCP saat pedet mengalami stres penyapihan',
          'Karena BVDV berpredileksi utama pada eritrosit dan megakariosit sehingga hanya biotipe CP yang mampu menembus plasenta'
        ],
        correct: 0,
        explanation: 'Infeksi Persisten (PI) terjadi ketika fetus terinfeksi di awal kebuntingan oleh biotipe Non-Cytopathic (NCP): induk membentuk kekebalan, tetapi fetus menjadi imunotoleran sehingga terus-menerus mengekskresikan virus (bila induk PI, ~90% pedet juga PI; bila induk non-PI terinfeksi saat bunting, ~10% pedet PI). Mucosal Disease berkembang bila hewan PI-NCP mengalami superinfeksi dengan biotipe Cytopathic (CP) yang mengandung insersi menyerupai ubiquitin (mengaktifkan protease → vakuolisasi dan kematian sel), menyebabkan diare profus berdarah dan kematian dalam 5–7 hari.',
        keyFact: 'Predileksi utama BVDV adalah limfosit T sehingga memicu imunosupresi dan memudahkan infeksi sekunder seperti PI-3, Rotavirus, Pasteurella haemolytica, dan Haemophilus.'
      },
      {
        tier: 'mahir',
        stepFocus: 'Langkah 3 (Mahir): Interpretasi ELISA 4 Kuadran, IPMA & Diagnosis Banding',
        prompt: 'Seekor sapi dewasa tanpa gejala klinis memiliki hasil uji ELISA: Antibodi (-) dan Antigen (+++). Sementara pada investigasi lab lain, dilakukan IPMA pada sel turbinata sapi dan RT-PCR gen UTR 5\'. Interpretasi yang akurat adalah...',
        options: [
          'Sapi tersebut adalah hewan Infeksi Persisten (PI) yang menjadi sumber penularan utama; ELISA antigen melapisi mikroplate dengan mAb spesifik gp80, dan RT-PCR UTR 5\' dapat membedakan genotipe BVDV-1 dan BVDV-2',
          'Sapi tersebut baru saja divaksinasi dengan hasil proteksi optimal; antibodi (-) karena seluruh antibodi berikatan dengan komplemen',
          'Sapi tersebut berada pada fase penyembuhan infeksi akut minggu ke-3 karena pada minggu ke-2–3 antibodi seharusnya masih negatif',
          'Sapi tersebut bebas BVDV dan kemungkinan besar menderita Salmonellosis karena IPMA (+) pada sel turbinata selalu berwarna transparan'
        ],
        correct: 0,
        explanation: 'Dalam tabel interpretasi serologis BVDV: Infeksi Persisten (PI) menunjukkan Antibodi (-) dan Antigen (+++) karena sapi imunotoleran terhadap virus yang terus bereplikasi! Bandingkan dengan: Tidak terinfeksi tidak divaksin [Ab (-), Ag (-)]; Tidak terinfeksi divaksin [Ab (+), Ag (-)]; Infeksi akut [Ab (+++ pada 2–3 minggu pascainfeksi), Ag (++)]. Antigen ELISA menggunakan mikroplate yang dicoating mAb spesifik gp80, IPMA memakai sel turbinata sapi ((+) sitoplasma cokelat), dan analisis 5\' UTR membedakan genotipe BVDV-1 dan BVDV-2.',
        keyFact: 'Diagnosis banding BVDV-MD meliputi penyakit dengan lesi mukosa mulut/hidung (PMK, Rinderpest, MCF, Vesicular Stomatitis) serta penyebab abortus/diare (Brucella abortus, Salmonellosis).'
      },
      {
        tier: 'master',
        stepFocus: 'Langkah 4 (Master): Program Eradikasi & Pengendalian Berbasis PI',
        prompt: 'Untuk memutus rantai penularan BVDV di suatu peternakan pembibitan secara tuntas, paket intervensi manakah yang paling tepat menurut prinsip pengendalian BVDV?',
        options: [
          'Mengidentifikasi dan mengeliminasi seluruh hewan Infeksi Persisten (PI), menjamin semen IB bebas BVDV, memantau sapi baru masuk, membatasi lalu lintas ternak, dan menjadwalkan vaksinasi setelah antibodi maternal turun (umur 5–6 bulan)',
          'Memvaksinasi pedet segera pada usia 1 minggu agar menimpa antibodi maternal dan mempertahankan sapi PI di kandang sebagai "vaksin alami"',
          'Hanya melakukan uji antibodi tunggal pada seluruh kawanan lalu memusnahkan sapi yang antibodinya positif karena dianggap sebagai hewan PI',
          'Menaburkan desinfektan eter sekali ke padang penggembalaan untuk mengeliminasi BVDV yang hanya bertahan 1 hari di lingkungan'
        ],
        correct: 0,
        explanation: 'Hewan PI adalah "pabrik virus" berjalan yang mengekskresikan virus seumur hidup via leleran hidung, liur, tinja, air susu, urin, dan semen. Karena hewan PI memiliki Antibodi (-), skrining hanya dengan uji antibodi akan melewatkan hewan PI! Oleh sebab itu, langkah kunci pengendalian adalah: deteksi antigen/RT-PCR untuk identifikasi & eliminasi hewan PI, pemakaian semen bebas BVDV untuk IB, kontrol lalu lintas ternak, pemantauan sapi baru, serta vaksinasi saat antibodi maternal sudah turun (usia 5–6 bulan).',
        keyFact: 'Jika hanya menguji antibodi tanpa uji antigen/PCR, hewan PI yang Ab (-)/Ag (+++) justru lolos dan terus menularkan virus ke induk bunting!'
      }
    ]
  },
  {
    id: 3,
    shortTitle: 'Vector-Borne & Arbovirus',
    title: 'Kasus 3: Misteri Ensefalitis Kuda, Abortus Babi & Demam Berdarah Caplak',
    species: 'Kuda, Babi, Sapi & Unggas',
    summaryDesc: 'Transmisi mekanis vs biologis, EIP, amplifying vs dead-end host (JE, WNV), satu-satunya arbovirus DNA (ASF), dan PRNT.',
    dossier: {
      caseName: 'Berkas #03 — Investigasi Gabungan Lahan Basah & Peternakan Terpadu',
      field: 'Setelah curah hujan ekstrem dan suhu hangat berkepanjangan, peternakan babi di dekat sawah mengalami gelombang abortus, janin mumi, dan orkitis pada pejantan. Dua minggu kemudian, beberapa kuda di sekitar peternakan mengalami demam dan ensefalitis fatal, disertai laporan kematian burung gagak (Corvidae) di area lain.',
      clinical: 'Babi betina mengalami abortus & lahir mati (stillbirth); babi jantan mengalami orkitis. Pada kuda tampak ataksia, kelemahan, fasikulasi otot, hingga recumbency/ensefalitis. Sementara di wilayah peternakan sapi, ditemukan lalat pengisap darah dan kasus nodul kulit serta caplak Hyalomma pada ternak tanpa gejala yang memicu demam berdarah pada tukang jagal.',
      lab: 'Hasil PCR darah EDTA pada kuda yang mengalami ensefalitis ternyata NEGATIF, meskipun hasil pemeriksaan jaringan otak postmortem dan IgM-capture ELISA serum positif. Uji ELISA Flavivirus juga menunjukkan reaksi silang antarspesies.'
    },
    takeaways: [
      'Transmisi mekanis (lalat pengisap darah: LSD, EIA, Surra; bertahan menit–jam, tanpa replikasi) vs Biologis (Arbovirus: bereplikasi di vektor, butuh Extrinsic Incubation Period 7–14 hari, infektif seumur hidup).',
      'Satu-satunya arbovirus DNA adalah African Swine Fever Virus (Asfarviridae, dsDNA, vektor caplak lunak Ornithodoros).',
      'JEV: vektor Culex tritaeniorhynchus, reservoir burung kuntul/cangak, amplifier BABI, dead-end KUDA & MANUSIA. WNV: amplifier burung pengicau (kematian di Corvidae/raptors), dead-end KUDA & MANUSIA.',
      'Pada dead-end hosts (kuda/manusia pada JE/WNV), viremia rendah sehingga PCR darah bisa negatif palsu—gunakan IgM-capture ELISA atau RT-PCR/IHC otak. Reaksi silang ELISA Flavivirus wajib dikonfirmasi dengan PRNT (Plaque Reduction Neutralization Test).'
    ],
    questions: [
      {
        tier: 'pemula',
        stepFocus: 'Langkah 1 (Pemula): Transmisi Mekanis vs Biologis & Klasifikasi Arbovirus',
        prompt: 'Dari berbagai penyakit tular vektor dalam berkas investigasi, manakah pernyataan yang benar mengenai perbedaan transmisi dan klasifikasi arbovirus?',
        options: [
          'LSD dan Surra ditularkan secara mekanis oleh lalat pengisap darah tanpa replikasi di vektor, sedangkan arbovirus sejati bereplikasi di vektor (butuh EIP 7–14 hari) dan satu-satunya arbovirus dsDNA adalah African Swine Fever Virus (Asfarviridae)',
          'Japanese Encephalitis dan West Nile Virus ditularkan secara mekanis oleh lalat kandang hanya dalam hitungan menit tanpa perlu EIP',
          'Semua arbovirus memiliki genom RNA untai tunggal negatif dan seluruhnya ditularkan secara transovarial oleh agas Culicoides',
          'Vektor biologis hanya dapat menularkan virus sekali seumur hidup sebelum patogen terbilas dari alat mulutnya'
        ],
        correct: 0,
        explanation: 'Transmisi mekanis (contoh: LSD, EIA, Surra oleh lalat pengisap darah) tidak melibatkan replikasi di tubuh vektor dan hanya bertahan menit hingga jam. Sebaliknya, arbovirus (arthropod-borne virus) bereplikasi di tubuh vektor melewati midgut infection barrier, midgut escape barrier, hingga kelenjar saliva selama Extrinsic Incubation Period (EIP) 7–14 hari (memendek pada suhu hangat yang sesuai). Hampir semua arbovirus adalah virus RNA, kecuali African Swine Fever Virus (Asfarviridae, dsDNA) sebagai satu-satunya arbovirus DNA!',
        keyFact: 'Pemeliharaan vertikal di vektor terbagi dua: transovarial (induk ke telur, misal RVF pada Aedes & CCHF pada Hyalomma) dan transstadial (antarstadium larva-nimfa-dewasa pada caplak).'
      },
      {
        tier: 'menengah',
        stepFocus: 'Langkah 2 (Menengah): Peran Inang (Reservoir, Amplifier, Dead-End Host)',
        prompt: 'Mengapa keberadaan peternakan babi di dekat lahan sawah sangat memicu risiko ensefalitis JEV pada kuda dan manusia, sementara kuda itu sendiri tidak menjadi sumber infeksi bagi nyamuk Culex tritaeniorhynchus?',
        options: [
          'Babi berperan sebagai amplifying host dengan viremia tinggi yang menginfeksi nyamuk, sedangkan kuda & manusia adalah dead-end hosts dengan viremia terlalu rendah untuk menginfeksi nyamuk',
          'Kuda berperan sebagai reservoir utama bersama burung kuntul, tetapi virus JEV bermutasi menjadi non-infektif saat keluar dari kuda',
          'Nyamuk Culex hanya mengisap darah kuda dan tidak pernah mengisap darah babi atau burung air',
          'Karena babi menularkan JEV melalui kontak feses langsung ke manusia tanpa melibatkan vektor nyamuk'
        ],
        correct: 0,
        explanation: 'Pada siklus enzootik Japanese Encephalitis (Orthoflavivirus, Flaviviridae), burung sawah (kuntul dan cangak) adalah reservoir alami, nyamuk Culex tritaeniorhynchus adalah vektor, dan BABI berperan sebagai amplifying host di sekitar permukiman (menghasilkan viremia tinggi; gejala pada babi berupa abortus/mumifikasi pada induk dan orkitis pada pejantan). Kuda dan manusia adalah dead-end hosts: dapat mengalami ensefalitis fatal, tetapi viremia terlalu rendah untuk menularkan kembali ke nyamuk.',
        keyFact: 'Pengendalian klasik JEV meliputi proteksi atau relokasi amplifying host (babi) jauh dari permukiman dan kandang kuda untuk memutus spillover.'
      },
      {
        tier: 'mahir',
        stepFocus: 'Langkah 3 (Mahir): Pemilihan Sampel, Jebakan Viremia & Konfirmasi PRNT',
        prompt: 'Mengapa hasil RT-PCR darah EDTA pada kuda penderita ensefalitis JEV/WNV sering negatif, dan uji apa yang harus dipilih untuk menyingkirkan reaksi silang antar-Flavivirus pada hasil ELISA?',
        options: [
          'Karena pada dead-end hosts viremia sangat rendah/singkat sehingga PCR darah bisa negatif palsu—gunakan IgM-capture ELISA (antemortem) atau RT-PCR/IHC otak (postmortem); konfirmasi reaksi silang ELISA Flavivirus dengan Plaque Reduction Neutralization Test (PRNT)',
          'Karena JEV adalah virus dsDNA yang hancur oleh antikoagulan EDTA; konfirmasi reaksi silang ELISA cukup menggunakan pewarnaan Gram',
          'Karena darah EDTA hanya cocok untuk uji serologi pasangan serum 2–3 minggu; reaksi silang dikonfirmasi dengan mengulang uji ELISA yang sama',
          'Karena kuda tidak menghasilkan IgM terhadap Flavivirus sehingga hanya sampel feses yang dapat diuji dengan TEM'
        ],
        correct: 0,
        explanation: 'Tabel diagnostik arbovirus menekankan beberapa jebakan penting: (1) darah EDTA untuk RT-PCR/isolasi hanya efektif pada fase viremik (seperti BT, AHS, EHD, BEF, RVF), sedangkan pada dead-end hosts (kuda/manusia pada JE/WNV) viremia rendah sehingga PCR darah dapat negatif! (2) Gunakan IgM-capture ELISA pada serum untuk diagnosis WNV/EEE pada kuda atau RT-PCR/IHC jaringan otak & medula spinalis pada kasus fatal; (3) Karena Flavivirus sering mengalami reaksi silang pada ELISA, hasil positif harus dikonfirmasi dengan PRNT.',
        keyFact: 'Untuk penyakit reproduksi kongenital seperti Akabane, Schmallenberg, dan BTV, sampel pilihan adalah serum pre-kolostral dan otak fetus.'
      },
      {
        tier: 'master',
        stepFocus: 'Langkah 4 (Master): Biosafety TBDs (CCHF) & Strategi Surveilans One Health',
        prompt: 'Di wilayah lain berkas ini, caplak Hyalomma terdeteksi pada ternak yang tampak sehat, namun pekerja rumah potong mengalami demam berdarah berat (CFR 10–40%). Bagaimana penilaian risiko biosafety dan strategi surveilans terpadu (One Health) yang tepat?',
        options: [
          'Waspadai Crimean-Congo Hemorrhagic Fever (CCHF, Nairoviridae) yang asimtomatik pada ternak tetapi mematikan pada manusia saat pemotongan/memecah caplak—sampel CCHF & RVF wajib ditangani di fasilitas biosafety tinggi, disertai surveilans vektor terpadu (perangkap CDC, flagging caplak, ayam sentinel) dan pengendalian akarisida/IPM',
          'Karena ternak tidak menunjukkan gejala klinis, tidak diperlukan APD saat pemotongan dan sampel cukup dibuka di meja lab biasa',
          'CCHF identik dengan Lumpy Skin Disease sehingga vaksinasi ternak dengan strain Neethling otomatis menghentikan penularan caplak ke pekerja RPH',
          'Pengendalian terbaik adalah membasmi seluruh burung gagak dan melarang pemeriksaan nyamuk/caplak lapangan agar tidak menimbulkan kepanikan'
        ],
        correct: 0,
        explanation: 'Crimean-Congo Hemorrhagic Fever (CCHF, famili Nairoviridae, −ssRNA 3 segmen, vektor caplak Hyalomma) menginfeksi ternak dan burung unta secara tanpa gejala, tetapi menyebabkan demam hemoragik berat pada manusia (CFR 10–40%) dengan risiko tinggi saat penyembelihan, memencet caplak, atau perawatan di RS. Oleh karena itu, sampel CCHF dan RVF memerlukan fasilitas biosafety tinggi. Kontrol VBD berbasis One Health menggabungkan pengendalian vektor (larvasida, mengandangkan ternak saat senja/fajar, repelen/akarisida IPM), vaksinasi bila tersedia (JE, WNV, AHS, RVF, LSD), surveilans (pooled trapped vectors, ayam sentinel, flagging caplak, dipper larva, perangkap cahaya CDC), dan pembatasan perdagangan/pergerakan ternak.',
        keyFact: 'Di kawasan Asia-Indonesia, kasus VBD penting meliputi ASF (Sumut 2019), AHS (Thailand 2020), LSD (Riau 2022 & Bali Jan 2026), serta wabah JE di peternakan babi Australia (2022).'
      }
    ]
  },
  {
    id: 4,
    shortTitle: 'Vesicular Stomatitis (VSV)',
    title: 'Kasus 4: Wabah Lesi Vesikular Lintas Spesies (Kuda, Sapi & Babi)',
    species: 'Kuda, Sapi, Babi & Manusia',
    summaryDesc: 'Rhabdoviridae berbentuk peluru, 5 protein (N-P-M-G-L), DDx wajib vs PMK/SVD/VES, transport sampel & pola CPE 3 lini sel.',
    dossier: {
      caseName: 'Berkas #04 — Peternakan Campuran Awal Musim Kemarau',
      field: 'Pada akhir musim hujan menuju awal kemarau, kepadatan lalat pasir (Lutzomyia) dan lalat hitam (Simulium) meningkat tajam. Sejumlah kuda dewasa, sapi laktasi, dan babi mengalami hipersalivasi dan pincang mendadak, sedangkan pedet dan anak kuda <1 tahun relatif tidak terdampak. Dua petugas kandang mengalami demam mirip influenza tanpa vesikel.',
      clinical: 'Terlihat vesikel yang mudah pecah menjadi erosi/ulkus pada lidah, gusi, mukosa mulut, moncong babi, pita koroner kaki, dan puting susu (menyebabkan nyeri perah & mastitis sekunder). Sebagian besar hewan mulai pulih dalam ±2 minggu.',
      lab: 'Epitel penutup vesikel utuh dan cairan vesikel dikirim dalam media transport TBTB dengan ice pack (estimasi tiba 24 jam). Di laboratorium rujukan, isolat diinokulasi pada tiga lini sel: Vero, BHK-21, dan IB-RS-2.'
    },
    takeaways: [
      'VSV (genus Vesiculovirus, famili Rhabdoviridae) berbentuk peluru (±180×65 nm), beramplop, genom −ssRNA (~11.161 nt) dengan urutan gen 3\'–N–P–M–G–L–5\'.',
      'Menyerang kuda, sapi, dan babi (terutama dewasa; usia <1 tahun jarang). Bersifat zoonotik dengan gejala mirip influenza pada manusia (umumnya TANPA vesikel).',
      'Secara klinis pada sapi dan babi TIDAK dapat dibedakan secara andal dari Foot-and-Mouth Disease (FMD/PMK)! Namun, FMD tidak menyerang kuda.',
      'Pola CPE membedakan virus vesikular: VSV tumbuh pada Vero, BHK-21, DAN IB-RS-2; FMDV pada BHK-21 & IB-RS-2; SVDV hanya pada IB-RS-2. Sampel dikirim dengan ice pack bila ≤48 jam, atau beku (dry ice) bila >48 jam.'
    ],
    questions: [
      {
        tier: 'pemula',
        stepFocus: 'Langkah 1 (Pemula): Morfologi, Urutan Genom & Fungsi Protein Utama',
        prompt: 'Bagaimana karakteristik morfologi serta fungsi protein pada Vesicular Stomatitis Virus (VSV)?',
        options: [
          'Virion berbentuk peluru beramplop, genom −ssRNA (3\'–N–P–M–G–L–5\'); protein G membentuk spike untuk perlekatan/fusi dan protein L bersama N–P membentuk kompleks RdRp',
          'Virion berbentuk bata (brick-shaped), genom dsDNA; protein G berfungsi membentuk badan inklusi intranuklear di sel epitel',
          'Virion ikosahedral tanpa amplop, genom +ssRNA; langsung diterjemahkan oleh ribosom inang tanpa bantuan RdRp virus',
          'Virion sferis bersegmen 3, genom dsRNA; protein M bertanggung jawab sebagai enzim reverse transcriptase'
        ],
        correct: 0,
        explanation: 'VSV (famili Rhabdoviridae, genus Vesiculovirus; serotipe utama New Jersey/VSNJV dan Indiana/VSIV serta Cocal & Alagoas) memiliki virion khas berbentuk peluru (±180 × 65 nm) dengan amplop dan genom −ssRNA (~11.161 nukleotida) tersusun 3\'–N–P–M–G–L–5\'. Lima proteinnya: N (Nucleoprotein membungkus RNA), P (Phosphoprotein kofaktor polimerase), M (Matrix perakitan & budding), G (Glycoprotein spike pengenalan sel & fusi), dan L (Large protein / RdRp). Karena −ssRNA, RNA tidak langsung diterjemahkan ribosom inang.',
        keyFact: 'RdRp pada VSV memiliki fidelitas relatif rendah sehingga menghasilkan variasi genetik/quasispecies; puncak replikasi terjadi sekitar 24–48 jam pascainokulasi.'
      },
      {
        tier: 'menengah',
        stepFocus: 'Langkah 2 (Menengah): Vektor, Epidemiologi & Penanganan Sampel',
        prompt: 'Mengapa kasus VSV di daerah beriklim sedang berhenti setelah embun beku pertama (first frost), dan bagaimana prosedur pengiriman sampel lesi vesikular yang sesuai standar?',
        options: [
          'Berhenti saat first frost karena aktivitas vektor serangga (seperti Lutzomyia sand flies, Simulium black flies, Culicoides sonorensis) terhenti; sampel cairan/epitel vesikel dikirim dalam media TBTB/MEM/buffer fosfat dengan ice pack bila ≤48 jam atau dry ice bila >48 jam',
          'Berhenti karena virus membeku permanen di tanah; sampel wajib dimasukkan ke formalin 10% sebelum dikirim ke lab untuk isolasi virus hidup',
          'Berhenti karena hewan berumur >1 tahun mendadak kebal saat musim dingin; sampel hanya boleh diambil dari darah EDTA karena viremia VSV selalu sangat tinggi',
          'Berhenti karena VSV berubah menjadi bentuk laten di ganglion trigeminal; sampel dikirim pada suhu ruang tanpa media transport'
        ],
        correct: 0,
        explanation: 'Epidemiologi VSV sangat berkaitan dengan ekologi serangga vektor (di tropis meningkat akhir musim hujan/awal kemarau; di daerah beriklim sedang muncul musim panas dan berhenti setelah frost pertama). Lutzomyia sand flies memiliki bukti laboratorium terkuat (replikasi, transmisi gigitan, transovarial), selain Simulium black flies dan Culicoides sonorensis. Sampel pilihan adalah cairan vesikel, epitel penutup vesikel utuh/flap epitel, atau swab lesi baru (alternatif cairan probang pada ruminansia jika vesikel tidak ada) dalam media TBTB/MEM/phosphate buffer: pakai ice pack jika tiba ≤48 jam, dan bekukan dengan dry ice jika >48 jam.',
        keyFact: 'Pada ternak terinfeksi VSV, viremia infeksius sering rendah atau tidak terdeteksi—sumber virus dengan titer tertinggi adalah cairan vesikel, tepi lesi, dan saliva.'
      },
      {
        tier: 'mahir',
        stepFocus: 'Langkah 3 (Mahir): Diagnosis Banding & Interpretasi Isolasi Kultur Sel (WOAH)',
        prompt: 'Pada sebuah kasus wabah vesikular di peternakan sapi dan babi tanpa adanya kuda di lokasi tersebut, pemeriksaan klinis tidak mampu menyingkirkan PMK (FMD). Bila dilakukan isolasi virus pada lini sel Vero, BHK-21, dan IB-RS-2, hasil CPE manakah yang membedakan VSV dari FMDV dan SVDV menurut tabel WOAH?',
        options: [
          'VSV menimbulkan CPE pada ketiga lini sel (Vero, BHK-21, dan IB-RS-2), sedangkan FMDV pada BHK-21 & IB-RS-2, dan SVDV hanya pada IB-RS-2',
          'VSV hanya tumbuh di sel IB-RS-2, sedangkan FMDV hanya tumbuh di sel Vero',
          'FMDV menimbulkan CPE di Vero dan MDBK, sedangkan VSV tidak pernah menimbulkan CPE dan memerlukan blind passage 30 hari',
          'SVDV menyerang kuda dan sapi dengan CPE pada Vero, sedangkan VSV hanya menyerang babi dengan CPE pada IB-RS-2'
        ],
        correct: 0,
        explanation: 'Diagnosis banding penyakit vesikular mencakup FMD (PMK), Swine Vesicular Disease (SVD, babi), Vesicular Exanthema of Swine (VES, babi), dan Senecavirus A (babi). Meskipun keberadaan lesi pada kuda secara epidemiologis sangat mengarah ke VSV (karena kuda tidak rentan FMD), secara klinis pada sapi dan babi tidak boleh diputuskan tanpa konfirmasi laboratorium! Menurut tabel WOAH: VSV menimbulkan CPE pada Vero, BHK-21, dan IB-RS-2 (diamati 48–72 jam), FMDV pada BHK-21 dan IB-RS-2, sedangkan SVDV hanya pada IB-RS-2. Identitas isolat tetap dikonfirmasi lagi dengan RT-PCR atau IS-ELISA.',
        keyFact: 'Antibodi VSV mulai terdeteksi hari ke-4–8 pascainfeksi (LP-ELISA, C-ELISA, VNT, CFT); infeksi baru didukung kenaikan titer ≥4x lipat pada serum berpasangan (jarak 7–14 hari).'
      },
      {
        tier: 'master',
        stepFocus: 'Langkah 4 (Master): Keterbatasan Vaksin, Biosafety Zoonosis & Tindakan Lapangan',
        prompt: 'Peternak meminta pengobatan antivirus spesifik dan vaksinasi massal VSV agar sapi segera bebas antibodi pada ekspor ternak minggu depan, sementara petugas mengeluhkan gejala mirip flu. Langkah Master yang benar adalah...',
        options: [
          'Menjelaskan tidak ada terapi antivirus spesifik maupun vaksin yang diterapkan secara luas (korelasi proteksi belum jelas & mengganggu serologi); berikan terapi suportif, isolasi & batasi pergerakan hewan, kendalikan vektor/disinfeksi kandang, dan lindungi petugas dengan APD serta laporkan resmi ke otoritas veteriner',
          'Memberikan vaksin inaktif adjuvan minyak agar titer antibodi langsung hilang dalam 7 hari sehingga lolos sertifikat bebas penyakit',
          'Mengabaikan gejala flu pada pekerja karena VSV tidak bersifat zoonotik apabila tidak menimbulkan vesikel di tangan pekerja',
          'Mengizinkan lalu lintas ternak karena lesi VSV umumnya sembuh sendiri dalam 2 minggu dan tidak perlu dilaporkan ke dinas'
        ],
        correct: 0,
        explanation: 'Tidak ada terapi antivirus rutin untuk VSV; penanganan bersifat suportif (air/pakan lunak, manajemen nyeri, cegah mastitis/infeksi sekunder). Vaksinasi belum diterapkan luas karena korelasi antibodi serum terhadap proteksi klinis pada vaksin inaktif belum jelas, efikasi vaksin atenuasi belum diketahui, dan antibodi vaksinasi sulit dibedakan dari infeksi lapangan. Karena tidak dapat dibedakan klinis dari FMD (penyakit strategis wajib lapor), wajib koordinasi/lapor otoritas veteriner, batasi perpindahan hewan, desinfeksi fomites, kendalikan serangga, dan terapkan APD karena VSV bersifat zoonotik (gejala mirip influenza, biasanya tanpa vesikel).',
        keyFact: 'Zoonosis VSV di lapangan atau laboratorium umumnya bermanifestasi sebagai sindrom mirip influenza tanpa vesikel—APD dan biosafety wajib dipatuhi!'
      }
    ]
  },
  {
    id: 5,
    shortTitle: 'Lumpy Skin Disease (LSD)',
    title: 'Kasus 5: Demam >41°C & Nodul Kulit "Sit-Fast" pada Sapi Perah',
    species: 'Sapi (Bos taurus) & Kerbau',
    summaryDesc: 'Capripoxvirus (dsDNA replikasi di sitoplasma), transmisi vektor mekanis, badan inklusi intrasitoplasmik vs BoHV-2, dan vaksin Neethling.',
    dossier: {
      caseName: 'Berkas #05 — Koperasi Sapi Perah Jawa & Bali (Januari 2026)',
      field: 'Menyusul deteksi perdana kasus di Bali pada 13 Januari 2026 (setelah pertama kali masuk Indonesia di Indragiri Hulu, Riau tahun 2022), seekor sapi perah Bos taurus berkulit tipis mengalami demam akut 41,5°C selama hampir seminggu, penurunan produksi susu drastis, dan pembengkakan ekstremitas ventral. Banyak lalat pengisap darah ditemukan di sekitar kandang.',
      clinical: 'Muncul puluhan nodul kulit keras (firm), berbatas tegas, bagian atas relatif rata berdiameter 1–4 cm di kepala, leher, punggung, ambing, dan perineum, disertai pembesaran limfonodus superfisial, leleran mata/hidung mukopurulen, serta beberapa nodul mulai membentuk keropeng nekrotik dalam ("sit-fast"). Sapi jantan di kandang sebelah mengalami gangguan kesuburan.',
      lab: 'Dokter hewan mengambil biopsi nodul kulit untuk PCR (disimpan dingin 4°C) dan potongan tepi lesi dalam formalin buffer netral 10% untuk histopatologi. Histopatologi menunjukkan vaskulitis dermal, edema, trombosis, dan badan inklusi eosinofilik di dalam SITOPLASMA.'
    },
    takeaways: [
      'LSDV (genus Capripoxvirus, famili Poxviridae) bervirion besar berbentuk bata (brick-shaped), genom dsDNA linear (~150 kb), dan menjadi pengecualian virus DNA yang bereplikasi di SITOPLASMA (viral factories perinuklear).',
      'Penularan utama adalah vektor mekanis (lalat pengisap darah, nyamuk, caplak); kontak langsung alami tidak efisien. Virus bertahan lama di nodul/keropeng (dapat diisolasi hingga ~35 hari) dan diekskresikan lama melalui semen.',
      'Histopatologi khas: vaskulitis dermal, trombosis, dan badan inklusi eosinofilik INTRASITOPLASMIK—berbeda dengan Pseudo-LSD (BoHV-2) yang membentuk sinsitia & badan inklusi INTRANUKLEAR.',
      'LSD TIDAK zoonotik, namun tetap wajib biosafety lab. Pencegahan memakai vaksin live attenuated homolog (LSDV Neethling) atau heterolog (sheeppox/goatpox), pembatasan lalu lintas, dan kontrol vektor.'
    ],
    questions: [
      {
        tier: 'pemula',
        stepFocus: 'Langkah 1 (Pemula): Klasifikasi Virus, Morfologi & Lokasi Replikasi Unik',
        prompt: 'Berdasarkan temuan virion berbentuk bata (brick-shaped) dan badan inklusi intrasitoplasmik, karakteristik molekuler Lumpy Skin Disease Virus (LSDV) yang paling tepat adalah...',
        options: [
          'Virus dsDNA linear (~150 kb) famili Poxviridae genus Capripoxvirus yang bereplikasi di SITOPLASMA sel inang membentuk viral factories perinuklear',
          'Virus dsDNA famili Herpesviridae yang bereplikasi di NUKLEUS dan mengalami latensi di ganglion trigeminal',
          'Virus ssRNA famili Flaviviridae yang bereplikasi di sitoplasma menggunakan reseptor CD46 dan hanya menyerang kerbau',
          'Virus dsDNA berukuran kecil tanpa amplop yang hanya menginfeksi epidermis superfisial tanpa memengaruhi organ reproduksi'
        ],
        correct: 0,
        explanation: 'LSDV termasuk famili Poxviridae, subfamili Chordopoxvirinae, genus Capripoxvirus (bersama sheeppox virus/SPPV dan goatpox virus/GTPV). Berbeda dengan hampir semua virus DNA lain yang bereplikasi di nukleus, Poxvirus memiliki genom dsDNA linear besar (~150 kb dengan inverted terminal repeats) dan mesin transkripsi sendiri sehingga bereplikasi di SITOPLASMA membentuk viral factories perinuklear. Virionnya besar berbentuk bata (293–299 × 262–273 nm).',
        keyFact: 'Sapi Bos taurus (terutama breed berkulit tipis dan sapi laktasi) umumnya menunjukkan gejala lebih berat daripada Bos indicus; kerbau air (Bubalus bubalis) juga rentan.'
      },
      {
        tier: 'menengah',
        stepFocus: 'Langkah 2 (Menengah): Transmisi, Sumber Virus & Penanganan Sampel',
        prompt: 'Bagaimana jalur penularan utama LSD di lapangan serta aturan pra-analitik pengiriman sampel nodul kulit untuk PCR vs histopatologi?',
        options: [
          'Penularan utama secara mekanis melalui vektor artropoda pengisap darah; sampel biopsi nodul/keropeng untuk PCR/isolasi dijaga dingin (±4°C) dan HARUS dipisah dari sampel histopatologi yang difiksasi formalin buffer netral 10%',
          'Penularan utama melalui inhalasi aerosol jarak jauh tanpa vektor; sampel untuk PCR dan histopatologi dicampur bersama dalam tabung formalin 10% agar virus awet',
          'Penularan hanya terjadi melalui fase laten yang aktif kembali saat stres; virus hanya bisa dideteksi di darah pada hari pertama dan hilang dari nodul setelah hari ke-3',
          'Penularan utama melalui kontak langsung kulit sehat dan tidak pernah ditularkan melalui semen pejantan'
        ],
        correct: 0,
        explanation: 'Transmisi LSD terutama berlangsung secara mekanis melalui serangga pengisap darah dan caplak (kontak langsung alami kurang efisien). Nodul kulit, keropeng, dan krusta mengandung konsentrasi virus tinggi (dapat diisolasi hingga ~35 hari, DNA terdeteksi PCR lebih lama; semen juga dapat mengekskresikan virus berkepanjangan, dan tidak ada mekanisme latensi dengan reaktivasi). Untuk diagnosis: biopsi nodul/keropeng untuk PCR atau isolasi virus dikirim dingin (±4°C), sedangkan sampel histopatologi (lesi + jaringan sehat sekitar) dimasukkan formalin buffer netral 10% secara TERPISAH agar formalin tidak merusak materi genetik/viabilitas virus.',
        keyFact: 'Replikasi LSDV pada endotel, fibroblas, makrofag, dan perisit memicu vaskulitis, trombosis, dan nekrosis yang membentuk nodul keras hingga "sit-fast" (plug nekrotik).'
      },
      {
        tier: 'mahir',
        stepFocus: 'Langkah 3 (Mahir): Diagnosis Banding Lesi Nodular & Keterbatasan Metode Lab',
        prompt: 'Seorang kolega menduga kasus tersebut adalah Pseudo-LSD (bovine herpes mammillitis / BoHV-2), sementara petugas lab mengusulkan TEM (Transmission Electron Microscopy) sebagai penentu tunggal spesies Capripoxvirus. Analisis Mahir yang benar adalah...',
        options: [
          'Pseudo-LSD (BoHV-2) biasanya lebih ringan/superfisial dan menunjukkan sinsitia serta badan inklusi INTRANUKLEAR (bukan intrasitoplasmik seperti LSDV); sementara TEM hanya melihat morfologi poxvirus dan tidak bisa membedakan genus/spesies secara andal, sehingga PCR tetap pilihan utama',
          'BoHV-2 menimbulkan badan inklusi intrasitoplasmik identik dengan LSDV, sedangkan TEM adalah standar emas yang dapat membedakan LSDV dari SPPV dan GTPV dengan akurat',
          'ELISA antibodi LSDV tidak pernah bereaksi silang dengan sheeppox atau goatpox, sedangkan PCR gagal mendeteksi virus begitu antibodi netralisasi terbentuk',
          'Parapoxvirus (bovine papular stomatitis) selalu menyebabkan demam >41°C, nodul 5 cm di seluruh tubuh, dan plug sit-fast yang dalam'
        ],
        correct: 0,
        explanation: 'Histopatologi membedakan LSDV (badan inklusi eosinofilik INTRASITOPLASMIK + vaskulitis dermal) dari BoHV-2/Pseudo-LSD (superfisial, ringan, pembentukan sinsitia, dan badan inklusi INTRANUKLEAR). Untuk uji lab: PCR/real-time PCR adalah pilihan utama karena cepat, sensitif, dan tetap mendeteksi genom meski antibodi netralisasi sudah terbentuk. TEM hanya memperlihatkan bentuk poxvirus tanpa membedakan genus/spesies secara andal, dan ELISA antibodi memiliki reaktivitas silang antar-Capripoxvirus.',
        keyFact: 'Diagnosis banding lain meliputi Parapoxvirus (bovine papular stomatitis, pseudocowpox), Orthopoxvirus (cowpox), dermatofilosis, dermatofitosis, demodikosis, dan besnoitiosis.'
      },
      {
        tier: 'master',
        stepFocus: 'Langkah 4 (Master): Pemilihan Vaksin, Zoonosis & Respons Wabah 5 Langkah',
        prompt: 'Peternak panik karena takut tertular LSD dari susu sapi yang sakit, lalu meminta pemberian vaksin. Apa penjelasan mengenai risiko zoonosis, pilihan vaksinasi, dan urutan respons awal wabah yang tepat?',
        options: [
          'LSDV TIDAK bersifat zoonotik (tidak menular ke manusia, namun tetap terapkan biosafety lab); pencegahan memakai vaksin live attenuated homolog (strain Neethling) atau heterolog (sheeppox/goatpox); urutan respons: Kenali → Pisahkan → Laporkan → Konfirmasi PCR → Kendalikan lalu lintas, biosekuriti & vektor',
          'LSDV merupakan zoonosis mematikan dengan CFR 40% pada pekerja kandang; vaksinasi hanya efektif menggunakan vaksin inaktif bakteri gram-negatif tanpa kontrol vektor',
          'Karena tidak zoonotik, sampel kultur virus LSDV boleh dibuka tanpa APD di ruang terbuka, dan vaksin Neethling tidak pernah menimbulkan reaksi lokal atau penurunan susu sementara',
          'Jika terjadi wabah, langkah pertama adalah langsung menjual sapi yang bernodul ke pasar hewan sebelum melapor ke dinas peternakan'
        ],
        correct: 0,
        explanation: 'Pesan kunci materi: LSDV TIDAK ditularkan ke manusia (non-zoonotik), tetapi "tidak zoonotik" tidak sama dengan bebas risiko biologis di laboratorium—penanganan spesimen/kultur tetap memerlukan biosafety! Vaksinasi menggunakan live attenuated homolog (strain LSDV Neethling) atau heterolog (sheeppox/goatpox karena proteksi silang dalam genus Capripoxvirus), dengan catatan reaksi pascavaksinasi berupa reaksi lokal, demam, dan penurunan produksi susu sementara dapat terjadi. Respons 5 langkah wabah: (1) Kenali, (2) Pisahkan/isolasi, (3) Laporkan ke dinas/otoritas, (4) Konfirmasi PCR, (5) Kendalikan (lalu lintas, disinfeksi, vektor, vaksinasi sesuai kebijakan).',
        keyFact: 'Di Indonesia, LSD pertama dilaporkan di Indragiri Hulu, Riau (2022), menyebar ke 21 provinsi, dan kasus pertama di Bali terdeteksi pada 13 Januari 2026.'
      }
    ]
  },
  {
    id: 6,
    shortTitle: 'Emerging & One Health 2026',
    title: 'Kasus 6: Alert Wabah Lintas Batas Asia–Australia & One Health (2025–2026)',
    species: 'Multi-Spesies (Sapi Perah, Babi, Kambing, Burung Laut & Kelelawar)',
    summaryDesc: 'Antigenic drift vs shift, H5N1 clade 2.3.4.4b (sapi perah & Heard Island/Australia), Nipah 2026, PPR di ASEAN, ASF & 5 Pilar Indonesia.',
    dossier: {
      caseName: 'Berkas #06 — Pusat Komando One Health Regional (Pemutakhiran 2025–2026)',
      field: 'Tim intelijen wabah memantau beberapa laporan penting 2025–2026: (A) Kematian massal anak anjing laut gajah di Heard Island (Okt 2025–Jan 2026) serta deteksi pertama H5N1 clade 2.3.4.4b di daratan Australia (Juni 2026) pada burung laut; (B) Sapi perah dengan penurunan produksi susu, susu kental kekuningan, dan kematian kucing kandang setelah minum susu mentah; (C) Masuknya PPR ke kawasan ASEAN (Vietnam → Thailand, Nov 2025); serta (D) Klaster Nipah di India/Bangladesh (Jan–Feb 2026).',
      clinical: 'Sapi perah menunjukkan tropisme virus flu burung pada kelenjar mamae (sebagian besar sembuh, tetapi susu mengandung titer virus tinggi). Kambing/domba pada ancaman PPR mengalami demam, leleran okulonasal, stomatitis erosif, diare, dan pneumonia (mortalitas hingga 100% pada populasi naif).',
      lab: 'Indonesia menghadapi situasi 2026: FMD aktif (Jatim & Riau), LSD menyebar (terdeteksi di Bali Jan 2026), ASF endemik di 32/38 provinsi (impor produk babi Spanyol dilarang Jan 2026), Rabies darurat di Bali (45.365 kasus gigitan Jan–Agst 2026), AI endemik, dan status bebas PPR tanpa stok vaksin.'
    },
    takeaways: [
      'Antigenic drift = akumulasi mutasi genetik bertahap; Antigenic shift = perubahan antigenik besar (reassortment). ~70% patogen manusia yang baru teridentifikasi bersifat zoonosis.',
      'H5N1 clade 2.3.4.4b: di sapi perah (AS >1000 peternakan genotipe B3.13/D1.1; Belanda Jan 2026 antibodi pada sapi setelah kucing mati), virus tinggi di kelenjar mamae/raw milk → cegah dengan pasteurisasi & surveilans susu tangki. Di Australia (20 Jun 2026), masuk lewat rute burung laut Samudra Selatan (Southern Ocean seabirds), bukan jalur burung pantai utara!',
      'Nipah virus (Henipavirus, Paramyxoviridae; CFR 40–75%; reservoir kelelawar Pteropus; amplifier babi) tercatat di West Bengal India (Jan 2026) & Bangladesh (Feb 2026 via nira kurma mentah).',
      'PPR (Morbillivirus caprinae) masuk ASEAN Nov 2025 (Vietnam → Thailand). Indonesia bebas & TIDAK punya stok vaksin PPR → deteksi dini dan pengawasan karantina (Pre-border, Border, Post-border) menjadi pertahanan utama!'
    ],
    questions: [
      {
        tier: 'pemula',
        stepFocus: 'Langkah 1 (Pemula): Konsep EID, Antigenic Drift vs Shift & Reservoir Nipah',
        prompt: 'Dalam memahami kemunculan penyakit infeksius emerging (70% patogen baru manusia bersifat zoonosis), manakah pernyataan yang tepat tentang mekanisme evolusi virus influenza dan ekologi virus Nipah?',
        options: [
          'Antigenic drift adalah akumulasi mutasi genetik kecil secara bertahap pada virus influenza, sedangkan virus Nipah (Henipavirus, Paramyxoviridae, CFR 40–75%) memiliki reservoir kelelawar buah Pteropus dan babi sebagai amplifier host',
          'Antigenic drift adalah pertukaran segmen genom antarspesies yang terjadi seketika, sedangkan virus Nipah ditularkan secara eksklusif oleh caplak Hyalomma tanpa peran kelelawar',
          'Re-emerging disease adalah agen patogen yang benar-benar baru ditemukan pertama kali dalam sejarah, sedangkan Nipah sudah memiliki vaksin manusia berlisensi luas',
          'Deforestasi menurunkan risiko penyakit emerging karena memisahkan satwa liar dari permukiman dan ternak'
        ],
        correct: 0,
        explanation: 'Emerging Infectious Diseases (EID) adalah agen baru atau yang meningkat kejadiannya dalam 2 dekade terakhir, sedangkan Re-emerging adalah agen yang pernah dikenal dan muncul kembali. Pada Influenza, antigenic drift adalah akumulasi bertahap mutasi kecil materi genetik yang mengubah karakteristik antigenik. Virus Nipah (genus Henipavirus, famili Paramyxoviridae) memiliki reservoir kelelawar buah Pteropus (termasuk ada di Indonesia meski belum ada kasus manusia) dan babi sebagai amplifier host; pada Jan–Feb 2026 dilaporkan kasus di India dan Bangladesh (terkait konsumsi nira kurma mentah), dan belum ada vaksin berlisensi untuk manusia.',
        keyFact: 'Pendorong utama EID: perubahan iklim & El Niño, deforestasi (seperti di Kalimantan Tengah), urbanisasi tak terkendali, perdagangan global, AMR, dan lemahnya sistem surveilans.'
      },
      {
        tier: 'menengah',
        stepFocus: 'Langkah 2 (Menengah): H5N1 Clade 2.3.4.4b pada Sapi Perah & Rute Migrasi Australia 2026',
        prompt: 'Mengapa kasus H5N1 clade 2.3.4.4b pada sapi perah (AS & temuan di Friesland, Belanda Jan 2026) serta deteksi pertama di Australia (20 Juni 2026) menuntut perubahan strategi surveilans kita?',
        options: [
          'Karena H5N1 di sapi perah bertropisme di kelenjar mamae dan diekskresikan masif di susu mentah (mematikan kucing peternakan; surveilans efektif lewat sampel tangki susu & pasteurisasi), dan masuknya ke Australia terjadi melalui rute burung laut Samudra Selatan (Southern Ocean seabirds), bukan hanya northern shorebird flyway',
          'Karena H5N1 sapi perah tidak menular melalui susu mentah melainkan hanya lewat gigitan nyamuk Culex pada malam hari',
          'Karena Australia hanya memantau jalur burung pantai utara dan terbukti berhasil mencegah H5N1 masuk ke daratan utama selamanya',
          'Karena sapi perah yang terinfeksi H5N1 mengalami kematian 97% dalam 24 jam sehingga susu tidak pernah sempat diperah'
        ],
        correct: 0,
        explanation: 'Dua pelajaran besar 2024–2026 pada H5N1 clade 2.3.4.4b: (1) Pada sapi perah (genotipe B3.13 & D1.1 di AS >1000 peternakan; dan seropositif di Friesland, Belanda Jan 2026 setelah kematian kucing peternakan), virus bertropisme ke kelenjar mamae—sebagian besar sapi sembuh, tetapi virus dilepaskan dalam jumlah besar ke raw milk sehingga mematikan kucing dan berisiko ke pekerja. Pencegahan meliputi pasteurisasi, buang susu terinfeksi, dan surveilans tangki penampungan susu (bulk tank). (2) Setelah membunuh ~13.359 anak gajah laut di Heard Island (mortalitas hingga 97%), H5N1 terdeteksi di Australia daratan (20 Juni 2026 pada brown skua) melalui jalur Southern Ocean seabirds, bukan northern shorebird flyway yang selama ini menjadi fokus pengawasan.',
        keyFact: 'Implikasi bagi Indonesia: surveilans flu burung tidak cukup hanya di jalur migrasi utara, tetapi juga harus mengawasi burung laut selatan dan hewan mamalia rentan!'
      },
      {
        tier: 'mahir',
        stepFocus: 'Langkah 3 (Mahir): Situasi Wabah Regional 2025–2026 (PPR, ASF, FMD, Rabies)',
        prompt: 'Berdasarkan peta situasi 2025–2026 di Asia dan Indonesia, manakah kombinasi status penyakit dan langkah prioritas yang paling akurat?',
        options: [
          'PPR (Morbillivirus caprinae) sudah masuk ASEAN via Vietnam→Thailand (Nov 2025) dan Indonesia tidak memiliki stok vaksin PPR sehingga deteksi dini adalah pertahanan utama; ASF endemik di 32/38 provinsi Indonesia (impor babi Spanyol dilarang Jan 2026), dan Jepang satu-satunya negara Asia bebas ASF',
          'Indonesia telah memproduksi dan menimbun jutaan dosis vaksin PPR dan bebas dari ASF serta FMD pada tahun 2026',
          'Rabies di Bali sudah tereradikasi total pada 2025 tanpa ada kasus gigitan, sedangkan Taiwan berhasil tetap bebas ASF sepanjang tahun 2025–2026',
          'Vietnam tidak mengalami kasus ASF baru di 2025–2026 berkat vaksin live attenuated yang keamanannya sudah disepakati 100% tanpa perdebatan'
        ],
        correct: 0,
        explanation: 'Ringkasan data 2025–2026: (1) PPR ("goat plague", mortalitas hingga 100% di populasi naif, target eradikasi FAO/WOAH 2030) masuk ASEAN pada Nov 2025 (Vietnam → Thailand); Indonesia masih bebas namun TIDAK memiliki stok vaksin PPR sehingga deteksi dini & cegah perdagangan ternak ilegal menjadi garis pertahanan utama. (2) ASF endemik di Indonesia (32/38 provinsi; Jan 2026 impor produk babi asal Spanyol dilarang), Taiwan melaporkan outbreak pertama di Taichung (Okt 2025 akibat limbah makanan produk babi ilegal), Vietnam 972 kasus (2025) + 514 (Jul 2026) dengan keamanan vaksin live attenuated yang masih diperdebatkan, dan Jepang satu-satunya negara Asia bebas ASF (masih ada CSF). (3) Bali berstatus Darurat Rabies (45.365 kasus gigitan & 7 kematian Jan–Agst 2026), sementara FMD aktif (alokasi ~5,6 juta dosis vaksin).',
        keyFact: 'Korea Selatan pada Jan–Mar 2026 bahkan menghadapi 3 wabah bersamaan: FMD, ASF, dan HPAI (9,8 juta ayam petelur di-stamp out).'
      },
      {
        tier: 'master',
        stepFocus: 'Langkah 4 (Master): Kerangka Penilaian Risiko CFA, 5 Pilar Indonesia & Pelaporan',
        prompt: 'Dalam merespons ancaman lintas batas seperti masuknya PPR atau kasus zoonotik baru di lapangan, bagaimana dokter hewan menerapkan kerangka analisis risiko CDC-CFA, 5 pilar ketahanan wabah Indonesia, dan jalur pelaporan resmi?',
        options: [
          'Menilai risiko berdasarkan Likelihood × Impact (menjawab Who, What, When, Where); menegakkan pengawasan karantina Pre-border/Border/Post-border dan 3 level biosekuriti (Konseptual, Struktural, Operasional); serta melapor melalui iSIKHNAS/Dinas/Balai Veteriner (nasional) dan WOAH-WAHIS (internasional)',
          'Menilai risiko hanya dari tingkat keparahan tanpa memperhitungkan kemungkinan penularan, lalu cukup melaporkan ke media sosial tanpa melalui iSIKHNAS atau Badan Karantina',
          'Mengandalkan terapi kuratif semata setelah wabah meluas karena pengawasan pasar tradisional dan biosekuriti konseptual tidak berpengaruh terhadap spillover',
          'Menghapus kebijakan no swill feeding dan membuka impor produk babi dari negara wabah untuk menekan harga pasar'
        ],
        correct: 0,
        explanation: 'CDC Center for Forecasting and Outbreak Analytics (CFA) mengestimasi risiko dengan menggabungkan kemungkinan infeksi (likelihood) dan besarnya dampak (impact) melalui pertanyaan Who, What, When, Where. Di Indonesia, ketahanan wabah bertumpu pada 5 pilar: (1) Pendekatan One Health, (2) Karantina Pre-border, Border, dan Post-border oleh Badan Karantina Indonesia, (3) 3 level biosekuriti (Konseptual, Struktural, Operasional; termasuk larangan swill feeding), (4) Penguatan laboratorium & surveilans, serta (5) Pengawasan pasar tradisional. Dokter hewan berperan dalam Detect & Report penyakit wajib lapor (notifiable diseases) ke iSIKHNAS, Dinas Peternakan, Balai Veteriner, dan pelaporan internasional WOAH-WAHIS.',
        keyFact: 'Dampak ekonomi global penyakit zoonotik diperkirakan mencapai USD 2–3 triliun per tahun; wabah HPAI 2005–2009 merugikan Indonesia hingga Rp 4 triliun.'
      }
    ]
  },
  {
    id: 7,
    shortTitle: 'SFTS (Dabie bandavirus)',
    title: 'Kasus 7: Ikterus Akut pada Kucing & Risiko Fatal Dokter Hewan',
    species: 'Kucing, Anjing, Caplak & Dokter Hewan',
    summaryDesc: 'Dabie bandavirus (Phenuiviridae, 3 segmen ambisense), vektor Haemaphysalis longicornis, viral load tinggi pada kucing & kasus vet Jepang 2025.',
    dossier: {
      caseName: 'Berkas #07 — Klinik Hewan Kesayangan (Peringatan Kasus Mie, Jepang 2025)',
      field: 'Seekor kucing domestik yang sering bermain di semak belukar datang ke klinik pada musim semi dengan demam tinggi, anoreksia akut, muntah, dan letargi berat. Pemilik menemukan caplak menempel di telinga kucing beberapa hari sebelumnya. Dokter hewan menangani kucing tersebut tanpa sarung tangan dan pelindung wajah yang memadai.',
      clinical: 'Mukosa gusi, sklera mata, dan daun telinga kucing tampak kuning terang (ikterus/jaundice). Pemeriksaan darah menunjukkan trombositopenia berat, leukopenia, serta peningkatan drastis enzim hati, kreatin kinase (CK), dan bilirubin. Nekropsi kasus fatal sejenis memperlihatkan pembesaran limpa dan hati, erosi mukosa lambung, serta perdarahan limfonodus mesenterika.',
      lab: 'RT-PCR darah kucing menunjukkan titer RNA virus SFTS (Dabie bandavirus) sangat tinggi mencapai 10¹¹ salinan RNA/mL darah. Pada tahun 2025 di Prefektur Mie, Jepang, seorang dokter hewan dilaporkan meninggal dunia setelah merawat kucing dengan kondisi serupa.'
    },
    takeaways: [
      'SFTSV (Dabie bandavirus, famili Phenuiviridae, genus Bandavirus) memiliki genom −ssRNA/ambisense 3 segmen: L (RdRp), M (glikoprotein Gn/Gc), dan S (strategi ambisense mengode protein N dan NSs penghambat interferon).',
      'Vektor utama adalah caplak Haemaphysalis longicornis (Asian longhorned tick; disebarkan lintas benua hingga AS oleh burung migran yang membawa stadium pradewasa), serta H. flava (aktif hingga musim dingin).',
      'Kucing sangat rentan dan mengalami penyakit berat (demam, ikterus, muntah, leukopenia, trombositopenia, viral load hingga 10¹¹/mL, fatalitas ~60–62,5%); anjing sering subklinis (~52% seropositif) tetapi bisa sakit berat/mati dan menularkan ke manusia!',
      'Penularan langsung dari kucing/anjing ke dokter hewan terjadi lewat darah, gigitan, dan cairan tubuh (tragedi vet Mie, Jepang 2025). Pencegahan klinik: triase pasien berisiko, isolasi, APD lengkap, desinfeksi, pengendalian caplak, dan pelaporan paparan.'
    ],
    questions: [
      {
        tier: 'pemula',
        stepFocus: 'Langkah 1 (Pemula): Agen, Vektor Utama & Struktur Genom 3 Segmen',
        prompt: 'Apa agen penyebab SFTS, vektor utamanya, serta peran protein NSs pada segmen S genomnya?',
        options: [
          'Dabie bandavirus (famili Phenuiviridae, genus Bandavirus) dengan vektor utama caplak Haemaphysalis longicornis; segmen S bersifat ambisense mengode protein N dan NSs yang menghambat respons imun bawaan (jalur interferon)',
          'Rhabdovirus tidak bersegmen dengan vektor nyamuk Aedes; segmen S mengode spike glikoprotein G untuk fusi membran',
          'Flavivirus beruntai tunggal positif tanpa segmen dengan vektor lalat Lutzomyia; protein NSs menyebabkan pembentukan plak amiloid di otak',
          'Asfarvirus dsDNA yang ditularkan secara mekanis oleh lalat kandang; tidak memiliki enzim RdRp sendiri'
        ],
        correct: 0,
        explanation: 'SFTS disebabkan oleh Dabie bandavirus (SFTSV), famili Phenuiviridae, genus Bandavirus (~80–100 nm, beramplop). Genomnya terdiri atas 3 segmen RNA: L (mengode RdRp), M (prekursor glikoprotein Gn dan Gc), dan S (pengodean ambisense untuk Nucleoprotein/NP dan Nonstructural protein/NSs yang menghambat jalur interferon inang). Vektor utamanya yang terkonfirmasi kompeten adalah caplak Haemaphysalis longicornis (dan H. flava yang tetap aktif di musim dingin).',
        keyFact: 'Karena genomnya bersegmen (L, M, S), ko-infeksi dua genotipe SFTSV (misal klaster Tiongkok dan Jepang) pada satu inang dapat memicu genetic reassortment dan menghasilkan varian baru!'
      },
      {
        tier: 'menengah',
        stepFocus: 'Langkah 2 (Menengah): Perbandingan Klinis Kucing vs Anjing & Penyebaran Global',
        prompt: 'Bagaimana perbedaan profil klinis SFTS pada kucing dibandingkan anjing, serta bagaimana caplak Haemaphysalis longicornis dapat menyebar hingga ke Amerika Serikat dan Australia?',
        options: [
          'Kucing mengalami penyakit berat (demam, ikterus, leukopenia, trombositopenia, viral load hingga 10¹¹/mL, fatalitas ~60–62,5%), sedangkan sebagian besar anjing subklinis (~52% seropositif) namun tetap berisiko fatal dan menularkan; caplak pradewasa terbawa jarak jauh oleh burung migran',
          'Anjing selalu mati 100% dengan ikterus hebat, sedangkan kucing selalu subklinis tanpa viremia; caplak hanya menyebar lewat angin kencang',
          'Kucing hanya terinfeksi pada musim dingin dan tidak pernah menunjukkan peningkatan enzim hati atau bilirubin',
          'Baik anjing maupun kucing merupakan dead-end host mutlak yang tidak pernah menularkan virus ke caplak atau manusia'
        ],
        correct: 0,
        explanation: 'Pada kucing, SFTS menimbulkan gejala berat (anoreksia, letargi, demam, muntah, ikterus jelas pada sklera/telinga/gusi, leukopenia, trombositopenia, peningkatan enzim hati/CK/bilirubin) dengan viral load darah hingga 10¹¹ salinan RNA/mL dan fatalitas ~62,5% (Matsuu et al., 2019; ringkasan ~60%). Pada anjing, sebagian besar infeksi subklinis (seroprevalensi ~52%), namun kasus berat/fatal tetap dilaporkan dan anjing dapat menularkan ke manusia lewat gigitan atau cairan tubuh. Penyebaran H. longicornis melintasi batas negara (Australia, Selandia Baru, Pasifik, dan AS >15 negara bagian sejak 2017) didorong oleh burung migran yang membawa caplak stadium pradewasa.',
        keyFact: 'Semua tahap perkembangan H. longicornis (larva, nimfa, dewasa) mengisap darah inang berbeda sehingga membentuk siklus tick–vertebrate–tick; puncak kasus kucing di iklim sedang terjadi Maret–Mei.'
      },
      {
        tier: 'mahir',
        stepFocus: 'Langkah 3 (Mahir): Diagnosis Banding di Klinik & Konfirmasi Regional',
        prompt: 'Secara klinis, kucing SFTS dengan ikterus, demam, muntah, dan leukopenia sangat mirip dengan penyakit kucing lain. Selain itu, bila di Indonesia ditemukan caplak atau antibodi reaktif pada survei awal, kesimpulan diagnostik yang paling tepat adalah...',
        options: [
          'Bandingkan SFTS dengan limfoma, hemoplasmosis, dan panleukopenia kucing lalu konfirmasi dengan RT-PCR darah/saliva/swab pada fase akut atau serum berpasangan; di Indonesia (belum terkonfirmasi SFTS), temuan caplak atau antibodi reaktif saja BELUM otomatis membuktikan transmisi lokal tanpa konfirmasi molekuler terstandar',
          'Cukup tegakkan diagnosis SFTS dari warna sklera kuning dan hitung trombosit tanpa RT-PCR, serta nyatakan Indonesia endemis SFTS begitu ditemukan satu ekor caplak',
          'Gunakan uji biopsi membran niktitans untuk menyingkirkan panleukopenia karena antibodi SFTS tidak pernah muncul pada anjing dan kucing',
          'Kultur virus dari darah kucing cukup dilakukan di meja pemeriksaan klinik umum karena titer virus pada kucing sangat rendah'
        ],
        correct: 0,
        explanation: 'Di klinik, SFTS pada kucing menyerupai limfoma, hemoplasmosis, dan panleukopenia kucing. Kecurigaan muncul bila ada demam akut pasca gigitan caplak/aktivitas luar ruang + ikterus + leukopenia + trombositopenia + kenaikan enzim hati. Konfirmasi dilakukan via RT-PCR/real-time RT-PCR (darah, saliva, atau swab fase akut), isolasi virus, atau serologi berpasangan di lab rujukan berfasilitas biosafety memadai. Di Asia Tenggara, SFTS telah terdokumentasi di Thailand, Vietnam, dan Myanmar; di Indonesia belum terkonfirmasi—adanya caplak atau antibodi reaktif belum otomatis membuktikan transmisi lokal tanpa konfirmasi molekuler terstandar.',
        keyFact: 'Masa inkubasi SFTS pada manusia umumnya 6–14 hari setelah gigitan caplak; di Jepang SFTS masuk penyakit infeksi Kategori IV yang wajib dilaporkan.'
      },
      {
        tier: 'master',
        stepFocus: 'Langkah 4 (Master): Pencegahan Infeksi Okupasional Klinik & One Health',
        prompt: 'Mengingat tragedi kematian dokter hewan di Prefektur Mie, Jepang (2025) setelah menangani kucing SFTS (CFR manusia 6–12%), protokol klinik hewan manakah yang wajib langsung diterapkan saat menerima kucing suspek SFTS?',
        options: [
          'Lakukan triase pasien berisiko (riwayat caplak/luar ruang + demam/ikterus), isolasi & batasi kontak, kenakan APD lengkap sesuai penilaian risiko (sarung tangan, pelindung mata/wajah, gaun pelindung) untuk mencegah kontak darah/saliva/gigitan, lakukan disinfeksi & manajemen limbah medis, terapi suportif, serta laporkan segera bila terjadi paparan',
          'Berikan obat antivirus spesifik standar SFTS dosis tinggi tanpa perlu isolasi pasien maupun APD karena penularan hanya bisa lewat gigitan caplak langsung',
          'Lepaskan caplak dari tubuh kucing dengan tangan telanjang dengan cara memencetnya lalu periksa mulut kucing tanpa masker atau kacamata pelindung',
          'Tolak seluruh pasien kucing sakit dan sarankan pemilik merawat sendiri di rumah tanpa edukasi pencegahan caplak maupun pelaporan'
        ],
        correct: 0,
        explanation: 'Belum tersedia terapi antivirus spesifik yang ditetapkan sebagai standar untuk SFTS—penatalaksanaan bersifat suportif (monitoring hematologi dan fungsi organ). Karena viral load pada kucing sakit dapat ekstrem tinggi dan menular langsung ke manusia melalui darah, cairan tubuh, atau gigitan (kematian dokter hewan di Mie, Jepang 2025), praktik klinik wajib menerapkan: (1) Triase pasien berisiko, (2) Isolasi & pembatasan kontak, (3) APD lengkap berbasis penilaian risiko, (4) Disinfeksi & pengelolaan limbah infeksius, (5) Pengendalian caplak & edukasi pemilik, serta (6) Pelaporan dan konsultasi rujukan jika staf terpapar.',
        keyFact: 'Dokter hewan sering menjadi garda terdepan yang mendeteksi kasus SFTS pada hewan peliharaan sebelum sistem kesehatan masyarakat menemukannya pada manusia!'
      }
    ]
  },
  {
    id: 8,
    shortTitle: 'Prion Diseases (TSE)',
    title: 'Kasus 8: Master Misteri Ensefalopati Spongiformis Tanpa Asam Nukleat',
    species: 'Sapi, Domba, Rusa & Manusia',
    summaryDesc: 'Konformasi PrPc vs PrPsc, Proteinase K (PrP 27-30), BSE/Scrapie/Nor98/CWD/vCJD, genetika PRNP, dan protokol inaktivasi ekstrem.',
    dossier: {
      caseName: 'Berkas #08 — Lab Rujukan Neuro-Patologi & Biohazard Tingkat Tinggi',
      field: 'Dua laporan neurologis fatal tanpa demam maupun respons radang masuk bersamaan: (1) Sapi perah berumur 4 tahun yang dulu diberi pakan tambahan tepung daging-dan-tulang (MBM) mengalami tremor, hiperestesia (menendang saat diperah), ataksia tungkai belakang, hingga perilaku agresif; (2) Sekelompok domba berumur 3 tahun mengalami tremor kepala/leher dan pruritus ekstrem hingga menggaruk-garuk kulit sampai wol rontok dan lecet.',
      clinical: 'Perjalanan penyakit berlangsung lambat namun progresif dan 100% fatal. Pada sapi tidak ditemukan akumulasi agen pada jaringan limfoid perifer. Pada domba lain berusia tua yang tampak normal saat pemotongan di RPH, surveilans menemukan lesi prion terlokalisasi di serebelum tanpa keterlibatan jaringan limfoid.',
      lab: 'Agen sangat tahan terhadap radiasi UV, DNase, RNase, perebusan 100°C, dan autoklaf standar 121°C. Ekstrak otak yang diberi Proteinase K tetap menyisakan fragmen resisten 27–30 kDa pada Western blot. Histopatologi substansia grisea otak menunjukkan vakuolisasi neuron (perubahan spongiformis) dan hipertrofi/hiperplasia astrosit tanpa infiltrat sel radang.'
    },
    takeaways: [
      'Prion (Proteinaceous infectious particle) TIDAK memiliki genom asam nukleat dan tidak memicu respons imun/inflamasi inang; mencit knockout PrP kebal sempurna terhadap infeksi.',
      'Perubahan konformasi: PrPc normal (~43% α-heliks, ~3% β-sheet, larut, sensitif protease) → PrPsc patogenik (~34% α-heliks, ~43% β-sheet, tidak larut, resisten parsial Proteinase K menghasilkan PrP 27–30 kDa, membentuk agregat SAF & plak amiloid Congo Red).',
      'Scrapie (domba): ada akumulasi PrPsc di jaringan limfoid → uji antemortem biopsi membran niktitans/tonsil/mukosa rektal (>14 bulan) & resistensi genetik kodon 171/136. Nor98 (atipikal) bersifat sporadik di serebelum tanpa PrPsc limfoid. BSE (sapi, MBM): tidak ada PrPsc limfoid → diagnosis postmortem irisan otak tengah/batang otak/medula servikal; terkait erat dengan FSE (kucing) dan vCJD (manusia).',
      'Inaktivasi prion membutuhkan perlakuan ekstrem (Tabel 32.2): 1 M NaOH (>10^6–8), autoklaf 132°C selama 90 menit (>10^7,4), ekstraksi fenol (>10^6), atau Na-hipoklorit 0,5% (10^4). Formaldehida 3% dan perebusan 100°C jauh tidak memadai!'
    ],
    questions: [
      {
        tier: 'pemula',
        stepFocus: 'Langkah 1 (Pemula): Sifat Biokimia PrPc vs PrPsc & Hipotesis Protein-Only',
        prompt: 'Mengapa agen penyebab Scrapie dan BSE resisten terhadap DNase, RNase, serta radiasi UV, dan bagaimana perubahan struktur antara PrPc dan PrPsc dijelaskan?',
        options: [
          'Prion adalah protein infeksius tanpa genom asam nukleat; PrPc normal kaya α-heliks (~43%), larut, dan sensitif protease, sedangkan PrPsc kaya β-sheet (~43%), tidak larut, membentuk agregat amiloid/SAF, dan resisten parsial terhadap Proteinase K (PrP 27–30 kDa)',
          'Prion adalah virus DNA beruntai ganda ultra-kecil berukuran 40 pasang basa; PrPsc mengalami peningkatan α-heliks menjadi 80% sehingga larut dalam deterjen',
          'PrPc memiliki urutan asam amino yang sama sekali berbeda dari PrPsc karena dikode oleh genom virus luar yang menginfeksi nukleus astrosit',
          'Prion memicu respons antibodi IgG dan inflamasi purulen yang sangat hebat di substansia grisea otak'
        ],
        correct: 0,
        explanation: 'Bukti eksperimental (resistensi terhadap DNase/RNase/psoralen/UV, ukuran target radiasi kecil, serta mencit knockout PrP yang resisten infeksi) mendasari hipotesis "protein-only". Urutan asam amino primer PrPc dan PrPsc identik (dikode gen host PRNP 1 ekson), perbedaannya murni konformasi pascatranslasi: PrPc (~43% α-heliks, ~3% β-sheet, larut, sensitif protease) berubah menjadi PrPsc (~34% α-heliks, ~43% β-sheet, tidak larut, resisten Proteinase K menyisakan fragmen PrP 27–30 kDa, membentuk Scrapie-Associated Fibrils/SAF dan plak amiloid yang terwarnai Congo Red). Prion TIDAK menimbulkan respons inflamasi atau imun inang.',
        keyFact: 'Dua model replikasi prion: Hipotesis Heterodimer (Prusiner: melibatkan chaperon hipotetik "Protein X") dan Hipotesis Seeding/Nukleasi (Lansbury & Caughey: konversi cepat di permukaan multimer PrPsc pada membran sel/endosom awal).'
      },
      {
        tier: 'menengah',
        stepFocus: 'Langkah 2 (Menengah): Perbedaan Scrapie, Nor98, BSE & Pilihan Diagnostik',
        prompt: 'Mengapa uji biopsi jaringan limfoid antemortem (membran niktitans, tonsil palatina, atau mukosa rektal) bermanfaat pada Scrapie klasik domba (>14 bulan), tetapi TIDAK praktis diterapkan pada BSE sapi maupun Scrapie atipikal (Nor98)?',
        options: [
          'Karena pada Scrapie klasik, prion menumpuk lebih dulu di jaringan limfoid usus/tonsil/limpa sebelum ke SSP, sedangkan pada BSE sapi dan Nor98 tidak terjadi akumulasi PrPsc yang terdeteksi di jaringan limfoid—sehingga diagnosis BSE dilakukan postmortem pada irisan koronal otak tengah, batang otak, dan medula spinalis servikal',
          'Karena sapi tidak memiliki tonsil atau membran niktitans, sedangkan pada Scrapie klasik lesi hanya ada di serebelum tanpa pernah menyentuh jaringan limfoid',
          'Karena pada BSE sapi terdapat respons antibodi serum tinggi sejak minggu pertama sehingga biopsi limfoid digantikan tes antibodi darah',
          'Karena Nor98 adalah penyakit akibat bakteri pada domba muda yang menular sangat cepat antarkawanan melalui padang rumput'
        ],
        correct: 0,
        explanation: 'Pada Scrapie klasik (inkubasi 2–5 tahun; terkait kerentanan genetik kodon 171 dan 136), prion mula-mula bereplikasi di jaringan limfoid usus, tonsil, limpa, dan kelenjar getah bening—sehingga biopsi antemortem membran niktitans, tonsil palatina, atau mukosa rektal berguna pada domba >14 bulan. Sebaliknya, pada BSE (sumber pakan tepung daging-dan-tulang/MBM; usia terserang umumnya 3–5 tahun) tidak ada akumulasi PrPsc di jaringan limfoid; diagnosis rutin dilakukan postmortem menggunakan irisan koronal otak tengah, batang otak, dan medula spinalis servikal (histopatologi H&E, IHC anti-PrP, ELISA, Western blot). Nor98 (scrapie atipikal) adalah gangguan sporadik tidak menular pada domba tua dengan akumulasi PrPSc di serebelum dan tanpa keterlibatan limfoid.',
        keyFact: 'Penyakit prion hewan lainnya: Chronic Wasting Disease (CWD pada rusa bagal, rusa ekor putih, elk, moose di Amerika Utara—sangat menular antar-cervid, gejala menggertakkan gigi, poliuria, polidipsia, emasiasi) dan Transmissible Mink Encephalopathy (TME).'
      },
      {
        tier: 'mahir',
        stepFocus: 'Langkah 3 (Mahir): Keterkaitan BSE–vCJD, Genetika PRNP & Pola Manifestasi',
        prompt: 'Bagaimana bukti biologis dan molekuler membuktikan hubungan kausatif antara BSE pada sapi dengan variant Creutzfeldt-Jakob Disease (vCJD) pada manusia serta membedakannya dari CJD sporadik/familial?',
        options: [
          'vCJD menyerang usia lebih muda (19–45 vs rata-rata 63 tahun pada sCJD), durasi lebih lama (~14 vs 6 bulan), gejala awal psikiatris, lesi plak neural florid, dan menghasilkan pola Western blot serta profil lesi/inkubasi identik pada mencit seperti BSE (juga FSE pada kucing/ungulata kebun binatang), berbeda dari sCJD/familial (mutasi PRNP seperti P102L pada GSS atau D178N pada FFI)',
          'vCJD selalu disebabkan oleh mutasi genetik kodon 102 turun-temurun tanpa pernah berkaitan dengan paparan oral produk sapi maupun jaringan saraf',
          'BSE tidak pernah mampu menginfeksi spesies lain seperti kucing (FSE) maupun mencit transgenik yang membawa PrPc manusia',
          'Semua bentuk CJD (85% sporadik, 15% familial, iatrogenik, dan vCJD) memiliki usia onset dan pola fragmen Western blot yang identik sempurna'
        ],
        correct: 0,
        explanation: 'Tiga pola manifestasi penyakit prion: Infeksius (kuru suku Fore Papua Nugini, iatrogenik CJD via instrumen bedah saraf/dura mater/hormon pertumbuhan kadaver, dan vCJD), Familial (mutasi autosomal dominan PRNP: ~15% CJD, GSS kodon P102L dengan plak Maltese-cross, dan FFI D178N), serta Sporadik (~85% CJD, Nor98, BSE atipikal sapi tua ≥8 tahun). Bukti kaitan BSE → vCJD: profil lesi & inkubasi pada inokulasi mencit serta 1 dari 4 pola Western blot pasca Proteinase K identik antara BSE sapi, FSE kucing, ungulata kebun binatang, kera macaque, dan pasien vCJD manusia—berbeda dengan sCJD. Polimorfisme kodon 129 (M/V) juga memodulasi kerentanan.',
        keyFact: 'Pada tahun 1997, pemerintah Inggris menetapkan agen BSE harus dianggap sebagai patogen manusia—pekerja lab wajib menerapkan standar keselamatan kerja seperti untuk CJD.'
      },
      {
        tier: 'master',
        stepFocus: 'Langkah 4 (Master): Protokol Dekontaminasi Ekstrem & Kontrol Pakan Ruminansia',
        prompt: 'Instrumen bedah saraf dan meja nekropsi baru saja terkontaminasi jaringan otak sapi suspek BSE. Berdasarkan Tabel 32.2 Efek Perlakuan Fisik & Kimia terhadap Infektivitas Prion, prosedur inaktivasi dan kontrol epidemiologis manakah yang BENAR-BENAR efektif?',
        options: [
          'Gunakan perlakuan ekstrem seperti 1 M NaOH (reduksi >10^6–8), autoklaf 132°C selama 90 menit (reduksi >10^7,4), atau ekstraksi fenol (>10^6)—jangan mengandalkan formaldehida 3%, eter, atau perebusan 100°C; untuk kontrol di populasi, larang total daging/jeroan/MBM asal ruminansia dalam pakan ternak',
          'Rendam instrumen dalam formaldehida 3% atau rebus 100°C selama 60 menit karena sudah mengurangi infektivitas hingga >10^8, lalu olah sisa jaringan sapi menjadi pakan tepung tulang setelah dipanaskan 80°C',
          'Lakukan autoklaf rutin 121°C selama 15 menit atau paparkan sinar UV selama 1 jam agar seluruh PrPsc hancur sempurna',
          'Vaksinasi seluruh sapi dengan vaksin formalin otak domba agar terbentuk antibodi penetral PrPsc dan izinkan ekspor MBM tanpa pembatasan'
        ],
        correct: 0,
        explanation: 'Prion sangat tahan terhadap disinfektan rutin dan panas standar: pemanasan 80°C 60 menit hanya menurunkan infektivitas 10^1, formaldehida 3% & ekstraksi eter hanya 10^2, dan perebusan 100°C 60 menit hanya 10^3,4 (bahkan pemrosesan histopatologik hanya 10^2,6—jaringan formalin tetap infeksius!). Inaktivasi efektif (Tabel 32.2) memerlukan 1 M NaOH (>10^6–8), autoklaf 132°C selama 90 menit (>10^7,4), ekstraksi fenol (>10^6), atau natrium hipoklorit 0,5% (10^4). Di sisi pengendalian populasi, pelarangan tepung daging-dan-tulang (MBM) asal ruminansia di Inggris menurunkan BSE drastis dari ~6.600 per juta sapi dewasa (1992) menjadi 7,5 per juta (2008).',
        keyFact: 'Ingat sejarah 1935 di Skotlandia: >1.500 kasus scrapie iatrogenik muncul akibat vaksin louping ill yang diinaktivasi formalin dari otak domba—membuktikan formalin TIDAK menginaktivasi prion!'
      }
    ]
  }
];

window.POCKETBOOK_DATA = {
  overview: [
    {
      penyakit: 'IBR (BHV-1)',
      famili: 'Herpesviridae / Alphaherpesvirinae (Varicellovirus)',
      genom: 'dsDNA beramplop; replikasi di NUKLEUS',
      inang: 'Sapi (Zoonosis: Tidak)',
      ruteVektor: 'Aerosol/nasal, kontak, genital/IB (semen); LATEN di ganglia saraf (LR gene)',
      gejalaKhas: '"Red nose", leleran mukopurulen, konjungtivitis, IPV/IPB, abortus',
      ujiUtama: 'Isolasi sel MDBK (CPE grape-like cluster), IPMA (+ coklat), PCR gB, ELISA/VN; DIVA delesi gE'
    },
    {
      penyakit: 'BVDV - MD',
      famili: 'Flaviviridae / Pestivirus',
      genom: 'ssRNA beramplop (40–50 nm); replikasi di SITOPLASMA (reseptor CD46 & heparan sulfat)',
      inang: 'Sapi, ruminansia, babi (Zoonosis: Tidak)',
      ruteVektor: 'Sekresi/ekskresi, transplasental, semen PI; biotipe NCP (PI) + superinfeksi CP → MD',
      gejalaKhas: 'Akut ringan; fetus: hipoplasia serebelar (100–150 hr); MD: diare profus berdarah fatal',
      ujiUtama: 'ELISA Ag (mAb gp80) & Ab (PI: Ab - / Ag +++), IPMA sel turbinata, RT-PCR 5\' UTR'
    },
    {
      penyakit: 'Arbovirus (JE, WNV, ASF, CCHF, BT)',
      famili: 'Flaviviridae, Sedoreoviridae, Phenuiviridae, Nairoviridae, Asfarviridae (dsDNA)',
      genom: 'Mayoritas RNA (+ssRNA / −ssRNA / dsRNA); KECUALI ASF (dsDNA)',
      inang: 'Multi-spesies; JE/WNV/CCHF/RVF = ZOONOSIS (kuda & manusia dead-end pada JE/WNV)',
      ruteVektor: 'Transmisi BIOLOGIS (butuh EIP 7–14 hr) oleh Nyamuk (Culex/Aedes), Culicoides, Caplak (Hyalomma/Ornithodoros)',
      gejalaKhas: 'JE: abortus/orkitis babi, ensefalitis kuda; WNV: mati burung gagak, ataksia kuda; CCHF: demam berdarah manusia',
      ujiUtama: 'EDTA darah (viremia), IgM-capture ELISA (kuda), otak (RT-PCR/IHC), konfirmasi ELISA Flavivirus dg PRNT'
    },
    {
      penyakit: 'Vesicular Stomatitis (VSV)',
      famili: 'Rhabdoviridae / Vesiculovirus',
      genom: '−ssRNA bentuk peluru (±180×65 nm), gen 3\'–N–P–M–G–L–5\'; sitoplasma',
      inang: 'Kuda, Sapi, Babi (dewasa); ZOONOSIS (gejala mirip flu tanpa vesikel)',
      ruteVektor: 'Kontak langsung, fomites, serangga (Lutzomyia, Simulium, Culicoides); berhenti saat first frost',
      gejalaKhas: 'Vesikel & ulkus di mulut, moncong babi, pita koroner (pincang), puting (mastitis); mirip PMK!',
      ujiUtama: 'RT-PCR, IS-ELISA, isolasi pada Vero + BHK-21 + IB-RS-2 (CPE 48–72 jam), serologi berpasangan'
    },
    {
      penyakit: 'Lumpy Skin Disease (LSD)',
      famili: 'Poxviridae / Chordopoxvirinae (Capripoxvirus)',
      genom: 'dsDNA linear (~150 kb) bentuk bata; replikasi di SITOPLASMA (viral factories)',
      inang: 'Sapi (Bos taurus > indicus) & kerbau; Zoonosis: TIDAK',
      ruteVektor: 'Vektor MEKANIS utama (lalat pengisap darah, nyamuk, caplak); semen; tanpa latensi',
      gejalaKhas: 'Demam >41°C, limfadenopati, nodul keras rata 0,5–5 cm → nekrosis "sit-fast", infertilitas',
      ujiUtama: 'PCR/real-time PCR nodul/keropeng (4°C), histopatologi (formalin 10% terpisah: inklusi intrasitoplasmik)'
    },
    {
      penyakit: 'Emerging (H5N1, Nipah, PPR, ASF)',
      famili: 'Orthomyxoviridae, Paramyxoviridae (Nipah & PPR), Asfarviridae',
      genom: 'H5N1 (−ssRNA 8 seg), Nipah/PPR (−ssRNA), ASF (dsDNA)',
      inang: 'Unggas/sapi perah/kucing/mamalia laut (H5N1); kelelawar/babi/manusia (Nipah); kambing/domba (PPR)',
      ruteVektor: 'Spillover satwa liar, susu mentah (H5N1 sapi), nira/buah (Nipah), produk babi/swill (ASF)',
      gejalaKhas: 'H5N1 sapi: susu kental/turun & kucing mati; PPR: stomatitis erosif & diare; Nipah: respirasi/neuro',
      ujiUtama: 'Surveilans susu tangki (H5N1), RT-PCR, serologi, pelaporan iSIKHNAS & WOAH-WAHIS'
    },
    {
      penyakit: 'SFTS',
      famili: 'Phenuiviridae / Bandavirus (Dabie bandavirus)',
      genom: '−ssRNA / ambisense 3 segmen: L (RdRp), M (Gn/Gc), S (N & NSs anti-IFN)',
      inang: 'Kucing (berat ~60–62,5% fatal), anjing (sering subklinis), satwa liar; ZOONOSIS (CFR 6–12%)',
      ruteVektor: 'Caplak Haemaphysalis longicornis (& H. flava); penularan langsung darah/gigitan hewan ke vet!',
      gejalaKhas: 'Demam akut, anoreksia, muntah, IKTERUS berat (kucing), trombositopenia, leukopenia, enzim hati naik',
      ujiUtama: 'RT-PCR / real-time RT-PCR (darah/saliva/swab akut; viral load kucing s.d. 10¹¹/mL), serum berpasangan'
    },
    {
      penyakit: 'Prion Diseases (TSE)',
      famili: 'Tidak berfamili (Partikel protein infeksius / tanpa asam nukleat)',
      genom: 'TIDAK ADA DNA/RNA; konformasi PrPc (α-heliks) → PrPsc (β-sheet, resisten Proteinase K)',
      inang: 'Domba/kambing (Scrapie), Sapi (BSE), Rusa/Elk (CWD), Kucing (FSE), Manusia (CJD/vCJD/GSS/FFI/Kuru)',
      ruteVektor: 'Pakan MBM terkontaminasi (BSE), oral/padang rumput/plasenta (Scrapie), genetik PRNP, iatrogenik, sporadik',
      gejalaKhas: 'Progresif lambat 100% fatal: pruritus/wol rontok (Scrapie), hiperestesia/ataksia (BSE), vakuolisasi spongiformis tanpa radang',
      ujiUtama: 'Postmortem irisan otak (IHC anti-PrP, Western blot PrP 27–30, H&E); antemortem biopsi limfoid HANYA untuk Scrapie klasik (>14 bln)'
    }
  ],
  diagnostics: [
    {
      title: '1. Interpretasi 4 Kuadran Serologi BVDV (ELISA Ag vs Ab)',
      items: [
        'Infeksi Persisten (PI): Antibodi (-) | Antigen (+++) → hewan imunotoleran & penular seumur hidup!',
        'Tidak Terinfeksi (Tidak Divaksin): Antibodi (-) | Antigen (-)',
        'Tidak Terinfeksi (Divaksin): Antibodi (+) | Antigen (-)',
        'Infeksi Akut (Transien): Antibodi (+++ pada 2–3 minggu pascainfeksi) | Antigen (++)',
        'Catatan Lab: ELISA Antigen melapisi mikroplate dengan mAb spesifik gp80; IPMA pakai sel turbinata sapi ((+) sitoplasma cokelat); RT-PCR target 5\' UTR.'
      ]
    },
    {
      title: '2. Protokol Sampel & Uji Khas IBR (BHV-1) & LSD (LSDV)',
      items: [
        'IBR Swab & Semen: Swab nasal/genital dijaga dingin 4°C; SEMEN wajib diencerkan 10x dengan FBS (karena sifat sitotoksik semen pada kultur sel).',
        'IBR IPMA & PCR: Sel MDBK + mAb anti-BHV1 + protein G-HRP → (+) sitoplasma cokelat. PCR gB: 94–95°C (15–30d), 50–65°C (10–30d), 72°C (20–40 siklus).',
        'IBR DIVA (delesi gen gE): Vaksinasi saja = anti-gE (-); Terinfeksi = anti-gE (+). Kelemahan ELISA gE: sensitivitas ~70%, respons lemah, antibodi tertunda hingga 42 hari.',
        'LSD Sampel: Biopsi nodul/keropeng (PCR/isolasi) dijaga dingin 4°C dan DIPISAH dari sampel formalin buffer netral 10% (histopatologi). Virus dapat diisolasi s.d. ~35 hari dari nodul.'
      ]
    },
    {
      title: '3. Matriks Sampel Arbovirus & Peringatan Penting',
      items: [
        'Darah EDTA → RT-PCR/isolasi: BT, AHS, EHD, BEF, RVF (harus saat fase viremia).',
        'Serum IgM → IgM-capture ELISA: WNV & EEE pada kuda; Serum berpasangan (2–3 mgg) → ELISA/VN (titer naik).',
        'Otak & Medula Spinalis → RT-PCR, IHC, histopatologi: JE, WNV, EEE/WEE pada kasus ensefalitis fatal.',
        'Serum Pre-kolostral & Otak Fetus → Antibodi & RT-PCR: Akabane, Schmallenberg, BTV.',
        'Jebakan Diagnostik: (1) Dead-end hosts (kuda/manusia) berviremia rendah sehingga PCR darah bisa negatif; (2) Reaksi silang Flavivirus di ELISA dikonfirmasi dengan PRNT; (3) RVF & CCHF butuh biosafety tinggi!'
      ]
    },
    {
      title: '4. Uji VSV, SFTS & Prion (TSE)',
      items: [
        'VSV Transport: Cairan/epitel vesikel dalam TBTB/MEM/buffer fosfat; ice pack bila tiba ≤48 jam, dry ice (beku) bila >48 jam. Serologi antibodi mulai hari ke-4–8 (serum berpasangan jarak 7–14 hari).',
        'SFTS: Konfirmasi akut dengan RT-PCR / real-time RT-PCR darah, saliva, atau swab (kucing bisa mencapai 10¹¹ salinan RNA/mL) + profil hematologi (trombositopenia, leukopenia, enzim hati/CK/bilirubin tinggi).',
        'Prion (BSE vs Scrapie): BSE tidak menumpuk di jaringan limfoid → periksa irisan koronal otak tengah, batang otak, medula servikal (H&E, IHC, ELISA, Western blot PrP 27–30 pasca Proteinase K). Scrapie klasik bisa biopsi membran niktitans/tonsil/rektal (>14 bln).'
      ]
    }
  ],
  ddx: [
    {
      title: 'A. Penyakit Vesikular Lintas Spesies (VSV vs FMD/PMK vs SVD vs VES)',
      rows: [
        ['Vesicular Stomatitis (VSV)', 'Kuda, Sapi, Babi (Manusia: mirip flu tanpa vesikel)', 'CPE pada Vero, BHK-21, DAN IB-RS-2', 'Secara klinis pada sapi & babi identik PMK; adanya lesi pada KUDA sangat mengarah ke VSV!'],
        ['Foot-and-Mouth Disease (FMD/PMK)', 'Sapi, Babi, Domba, Kambing (BUKAN kuda)', 'CPE pada BHK-21 dan IB-RS-2', 'Sangat menular, wajib lapor (notifiable); Indonesia aktif 2022–2026'],
        ['Swine Vesicular Disease (SVD)', 'Hanya Babi', 'CPE HANYA pada IB-RS-2', 'Tidak menyerang sapi atau kuda'],
        ['VES & Senecavirus A', 'Babi', 'Uji molekuler/serologi spesifik', 'Tidak dapat dibedakan dari lesi klinis saja']
      ]
    },
    {
      title: 'B. Lesi Nodular Kulit Sapi (LSD vs Pseudo-LSD vs Parapox vs Orthopox)',
      rows: [
        ['Lumpy Skin Disease (LSDV)', 'Capripoxvirus (Poxviridae)', 'Nodul firm rata 0,5–5 cm, limfadenopati, demam >41°C, "sit-fast"', 'Badan inklusi eosinofilik INTRASITOPLASMIK + vaskulitis dermal'],
        ['Pseudo-LSD (BoHV-2)', 'Herpesvirus (bovine herpes mammillitis)', 'Umumnya lebih ringan dan superfisial', 'Pembentukan sinsitia + badan inklusi INTRANUKLEAR'],
        ['Bovine Papular Stomatitis / Pseudocowpox', 'Parapoxvirus', 'Lesi papular/keropeng lokal (mulut/puting)', 'Morfologi virion khas Parapoxvirus'],
        ['Cowpox / Vaccinia', 'Orthopoxvirus', 'Jarang, umumnya lokal tidak generalisata', 'Riwayat paparan spesifik & konfirmasi PCR']
      ]
    },
    {
      title: 'C. Penyakit Prion (Scrapie Klasik vs Nor98 vs BSE Klasik vs vCJD vs sCJD)',
      rows: [
        ['Scrapie Klasik', 'Domba/kambing (inkubasi 2–5 thn)', 'Pruritus berat, wol rontok, tremor, ataksia; genetik kodon 171 & 136', 'Akumulasi PrPsc di jaringan limfoid (antemortem biopsi bisa pada >14 bln) & medula'],
        ['Nor98 (Scrapie Atipikal)', 'Domba tua (sering normal klinis)', 'Sporadik, tidak menular antarkawanan', 'Akumulasi di SEREBELUM; TIDAK ada PrPsc di jaringan limfoid'],
        ['BSE Klasik ("Sapi Gila")', 'Sapi dewasa (3–5 thn), asal MBM', 'Tremor, hiperestesia, agresif, ataksia hindlimb', 'Lesi otak tengah/batang otak/servikal; TIDAK ada PrPsc limfoid'],
        ['vCJD vs sCJD (Manusia)', 'vCJD: 19–45 thn (~14 bln) | sCJD: ~63 thn (~6 bln)', 'vCJD: gejala psikiatris awal, plak neural florid', 'vCJD memiliki pola Western blot identik dengan BSE sapi & FSE kucing']
      ]
    }
  ],
  situasi: {
    outbreaks: [
      { tanggal: 'Jul–Agst 2025 & Jul 2026', wilayah: 'Vietnam', penyakit: 'ASF', info: '972 kasus outbreak selama 2025 + 514 kasus di pertengahan Juli 2026; seluruh 34 provinsi terdampak.' },
      { tanggal: 'Okt 2025', wilayah: 'Taiwan (Taichung)', penyakit: 'ASF', info: 'Outbreak pertama akibat produk babi ilegal melalui limbah makanan; larangan perdagangan babi.' },
      { tanggal: 'Nov 2025', wilayah: 'Vietnam → Thailand', penyakit: 'PPR', info: 'Pertama masuk kawasan ASEAN. Indonesia masih bebas & TIDAK punya stok vaksin → deteksi dini kunci!' },
      { tanggal: '2025', wilayah: 'Jepang (Prefektur Mie)', penyakit: 'SFTS', info: 'Dokter hewan meninggal dunia setelah menangani kucing terinfeksi SFTS (transmisi langsung kucing→manusia).' },
      { tanggal: 'Okt 2025–Jan 2026', wilayah: 'Heard Island (Sub-Antartika)', penyakit: 'H5N1 2.3.4.4b', info: 'Diperkirakan 13.359 anak anjing laut gajah selatan mati (mortalitas hingga 97% di beberapa koloni).' },
      { tanggal: 'Jan 2026', wilayah: 'Bali, Indonesia', penyakit: 'LSD', info: 'Deteksi pertama di Bali tanggal 13 Januari 2026 (masuk Indonesia sejak 2022 di Riau, kini 21 provinsi).' },
      { tanggal: 'Jan 2026', wilayah: 'Belanda (Friesland)', penyakit: 'H5N1 Sapi Perah', info: 'Antibodi H5N1 terdeteksi pada sapi perah setelah kucing di peternakan mati (kasus pertama di luar Amerika Utara).' },
      { tanggal: 'Jan–Feb 2026', wilayah: 'India & Bangladesh', penyakit: 'Nipah', info: 'Klaster 2 kasus di West Bengal, India (Jan); 1 kasus fatal di Bangladesh terkait konsumsi nira kurma mentah (Feb).' },
      { tanggal: 'Jan–Mei 2026', wilayah: 'Indonesia (Jatim & Riau)', penyakit: 'FMD (PMK)', info: 'Peningkatan kasus menjelang Idul Adha (Jatim 839 kasus Jan, Riau 758 Mei); alokasi ~5,6 juta dosis vaksin.' },
      { tanggal: 'Jan–Agst 2026', wilayah: 'Bali, Indonesia', penyakit: 'Rabies', info: 'Status Darurat Rabies: 45.365 kasus gigitan dan 7 kematian manusia.' },
      { tanggal: 'Jan–Okt 2026', wilayah: 'Indonesia & Filipina', penyakit: 'ASF', info: 'Indonesia 32/38 provinsi (impor babi Spanyol dilarang Jan 2026); Filipina aktif di 24 provinsi (Okt 2026); Jepang satu-satunya bebas ASF di Asia.' },
      { tanggal: '20 Jun 2026', wilayah: 'Australia (WA & SA)', penyakit: 'H5N1 2.3.4.4b', info: 'Deteksi pertama di daratan Australia (brown skua & giant petrel) melalui jalur burung laut Samudra Selatan.' }
    ],
    prionInactivation: [
      { perlakuan: '1 M NaOH', reduksi: '> 10⁶–⁸ (Sangat Efektif)' },
      { perlakuan: 'Autoklaf 132°C selama 90 menit', reduksi: '> 10⁷·⁴ (Sangat Efektif)' },
      { perlakuan: 'Ekstraksi Fenol', reduksi: '> 10⁶ (Sangat Efektif)' },
      { perlakuan: 'Autoklaf 132°C selama 60 menit', reduksi: '10⁶·⁵' },
      { perlakuan: 'Autoklaf 121°C selama 90 menit', reduksi: '10⁵·⁶' },
      { perlakuan: 'Natrium Hipoklorit 0,5%', reduksi: '10⁴' },
      { perlakuan: 'Perebusan 100°C selama 60 menit', reduksi: '10³·⁴ (Tidak Memadai)' },
      { perlakuan: 'Pemrosesan Histopatologik', reduksi: '10²·⁶ (Jaringan Tetap Infeksius)' },
      { perlakuan: 'Formaldehida 3% / Ekstraksi Eter', reduksi: '10² (Tidak Efektif untuk Prion)' },
      { perlakuan: 'Pemanasan 80°C selama 60 menit / β-propiolakton 1%', reduksi: '10¹ (Tidak Efektif)' }
    ]
  }
};
