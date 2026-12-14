const types = {
    1: {
        name: 'Sang Reformer',
        tagline: 'Berprinsip · Bertujuan · Terkendali · Perfeksionis',
        color: 'var(--T1)',
        motivation: 'Menjadi baik, memiliki integritas, dan hidup sesuai standar tertinggi mereka.',
        fear: 'Salah, korup, jahat, atau cacat.',
        desire: 'Menjadi baik, memiliki integritas, dan seimbang.',
        growth: 'Pada kondisi terbaiknya, Tipe 1 lebih mudah menerima kenyataan, fleksibel, dan bijaksana. Mereka sadar bahwa dunia tidak sempurna, namun tetap berusaha memperbaikinya dengan sabar dan tenang.',
        stress: 'Di bawah tekanan, Tipe 1 bisa menjadi murung, mudah tersinggung, dan bertindak bertentangan dengan nilai yang biasanya mereka pegang, menyerupai sisi kurang sehat Tipe 4.',
        center: 'Naluri',
    },
    2: {
        name: 'Sang Penolong',
        tagline: 'Peduli · Interpersonal · Murah Hati · Posesif',
        color: 'var(--T2)',
        motivation: 'Dicintai, mengekspresikan perasaan, dan dibutuhkan orang lain.',
        fear: 'Tidak dicintai, tidak diinginkan, atau dianggap tidak layak dicintai.',
        desire: 'Merasakan cinta yang tulus dan tanpa syarat.',
        growth: 'Pada kondisi terbaiknya, Tipe 2 tulus membantu, matang secara emosional, dan hangat merawat orang lain tanpa mengharapkan imbalan.',
        stress: 'Di bawah tekanan, Tipe 2 bisa berubah menjadi agresif, dominan, dan suka mengendalikan orang lain, menyerupai sisi kurang sehat Tipe 8.',
        center: 'Perasaan',
    },
    3: {
        name: 'Sang Pencapai',
        tagline: 'Adaptif · Berprestasi · Ambisius · Sadar Citra',
        color: 'var(--T3)',
        motivation: 'Merasa berharga, sukses, dan dikagumi.',
        fear: 'Tidak berharga atau tidak memiliki nilai diri.',
        desire: 'Merasa berharga dan berarti.',
        growth: 'Pada kondisi terbaiknya, Tipe 3 bersikap apa adanya, ramah, dan menginspirasi. Mereka berkarya karena kecintaan pada prosesnya, bukan sekadar mengejar pengakuan.',
        stress: 'Di bawah tekanan, Tipe 3 bisa menjaga jarak, menarik diri, dan terlihat acuh, menyerupai sisi kurang sehat Tipe 9.',
        center: 'Perasaan',
    },
    4: {
        name: 'Sang Individualis',
        tagline: 'Ekspresif · Dramatis · Introspektif · Temperamental',
        color: 'var(--T4)',
        motivation: 'Mengekspresikan keunikan diri, membangun identitas, dan menemukan makna.',
        fear: 'Tidak memiliki identitas atau keistimewaan pribadi.',
        desire: 'Menemukan jati diri dan makna hidup yang autentik.',
        growth: 'Pada kondisi terbaiknya, Tipe 4 sangat kreatif, jujur secara emosional, dan penuh empati. Mereka mampu mengolah pengalaman pribadi menjadi karya atau makna yang menyentuh banyak orang.',
        stress: 'Di bawah tekanan, Tipe 4 bisa terlalu bergantung pada orang lain, menuntut perhatian, dan merasa paling tersakiti, menyerupai sisi kurang sehat Tipe 2.',
        center: 'Perasaan',
    },
    5: {
        name: 'Sang Investigator',
        tagline: 'Perseptif · Inovatif · Tertutup · Terisolasi',
        color: 'var(--T5)',
        motivation: 'Menjadi mampu, kompeten, dan tidak kewalahan oleh tuntutan sekitar.',
        fear: 'Tidak berguna, tidak berdaya, atau tidak kompeten.',
        desire: 'Menjadi cakap dan memahami cara kerja berbagai hal.',
        growth: 'Pada kondisi terbaiknya, Tipe 5 berpikiran jauh ke depan, terbuka, dan inovatif. Mereka mau berbagi pengetahuan dengan murah hati.',
        stress: 'Di bawah tekanan, Tipe 5 bisa kehilangan fokus, gelisah, dan terus mencari distraksi tanpa arah, menyerupai sisi kurang sehat Tipe 7.',
        center: 'Pikiran',
    },
    6: {
        name: 'Sang Loyalis',
        tagline: 'Berkomitmen · Berorientasi Keamanan · Waspada · Curiga',
        color: 'var(--T6)',
        motivation: 'Memiliki rasa aman, pegangan yang jelas, dan dukungan.',
        fear: 'Kehilangan dukungan, arah, atau rasa aman.',
        desire: 'Memiliki keamanan dan dukungan yang bisa diandalkan.',
        growth: 'Pada kondisi terbaiknya, Tipe 6 mandiri, berani, dan sangat dapat dipercaya. Mereka setia pada orang terdekat sambil tetap berpikir independen.',
        stress: 'Di bawah tekanan, Tipe 6 bisa menjadi terlalu kompetitif, defensif, dan meremehkan orang lain, menyerupai sisi kurang sehat Tipe 3.',
        center: 'Pikiran',
    },
    7: {
        name: 'Sang Antusias',
        tagline: 'Spontan · Serbaguna · Ambisius · Mudah Teralihkan',
        color: 'var(--T7)',
        motivation: 'Merasa puas dan bahagia, dengan berbagai kebutuhan yang terpenuhi.',
        fear: 'Kekurangan atau terjebak dalam rasa sakit.',
        desire: 'Hidup gembira, puas, dan menemukan ketenangan sejati.',
        growth: 'Pada kondisi terbaiknya, Tipe 7 penuh semangat, bersyukur, dan benar-benar menikmati saat ini tanpa terus terburu-buru mengejar hal baru.',
        stress: 'Di bawah tekanan, Tipe 7 bisa menjadi terlalu perfeksionis, kritis, dan keras terhadap diri sendiri maupun orang lain, menyerupai sisi kurang sehat Tipe 1.',
        center: 'Pikiran',
    },
    8: {
        name: 'Sang Penantang',
        tagline: 'Percaya Diri · Tegas · Berkemauan · Konfrontatif',
        color: 'var(--T8)',
        motivation: 'Mandiri, menunjukkan ketangguhan, dan tidak terlihat lemah.',
        fear: 'Disakiti atau dikendalikan oleh orang lain.',
        desire: 'Melindungi diri sendiri dan tetap memegang kendali.',
        growth: 'Pada kondisi terbaiknya, Tipe 8 murah hati, berani, dan sangat melindungi orang-orang terdekatnya. Mereka memakai kekuatannya untuk membela orang lain.',
        stress: 'Di bawah tekanan, Tipe 8 bisa menarik diri, menutup diri, dan menjauh secara emosional, menyerupai sisi kurang sehat Tipe 5.',
        center: 'Naluri',
    },
    9: {
        name: 'Sang Pendamai',
        tagline: 'Reseptif · Menenangkan · Mudah Puas · Pasif',
        color: 'var(--T9)',
        motivation: 'Memiliki ketenangan pikiran, menjaga harmoni, dan menghindari keributan.',
        fear: 'Kehilangan kedekatan dan terjadinya perpecahan.',
        desire: 'Memiliki ketenangan batin dan suasana yang rukun.',
        growth: 'Pada kondisi terbaiknya, Tipe 9 hadir sepenuhnya, aktif bergerak, dan mampu menampung berbagai sudut pandang tanpa kehilangan suaranya sendiri.',
        stress: 'Di bawah tekanan, Tipe 9 bisa menjadi mudah cemas, ragu-ragu, dan terus memikirkan kemungkinan terburuk, menyerupai sisi kurang sehat Tipe 6.',
        center: 'Naluri',
    },
};

const questions = [
    { type: 1, text: 'Saya memiliki prinsip benar dan salah yang kuat, serta merasa terdorong untuk bertindak sesuai prinsip itu.' },
    { type: 1, text: 'Saya sering langsung melihat kekurangan atau kesalahan yang tidak disadari orang lain.' },
    { type: 1, text: 'Saya memasang standar yang sangat tinggi untuk diri sendiri dan merasa bersalah jika gagal memenuhinya.' },
    { type: 1, text: 'Saya percaya sebagian besar masalah bisa selesai jika semua orang mau melakukan hal yang benar.' },
    { type: 2, text: 'Saya merasa sangat puas ketika bisa memenuhi kebutuhan orang lain dan hadir untuk mereka.' },
    { type: 2, text: 'Saya sering bisa merasakan apa yang dibutuhkan orang lain sebelum mereka mengatakannya.' },
    { type: 2, text: 'Saya sulit meminta bantuan untuk diri sendiri, tetapi mudah memberikannya kepada orang lain.' },
    { type: 2, text: 'Hubungan dengan orang-orang terdekat sangat penting bagi jati diri saya.' },
    { type: 3, text: 'Saya sangat termotivasi oleh kesuksesan dan pengakuan atas pencapaian saya.' },
    { type: 3, text: 'Saya mudah menyesuaikan diri dengan berbagai kalangan dan tahu cara membawa diri dengan baik.' },
    { type: 3, text: 'Saya sangat memikirkan bagaimana orang lain menilai diri saya.' },
    { type: 3, text: 'Saya sering merasa gelisah atau kurang puas jika tidak melihat kemajuan.' },
    { type: 4, text: 'Saya sering merasa berbeda dari orang lain, seolah ada bagian diri saya yang tidak sepenuhnya mereka pahami.' },
    { type: 4, text: 'Saya sering merindukan sesuatu yang terasa kurang atau sulit digapai.' },
    { type: 4, text: 'Saya lebih menghargai keaslian diri dan kedalaman perasaan daripada sekadar mengikuti aturan sosial.' },
    { type: 4, text: 'Saya tertarik pada suasana melankolis, keindahan, dan pengalaman emosional yang mendalam.' },
    { type: 5, text: 'Saya lebih suka mengamati dan memahami situasi terlebih dahulu sebelum ikut terlibat.' },
    { type: 5, text: 'Saya membutuhkan banyak waktu sendirian untuk berpikir dan memulihkan energi.' },
    { type: 5, text: 'Saya lebih nyaman membahas ide dan konsep daripada membicarakan perasaan.' },
    { type: 5, text: 'Saya mencari tahu dan mengumpulkan banyak informasi sebelum berkomitmen pada sesuatu.' },
    { type: 6, text: 'Saya sering memikirkan kemungkinan buruk yang bisa terjadi dan menyiapkan antisipasinya.' },
    { type: 6, text: 'Saya sangat menghargai kesetiaan, baik dari diri sendiri maupun dari orang-orang di sekitar saya.' },
    { type: 6, text: 'Saya sering ragu apakah saya bisa mempercayai keputusan saya sendiri.' },
    { type: 6, text: 'Saya merasa paling tenang jika memiliki rencana jelas atau orang yang bisa diandalkan.' },
    { type: 7, text: 'Saya bersemangat mencoba pengalaman, ide, dan kemungkinan baru.' },
    { type: 7, text: 'Saya cepat mengalihkan diri dari hal-hal yang terasa mengekang atau menyakitkan.' },
    { type: 7, text: 'Saya cenderung memiliki banyak rencana dan minat yang berjalan bersamaan.' },
    { type: 7, text: 'Saya percaya hidup seharusnya diisi dengan kegembiraan dan pengalaman yang berkesan.' },
    { type: 8, text: 'Saya lebih nyaman memegang kendali dan mudah frustrasi ketika tidak bisa mengaturnya.' },
    { type: 8, text: 'Saya bersikap langsung dan terus terang. Saya lebih suka berbicara terbuka daripada sekadar memberi kode.' },
    { type: 8, text: 'Saya memiliki rasa keadilan yang kuat dan siap membela orang-orang yang saya lindungi.' },
    { type: 8, text: 'Saya merasa paling bersemangat ketika menghadapi tantangan besar yang berarti.' },
    { type: 9, text: 'Saya berusaha keras menghindari konflik dan menjaga suasana tetap rukun.' },
    { type: 9, text: 'Saya terkadang melupakan prioritas sendiri karena menuruti keinginan orang lain.' },
    { type: 9, text: 'Saya mudah memahami berbagai sudut pandang dalam satu masalah tanpa merasa harus memihak.' },
    { type: 9, text: 'Saya sangat mendambakan ketenangan, baik di dalam diri sendiri maupun dalam hubungan dengan orang lain.' },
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
    resTypeBadge: document.getElementById('res-type-badge'),
    headline: document.getElementById('res-headline'),
    description: document.getElementById('res-desc'),
    breakdown: document.getElementById('enneagram-breakdown'),
    detail: document.getElementById('result-detail'),
    typeChips: document.getElementById('type-chips'),
    circle: document.getElementById('enneagram-circle'),
};

document.addEventListener('DOMContentLoaded', function () {
    buildChips();
    buildCircle();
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

function buildChips() {
    for (var i = 1; i <= 9; i++) {
        var span = document.createElement('span');
        span.className = 'ocean-chip';
        span.style.color = 'var(--T' + i + ')';
        span.textContent = i + ' · ' + types[i].name.replace('Sang ', '');
        dom.typeChips.appendChild(span);
    }
}

function buildCircle() {
    for (var i = 1; i <= 9; i++) {
        var cell = document.createElement('div');
        cell.className = 'enn-cell';
        cell.innerHTML =
            '<span class="enn-num" style="color:var(--T' + i + ')">' + i + '</span>' +
            '<span class="enn-name">' + types[i].name.replace('Sang ', '') + '</span>';
        dom.circle.appendChild(cell);
    }
}

function openQuiz() {
    dom.startScreen.style.display = 'none';
    dom.quiz.style.display = 'block';
    updateQuestion();
}

function updateQuestion() {
    var q = questions[state.currentIndex];
    var t = types[q.type];
    var answered = state.answers[state.currentIndex];

    dom.counter.textContent = (state.currentIndex + 1) + ' / ' + questions.length;
    dom.questionNumber.textContent = String(state.currentIndex + 1).padStart(2, '0');
    dom.questionText.textContent = q.text;
    dom.traitBadge.textContent = 'TIPE ' + q.type;
    dom.traitBadge.style.color = t.color;
    dom.traitTag.textContent = q.type;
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
    var t = types[questions[state.currentIndex].type];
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
    var totals = {};
    var counts = {};
    for (var i = 1; i <= 9; i++) { totals[i] = 0; counts[i] = 0; }
    questions.forEach(function (q, idx) {
        var ans = state.answers[idx];
        if (ans === null) return;
        totals[q.type] += ans;
        counts[q.type] += 1;
    });
    var scores = {};
    for (var i = 1; i <= 9; i++) {
        var max = counts[i] * 5;
        scores[i] = max > 0 ? Math.round(totals[i] / max * 100) : 0;
    }
    return scores;
}

function topType(scores) {
    var best = 1;
    for (var i = 2; i <= 9; i++) {
        if (scores[i] > scores[best]) best = i;
    }
    return best;
}

function showResult() {
    dom.quiz.style.display = 'none';
    dom.result.style.display = 'block';

    var scores = computeScores();
    var top = topType(scores);
    var t = types[top];
    var prevW = top === 1 ? 9 : top - 1;
    var nextW = top === 9 ? 1 : top + 1;
    var wing = (scores[prevW] || 0) >= (scores[nextW] || 0) ? prevW : nextW;

    if (window.PersonaStore) {
        window.PersonaStore.save('enneagram', { scores: scores, topType: top, wing: wing });
        window.PersonaStore.renderQuizOverallCta(dom.result, true);
    }

    dom.resTypeBadge.textContent = 'Tipe ' + top;
    dom.resTypeBadge.style.color = t.color;
    dom.headline.textContent = t.name;
    dom.description.textContent = t.tagline;

    var order = Object.keys(scores).map(Number).sort(function (a, b) { return scores[b] - scores[a]; });

    dom.breakdown.innerHTML = '';
    order.forEach(function (typeNum, idx) {
        var score = scores[typeNum];
        var row = document.createElement('div');
        row.className = 'enn-score-row';
        row.innerHTML =
            '<div class="enn-score-num" style="color:var(--T' + typeNum + ')">' + typeNum + '</div>' +
            '<div class="enn-score-label" style="color:var(--T' + typeNum + ')">' + types[typeNum].name + '</div>' +
            '<div class="enn-bar-track"><div class="enn-bar-fill" id="ebar-' + typeNum + '" style="width:0%;background:var(--T' + typeNum + ')"></div></div>' +
            '<div class="enn-pct">' + score + '%</div>';
        dom.breakdown.appendChild(row);
        setTimeout(function () {
            var bar = document.getElementById('ebar-' + typeNum);
            if (bar) bar.style.width = score + '%';
        }, 80 + idx * 80);
    });

    dom.detail.innerHTML =
        '<div class="detail-section"><div class="detail-label">Motivasi Inti</div><div class="detail-content">' + t.motivation + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Ketakutan Dasar</div><div class="detail-content">' + t.fear + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Keinginan Dasar</div><div class="detail-content">' + t.desire + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Pada Kondisi Terbaik</div><div class="detail-content">' + t.growth + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Di Bawah Tekanan</div><div class="detail-content">' + t.stress + '</div></div>' +
        '<div class="detail-section"><div class="detail-label">Pusat Kecerdasan</div><div class="detail-content">Pusat ' + t.center + '</div></div>';

    if (window.PersonaStore && typeof window.PersonaStore.renderExportBar === 'function') {
        var summaryLines = [
            'PERSONA: ENNEAGRAM',
            '==================',
            'Tipe Utama: Tipe ' + top + 'w' + wing + ' (' + t.name + ')',
            'Sifat: ' + t.tagline,
            'Pusat Kecerdasan: Pusat ' + t.center,
            '',
            'Rincian Skor:',
        ].concat(order.map(function (num) {
            return '• Tipe ' + num + ' (' + types[num].name + '): ' + scores[num] + '%';
        })).concat([
            '',
            'Motivasi Inti: ' + t.motivation,
            'Ketakutan Dasar: ' + t.fear,
            'Keinginan Dasar: ' + t.desire,
        ]);

        window.PersonaStore.renderExportBar(dom.result, {
            id: 'enneagram-export-bar',
            filename: 'persona-enneagram.txt',
            imageFilename: 'persona-enneagram.png',
            title: 'Profil Enneagram: Tipe ' + top + 'w' + wing,
            text: summaryLines.join('\n'),
            isId: true,
            imageConfig: {
                isId: true,
                eyebrow: 'PERSONA · ENNEAGRAM',
                heroLabel: 'Profil Enneagrammu · Tipe ' + top + 'w' + wing,
                title: t.name,
                subtitle: t.tagline,
                summary: 'Pusat ' + t.center,
                barsTitle: 'Skor Tipe Teratas',
                bars: order.slice(0, 5).map(function (num) {
                    return { label: num + ' · ' + types[num].name, value: scores[num], colorVar: '--T' + num };
                }),
                notes: [
                    { label: 'Motivasi Inti', text: t.motivation },
                    { label: 'Ketakutan Dasar', text: t.fear },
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
