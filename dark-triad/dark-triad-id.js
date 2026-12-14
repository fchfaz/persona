const traits = {
    narc: {
        name: 'Narsisisme',
        letter: 'N',
        color: 'var(--narc)',
        definition: 'Narsisisme subklinis mencakup rasa kebesaran diri, perasaan berhak diistimewakan, keinginan mendominasi, dan kebutuhan kuat akan kekaguman. Berbeda dengan gangguan klinis, sifat ini ada dalam berbagai tingkat pada masyarakat umum.',
        hi: 'Skormu menunjukkan sifat narsistik yang tinggi, ditandai oleh rasa unggul yang kuat, keinginan untuk dikagumi, dan kecenderungan mendahulukan kepentingan serta status pribadi. Dalam kadar wajar, sifat ini bisa mendorong ambisi dan percaya diri. Namun pada tingkat tinggi, hal ini dapat merusak hubungan dan mengurangi empati.',
        mid: 'Sifat narsistikmu berada pada tingkat sedang. Kamu memiliki rasa percaya diri yang sehat dan fokus pada tujuanmu, tetapi tetap diimbangi dengan kepedulian yang tulus kepada orang lain.',
        lo: 'Sifat narsistikmu rendah. Kamu cenderung rendah hati, tidak terlalu mengejar status atau pujian, dan nyaman berbagi apresiasi dengan orang lain.',
        interpersonal: 'Narsisisme tinggi sering tampak lewat harapan untuk mendapat perlakuan khusus, kepekaan terhadap kritik, dan kecenderungan mendominasi situasi sosial.',
        research: 'Penelitian mengaitkan narsisisme subklinis dengan keberanian tampil sebagai pemimpin, ekstraversi, dan kesan awal yang meyakinkan, tetapi juga dengan kepuasan hubungan jangka panjang yang lebih rendah.',
    },
    mach: {
        name: 'Machiavellianisme',
        letter: 'M',
        color: 'var(--mach)',
        definition: 'Dinamai dari Niccolò Machiavelli, sifat ini menggambarkan cara berpikir yang strategis dan manipulatif terhadap orang lain, seperti mendahulukan kepentingan diri, memandang hubungan sebagai sarana, serta bersedia memakai tipu daya demi mencapai tujuan.',
        hi: 'Skormu menunjukkan kecenderungan Machiavellianisme yang tinggi, dengan pola pikir penuh perhitungan, nyaman memengaruhi orang lain, dan cenderung menilai hubungan dari manfaatnya. Kamu mungkin pandai berstrategi dalam situasi sosial, tetapi orang lain bisa merasa sekadar dimanfaatkan.',
        mid: 'Kecenderungan Machiavellianisme kamu berada di tingkat sedang. Kamu bisa berpikir strategis saat dibutuhkan, tetapi umumnya lebih memilih berinteraksi secara jujur.',
        lo: 'Sifat Machiavellianisme kamu rendah. Kamu cenderung berbicara apa adanya, tidak menyukai tipu daya, dan lebih menghargai hubungan yang tulus daripada taktik sosial.',
        interpersonal: 'Machiavellianisme tinggi berkaitan dengan pendekatan sosial yang sabar dan penuh perhitungan, sering kali menyembunyikan niat asli di balik sikap yang ramah.',
        research: 'Machiavellianisme berkorelasi dengan perilaku politis di tempat kerja, kecerdikan berstrategi, tingkat keramahan yang lebih rendah, dan dalam konteks tertentu, keberhasilan di lingkungan yang sangat kompetitif.',
    },
    psych: {
        name: 'Psikopati',
        letter: 'P',
        color: 'var(--psych)',
        definition: 'Psikopati subklinis mencakup impulsivitas, pencarian sensasi, empati yang rendah, dan sikap tidak acuh. Hal ini berbeda dengan gangguan klinis dan hanya menggambarkan kecenderungan umum untuk berani mengambil risiko serta kurang terpengaruh secara emosional.',
        hi: 'Skormu mencerminkan sifat psikopati subklinis yang tinggi, ditandai oleh kurangnya kepekaan terhadap kesulitan orang lain, keberanian mengambil risiko atau melanggar aturan, dan sikap menjaga jarak emosional. Sifat ini dapat melahirkan ketegasan, tetapi sering membawa dampak buruk bagi hubungan dan etika.',
        mid: 'Skor psikopati subklinismu berada di tingkat sedang. Kamu cukup tenang menghadapi risiko dan tidak mudah panik, namun tetap memiliki empati dan kepedulian terhadap orang lain.',
        lo: 'Skor psikopati subklinismu rendah. Kamu cenderung peka secara emosional, berhati-hati terhadap risiko, dan mudah berempati kepada orang lain.',
        interpersonal: 'Psikopati subklinis tinggi sering tampak sebagai pesona pribadi yang berpadu dengan sikap dingin secara emosional, kebiasaan melanggar aturan, dan minimnya rasa bersalah.',
        research: 'Psikopati subklinis berkorelasi dengan toleransi risiko, keberanian mencari tantangan, kecemasan yang rendah, serta ketenangan dalam profesi tertentu seperti bedah atau penegakan hukum.',
    },
};

const questions = [
    { trait: 'narc', text: 'Saya tahu diri saya istimewa dan pantas mendapat pengakuan lebih besar daripada yang biasanya saya terima.' },
    { trait: 'narc', text: 'Saya senang menjadi pusat perhatian dalam suatu kelompok.' },
    { trait: 'narc', text: 'Saya berharap orang lain memperlakukan saya sesuai dengan kemampuan dan posisi saya.' },
    { trait: 'narc', text: 'Saya merasa mudah memengaruhi atau memanipulasi orang lain jika itu menguntungkan saya.' },
    { trait: 'narc', text: 'Saya merasa lebih mampu daripada kebanyakan orang yang saya kenal.' },
    { trait: 'narc', text: 'Saya menuntut rasa hormat yang memang menjadi hak saya.' },
    { trait: 'narc', text: 'Orang-orang sering melihat saya sebagai pemimpin alami.' },
    { trait: 'narc', text: 'Saya cenderung ingin dikagumi oleh orang lain.' },
    { trait: 'narc', text: 'Saya merasa kesal ketika orang lain tidak mengakui bakat saya.' },
    { trait: 'mach', text: 'Saya cenderung memanipulasi orang lain untuk mendapatkan apa yang saya inginkan.' },
    { trait: 'mach', text: 'Saya pernah menggunakan tipu daya atau kebohongan untuk mendapatkan keinginan saya.' },
    { trait: 'mach', text: 'Pujian atau sanjungan adalah cara yang efektif untuk mendapatkan apa yang diinginkan.' },
    { trait: 'mach', text: 'Saya bersedia bersikap tidak jujur jika hal itu menguntungkan saya.' },
    { trait: 'mach', text: 'Saya suka mengetahui kelemahan orang lain agar bisa memanfaatkannya.' },
    { trait: 'mach', text: 'Saya pikir orang lain perlu dimanfaatkan secara strategis untuk mencapai tujuan.' },
    { trait: 'mach', text: 'Saya menghindari konfrontasi langsung, tetapi bersedia menjatuhkan orang lain bila perlu.' },
    { trait: 'mach', text: 'Saya percaya bahwa tujuan membenarkan cara dalam sebagian besar situasi.' },
    { trait: 'mach', text: 'Saya tahu cara mengatur situasi sosial demi keuntungan pribadi.' },
    { trait: 'psych', text: 'Saya jarang merasa menyesal ketika menyakiti seseorang.' },
    { trait: 'psych', text: 'Saya cenderung bertindak spontan tanpa memikirkan akibatnya.' },
    { trait: 'psych', text: 'Saya senang mengambil risiko, meskipun berpotensi menimbulkan masalah.' },
    { trait: 'psych', text: 'Saya tidak terlalu terganggu oleh penderitaan orang lain.' },
    { trait: 'psych', text: 'Saya sering melanggar aturan dan tidak merasa bersalah karenanya.' },
    { trait: 'psych', text: 'Saya tetap bisa bersikap tenang secara alami dalam situasi berbahaya.' },
    { trait: 'psych', text: 'Saya merasa sulit ikut merasakan luka emosional orang lain.' },
    { trait: 'psych', text: 'Saya bisa bersikap menawan untuk meluluhkan orang lain meski sebenarnya tidak peduli pada mereka.' },
    { trait: 'psych', text: 'Saya menjalani hidup untuk hari ini tanpa terlalu memikirkan dampak jangka panjang.' },
];

const state = {
    currentIndex: 0,
    answers: new Array(questions.length).fill(null),
};

const dom = {
    startScreen: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz'),
    result: document.getElementById('result'),
    startButton: document.getElementById('start-btn'),
    backButton: document.getElementById('btn-back'),
    nextButton: document.getElementById('btn-next'),
    restartButton: document.getElementById('restart-btn'),
    counter: document.getElementById('q-counter'),
    questionNumber: document.getElementById('q-num'),
    questionText: document.getElementById('q-text'),
    traitBadge: document.getElementById('trait-badge'),
    traitTag: document.getElementById('q-trait-tag'),
    progressFill: document.getElementById('progress-fill'),
    likertButtons: document.getElementById('likert-btns'),
    headline: document.getElementById('res-headline'),
    description: document.getElementById('res-desc'),
    scores: document.getElementById('dark-scores'),
    detail: document.getElementById('result-detail'),
};

document.addEventListener('DOMContentLoaded', function () {
    dom.startButton.addEventListener('click', openQuiz);
    dom.backButton.addEventListener('click', previousQuestion);
    dom.nextButton.addEventListener('click', nextQuestion);
    dom.restartButton.addEventListener('click', restartQuiz);
    document.addEventListener('keydown', handleQuizKeydown);
    updateQuestion();
});

function isDesktopInput() {
    var hasFineHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var isPrimaryCoarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    var isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
    return Boolean(hasFineHover && !isPrimaryCoarse && !isMobileUA);
}

function handleQuizKeydown(e) {
    if (!isDesktopInput()) return;
    if (e.ctrlKey || e.metaKey || e.altKey || e.shiftKey) return;
    var target = e.target;
    if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable)) return;
    if (document.getElementById('persona-img-modal')) return;
    if (getComputedStyle(dom.quiz).display === 'none' || getComputedStyle(dom.result).display !== 'none') return;
    if (!/^[1-5]$/.test(e.key)) return;

    var buttons = dom.likertButtons.querySelectorAll('.likert-btn');
    var btn = buttons[Number(e.key) - 1];
    if (btn) {
        e.preventDefault();
        btn.click();
    }
}

function openQuiz() {
    dom.startScreen.style.display = 'none';
    dom.quiz.style.display = 'block';
    updateQuestion();
}

var badgeLabels = { narc: 'NARSISISME', mach: 'MACHIAVELLIANISME', psych: 'PSIKOPATI' };

function updateQuestion() {
    var q = questions[state.currentIndex];
    var t = traits[q.trait];
    var answered = state.answers[state.currentIndex];

    dom.counter.textContent = (state.currentIndex + 1) + ' / ' + questions.length;
    dom.questionNumber.textContent = String(state.currentIndex + 1).padStart(2, '0');
    dom.questionText.textContent = q.text;
    dom.traitBadge.textContent = badgeLabels[q.trait];
    dom.traitBadge.style.color = t.color;
    dom.traitTag.textContent = t.letter;
    dom.traitTag.style.color = t.color;
    dom.progressFill.style.width = (state.currentIndex / questions.length * 100) + '%';
    dom.progressFill.style.background = t.color;
    dom.backButton.disabled = state.currentIndex === 0;
    dom.nextButton.disabled = answered === null;
    dom.nextButton.textContent = state.currentIndex === questions.length - 1 ? 'Lihat hasil →' : 'Lanjut →';

    dom.likertButtons.innerHTML = '';
    for (var score = 1; score <= 5; score++) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'likert-btn';
        btn.textContent = score;
        if (answered === score) {
            btn.classList.add('selected');
            btn.style.background = t.color;
            btn.style.borderColor = t.color;
            btn.style.color = 'var(--on-accent)';
        }
        btn.addEventListener('click', makePick(score));
        dom.likertButtons.appendChild(btn);
    }
}

function makePick(value) {
    return function () {
        state.answers[state.currentIndex] = value;
        dom.nextButton.disabled = false;
        updateSelectedBtn(value);
    };
}

function updateSelectedBtn(value) {
    var t = traits[questions[state.currentIndex].trait];
    document.querySelectorAll('.likert-btn').forEach(function (btn, idx) {
        var score = idx + 1;
        btn.classList.toggle('selected', score === value);
        btn.style.background = score === value ? t.color : '';
        btn.style.borderColor = score === value ? t.color : '';
        btn.style.color = score === value ? 'var(--on-accent)' : '';
    });
}

function nextQuestion() {
    if (state.answers[state.currentIndex] === null) return;
    if (state.currentIndex < questions.length - 1) {
        state.currentIndex += 1;
        updateQuestion();
    } else {
        showResult();
    }
}

function previousQuestion() {
    if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        updateQuestion();
    }
}

function computeScores() {
    var totals = { narc: 0, mach: 0, psych: 0 };
    var counts = { narc: 0, mach: 0, psych: 0 };
    questions.forEach(function (q, idx) {
        var ans = state.answers[idx];
        if (ans === null) return;
        totals[q.trait] += ans;
        counts[q.trait] += 1;
    });
    var result = {};
    Object.keys(totals).forEach(function (key) {
        var max = counts[key] * 5;
        result[key] = max > 0 ? Math.round(totals[key] / max * 100) : 0;
    });
    return result;
}

function overallInterpretation(scores) {
    var avg = (scores.narc + scores.mach + scores.psych) / 3;
    if (avg >= 65) return 'Profil Dark Triad keseluruhanmu tergolong tinggi. Gabungan sifat-sifat ini menunjukkan kecenderungan kuat menuju perilaku yang berpusat pada diri sendiri, penuh perhitungan, dan berjarak secara emosional. Hal ini bisa membantu dalam situasi kompetitif, namun juga berisiko membebani hubungan interpersonal.';
    if (avg >= 40) return 'Profil Dark Triad keseluruhanmu berada pada tingkat sedang. Kamu memiliki sebagian kecenderungan tersebut tanpa dikuasai sepenuhnya olehnya, sebuah kombinasi yang umum ditemukan pada banyak orang.';
    return 'Profil Dark Triad keseluruhanmu rendah. Kamu lebih menyukai interaksi yang tulus, empatik, dan apa adanya, sejalan dengan tingkat keramahan dan kehangatan emosional yang tinggi.';
}

function showResult() {
    dom.quiz.style.display = 'none';
    dom.result.style.display = 'block';

    var scores = computeScores();
    var avg = Math.round((scores.narc + scores.mach + scores.psych) / 3);

    if (window.PersonaStore) {
        window.PersonaStore.save('darkTriad', { scores: scores, avg: avg });
        window.PersonaStore.renderQuizOverallCta(dom.result, true);
    }

    dom.headline.textContent = 'Triad Gelap';
    dom.description.textContent = overallInterpretation(scores);

    dom.scores.innerHTML = '';
    ['narc', 'mach', 'psych'].forEach(function (key, idx) {
        var score = scores[key];
        var t = traits[key];
        var direction = score >= 65 ? 'hi' : score >= 40 ? 'mid' : 'lo';

        var card = document.createElement('div');
        card.className = 'dark-score-card';
        card.innerHTML =
            '<div>' +
            '  <div class="dark-letter" style="color:' + t.color + '">' + t.letter + '</div>' +
            '</div>' +
            '<div>' +
            '  <div class="dark-name" style="color:' + t.color + '">' + t.name + '</div>' +
            '  <div class="dark-bar-track"><div class="dark-bar-fill" id="dbar-' + key + '" style="width:0%;background:' + t.color + '"></div></div>' +
            '  <div class="dark-pct" style="color:' + t.color + '">' + score + '%</div>' +
            '  <div class="dark-desc">' + t[direction] + '</div>' +
            '</div>';
        dom.scores.appendChild(card);

        setTimeout(function () {
            var bar = document.getElementById('dbar-' + key);
            if (bar) bar.style.width = score + '%';
        }, 120 + idx * 120);
    });

    dom.detail.innerHTML =
        '<div class="detail-section"><div class="detail-label">Apa itu Narsisisme?</div><div class="detail-content">' + traits.narc.definition + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Narsisisme · Pola Interpersonal</div><div class="detail-content">' + traits.narc.interpersonal + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Apa itu Machiavellianisme?</div><div class="detail-content">' + traits.mach.definition + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Machiavellianisme · Pola Interpersonal</div><div class="detail-content">' + traits.mach.interpersonal + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Apa itu Psikopati?</div><div class="detail-content">' + traits.psych.definition + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Psikopati · Pola Interpersonal</div><div class="detail-content">' + traits.psych.interpersonal + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Peringatan Penting</div><div class="detail-content">Ini adalah sifat-sifat subklinis yang ada pada setiap orang dalam derajat tertentu. Skor tinggi pada penilaian ini tidak setara dengan diagnosis gangguan kepribadian, dan tidak boleh ditafsirkan seperti itu. Untuk masalah klinis, konsultasikan dengan profesional kesehatan mental berlisensi.</div></div>';

    if (window.PersonaStore && typeof window.PersonaStore.renderExportBar === 'function') {
        var summaryLines = [
            'PERSONA: TRIAD GELAP',
            '====================',
            'Rata-rata Keseluruhan: ' + avg + '%',
            '',
            'Rincian Sifat:',
        ].concat(['narc', 'mach', 'psych'].map(function (k) {
            var dir = scores[k] >= 65 ? 'hi' : scores[k] >= 40 ? 'mid' : 'lo';
            return '• ' + traits[k].name + ': ' + scores[k] + '%\n  ' + traits[k][dir];
        })).concat([
            '',
            'Interpretasi Keseluruhan:',
            overallInterpretation(scores),
        ]);

        window.PersonaStore.renderExportBar(dom.result, {
            id: 'darktriad-export-bar',
            filename: 'persona-dark-triad.txt',
            imageFilename: 'persona-dark-triad.png',
            title: 'Profil Triad Gelap',
            text: summaryLines.join('\n'),
            isId: true,
            imageConfig: {
                isId: true,
                eyebrow: 'PERSONA · TRIAD GELAP',
                heroLabel: 'Profil Triad Gelap-mu',
                title: 'Triad Gelap · ' + avg + '%',
                subtitle: 'Narsisisme · Machiavellianisme · Psikopati',
                summary: overallInterpretation(scores),
                barsTitle: 'Spektrum Sifat Subklinis',
                bars: ['narc', 'mach', 'psych'].map(function (k) {
                    return { label: traits[k].name, value: scores[k], colorVar: traits[k].color };
                }),
                notes: [
                    {
                        label: 'Catatan',
                        text: 'Sifat subklinis untuk refleksi diri dan edukasi, bukan diagnosis medis atau klinis.',
                    },
                ],
            },
        });
    }
}

function restartQuiz() {
    state.currentIndex = 0;
    state.answers = new Array(questions.length).fill(null);
    dom.result.style.display = 'none';
    dom.quiz.style.display = 'block';
    updateQuestion();
}
