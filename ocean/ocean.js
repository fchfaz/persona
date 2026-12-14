const traitData = {
    O: { name: 'Openness', color: 'var(--O)' },
    C: { name: 'Conscientiousness', color: 'var(--C)' },
    E: { name: 'Extraversion', color: 'var(--E)' },
    A: { name: 'Agreeableness', color: 'var(--A)' },
    N: { name: 'Neuroticism', color: 'var(--N)' },
};

const questions = [
    { trait: 'O', text: 'I have a vivid imagination and love exploring abstract ideas.', reverse: false },
    { trait: 'O', text: 'I enjoy visiting art galleries, museums, or experiencing new forms of art.', reverse: false },
    { trait: 'O', text: 'I prefer routine over novelty and would rather stick with what I know works.', reverse: true },
    { trait: 'O', text: 'I am curious about many different things and love learning.', reverse: false },
    { trait: 'O', text: 'I find philosophical or theoretical discussions stimulating.', reverse: false },
    { trait: 'C', text: 'I always complete tasks thoroughly and on time.', reverse: false },
    { trait: 'C', text: 'I tend to leave things messy or disorganized.', reverse: true },
    { trait: 'C', text: 'I make plans and stick to them rather than improvising.', reverse: false },
    { trait: 'C', text: 'I am someone others can rely on to follow through.', reverse: false },
    { trait: 'C', text: 'I often act impulsively without thinking things through.', reverse: true },
    { trait: 'E', text: 'I feel energized and alive when I am around a lot of people.', reverse: false },
    { trait: 'E', text: 'I tend to take charge and lead in social situations.', reverse: false },
    { trait: 'E', text: 'I prefer quiet evenings at home over going out to social events.', reverse: true },
    { trait: 'E', text: 'I am talkative and find it easy to start conversations.', reverse: false },
    { trait: 'E', text: 'I often feel lonely or understimulated when alone for too long.', reverse: false },
    { trait: 'A', text: 'I genuinely care about other people’s wellbeing and feelings.', reverse: false },
    { trait: 'A', text: 'I tend to be competitive and skeptical of others’ motives.', reverse: true },
    { trait: 'A', text: 'I am willing to compromise my own interests to help others.', reverse: false },
    { trait: 'A', text: 'I am patient and forgiving, even when others make mistakes.', reverse: false },
    { trait: 'A', text: 'I tend to argue or disagree with people rather than cooperate.', reverse: true },
    { trait: 'N', text: 'I worry a lot about things that could go wrong.', reverse: false },
    { trait: 'N', text: 'I stay calm and rarely get stressed out.', reverse: true },
    { trait: 'N', text: 'My mood can shift quickly depending on what happens around me.', reverse: false },
    { trait: 'N', text: 'I often feel anxious or tense without a clear reason.', reverse: false },
    { trait: 'N', text: 'I bounce back quickly from setbacks and difficult situations.', reverse: true },
];

const traitDescriptions = {
    O: {
        hi: 'You are imaginative, curious, and open to new experiences. You enjoy ideas, art, and novelty, and are often drawn to creative pursuits and abstract thinking.',
        lo: 'You are practical, conventional, and grounded. You prefer the familiar and concrete over the abstract, and find comfort in routine and tradition.',
        mid: 'You balance curiosity with practicality. You are open to new ideas when they are useful, without chasing novelty for its own sake.',
    },
    C: {
        hi: 'You are organized, disciplined, and dependable. You set goals, make plans, and follow through so others know they can rely on you.',
        lo: 'You are flexible, spontaneous, and free-spirited. You prefer to go with the flow rather than follow rigid schedules or rules.',
        mid: 'You are moderately organized, capable of discipline when needed without being rigid about structure.',
    },
    E: {
        hi: 'You are sociable, assertive, and energized by people. You seek out social interactions and thrive in lively environments.',
        lo: 'You are reserved, reflective, and energized by solitude. You prefer depth over breadth in your relationships, and recharge alone.',
        mid: 'You are ambiverted, comfortable in social settings and equally at ease spending time alone.',
    },
    A: {
        hi: 'You are warm, cooperative, and empathetic. You value harmony and genuinely care about the people around you.',
        lo: 'You are direct, competitive, and skeptical. You prioritize honesty and results over social harmony, and do not shy away from conflict.',
        mid: 'You are selectively cooperative: kind to those close to you, and assertive when needed.',
    },
    N: {
        hi: 'You experience emotions intensely and are sensitive to stress. You may worry often, though this sensitivity also makes you perceptive and empathetic.',
        lo: 'You are emotionally stable and resilient. You handle stress calmly and do not dwell on negative emotions for long.',
        mid: 'You have moderate emotional reactivity: you feel stress, and you manage it reasonably well.',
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
    const question = questions[state.currentIndex];
    const trait = traitData[question.trait];
    const answeredValue = state.answers[state.currentIndex];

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
    dom.nextButton.textContent = state.currentIndex === questions.length - 1 ? 'See results →' : 'Next →';

    dom.likertButtons.innerHTML = '';
    for (var score = 1; score <= 5; score += 1) {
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
    if (state.answers[state.currentIndex] === null) {
        return;
    }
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
        if (answer === null) {
            return;
        }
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
    Object.keys(scores).forEach(function (k) {
        if (scores[k] > scores[dominant]) dominant = k;
    });
    var labels = {
        O: 'A curious mind open to ideas and experience.',
        C: 'Disciplined, dependable, and quietly structured.',
        E: 'Energized by connection, momentum, and people.',
        A: 'Warm, empathetic, and attuned to harmony.',
        N: 'Emotionally perceptive and deeply self-aware.',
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
        window.PersonaStore.renderQuizOverallCta(dom.result, false);
    }

    dom.headline.textContent = getHeadline(scores);
    dom.description.textContent = 'Each trait is scored on a spectrum from 0 to 100. There are no good or bad scores, only a straightforward profile of your tendencies.';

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
            if (bar) {
                bar.style.width = score + '%';
            }
        }, 120 + index * 120);
    });

    if (window.PersonaStore && typeof window.PersonaStore.renderExportBar === 'function') {
        var summaryLines = [
            'PERSONA: THE BIG FIVE (OCEAN)',
            '=============================',
            'Profile: ' + getHeadline(scores),
            '',
            'Trait Scores:',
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
            title: 'My Big Five (OCEAN) Personality Profile',
            text: summaryLines.join('\n'),
            isId: false,
            imageConfig: {
                isId: false,
                eyebrow: 'PERSONA · THE BIG FIVE (OCEAN)',
                heroLabel: 'Your Big Five Profile',
                title: getHeadline(scores),
                subtitle: 'Scientific Personality Spectrum · 0 to 100',
                summary: dom.description.textContent,
                barsTitle: 'Trait Spectrum',
                bars: order.map(function (k) {
                    return { label: k + ' · ' + traitData[k].name, value: scores[k], colorVar: '--' + k };
                }),
                notes: [
                    {
                        label: 'Strongest Dimension · ' + traitData[topTrait].name + ' (' + scores[topTrait] + '%)',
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
