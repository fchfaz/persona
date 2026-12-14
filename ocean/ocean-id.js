const traitData = {
    O: { name: 'Keterbukaan', color: 'var(--O)' },
    C: { name: 'Ketelitian', color: 'var(--C)' },
    E: { name: 'Ekstraversi', color: 'var(--E)' },
    A: { name: 'Keramahan', color: 'var(--A)' },
    N: { name: 'Neurotisisme', color: 'var(--N)' },
};

const questions = [
    { trait: 'O', text: 'Saya memiliki imajinasi yang kuat dan suka memikirkan ide-ide abstrak.', reverse: false },
    { trait: 'O', text: 'Saya senang mengunjungi galeri seni, museum, atau mengenal karya seni baru.', reverse: false },
    { trait: 'O', text: 'Saya lebih menyukai rutinitas daripada hal baru, dan lebih nyaman dengan cara yang sudah terbukti berhasil.', reverse: true },
    { trait: 'O', text: 'Saya penasaran terhadap banyak hal berbeda dan suka belajar.', reverse: false },
    { trait: 'O', text: 'Saya tertarik pada diskusi filosofis atau topik yang teoretis.', reverse: false },
    { trait: 'C', text: 'Saya selalu menyelesaikan tugas dengan tuntas dan tepat waktu.', reverse: false },
    { trait: 'C', text: 'Saya sering membiarkan barang atau pekerjaan berantakan dan kurang tertata.', reverse: true },
    { trait: 'C', text: 'Saya membuat rencana dan menaatinya daripada berimprovisasi.', reverse: false },
    { trait: 'C', text: 'Orang lain bisa mengandalkan saya untuk menyelesaikan pekerjaan sampai tuntas.', reverse: false },
    { trait: 'C', text: 'Saya sering bertindak impulsif tanpa memikirkan konsekuensinya.', reverse: true },
    { trait: 'E', text: 'Saya merasa berenergi dan hidup saat berada di sekitar banyak orang.', reverse: false },
    { trait: 'E', text: 'Saya cenderung mengambil inisiatif dan memimpin dalam situasi sosial.', reverse: false },
    { trait: 'E', text: 'Saya lebih suka menghabiskan malam dengan tenang di rumah daripada pergi ke acara ramai.', reverse: true },
    { trait: 'E', text: 'Saya banyak bicara dan mudah memulai percakapan.', reverse: false },
    { trait: 'E', text: 'Saya mudah merasa bosan atau kesepian jika terlalu lama sendirian.', reverse: false },
    { trait: 'A', text: 'Saya benar-benar peduli dengan kesejahteraan dan perasaan orang lain.', reverse: false },
    { trait: 'A', text: 'Saya cenderung kompetitif dan mudah curiga terhadap niat orang lain.', reverse: true },
    { trait: 'A', text: 'Saya bersedia mengorbankan kepentingan pribadi untuk membantu orang lain.', reverse: false },
    { trait: 'A', text: 'Saya sabar dan pemaaf, bahkan saat orang lain membuat kesalahan.', reverse: false },
    { trait: 'A', text: 'Saya lebih sering berdebat atau berbeda pendapat daripada langsung bekerja sama.', reverse: true },
    { trait: 'N', text: 'Saya banyak mengkhawatirkan hal-hal yang mungkin salah.', reverse: false },
    { trait: 'N', text: 'Saya tetap tenang dan jarang merasa stres.', reverse: true },
    { trait: 'N', text: 'Suasana hati saya mudah berubah tergantung situasi di sekitar.', reverse: false },
    { trait: 'N', text: 'Saya sering merasa cemas atau tegang tanpa alasan yang jelas.', reverse: false },
    { trait: 'N', text: 'Saya pulih dengan cepat dari kemunduran dan situasi sulit.', reverse: true },
];

const traitDescriptions = {
    O: {
        hi: 'Kamu sangat imajinatif, penuh rasa ingin tahu, dan terbuka terhadap pengalaman baru. Kamu menyukai ide segar, seni, dan hal-hal baru, serta cenderung tertarik pada bidang kreatif maupun pemikiran abstrak.',
        lo: 'Kamu praktis, realistis, dan lebih menyukai hal yang konkret daripada teori abstrak. Kamu merasa nyaman dengan rutinitas, tradisi, dan cara-cara yang sudah teruji.',
        mid: 'Kamu menyeimbangkan rasa ingin tahu dengan kepraktisan. Kamu terbuka pada ide baru saat memang berguna, tanpa merasa harus selalu mencari hal yang serba baru.',
    },
    C: {
        hi: 'Kamu teratur, disiplin, dan dapat diandalkan. Kamu terbiasa menetapkan target, menyusun rencana, dan menuntaskannya dengan konsisten.',
        lo: 'Kamu fleksibel, spontan, dan santai. Kamu lebih suka mengikuti alur situasi daripada terikat oleh jadwal atau aturan yang kaku.',
        mid: 'Kamu cukup terorganisir. Kamu bisa bersikap disiplin saat situasi menuntutnya, tetapi tetap fleksibel dan tidak terlalu kaku.',
    },
    E: {
        hi: 'Kamu ramah, terbuka, dan bersemangat saat berada di sekitar orang lain. Kamu menyukai interaksi sosial dan merasa paling hidup di lingkungan yang aktif.',
        lo: 'Kamu tenang, reflektif, dan mengisi ulang energi lewat kesendirian. Dalam pertemanan, kamu lebih mengutamakan kedalaman hubungan daripada jumlah kenalan.',
        mid: 'Kamu ambivert. Kamu cukup nyaman dalam suasana sosial yang ramai, tetapi juga sama menikmati waktu sendiri.',
    },
    A: {
        hi: 'Kamu hangat, kooperatif, dan berempati tinggi. Kamu menghargai keharmonisan dan sungguh-sungguh peduli pada kenyamanan orang di sekitarmu.',
        lo: 'Kamu terus terang, kompetitif, dan kritis. Kamu lebih mengutamakan kejujuran serta hasil nyata daripada sekadar menjaga perasaan atau menghindari konflik.',
        mid: 'Kamu selektif dalam bersikap akomodatif. Kamu hangat dan peduli kepada orang-orang terdekat, namun tetap bisa bersikap tegas saat diperlukan.',
    },
    N: {
        hi: 'Kamu merasakan emosi secara mendalam dan cukup peka terhadap tekanan. Kamu mungkin lebih mudah merasa cemas, tetapi kepekaan ini juga membuatmu lebih perhatian terhadap perasaan orang lain.',
        lo: 'Kamu tenang, stabil secara emosional, dan tangguh. Kamu mampu menghadapi tekanan tanpa mudah terbawa perasaan negatif terlalu lama.',
        mid: 'Kamu memiliki kepekaan emosional yang seimbang. Kamu tetap bisa merasakan stres saat ada masalah, tetapi umumnya mampu mengelolanya dengan baik.',
    },
};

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
    traitCards: document.getElementById('trait-cards'),
};

document.addEventListener('DOMContentLoaded', init);

function init() {
    dom.startButton.addEventListener('click', openQuiz);
    dom.backButton.addEventListener('click', previousQuestion);
    dom.nextButton.addEventListener('click', nextQuestion);
    dom.restartButton.addEventListener('click', restartQuiz);
    document.addEventListener('keydown', handleQuizKeydown);
    updateQuestion();
}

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

function updateQuestion() {
    var question = questions[state.currentIndex];
    var trait = traitData[question.trait];
    var answeredValue = state.answers[state.currentIndex];

    dom.counter.textContent = (state.currentIndex + 1) + ' / 25';
    dom.questionNumber.textContent = String(state.currentIndex + 1).padStart(2, '0');
    dom.questionText.textContent = question.text;
    dom.traitBadge.textContent = trait.name.toUpperCase();
    dom.traitBadge.style.color = trait.color;
    dom.traitTag.textContent = question.trait;
    dom.traitTag.style.color = trait.color;
    dom.progressFill.style.width = (state.currentIndex / questions.length * 100) + '%';
    dom.progressFill.style.background = trait.color;
    dom.backButton.disabled = state.currentIndex === 0;
    dom.nextButton.disabled = answeredValue === null;
    dom.nextButton.textContent = state.currentIndex === questions.length - 1 ? 'Lihat hasil →' : 'Lanjut →';

    dom.likertButtons.innerHTML = '';
    for (var score = 1; score <= 5; score++) {
        var button = document.createElement('button');
        button.type = 'button';
        button.className = 'likert-btn';
        button.textContent = score;
        if (answeredValue === score) {
            button.classList.add('selected');
            button.style.background = trait.color;
            button.style.borderColor = trait.color;
            button.style.color = 'var(--on-accent)';
        }
        button.addEventListener('click', makePick(score));
        dom.likertButtons.appendChild(button);
    }
}

function makePick(value) {
    return function () {
        state.answers[state.currentIndex] = value;
        dom.nextButton.disabled = false;
        updateSelectedButton(value);
    };
}

function updateSelectedButton(value) {
    var trait = traitData[questions[state.currentIndex].trait];
    document.querySelectorAll('.likert-btn').forEach(function (button, index) {
        var score = index + 1;
        button.classList.toggle('selected', score === value);
        button.style.background = score === value ? trait.color : '';
        button.style.borderColor = score === value ? trait.color : '';
        button.style.color = score === value ? 'var(--on-accent)' : '';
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
    var totals = { O: 0, C: 0, E: 0, A: 0, N: 0 };
    var counts = { O: 0, C: 0, E: 0, A: 0, N: 0 };
    questions.forEach(function (question, index) {
        var answer = state.answers[index];
        if (answer === null) return;
        var value = question.reverse ? 6 - answer : answer;
        totals[question.trait] += value;
        counts[question.trait] += 1;
    });
    var result = {};
    Object.keys(totals).forEach(function (trait) {
        var max = counts[trait] * 5;
        result[trait] = Math.round(totals[trait] / max * 100);
    });
    return result;
}

function getHeadline(scores) {
    var dominant = 'O';
    Object.keys(scores).forEach(function(k) {
        if (scores[k] > scores[dominant]) dominant = k;
    });
    var labels = {
        O: 'Jiwa yang penasaran dan terbuka terhadap pengalaman.',
        C: 'Teliti, dapat diandalkan, dan terorganisir.',
        E: 'Bersemangat, suka bergaul, dan penuh energi.',
        A: 'Hangat, empatik, dan berorientasi pada harmoni.',
        N: 'Sensitif secara emosional dan penuh kesadaran diri.',
    };
    return labels[dominant];
}

function showResult() {
    dom.quiz.style.display = 'none';
    dom.result.style.display = 'block';
    var scores = computeScores();

    var dominant = 'O';
    Object.keys(scores).forEach(function (k) {
        if (scores[k] > scores[dominant]) dominant = k;
    });
    if (window.PersonaStore) {
        window.PersonaStore.save('ocean', { scores: scores, dominant: dominant });
        window.PersonaStore.renderQuizOverallCta(dom.result, true);
    }

    dom.headline.textContent = getHeadline(scores);
    dom.description.textContent = 'Setiap sifat dinilai dalam rentang 0 hingga 100. Tidak ada skor yang baik atau buruk, hanya gambaran jujur tentang kecenderungan dirimu.';

    dom.traitCards.innerHTML = '';
    var order = ['O', 'C', 'E', 'A', 'N'];

    order.forEach(function (traitKey, index) {
        var score = scores[traitKey];
        var trait = traitData[traitKey];
        var direction = score >= 65 ? 'hi' : score <= 35 ? 'lo' : 'mid';
        var description = traitDescriptions[traitKey][direction];

        var card = document.createElement('div');
        card.className = 'trait-card';

        card.innerHTML =
            '<div>' +
            '  <div class="trait-letter-big" style="color:' + trait.color + '">' + traitKey + '</div>' +
            '</div>' +
            '<div>' +
            '  <div class="trait-name" style="color:' + trait.color + '">' + trait.name + '</div>' +
            '  <div class="trait-bar-track">' +
            '    <div class="trait-bar-fill" id="bar-' + traitKey + '" style="width:0%;background:' + trait.color + '"></div>' +
            '  </div>' +
            '  <div class="trait-pct" style="color:' + trait.color + '">' + score + '%</div>' +
            '  <div class="trait-desc">' + description + '</div>' +
            '</div>';

        dom.traitCards.appendChild(card);

        setTimeout(function () {
            var bar = document.getElementById('bar-' + traitKey);
            if (bar) bar.style.width = score + '%';
        }, 120 + index * 120);
    });

    if (window.PersonaStore && typeof window.PersonaStore.renderExportBar === 'function') {
        var summaryLines = [
            'PERSONA: BIG FIVE (MODEL OCEAN)',
            '================================',
            'Profil: ' + getHeadline(scores),
            '',
            'Skor Dimensi:',
        ].concat(order.map(function (k) {
            var dir = scores[k] >= 65 ? 'hi' : scores[k] <= 35 ? 'lo' : 'mid';
            return '• ' + traitData[k].name + ' (' + k + '): ' + scores[k] + '%\n  ' + traitDescriptions[k][dir];
        }));

        var sortedOrder = order.slice().sort(function (a, b) { return scores[b] - scores[a]; });
        var topTrait = sortedOrder[0];
        var topDir = scores[topTrait] >= 65 ? 'hi' : scores[topTrait] <= 35 ? 'lo' : 'mid';

        window.PersonaStore.renderExportBar(dom.result, {
            id: 'ocean-export-bar',
            filename: 'persona-big-five.txt',
            imageFilename: 'persona-big-five.png',
            title: 'Profil Kepribadian Big Five (OCEAN)',
            text: summaryLines.join('\n'),
            isId: true,
            imageConfig: {
                isId: true,
                eyebrow: 'PERSONA · BIG FIVE (MODEL OCEAN)',
                heroLabel: 'Profil Big Five Kamu',
                title: getHeadline(scores),
                subtitle: 'Spektrum Kepribadian Ilmiah · 0 hingga 100',
                summary: dom.description.textContent,
                barsTitle: 'Spektrum Dimensi',
                bars: order.map(function (k) {
                    return { label: k + ' · ' + traitData[k].name, value: scores[k], colorVar: '--' + k };
                }),
                notes: [
                    {
                        label: 'Dimensi Terkuat · ' + traitData[topTrait].name + ' (' + scores[topTrait] + '%)',
                        text: traitDescriptions[topTrait][topDir],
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
