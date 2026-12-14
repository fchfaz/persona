(function () {
    if (!window.PersonaStore) return;

    var isId = document.documentElement.lang === 'id';

    var COPY = {
        en: {
            doneBadge: '✓ Done',
            retakeCta: 'Retake test →',
            shareBtn: '↗ Share',
            lockedEyebrow: 'Overall Personality Summary',
            lockedTitleZero: 'Complete all 4 tests to reveal who you are',
            lockedTitlePartial: '{n} of 4 tests completed',
            lockedDesc: 'Your overall summary combines your Big Five traits, Enneagram type, Attachment style, and Dark Triad profile. Finish all four assessments above to unlock it.',
            lockedBtn: 'Finish {left} more test{s} to unlock',
            testNames: {
                ocean: 'The Big Five',
                enneagram: 'Enneagram',
                attachment: 'Attachment Theory',
                darkTriad: 'The Dark Triad',
            },
            testLinks: {
                ocean: 'ocean/index.html',
                enneagram: 'enneagram/index.html',
                attachment: 'attachment/index.html',
                darkTriad: 'dark-triad/index.html',
            },
            overallEyebrow: 'Combined Personality Summary · 4 / 4 Complete',
            sectionTitles: {
                temperament: 'Core Temperament & Inner Drive',
                relational: 'How You Connect with Others',
                shadow: 'Ambition, Strategy & Boundaries',
                strengths: 'Key Strengths',
                growth: 'Blind Spots & Growth Areas',
                snapshot: 'Combined 4-Test Snapshot',
            },
            resetBtn: '↺ Reset all saved results',
            resetConfirm: 'Click again to confirm clearing all 4 results',
            attachNames: {
                secure: 'Secure',
                anxious: 'Anxious-Preoccupied',
                avoidant: 'Dismissive-Avoidant',
                disorganized: 'Fearful-Avoidant',
            },
            ennNames: {
                1: 'The Reformer', 2: 'The Helper', 3: 'The Achiever',
                4: 'The Individualist', 5: 'The Investigator', 6: 'The Loyalist',
                7: 'The Enthusiast', 8: 'The Challenger', 9: 'The Peacemaker',
            },
            darkLevel: { low: 'Low Dark Triad', mod: 'Moderate Dark Triad', hi: 'Elevated Dark Triad' },
            oceanShort: { O: 'Openness', C: 'Conscientiousness', E: 'Extraversion', A: 'Agreeableness', N: 'Neuroticism' },
            darkShort: { narc: 'Narcissism', mach: 'Machiavellianism', psych: 'Psychopathy' },
            archetypes: {
                1: { title: 'Principled Organizer', drive: 'integrity, clarity, and steady improvement' },
                2: { title: 'Supportive Connector', drive: 'warmth, care, and close relationships' },
                3: { title: 'Goal-Driven Achiever', drive: 'excellence, momentum, and tangible results' },
                4: { title: 'Reflective Individualist', drive: 'authenticity, depth, and emotional honesty' },
                5: { title: 'Analytical Observer', drive: 'understanding, autonomy, and sharp insight' },
                6: { title: 'Dependable Realist', drive: 'loyalty, foresight, and practical security' },
                7: { title: 'Curious Explorer', drive: 'discovery, variety, and creative freedom' },
                8: { title: 'Decisive Protector', drive: 'strength, candor, and self-determination' },
                9: { title: 'Steady Mediator', drive: 'calm, perspective, and genuine harmony' },
            },
        },
        id: {
            doneBadge: '✓ Selesai',
            retakeCta: 'Ulangi tes →',
            shareBtn: '↗ Bagikan',
            lockedEyebrow: 'Ringkasan Kepribadian Keseluruhan',
            lockedTitleZero: 'Selesaikan semua 4 tes untuk melihat profil lengkapmu',
            lockedTitlePartial: '{n} dari 4 tes telah diselesaikan',
            lockedDesc: 'Ringkasan keseluruhan ini menggabungkan sifat Big Five, tipe Enneagram, gaya kelekatan, dan profil Dark Triad kamu. Selesaikan keempat tes di atas untuk membukanya.',
            lockedBtn: 'Selesaikan {left} tes lagi untuk membuka',
            testNames: {
                ocean: 'Big Five',
                enneagram: 'Enneagram',
                attachment: 'Attachment Theory',
                darkTriad: 'Dark Triad',
            },
            testLinks: {
                ocean: '../ocean/id/index.html',
                enneagram: '../enneagram/id/index.html',
                attachment: '../attachment/id/index.html',
                darkTriad: '../dark-triad/id/index.html',
            },
            overallEyebrow: 'Ringkasan Kepribadian Keseluruhan · 4 / 4 Selesai',
            sectionTitles: {
                temperament: 'Temperamen Inti & Dorongan Utama',
                relational: 'Cara Kamu Berhubungan dengan Orang Lain',
                shadow: 'Ambisi, Strategi & Batasan Diri',
                strengths: 'Kekuatan Utama',
                growth: 'Titik Buta & Ruang Tumbuh',
                snapshot: 'Ringkasan Skor 4 Tes',
            },
            resetBtn: '↺ Reset semua hasil tes',
            resetConfirm: 'Klik sekali lagi untuk mengonfirmasi hapus semua hasil',
            attachNames: {
                secure: 'Aman (Secure)',
                anxious: 'Cemas (Anxious)',
                avoidant: 'Menghindar (Avoidant)',
                disorganized: 'Disorganisasi (Fearful)',
            },
            ennNames: {
                1: 'Sang Reformer', 2: 'Sang Penolong', 3: 'Sang Pencapai',
                4: 'Sang Individualis', 5: 'Sang Investigator', 6: 'Sang Loyalis',
                7: 'Sang Antusias', 8: 'Sang Penantang', 9: 'Sang Pendamai',
            },
            darkLevel: { low: 'Dark Triad Rendah', mod: 'Dark Triad Sedang', hi: 'Dark Triad Tinggi' },
            oceanShort: { O: 'Keterbukaan', C: 'Ketelitian', E: 'Ekstraversi', A: 'Keramahan', N: 'Neurotisisme' },
            darkShort: { narc: 'Narsisisme', mach: 'Machiavellianisme', psych: 'Psikopati' },
            archetypes: {
                1: { title: 'Pengatur yang Berprinsip', drive: 'integritas, kejelasan, dan perbaikan yang konsisten' },
                2: { title: 'Pendukung yang Peduli', drive: 'kehangatan, perhatian, dan hubungan yang dekat' },
                3: { title: 'Pencapai Berorientasi Target', drive: 'keunggulan, kemajuan nyata, dan hasil kerja' },
                4: { title: 'Individualis yang Reflektif', drive: 'keaslian diri, kedalaman rasa, dan kejujuran emosional' },
                5: { title: 'Pengamat yang Analitis', drive: 'pemahaman mendalam, kemandirian, dan wawasan yang tajam' },
                6: { title: 'Realis yang Dapat Diandalkan', drive: 'kesetiaan, kesiapsiagaan, dan rasa aman yang nyata' },
                7: { title: 'Penjelajah Penuh Rasa Ingin Tahu', drive: 'pengalaman baru, variasi, dan kebebasan berkreasi' },
                8: { title: 'Pelindung yang Tegas', drive: 'ketegasan, keterusterangan, dan kemandirian penuh' },
                9: { title: 'Pendamai yang Tenang', drive: 'ketenangan batin, sudut pandang yang jernih, dan keharmonisan' },
            },
        },
    };

    var t = isId ? COPY.id : COPY.en;

    function computeWing(ennScores, topType) {
        var prev = topType === 1 ? 9 : topType - 1;
        var next = topType === 9 ? 1 : topType + 1;
        return (ennScores[prev] || 0) >= (ennScores[next] || 0) ? prev : next;
    }

    function buildSynthesis(all) {
        var o = all.ocean.scores;
        var eTop = Number(all.enneagram.topType);
        var eScores = all.enneagram.scores;
        var wing = all.enneagram.wing ? Number(all.enneagram.wing) : computeWing(eScores, eTop);
        var aTop = all.attachment.topStyle;
        var aScores = all.attachment.scores;
        var dScores = all.darkTriad.scores;
        var dAvg = Math.round((dScores.narc + dScores.mach + dScores.psych) / 3);

        var arch = t.archetypes[eTop];

        var prefix = '';
        if (isId) {
            if (o.E >= 65 && o.O >= 65) prefix = 'Ekspresif & Visioner: ';
            else if (o.E <= 38 && o.O >= 65) prefix = 'Introspektif & Imajinatif: ';
            else if (o.C >= 68 && o.E <= 42) prefix = 'Terstruktur & Tenang: ';
            else if (o.A >= 68 && o.E >= 60) prefix = 'Hangat & Sosial: ';
            else if (o.C >= 68 && o.E >= 60) prefix = 'Tegas & Terorganisir: ';
            else if (o.N >= 65 && o.O >= 60) prefix = 'Peka & Mendalam: ';
            else prefix = 'Seimbang & Adaptif: ';
        } else {
            if (o.E >= 65 && o.O >= 65) prefix = 'The Expressive ';
            else if (o.E <= 38 && o.O >= 65) prefix = 'The Introspective ';
            else if (o.C >= 68 && o.E <= 42) prefix = 'The Methodical ';
            else if (o.A >= 68 && o.E >= 60) prefix = 'The Warm ';
            else if (o.C >= 68 && o.E >= 60) prefix = 'The Executive ';
            else if (o.N >= 65 && o.O >= 60) prefix = 'The Perceptive ';
            else prefix = 'The Balanced ';
        }

        var shadowTier = dAvg >= 60 ? 'hi' : dAvg >= 38 ? 'mod' : 'low';
        var suffix = '';
        if (isId) {
            if (aTop === 'secure' && shadowTier === 'low') suffix = ' dengan fondasi relasi yang aman dan berempati';
            else if (aTop === 'secure') suffix = ' dengan kepercayaan diri relasional yang stabil';
            else if (aTop === 'avoidant' && shadowTier !== 'low') suffix = ' yang sangat mandiri dan strategis';
            else if (aTop === 'avoidant') suffix = ' yang menghargai ruang pribadi dan otonomi';
            else if (aTop === 'anxious') suffix = ' yang sangat peka terhadap kedekatan emosional';
            else suffix = ' yang kompleks antara kerinduan akan kedekatan dan kewaspadaan diri';
        } else {
            if (aTop === 'secure' && shadowTier === 'low') suffix = ' (Grounded & Empathic)';
            else if (aTop === 'secure') suffix = ' (Self-Assured & Relational)';
            else if (aTop === 'avoidant' && shadowTier !== 'low') suffix = ' (Autonomous & Strategic)';
            else if (aTop === 'avoidant') suffix = ' (Independent & Self-Reliant)';
            else if (aTop === 'anxious') suffix = ' (Attuned & Seeking Closeness)';
            else suffix = ' (Guarded Yet Seeking Depth)';
        }

        var headline = isId
            ? prefix + arch.title + suffix
            : prefix + arch.title.replace(/^The\s+/, '') + suffix;

        var bKeys = ['O', 'C', 'E', 'A', 'N'];
        var highestB = bKeys.reduce(function (a, b) { return o[a] >= o[b] ? a : b; });
        var lowestB = bKeys.reduce(function (a, b) { return o[a] <= o[b] ? a : b; });

        var dKeys = ['narc', 'mach', 'psych'];
        var highestD = dKeys.reduce(function (a, b) { return dScores[a] >= dScores[b] ? a : b; });

        var socialTone = isId
            ? (o.E >= 62 ? 'mendapatkan energi dari interaksi sosial dan dinamika kelompok' : o.E <= 38 ? 'lebih nyaman memproses pikiran secara tenang dan mengisi energi lewat kesendirian' : 'mampu bergerak fleksibel antara keterlibatan sosial dan waktu menyendiri')
            : (o.E >= 62 ? 'energized by active social exchange and outward momentum' : o.E <= 38 ? 'reflective, self-contained, and recharged by solitude' : 'adaptable, comfortable both in lively rooms and quiet solitude');

        var mindTone = isId
            ? (o.O >= 62 ? 'berpikir terbuka, imajinatif, dan tertarik pada ide-ide baru' : o.O <= 38 ? 'membumi, praktis, dan mengutamakan hal yang konkret' : 'menyeimbangkan rasa ingin tahu dengan pendekatan yang realistis')
            : (o.O >= 62 ? 'intellectually curious and drawn to nuance and originality' : o.O <= 38 ? 'practical, concrete, and grounded in everyday reality' : 'balancing curiosity with practical judgment');

        var leadSummary = isId
            ? 'Secara keseluruhan, kamu adalah pribadi yang ' + socialTone + ', sekaligus ' + mindTone + '. Di balik kebiasaan sehari-hari tersebut, motivasi terdalammu selaras dengan Enneagram Tipe ' + eTop + 'w' + wing + ' (' + t.ennNames[eTop] + '), yang menggerakkanmu menuju ' + arch.drive + '. Dalam hubungan dekat, gaya kelekatan ' + t.attachNames[aTop] + ' membentuk caramu menjaga jarak dan kedekatan, sementara skor Dark Triad keseluruhanmu (' + dAvg + '%, ' + t.darkLevel[shadowTier] + ') menunjukkan bagaimana kamu menyeimbangkan kepentingan diri dengan kepedulian terhadap orang lain.'
            : 'Overall, your responses point to someone who is ' + socialTone + ', while remaining ' + mindTone + '. Beneath everyday habits, your core motivation aligns with Enneagram Type ' + eTop + 'w' + wing + ' (' + t.ennNames[eTop] + '), pointing you toward ' + arch.drive + '. In close relationships, your ' + t.attachNames[aTop] + ' attachment style shapes how you handle intimacy and independence, while your Dark Triad average (' + dAvg + '%, ' + t.darkLevel[shadowTier] + ') shows how you balance self-interest with empathy.';

        var temperamentText = isId
            ? 'Sifat Big Five tertinggimu adalah ' + t.oceanShort[highestB] + ' (' + o[highestB] + '%) dan yang paling rendah adalah ' + t.oceanShort[lowestB] + ' (' + o[lowestB] + '%). Ketika digabungkan dengan Tipe ' + eTop + ' (sayap ' + wing + '), pola ini menjelaskan mengapa kamu secara alami cenderung ' + (o.C >= 60 ? 'bekerja dengan struktur dan ketekunan' : 'bergerak dengan fleksibilitas dan spontanitas') + ' sambil tetap mengejar ' + arch.drive + '.'
            : 'Your highest Big Five dimension is ' + t.oceanShort[highestB] + ' (' + o[highestB] + '%) and your lowest is ' + t.oceanShort[lowestB] + ' (' + o[lowestB] + '%). Paired with Enneagram Type ' + eTop + 'w' + wing + ', this explains why you naturally lean toward ' + (o.C >= 60 ? 'structured execution and follow-through' : 'adaptability and spontaneous exploration') + ' in pursuit of ' + arch.drive + '.';

        var relationalText = isId
            ? 'Gaya kelekatan dominanmu adalah ' + t.attachNames[aTop] + ' (' + aScores[aTop] + '%), berinteraksi langsung dengan Keramahan (' + o.A + '%) dan Neurotisisme (' + o.N + '%). ' + (aTop === 'secure'
                ? 'Kamu cenderung mampu membangun kepercayaan, mengomunikasikan batasan secara jelas, dan hadir tanpa kehilangan jati diri.'
                : aTop === 'anxious'
                ? 'Kamu sangat menghargai kedekatan dan peka terhadap perubahan suasana hati orang lain, meski sesekali bisa overthinking saat merasa jarak emosional.'
                : aTop === 'avoidant'
                ? 'Kamu menghargai kemandirian dan ketenangan emosional, namun bisa refleks menarik diri ketika hubungan terasa terlalu menuntut.'
                : 'Kamu mendambakan hubungan yang dalam dan jujur, namun bagian dirimu tetap waspada dan berhati-hati sebelum sepenuhnya percaya.')
            : 'Your primary attachment style is ' + t.attachNames[aTop] + ' (' + aScores[aTop] + '%), interacting directly with your Agreeableness (' + o.A + '%) and Neuroticism (' + o.N + '%). ' + (aTop === 'secure'
                ? 'You tend to communicate needs directly, handle disagreements calmly, and balance closeness with healthy independence.'
                : aTop === 'anxious'
                ? 'You invest heavily in closeness and pick up quickly on subtle shifts in mood, though uncertainty or distance can trigger overthinking.'
                : aTop === 'avoidant'
                ? 'You value self-sufficiency and composure, though you may pull back instinctively when emotional demands feel overwhelming.'
                : 'You want close relationships while carrying a protective instinct that makes full vulnerability feel risky at first.');

        var shadowText = isId
            ? 'Rata-rata skor Dark Triad kamu berada di ' + dAvg + '% dengan aspek tertinggi pada ' + t.darkShort[highestD] + ' (' + dScores[highestD] + '%). ' + (shadowTier === 'low'
                ? 'Ini menunjukkan kecenderungan prososial yang kuat: kamu lebih memilih kejujuran, empati, dan kerja sama daripada manipulasi strategis.'
                : shadowTier === 'mod'
                ? 'Ini menunjukkan keseimbangan pragmatis: kamu umumnya tulus dan kooperatif, namun tetap memiliki ketegasan strategis saat menghadapi situasi kompetitif.'
                : 'Ini menunjukkan dorongan otonomi, ambisi, dan ketegasan yang tinggi. Jika dikelola dengan kesadaran diri, ini memberi keunggulan dalam negosiasi dan kepemimpinan, tetapi tetap perlu diimbangi dengan empati.')
            : 'Your Dark Triad average is ' + dAvg + '%, led by ' + t.darkShort[highestD] + ' (' + dScores[highestD] + '%). ' + (shadowTier === 'low'
                ? 'This points to a strongly prosocial approach: you naturally favor straightforwardness, empathy, and mutual trust over strategic maneuvering.'
                : shadowTier === 'mod'
                ? 'This reflects pragmatic balance: you value genuine connection while retaining enough assertiveness and awareness to protect your interests.'
                : 'This signals strong agency, ambition, and emotional detachment under pressure. Used thoughtfully, it supports decisive leadership, though staying attentive to others\' feelings keeps relationships sustainable.');

        var strengths = [];
        var growth = [];

        if (o.O >= 60) strengths.push(isId ? 'Pemikiran terbuka dan kepekaan terhadap ide-ide baru' : 'Creative curiosity and openness to new ideas');
        if (o.C >= 60) strengths.push(isId ? 'Disiplin tinggi, dapat diandalkan, dan konsisten menuntaskan rencana' : 'High reliability, discipline, and follow-through');
        if (o.A >= 60) strengths.push(isId ? 'Empati hangat dan kemampuan menjaga keharmonisan hubungan' : 'Genuine empathy and cooperative warmth');
        if (o.N <= 40) strengths.push(isId ? 'Ketahanan emosional yang tenang di bawah tekanan' : 'Steady emotional resilience under pressure');
        if (aTop === 'secure') strengths.push(isId ? 'Kemampuan menjalin ikatan yang sehat dan jujur' : 'Capacity to build grounded, trusting relationships');
        if (dAvg < 40) strengths.push(isId ? 'Integritas interpersonal yang tulus dan mudah dipercaya' : 'Straightforward integrity that earns lasting trust');
        if (strengths.length < 3) {
            strengths.push(isId ? 'Dorongan inti Tipe ' + eTop + ' terhadap ' + arch.drive : 'Type ' + eTop + ' focus on ' + arch.drive);
            strengths.push(isId ? 'Kesadaran untuk mengenali kekuatan maupun kecenderungan pribadi secara utuh' : 'Self-awareness across both strengths and shadow tendencies');
        }

        if (o.N >= 60) growth.push(isId ? 'Melatih jeda tenang saat stres atau kecemasan mulai mengambil alih' : 'Creating calm pause before stress or worry dictates your mood');
        if (aTop === 'anxious') growth.push(isId ? 'Membangun rasa aman dari dalam diri sebelum mencari validasi eksternal' : 'Practicing self-soothing rather than seeking immediate reassurance');
        if (aTop === 'avoidant' || aTop === 'disorganized') growth.push(isId ? 'Mengizinkan kerentanan bertahap bersama orang-orang yang tepercaya' : 'Allowing gradual vulnerability with people who have earned your trust');
        if (o.C <= 40) growth.push(isId ? 'Menambahkan struktur ringan agar ide-ide besar tetap terwujud nyata' : 'Adding light daily structure so your ideas turn into finished work');
        if (dAvg >= 55) growth.push(isId ? 'Menyeimbangkan ambisi dan strategi pribadi dengan empati jangka panjang' : 'Balancing strategic self-interest with long-term relational trust');
        if (growth.length < 2) {
            growth.push(isId ? 'Menyadari pola reaksi otomatis saat berada di bawah tekanan Tipe ' + eTop : 'Noticing automatic stress habits tied to Type ' + eTop + ' triggers');
            growth.push(isId ? 'Terus menyeimbangkan kebutuhan pribadi dan kedekatan dengan orang sekitar' : 'Continuing to balance personal autonomy with intentional connection');
        }

        return {
            headline: headline,
            subtitle: (isId ? 'Tipe ' : 'Type ') + eTop + 'w' + wing + ' · ' + t.oceanShort[highestB] + ' ' + o[highestB] + '% · ' + t.attachNames[aTop] + ' · ' + t.darkLevel[shadowTier],
            leadSummary: leadSummary,
            temperamentText: temperamentText,
            relationalText: relationalText,
            shadowText: shadowText,
            strengths: strengths.slice(0, 3),
            growth: growth.slice(0, 3),
            eTop: eTop,
            wing: wing,
            aTop: aTop,
            dAvg: dAvg,
            all: all,
        };
    }

    function buildSingleTestExportOptions(testKey, all) {
        var data = all && all[testKey];
        if (!data) return null;

        if (testKey === 'ocean') {
            var o = data.scores || {};
            var order = ['O', 'C', 'E', 'A', 'N'];
            var domKey = data.dominant || order.reduce(function (a, b) { return (o[a] || 0) >= (o[b] || 0) ? a : b; });
            var sorted = order.slice().sort(function (a, b) { return (o[b] || 0) - (o[a] || 0); });
            var topTrait = sorted[0];
            var headline = isId
                ? ({
                    O: 'Jiwa yang penasaran dan terbuka terhadap pengalaman.',
                    C: 'Teliti, dapat diandalkan, dan terorganisir.',
                    E: 'Bersemangat, suka bergaul, dan penuh energi.',
                    A: 'Hangat, empatik, dan berorientasi pada harmoni.',
                    N: 'Sensitif secara emosional dan penuh kesadaran diri.',
                }[domKey] || t.testNames.ocean)
                : ({
                    O: 'A curious mind open to ideas and experience.',
                    C: 'Disciplined, dependable, and quietly structured.',
                    E: 'Energized by connection, momentum, and people.',
                    A: 'Warm, empathetic, and attuned to harmony.',
                    N: 'Emotionally perceptive and deeply self-aware.',
                }[domKey] || t.testNames.ocean);

            var desc = isId
                ? 'Setiap sifat diukur dalam spektrum 0 hingga 100. Tidak ada skor baik atau buruk, hanya gambaran jujur dari kecenderungan alamimu.'
                : 'Each trait is scored on a spectrum from 0 to 100. There are no good or bad scores, only a straightforward profile of your tendencies.';

            var lines = [
                isId ? 'PERSONA: BIG FIVE (OCEAN)' : 'PERSONA: THE BIG FIVE (OCEAN)',
                '=============================',
                (isId ? 'Profil: ' : 'Profile: ') + headline,
                '',
                isId ? 'Skor Dimensi:' : 'Trait Scores:',
            ].concat(order.map(function (k) {
                return '• ' + t.oceanShort[k] + ' (' + k + '): ' + o[k] + '%';
            }));

            return {
                filename: 'persona-big-five.txt',
                imageFilename: 'persona-big-five.png',
                title: isId ? 'Profil Big Five (OCEAN)' : 'My Big Five (OCEAN) Personality Profile',
                modalHeading: isId ? 'Bagikan Hasil Big Five' : 'Share Big Five Result',
                text: lines.join('\n'),
                isId: isId,
                imageConfig: {
                    isId: isId,
                    eyebrow: isId ? 'PERSONA · BIG FIVE (OCEAN)' : 'PERSONA · THE BIG FIVE (OCEAN)',
                    heroLabel: isId ? 'Profil Big Five Kamu' : 'Your Big Five Profile',
                    title: headline,
                    subtitle: isId ? 'Spektrum Kepribadian Ilmiah · 0 hingga 100' : 'Scientific Personality Spectrum · 0 to 100',
                    summary: desc,
                    barsTitle: isId ? 'Spektrum Dimensi' : 'Trait Spectrum',
                    bars: order.map(function (k) {
                        return { label: k + ' · ' + t.oceanShort[k], value: o[k], colorVar: '--c-' + k };
                    }),
                    notes: [
                        {
                            label: (isId ? 'Dimensi Terkuat · ' : 'Strongest Dimension · ') + t.oceanShort[topTrait] + ' (' + o[topTrait] + '%)',
                            text: isId
                                ? 'Skor tertinggi dari lima dimensi Big Five yang membentuk gaya berpikir, kerja, dan interaksimu.'
                                : 'Your highest-scoring Big Five trait shaping how you think, work, and interact with others.',
                        },
                    ],
                },
            };
        }

        if (testKey === 'enneagram') {
            var eScores = data.scores || {};
            var eTop = Number(data.topType);
            var wing = data.wing ? Number(data.wing) : computeWing(eScores, eTop);
            var eName = t.ennNames[eTop];
            var eOrder = Object.keys(eScores).map(Number).sort(function (a, b) { return eScores[b] - eScores[a]; });

            var eLines = [
                isId ? 'PERSONA: ENNEAGRAM' : 'PERSONA: THE ENNEAGRAM',
                '======================',
                (isId ? 'Tipe Utama: Tipe ' : 'Primary Type: Type ') + eTop + 'w' + wing + ' (' + eName + ')',
                '',
                isId ? 'Rincian Skor:' : 'Type Breakdown:',
            ].concat(eOrder.map(function (num) {
                return '• ' + (isId ? 'Tipe ' : 'Type ') + num + ' (' + t.ennNames[num] + '): ' + eScores[num] + '%';
            }));

            return {
                filename: 'persona-enneagram.txt',
                imageFilename: 'persona-enneagram.png',
                title: (isId ? 'Profil Enneagram: Tipe ' : 'My Enneagram Profile: Type ') + eTop + 'w' + wing,
                modalHeading: isId ? 'Bagikan Hasil Enneagram' : 'Share Enneagram Result',
                text: eLines.join('\n'),
                isId: isId,
                imageConfig: {
                    isId: isId,
                    eyebrow: 'PERSONA · THE ENNEAGRAM',
                    heroLabel: (isId ? 'Profil Enneagrammu · Tipe ' : 'Your Enneagram Profile · Type ') + eTop + 'w' + wing,
                    title: eName,
                    subtitle: (isId ? 'Tipe ' : 'Type ') + eTop + 'w' + wing + ' · ' + eScores[eTop] + '%',
                    barsTitle: isId ? 'Skor Tipe Teratas' : 'Top Matching Types',
                    bars: eOrder.slice(0, 5).map(function (num) {
                        return { label: num + ' · ' + t.ennNames[num], value: eScores[num], colorVar: '--accent-2' };
                    }),
                    notes: [
                        {
                            label: isId ? 'Motivasi Inti' : 'Core Drive',
                            text: t.archetypes[eTop] ? (isId ? 'Berfokus pada ' : 'Driven by ') + t.archetypes[eTop].drive + '.' : eName,
                        },
                    ],
                },
            };
        }

        if (testKey === 'attachment') {
            var aScores = data.scores || {};
            var aOrder = ['secure', 'anxious', 'avoidant', 'disorganized'].sort(function (a, b) {
                return (aScores[b] || 0) - (aScores[a] || 0);
            });
            var aTop = data.topStyle || aOrder[0];
            var aName = t.attachNames[aTop];

            var aNotes = isId
                ? {
                    secure: 'Nyaman dengan kedekatan sekaligus kemandirian, serta komunikatif dalam membangun kepercayaan.',
                    anxious: 'Menghargai kedekatan emosional dan sangat peka terhadap dinamika hubungan terdekat.',
                    avoidant: 'Mengutamakan otonomi dan kestabilan diri dalam menjaga ruang pribadi.',
                    disorganized: 'Menginginkan keintiman yang tulus sembari tetap berhati-hati membuka diri sepenuhnya.',
                }
                : {
                    secure: 'Comfortable with closeness and autonomy, tending to communicate needs openly and build steady trust.',
                    anxious: 'Deeply invested in connection and attentive to relationship shifts, seeking reassurance when distant.',
                    avoidant: 'Values independence and self-reliance, preferring calm emotional boundaries.',
                    disorganized: 'Values deep connection while carrying protective caution around full vulnerability.',
                };

            var aLines = [
                isId ? 'PERSONA: TEORI KELEKATAN' : 'PERSONA: ATTACHMENT THEORY',
                '==========================',
                (isId ? 'Gaya Utama: ' : 'Primary Style: ') + aName + ' (' + aScores[aTop] + '%)',
                '',
                isId ? 'Rincian Skor:' : 'Style Breakdown:',
            ].concat(aOrder.map(function (k) {
                return '• ' + t.attachNames[k] + ': ' + aScores[k] + '%';
            }));

            return {
                filename: isId ? 'persona-gaya-kelekatan.txt' : 'persona-attachment-style.txt',
                imageFilename: isId ? 'persona-gaya-kelekatan.png' : 'persona-attachment-style.png',
                title: (isId ? 'Gaya Kelekatan: ' : 'My Attachment Style: ') + aName,
                modalHeading: isId ? 'Bagikan Hasil Attachment Theory' : 'Share Attachment Result',
                text: aLines.join('\n'),
                isId: isId,
                imageConfig: {
                    isId: isId,
                    eyebrow: isId ? 'PERSONA · TEORI KELEKATAN' : 'PERSONA · ATTACHMENT THEORY',
                    heroLabel: isId ? 'Gaya Kelekatanmu' : 'Your Attachment Style',
                    heroBg: '--c-' + aTop,
                    title: aName,
                    subtitle: aScores[aTop] + '% ' + (isId ? 'kecocokan utama' : 'primary alignment'),
                    barsTitle: isId ? 'Rincian Gaya Kelekatan' : 'Attachment Style Breakdown',
                    bars: aOrder.map(function (k) {
                        return { label: t.attachNames[k], value: aScores[k], colorVar: '--c-' + k };
                    }),
                    notes: [
                        {
                            label: isId ? 'Pola Relasional' : 'Relational Pattern',
                            text: aNotes[aTop] || aName,
                        },
                    ],
                },
            };
        }

        if (testKey === 'darkTriad') {
            var dScores = data.scores || {};
            var dAvg = typeof data.avg === 'number'
                ? data.avg
                : Math.round(((dScores.narc || 0) + (dScores.mach || 0) + (dScores.psych || 0)) / 3);
            var dDesc = dAvg >= 65
                ? (isId ? 'Profil Triad Gelap tergolong tinggi: menunjukkan ketegasan, ambisi, dan jarak emosional yang kuat.' : 'Elevated Dark Triad profile, reflecting strong agency, strategic focus, and emotional detachment.')
                : dAvg >= 40
                ? (isId ? 'Profil Triad Gelap tergolong moderat: keseimbangan pragmatis antara kerja sama dan ketegasan pribadi.' : 'Moderate Dark Triad profile, balancing everyday cooperation with pragmatic self-interest.')
                : (isId ? 'Profil Triad Gelap tergolong rendah: kecenderungan kuat pada kejujuran, empati, dan interaksi prososial.' : 'Low Dark Triad profile, pointing to straightforwardness, empathy, and prosocial interaction.');

            var dLines = [
                isId ? 'PERSONA: TRIAD GELAP' : 'PERSONA: THE DARK TRIAD',
                '=======================',
                (isId ? 'Rata-rata Keseluruhan: ' : 'Overall Average: ') + dAvg + '%',
                '',
                isId ? 'Rincian Sifat:' : 'Trait Breakdown:',
            ].concat(['narc', 'mach', 'psych'].map(function (k) {
                return '• ' + t.darkShort[k] + ': ' + dScores[k] + '%';
            })).concat(['', dDesc]);

            return {
                filename: 'persona-dark-triad.txt',
                imageFilename: 'persona-dark-triad.png',
                title: isId ? 'Profil Triad Gelap' : 'My Dark Triad Personality Profile',
                modalHeading: isId ? 'Bagikan Hasil Dark Triad' : 'Share Dark Triad Result',
                text: dLines.join('\n'),
                isId: isId,
                imageConfig: {
                    isId: isId,
                    eyebrow: isId ? 'PERSONA · TRIAD GELAP' : 'PERSONA · THE DARK TRIAD',
                    heroLabel: isId ? 'Profil Triad Gelap-mu' : 'Your Dark Triad Profile',
                    title: (isId ? 'Triad Gelap · ' : 'The Dark Triad · ') + dAvg + '%',
                    subtitle: t.darkShort.narc + ' · ' + t.darkShort.mach + ' · ' + t.darkShort.psych,
                    summary: dDesc,
                    barsTitle: isId ? 'Spektrum Sifat Subklinis' : 'Subclinical Trait Spectrum',
                    bars: ['narc', 'mach', 'psych'].map(function (k) {
                        return { label: t.darkShort[k], value: dScores[k], colorVar: '--c-' + k };
                    }),
                    notes: [
                        {
                            label: isId ? 'Catatan' : 'Disclaimer',
                            text: isId
                                ? 'Sifat subklinis untuk refleksi diri dan edukasi, bukan diagnosis klinis.'
                                : 'Subclinical traits measured for self-reflection only, not a clinical diagnosis.',
                        },
                    ],
                },
            };
        }

        return null;
    }

    function updateCardsStatus(all) {
        var cardMap = [
            { id: 'card-bigfive', key: 'ocean', label: function (d) { return t.doneBadge + ' · ' + d.dominant + ' ' + d.scores[d.dominant] + '%'; } },
            { id: 'card-enneagram', key: 'enneagram', label: function (d) { return t.doneBadge + ' · ' + (isId ? 'Tipe ' : 'Type ') + d.topType + (d.wing ? 'w' + d.wing : ''); } },
            { id: 'card-attachment', key: 'attachment', label: function (d) { return t.doneBadge + ' · ' + t.attachNames[d.topStyle]; } },
            { id: 'card-darktriad', key: 'darkTriad', label: function (d) { return t.doneBadge + ' · ' + d.avg + '%'; } },
        ];

        cardMap.forEach(function (item) {
            var card = document.getElementById(item.id);
            if (!card) return;
            var data = all[item.key];
            if (!data) return;

            card.classList.add('is-completed');
            var top = card.querySelector('.test-card-top');
            var cta = card.querySelector('.test-cta');
            if (cta) {
                var ctaLabel = cta.querySelector('.test-cta-label');
                if (ctaLabel) {
                    ctaLabel.textContent = t.retakeCta;
                } else {
                    cta.textContent = t.retakeCta;
                }
                if (!cta.querySelector('.card-share-btn')) {
                    var shareBtn = document.createElement('button');
                    shareBtn.type = 'button';
                    shareBtn.className = 'card-share-btn';
                    shareBtn.setAttribute('data-share-test', item.key);
                    shareBtn.textContent = t.shareBtn;
                    cta.appendChild(shareBtn);
                }
            }

            if (top && !top.querySelector('.test-done-badge')) {
                var badge = document.createElement('span');
                badge.className = 'test-done-badge';
                badge.textContent = item.label(data);
                top.appendChild(badge);
            }
        });
    }

    function renderLocked(container, all) {
        var keys = ['ocean', 'enneagram', 'attachment', 'darkTriad'];
        var colors = ['var(--accent-1)', 'var(--accent-2)', 'var(--accent-3)', 'var(--accent-4)'];
        var doneCount = window.PersonaStore.completedCount();
        var left = 4 - doneCount;

        var titleText = doneCount === 0
            ? t.lockedTitleZero
            : t.lockedTitlePartial.replace('{n}', doneCount);

        var btnText = t.lockedBtn
            .replace('{left}', left)
            .replace('{s}', left === 1 ? '' : 's');

        var segmentsHtml = keys.map(function (k, idx) {
            var activeStyle = all[k] ? 'background:' + colors[idx] : '';
            return '<div class="overall-seg" style="' + activeStyle + '"></div>';
        }).join('');

        var checklistHtml = keys.map(function (k, idx) {
            var done = Boolean(all[k]);
            if (done) {
                return '<div class="overall-check-item done">' +
                    '<a href="' + t.testLinks[k] + '" class="overall-check-link">' +
                    '<span class="overall-check-dot" style="color:' + colors[idx] + '">✓</span>' +
                    '<span class="overall-check-name">' + t.testNames[k] + '</span>' +
                    '</a>' +
                    '<button type="button" class="snap-share-btn" data-share-test="' + k + '">' + t.shareBtn + '</button>' +
                    '</div>';
            }
            return '<a href="' + t.testLinks[k] + '" class="overall-check-item">' +
                '<span class="overall-check-dot" style="color:' + colors[idx] + '">○</span>' +
                '<span class="overall-check-name">' + t.testNames[k] + '</span>' +
                '<span class="overall-check-arrow">→</span>' +
                '</a>';
        }).join('');

        container.innerHTML =
            '<div class="overall-lock-card">' +
            '  <div class="overall-top-row">' +
            '    <span class="overall-eyebrow">' + t.lockedEyebrow + '</span>' +
            '    <span class="overall-count">' + doneCount + ' / 4</span>' +
            '  </div>' +
            '  <h2 class="overall-title">' + titleText + '</h2>' +
            '  <p class="overall-desc">' + t.lockedDesc + '</p>' +
            '  <div class="overall-progress-bars">' + segmentsHtml + '</div>' +
            '  <div class="overall-checklist">' + checklistHtml + '</div>' +
            '  <button type="button" class="overall-btn-locked" disabled>' + btnText + '</button>' +
            '</div>';
    }

    function renderComplete(container, all) {
        var s = buildSynthesis(all);
        var o = all.ocean.scores;
        var a = all.attachment.scores;
        var d = all.darkTriad.scores;

        var oceanBarsHtml = ['O', 'C', 'E', 'A', 'N'].map(function (k) {
            return '<div class="snap-row">' +
                '<span class="snap-label" style="color:var(--c-' + k + ')">' + k + ' · ' + t.oceanShort[k] + '</span>' +
                '<div class="snap-track"><div class="snap-fill" style="width:' + o[k] + '%;background:var(--c-' + k + ')"></div></div>' +
                '<span class="snap-val">' + o[k] + '%</span>' +
                '</div>';
        }).join('');

        var attachBarsHtml = ['secure', 'anxious', 'avoidant', 'disorganized'].map(function (k) {
            return '<div class="snap-row">' +
                '<span class="snap-label" style="color:var(--c-' + k + ')">' + t.attachNames[k] + '</span>' +
                '<div class="snap-track"><div class="snap-fill" style="width:' + a[k] + '%;background:var(--c-' + k + ')"></div></div>' +
                '<span class="snap-val">' + a[k] + '%</span>' +
                '</div>';
        }).join('');

        var darkBarsHtml = ['narc', 'mach', 'psych'].map(function (k) {
            return '<div class="snap-row">' +
                '<span class="snap-label" style="color:var(--c-' + k + ')">' + t.darkShort[k] + '</span>' +
                '<div class="snap-track"><div class="snap-fill" style="width:' + d[k] + '%;background:var(--c-' + k + ')"></div></div>' +
                '<span class="snap-val">' + d[k] + '%</span>' +
                '</div>';
        }).join('');

        var ennTop3 = Object.keys(all.enneagram.scores).map(Number).sort(function (x, y) {
            return all.enneagram.scores[y] - all.enneagram.scores[x];
        }).slice(0, 3);

        var ennBarsHtml = ennTop3.map(function (num) {
            var val = all.enneagram.scores[num];
            return '<div class="snap-row">' +
                '<span class="snap-label" style="color:var(--accent-2)">' + num + ' · ' + t.ennNames[num] + '</span>' +
                '<div class="snap-track"><div class="snap-fill" style="width:' + val + '%;background:var(--accent-2)"></div></div>' +
                '<span class="snap-val">' + val + '%</span>' +
                '</div>';
        }).join('');

        var strengthsHtml = s.strengths.map(function (item) {
            return '<li>' + item + '</li>';
        }).join('');

        var growthHtml = s.growth.map(function (item) {
            return '<li>' + item + '</li>';
        }).join('');

        container.innerHTML =
            '<div class="overall-report">' +
            '  <div class="overall-hero">' +
            '    <div class="overall-hero-eyebrow">' + t.overallEyebrow + '</div>' +
            '    <h2 class="overall-hero-title">' + s.headline + '</h2>' +
            '    <div class="overall-hero-sub">' + s.subtitle + '</div>' +
            '    <p class="overall-hero-lead">' + s.leadSummary + '</p>' +
            '  </div>' +
            '  <div class="overall-synthesis-grid">' +
            '    <div class="overall-syn-card">' +
            '      <div class="overall-syn-label">' + t.sectionTitles.temperament + '</div>' +
            '      <p class="overall-syn-text">' + s.temperamentText + '</p>' +
            '    </div>' +
            '    <div class="overall-syn-card">' +
            '      <div class="overall-syn-label">' + t.sectionTitles.relational + '</div>' +
            '      <p class="overall-syn-text">' + s.relationalText + '</p>' +
            '    </div>' +
            '    <div class="overall-syn-card">' +
            '      <div class="overall-syn-label">' + t.sectionTitles.shadow + '</div>' +
            '      <p class="overall-syn-text">' + s.shadowText + '</p>' +
            '    </div>' +
            '    <div class="overall-syn-card overall-two-col">' +
            '      <div>' +
            '        <div class="overall-syn-label">' + t.sectionTitles.strengths + '</div>' +
            '        <ul class="overall-list">' + strengthsHtml + '</ul>' +
            '      </div>' +
            '      <div>' +
            '        <div class="overall-syn-label">' + t.sectionTitles.growth + '</div>' +
            '        <ul class="overall-list">' + growthHtml + '</ul>' +
            '      </div>' +
            '    </div>' +
            '  </div>' +
            '  <div class="overall-snap-wrap">' +
            '    <div class="overall-syn-label">' + t.sectionTitles.snapshot + '</div>' +
            '    <div class="overall-snapshot-grid">' +
            '      <div class="snap-box"><div class="snap-box-head"><div class="snap-box-title" style="color:var(--accent-1)">' + t.testNames.ocean + '</div><button type="button" class="snap-share-btn" data-share-test="ocean">' + t.shareBtn + '</button></div>' + oceanBarsHtml + '</div>' +
            '      <div class="snap-box"><div class="snap-box-head"><div class="snap-box-title" style="color:var(--accent-2)">' + t.testNames.enneagram + ' · ' + s.eTop + 'w' + s.wing + '</div><button type="button" class="snap-share-btn" data-share-test="enneagram">' + t.shareBtn + '</button></div>' + ennBarsHtml + '</div>' +
            '      <div class="snap-box"><div class="snap-box-head"><div class="snap-box-title" style="color:var(--accent-3)">' + t.testNames.attachment + '</div><button type="button" class="snap-share-btn" data-share-test="attachment">' + t.shareBtn + '</button></div>' + attachBarsHtml + '</div>' +
            '      <div class="snap-box"><div class="snap-box-head"><div class="snap-box-title" style="color:var(--accent-4)">' + t.testNames.darkTriad + '</div><button type="button" class="snap-share-btn" data-share-test="darkTriad">' + t.shareBtn + '</button></div>' + darkBarsHtml + '</div>' +
            '    </div>' +
            '  </div>' +
            '  <button type="button" class="btn-overall-reset" id="btn-overall-reset">' + t.resetBtn + '</button>' +
            '</div>';

        var reportEl = container.querySelector('.overall-report');
        var resetBtn = document.getElementById('btn-overall-reset');

        if (reportEl && window.PersonaStore && typeof window.PersonaStore.renderExportBar === 'function') {
            var exportLines = [
                isId ? 'PERSONA: RINGKASAN KEPRIBADIAN KESELURUHAN' : 'PERSONA: OVERALL PERSONALITY PROFILE',
                '======================================',
                (isId ? 'Profil: ' : 'Profile: ') + s.headline,
                (isId ? 'Ringkas: ' : 'Summary: ') + s.subtitle,
                '',
                (isId ? 'Ringkasan:' : 'Overview:'),
                s.leadSummary,
                '',
                t.sectionTitles.temperament + ':',
                s.temperamentText,
                '',
                t.sectionTitles.relational + ':',
                s.relationalText,
                '',
                t.sectionTitles.shadow + ':',
                s.shadowText,
                '',
                t.sectionTitles.strengths + ':',
                s.strengths.map(function (item) { return '• ' + item; }).join('\n'),
                '',
                t.sectionTitles.growth + ':',
                s.growth.map(function (item) { return '• ' + item; }).join('\n'),
                '',
                t.sectionTitles.snapshot + ':',
                '• ' + t.testNames.ocean + ': O ' + o.O + '% · C ' + o.C + '% · E ' + o.E + '% · A ' + o.A + '% · N ' + o.N + '%',
                '• ' + t.testNames.enneagram + ': ' + (isId ? 'Tipe ' : 'Type ') + s.eTop + 'w' + s.wing + ' (' + t.ennNames[s.eTop] + ', ' + all.enneagram.scores[s.eTop] + '%)',
                '• ' + t.testNames.attachment + ': ' + t.attachNames[s.aTop] + ' (' + a[s.aTop] + '%)',
                '• ' + t.testNames.darkTriad + ': ' + s.dAvg + '% (' + t.darkShort.narc + ' ' + d.narc + '% · ' + t.darkShort.mach + ' ' + d.mach + '% · ' + t.darkShort.psych + ' ' + d.psych + '%)',
            ];

            window.PersonaStore.renderExportBar(reportEl, {
                id: 'overall-export-bar',
                filename: isId ? 'persona-ringkasan-kepribadian.txt' : 'persona-overall-profile.txt',
                imageFilename: isId ? 'persona-ringkasan-kepribadian.png' : 'persona-overall-profile.png',
                title: s.headline,
                text: exportLines.join('\n'),
                isId: isId,
                insertBeforeEl: resetBtn,
                imageConfig: {
                    isId: isId,
                    eyebrow: isId ? 'PERSONA · RINGKASAN KEPRIBADIAN KESELURUHAN' : 'PERSONA · COMBINED PERSONALITY SUMMARY',
                    heroLabel: t.overallEyebrow,
                    title: s.headline,
                    subtitle: s.subtitle,
                    summary: s.leadSummary,
                    miniGrid: [
                        {
                            title: t.testNames.ocean,
                            colorVar: '--accent-1',
                            rows: ['O', 'C', 'E', 'A', 'N'].map(function (k) {
                                return { label: k + ' · ' + t.oceanShort[k], value: o[k], colorVar: '--c-' + k };
                            }),
                        },
                        {
                            title: t.testNames.enneagram + ' · ' + s.eTop + 'w' + s.wing,
                            colorVar: '--accent-2',
                            rows: ennTop3.map(function (num) {
                                return { label: num + ' · ' + t.ennNames[num], value: all.enneagram.scores[num], colorVar: '--accent-2' };
                            }),
                        },
                        {
                            title: t.testNames.attachment,
                            colorVar: '--accent-3',
                            rows: ['secure', 'anxious', 'avoidant', 'disorganized'].map(function (k) {
                                return { label: t.attachNames[k], value: a[k], colorVar: '--c-' + k };
                            }),
                        },
                        {
                            title: t.testNames.darkTriad,
                            colorVar: '--accent-4',
                            rows: ['narc', 'mach', 'psych'].map(function (k) {
                                return { label: t.darkShort[k], value: d[k], colorVar: '--c-' + k };
                            }),
                        },
                    ],
                    notes: [
                        {
                            label: t.sectionTitles.strengths,
                            text: s.strengths.map(function (item) { return '• ' + item; }).join('\n'),
                        },
                        {
                            label: t.sectionTitles.growth,
                            text: s.growth.map(function (item) { return '• ' + item; }).join('\n'),
                        },
                    ],
                },
            });
        }

        if (resetBtn) {
            var armed = false;
            var timer = null;
            resetBtn.addEventListener('click', function () {
                if (!armed) {
                    armed = true;
                    resetBtn.textContent = t.resetConfirm;
                    resetBtn.classList.add('armed');
                    timer = setTimeout(function () {
                        armed = false;
                        resetBtn.textContent = t.resetBtn;
                        resetBtn.classList.remove('armed');
                    }, 4000);
                } else {
                    clearTimeout(timer);
                    window.PersonaStore.clearAll();
                    window.location.reload();
                }
            });
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        var all = window.PersonaStore.loadAll();
        updateCardsStatus(all);

        document.addEventListener('click', function (e) {
            var btn = e.target && e.target.closest ? e.target.closest('[data-share-test]') : null;
            if (!btn) return;
            e.preventDefault();
            e.stopPropagation();
            var testKey = btn.getAttribute('data-share-test');
            var latest = window.PersonaStore.loadAll();
            var opts = buildSingleTestExportOptions(testKey, latest);
            if (opts && typeof window.PersonaStore.openShareModal === 'function') {
                window.PersonaStore.openShareModal(opts, btn);
            }
        });

        var container = document.getElementById('overall-section');
        if (!container) return;

        if (window.PersonaStore.isAllComplete()) {
            renderComplete(container, all);
        } else {
            renderLocked(container, all);
        }
    });
})();
