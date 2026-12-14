const styles = {
    secure: {
        name: 'Aman',
        full: 'Kelekatan Aman (Secure)',
        color: 'var(--secure)',
        tagline: 'Nyaman dengan kedekatan maupun kemandirian dalam porsi yang seimbang.',
        description: 'Kamu memiliki hubungan yang stabil dan penuh rasa percaya dengan orang terdekat. Kamu bisa mengandalkan orang lain tanpa takut kehilangan jati diri, dan membiarkan orang lain mengandalkanmu tanpa merasa terbebani.',
        inRelationships: 'Kamu menyampaikan kebutuhan secara terbuka, menghadapi perselisihan tanpa langsung panik, dan tetap nyaman saat sedang sendiri. Orang terdekat sering melihatmu sebagai sosok yang tenang dan hangat.',
        origin: 'Biasanya tumbuh dari pola asuh awal yang cukup konsisten dan responsif. Tidak harus sempurna, tetapi hadir dan bisa diandalkan.',
        growth: 'Pertahankan keterbukaan dan rasa percaya tersebut dalam hubunganmu. Pahami pengalaman masa lalu bukan untuk membuatmu goyah, melainkan untuk mengenali bagaimana hal itu membentuk empatimu.',
    },
    anxious: {
        name: 'Cemas',
        full: 'Kelekatan Cemas (Anxious-Preoccupied)',
        color: 'var(--anxious)',
        tagline: 'Mendambakan kedekatan, namun takut ditinggalkan.',
        description: 'Kamu sangat menginginkan kedekatan emosional, tetapi sering khawatir apakah pasangan atau orang terdekatmu benar-benar menyayangi dan menghargaimu. Perubahan sikap yang kecil saja bisa terasa mengganggu.',
        inRelationships: 'Kamu mungkin sering meminta kepastian, terlalu memikirkan arti di balik sikap diam seseorang, dan bolak-balik antara ingin sangat dekat lalu menjaga jarak. Perasaanmu yang intens itu wajar, begitu juga keinginanmu untuk merasa aman.',
        origin: 'Sering berakar dari pola asuh yang tidak menentu, ketika perhatian terasa kadang ada dan kadang hilang, sehingga sejak kecil terbiasa merasa cemas menunggu kepastian.',
        growth: 'Latih diri untuk menenangkan pikiran terlebih dahulu sebelum mencari kepastian dari orang lain. Perhatikan prasangka yang muncul saat ada jarak atau diam. Sering kali kekhawatiran itu berasal dari pengalaman lama sebelum hubunganmu saat ini.',
    },
    avoidant: {
        name: 'Menghindar',
        full: 'Kelekatan Menghindar (Dismissive-Avoidant)',
        color: 'var(--avoidant)',
        tagline: 'Menghargai kemandirian, tidak nyaman dengan kedekatan emosional.',
        description: 'Kamu terbiasa mengutamakan kemandirian dan merasa kurang nyaman jika seseorang terlalu dekat atau bergantung padamu. Kamu sangat menjaga ruang pribadi dan cenderung menahan kebutuhan emosionalmu sendiri.',
        inRelationships: 'Kamu mungkin menarik diri saat suasana terasa terlalu emosional, menganggap kebutuhan hubungan tidak sepenting itu, dan merasa lega ketika punya ruang sendiri. Ini bukan berarti kamu tidak peduli, melainkan cara melindungi diri yang sudah terbentuk sejak lama.',
        origin: 'Sering berawal dari pengalaman masa kecil ketika kebutuhan emosional diabaikan atau diremehkan, sehingga muncul anggapan bahwa bergantung pada orang lain hanya akan merepotkan.',
        growth: 'Coba biasakan diri menghadapi kedekatan emosional secara bertahap. Sadari dorongan otomatis untuk menjauh. Itu hanyalah kebiasaan refleks, bukan tanda bahwa kamu tidak butuh siapa pun.',
    },
    disorganized: {
        name: 'Disorganisasi',
        full: 'Kelekatan Disorganisasi (Fearful-Avoidant)',
        color: 'var(--disorganized)',
        tagline: 'Menginginkan kedekatan sekaligus merasa takut olehnya.',
        description: 'Kamu menghadapi dilema yang rumit: di satu sisi kamu sangat menginginkan hubungan yang dekat, tetapi di sisi lain kedekatan juga terasa mengancam atau tidak aman. Hal ini sering memicu pola tarik-ulur dalam hubungan.',
        inRelationships: 'Kamu mungkin sesekali mengagungkan pasangan lalu tiba-tiba mendorongnya menjauh, merasa kewalahan oleh kedekatan emosional, dan sulit percaya sepenuhnya bahkan kepada orang yang kamu sayangi.',
        origin: 'Sering berkaitan dengan pengalaman masa kecil yang penuh ketidakterdugaan dalam pengasuhan, ketika sosok yang seharusnya memberi rasa aman justru menjadi sumber rasa takut.',
        growth: 'Pola ini termasuk yang paling bisa dipulihkan dengan dukungan yang tepat. Konseling atau terapi relasional dapat membantumu secara bertahap membangun kembali rasa aman saat dekat dengan orang lain.',
    },
};

const questions = [
    { style: 'secure', text: 'Saya merasa mudah untuk terbuka secara emosional dengan orang-orang yang saya sayangi.' },
    { style: 'secure', text: 'Saya merasa nyaman bergantung pada orang lain dan membiarkan mereka bergantung pada saya.' },
    { style: 'secure', text: 'Saya tidak terlalu khawatir ditinggalkan atau tidak dicintai.' },
    { style: 'secure', text: 'Saya bisa mengomunikasikan kebutuhan saya dengan jelas tanpa takut ditolak.' },
    { style: 'secure', text: 'Saat ada konflik dalam hubungan, saya tidak langsung panik karena yakin masalahnya bisa diselesaikan.' },
    { style: 'secure', text: 'Saya merasa sama nyamannya dengan kedekatan maupun waktu sendirian.' },
    { style: 'secure', text: 'Saya umumnya percaya bahwa orang-orang terdekat akan ada saat saya membutuhkan mereka.' },
    { style: 'anxious', text: 'Saya sering khawatir bahwa orang yang saya sayangi tidak menyayangi saya sebesar saya menyayangi mereka.' },
    { style: 'anxious', text: 'Saya merasa gelisah atau tertekan saat pasangan atau teman dekat tidak membalas dengan cepat.' },
    { style: 'anxious', text: 'Saya sering membutuhkan kepastian bahwa saya dicintai dan dihargai.' },
    { style: 'anxious', text: 'Saya kadang merasa orang lain menjauh justru ketika saya ingin lebih dekat.' },
    { style: 'anxious', text: 'Suasana hati saya dalam suatu hubungan sangat dipengaruhi oleh suasana hati orang tersebut.' },
    { style: 'anxious', text: 'Membayangkan diri ditinggalkan atau ditolak terasa sangat berat bagi saya.' },
    { style: 'anxious', text: 'Saya tetap kepikiran soal kondisi hubungan saya bahkan ketika semuanya tampak baik-baik saja.' },
    { style: 'avoidant', text: 'Saya lebih suka tidak bergantung pada orang lain atau membiarkan mereka terlalu bergantung pada saya.' },
    { style: 'avoidant', text: 'Saat orang menjadi terlalu dekat secara emosional, saya merasa tidak nyaman dan ingin menjauh.' },
    { style: 'avoidant', text: 'Saya merasa lebih mudah fokus pada pekerjaan atau aktivitas daripada mengurus hal-hal emosional.' },
    { style: 'avoidant', text: 'Saya sering merasa lebih nyaman sendirian daripada berada dalam hubungan yang terlalu dekat.' },
    { style: 'avoidant', text: 'Saat pasangan menginginkan kedekatan lebih, saya merasakan dorongan kuat untuk menarik diri.' },
    { style: 'avoidant', text: 'Saya cenderung menganggap hubungan dekat tidak terlalu memengaruhi kondisi emosi saya.' },
    { style: 'avoidant', text: 'Saya menghargai kemandirian di atas segalanya.' },
    { style: 'disorganized', text: 'Saya menginginkan kedekatan, tetapi merasa takut atau kewalahan saat terlalu dekat dengan seseorang.' },
    { style: 'disorganized', text: 'Saya mendapati diri saya bergantian antara mendorong orang menjauh dan sangat menginginkan mereka dekat.' },
    { style: 'disorganized', text: 'Saya kesulitan mempercayai orang, bahkan mereka yang sangat saya sayangi.' },
    { style: 'disorganized', text: 'Kedekatan dalam hubungan bisa terasa menenangkan sekaligus mengancam pada saat yang sama.' },
    { style: 'disorganized', text: 'Saya kadang bersikap dengan cara yang merusak hubungan yang sebenarnya saya inginkan.' },
    { style: 'disorganized', text: 'Saya merasa sulit memprediksi bagaimana perasaan saya dalam hubungan dekat dari waktu ke waktu.' },
    { style: 'disorganized', text: 'Pengalaman masa lalu disakiti oleh orang yang saya percaya membuat saya sulit terbuka lagi.' },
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
    resHeader: document.getElementById('res-header'),
    headline: document.getElementById('res-headline'),
    description: document.getElementById('res-desc'),
    scores: document.getElementById('attach-scores'),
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

var styleLabels = {
    secure: 'AMAN',
    anxious: 'CEMAS',
    avoidant: 'MENGHINDAR',
    disorganized: 'KETAKUTAN',
};

function updateQuestion() {
    var q = questions[state.currentIndex];
    var s = styles[q.style];
    var answered = state.answers[state.currentIndex];

    dom.counter.textContent = (state.currentIndex + 1) + ' / ' + questions.length;
    dom.questionNumber.textContent = String(state.currentIndex + 1).padStart(2, '0');
    dom.questionText.textContent = q.text;
    dom.traitBadge.textContent = styleLabels[q.style];
    dom.traitBadge.style.color = s.color;
    dom.traitTag.textContent = q.style.charAt(0).toUpperCase();
    dom.traitTag.style.color = s.color;
    dom.progressFill.style.width = (state.currentIndex / questions.length * 100) + '%';
    dom.progressFill.style.background = s.color;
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
            btn.style.background = s.color;
            btn.style.borderColor = s.color;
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
    var s = styles[questions[state.currentIndex].style];
    document.querySelectorAll('.likert-btn').forEach(function (btn, idx) {
        var score = idx + 1;
        btn.classList.toggle('selected', score === value);
        btn.style.background = score === value ? s.color : '';
        btn.style.borderColor = score === value ? s.color : '';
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
    var totals = { secure: 0, anxious: 0, avoidant: 0, disorganized: 0 };
    var counts = { secure: 0, anxious: 0, avoidant: 0, disorganized: 0 };
    questions.forEach(function (q, idx) {
        var ans = state.answers[idx];
        if (ans === null) return;
        totals[q.style] += ans;
        counts[q.style] += 1;
    });
    var result = {};
    Object.keys(totals).forEach(function (key) {
        var max = counts[key] * 5;
        result[key] = max > 0 ? Math.round(totals[key] / max * 100) : 0;
    });
    return result;
}

function topStyle(scores) {
    var best = 'secure';
    Object.keys(scores).forEach(function (key) {
        if (scores[key] > scores[best]) best = key;
    });
    return best;
}

function showResult() {
    dom.quiz.style.display = 'none';
    dom.result.style.display = 'block';

    var scores = computeScores();
    var top = topStyle(scores);
    var s = styles[top];

    if (window.PersonaStore) {
        window.PersonaStore.save('attachment', { scores: scores, topStyle: top });
        window.PersonaStore.renderQuizOverallCta(dom.result, true);
    }

    dom.resHeader.style.background = s.color;
    dom.headline.textContent = s.full;
    dom.description.textContent = s.tagline;

    var order = Object.keys(scores).sort(function (a, b) {
        return scores[b] - scores[a];
    });

    dom.scores.innerHTML = '';
    order.forEach(function (key, idx) {
        var pct = scores[key];
        var row = document.createElement('div');
        row.className = 'attach-score-row';
        row.innerHTML =
            '<div class="attach-score-label" style="color:' + styles[key].color + '">' + styles[key].full + '</div>' +
            '<div class="attach-bar-track"><div class="attach-bar-fill" id="abar-' + key + '" style="width:0%;background:' + styles[key].color + '"></div></div>' +
            '<div class="attach-pct">' + pct + '%</div>';
        dom.scores.appendChild(row);
        setTimeout(function () {
            var bar = document.getElementById('abar-' + key);
            if (bar) bar.style.width = pct + '%';
        }, 80 + idx * 80);
    });

    dom.detail.innerHTML =
        '<div class="detail-section"><div class="detail-label">Ikhtisar</div><div class="detail-content">' + s.description + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Dalam Hubungan</div><div class="detail-content">' + s.inRelationships + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Akar Perkembangan</div><div class="detail-content">' + s.origin + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Jalan ke Depan</div><div class="detail-content">' + s.growth + '</div></div>';

    if (window.PersonaStore && typeof window.PersonaStore.renderExportBar === 'function') {
        var summaryLines = [
            'PERSONA: TEORI KELEKATAN',
            '=========================',
            'Gaya Utama: ' + s.full,
            'Ringkasan: ' + s.tagline,
            '',
            'Rincian Skor:',
        ].concat(order.map(function (k) {
            return '• ' + styles[k].full + ': ' + scores[k] + '%';
        })).concat([
            '',
            'Ikhtisar: ' + s.description,
            'Dalam Hubungan: ' + s.inRelationships,
        ]);

        window.PersonaStore.renderExportBar(dom.result, {
            id: 'attachment-export-bar',
            filename: 'persona-gaya-kelekatan.txt',
            imageFilename: 'persona-gaya-kelekatan.png',
            title: 'Gaya Kelekatan: ' + s.full,
            text: summaryLines.join('\n'),
            isId: true,
            imageConfig: {
                isId: true,
                eyebrow: 'PERSONA · TEORI KELEKATAN',
                heroLabel: 'Gaya Kelekatanmu',
                heroBg: s.color,
                title: s.full,
                subtitle: s.tagline,
                barsTitle: 'Rincian Gaya Kelekatan',
                bars: order.map(function (k) {
                    return { label: styles[k].name, value: scores[k], colorVar: styles[k].color };
                }),
                notes: [
                    { label: 'Ikhtisar', text: s.description },
                    { label: 'Dalam Hubungan', text: s.inRelationships },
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
