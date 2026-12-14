(function () {
    var STORAGE_KEY = 'persona-test-results-v1';
    var TESTS = ['ocean', 'enneagram', 'attachment', 'darkTriad'];

    function loadAll() {
        try {
            var raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return {};
            var parsed = JSON.parse(raw);
            return parsed && typeof parsed === 'object' ? parsed : {};
        } catch (e) {
            return {};
        }
    }

    function save(testKey, payload) {
        var all = loadAll();
        all[testKey] = Object.assign({}, payload, { completedAt: Date.now() });
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
        } catch (e) {}
        return all;
    }

    function clearAll() {
        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (e) {}
    }

    function completedCount() {
        var all = loadAll();
        var count = 0;
        for (var i = 0; i < TESTS.length; i += 1) {
            if (all[TESTS[i]]) count += 1;
        }
        return count;
    }

    function isAllComplete() {
        return completedCount() === TESTS.length;
    }

    function fallbackCopy(text) {
        try {
            var textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.top = '-9999px';
            textarea.style.left = '-9999px';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            textarea.setSelectionRange(0, text.length);
            var ok = document.execCommand('copy');
            document.body.removeChild(textarea);
            return ok;
        } catch (e) {
            return false;
        }
    }

    function copyText(text) {
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
            return navigator.clipboard.writeText(text).then(
                function () { return true; },
                function () { return fallbackCopy(text); }
            );
        }
        return Promise.resolve(fallbackCopy(text));
    }

    function downloadBlob(filename, blob) {
        var url = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 1200);
    }

    function downloadText(filename, text) {
        var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        downloadBlob(filename, blob);
    }

    function copyImageBlob(blob) {
        if (navigator.clipboard && typeof navigator.clipboard.write === 'function' && typeof ClipboardItem !== 'undefined') {
            try {
                var item = new ClipboardItem({ 'image/png': blob });
                return navigator.clipboard.write([item]).then(
                    function () { return true; },
                    function () { return false; }
                );
            } catch (e) {
                return Promise.resolve(false);
            }
        }
        return Promise.resolve(false);
    }

    function shareImageBlob(filename, title, blob) {
        if (typeof File !== 'undefined' && navigator && typeof navigator.share === 'function' && typeof navigator.canShare === 'function') {
            try {
                var file = new File([blob], filename, { type: 'image/png' });
                if (navigator.canShare({ files: [file] })) {
                    return navigator.share({ title: title, files: [file] }).then(
                        function () { return 'shared'; },
                        function (err) {
                            if (err && err.name === 'AbortError') return 'cancelled';
                            return 'fallback';
                        }
                    );
                }
            } catch (e) {
                return Promise.resolve('fallback');
            }
        }
        return Promise.resolve('fallback');
    }

    function resolveColor(token, fallback) {
        if (!token) return fallback;
        var varName = token;
        var match = /^var\((--[^)]+)\)$/.exec(String(token).trim());
        if (match) varName = match[1];
        if (varName.indexOf('--') === 0) {
            var val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
            return val || fallback;
        }
        return token;
    }

    function wrapLines(ctx, text, maxWidth) {
        if (!text) return [];
        var paragraphs = String(text).split('\n');
        var lines = [];
        paragraphs.forEach(function (para) {
            var trimmed = para.trim();
            if (!trimmed) {
                lines.push('');
                return;
            }
            var words = trimmed.split(/\s+/);
            var current = words[0] || '';
            for (var i = 1; i < words.length; i += 1) {
                var candidate = current + ' ' + words[i];
                if (ctx.measureText(candidate).width <= maxWidth) {
                    current = candidate;
                } else {
                    lines.push(current);
                    current = words[i];
                }
            }
            lines.push(current);
        });
        return lines;
    }

    function getThemePalette() {
        var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
        return {
            isDark: isDark,
            bg: resolveColor('--bg', isDark ? '#121316' : '#f6f5f2'),
            surface: resolveColor('--surface', isDark ? '#191b20' : '#eeede9'),
            card: resolveColor('--card', isDark ? '#1f2228' : '#ffffff'),
            border: resolveColor('--border', isDark ? '#2e323b' : '#dddad3'),
            ink: resolveColor('--ink', isDark ? '#f2f0ec' : '#181715'),
            inkSoft: resolveColor('--ink-soft', isDark ? '#d5d2cb' : '#3f3d39'),
            muted: resolveColor('--muted', isDark ? '#9fa4ae' : '#5e5a54'),
            onAccent: resolveColor('--on-accent', isDark ? '#121316' : '#ffffff'),
        };
    }

    function layoutAndDrawCard(ctx, cfg, palette, dryRun) {
        var W = 1080;
        var PAD = 72;
        var CW = W - PAD * 2;
        var y = PAD;

        var SERIF = '"Cormorant Garamond", Georgia, serif';
        var SANS = '"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
        var MONO = '"IBM Plex Mono", ui-monospace, monospace';

        ctx.font = '500 18px ' + MONO;
        var eyebrowText = (cfg.eyebrow || 'PERSONA · SUMMARY').toUpperCase();
        if (!dryRun) {
            ctx.fillStyle = palette.muted;
            ctx.textAlign = 'left';
            ctx.textBaseline = 'top';
            ctx.fillText(eyebrowText, PAD, y);
            var ew = ctx.measureText(eyebrowText).width;
            ctx.strokeStyle = palette.border;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(PAD + ew + 20, y + 10);
            ctx.lineTo(PAD + CW, y + 10);
            ctx.stroke();
        }
        y += 46;

        var heroPadX = 48;
        var heroPadY = 48;
        var heroInnerW = CW - heroPadX * 2;

        ctx.font = '600 16px ' + SANS;
        var heroEyebrow = (cfg.heroLabel || '').toUpperCase();

        ctx.font = 'italic 500 48px ' + SERIF;
        var titleLines = wrapLines(ctx, cfg.title || 'Persona Profile', heroInnerW);

        ctx.font = '500 17px ' + SANS;
        var subLines = cfg.subtitle ? wrapLines(ctx, cfg.subtitle, heroInnerW) : [];

        ctx.font = '400 20px ' + SANS;
        var summaryLines = cfg.summary ? wrapLines(ctx, cfg.summary, heroInnerW) : [];

        var heroH = heroPadY * 2;
        if (heroEyebrow) heroH += 34;
        heroH += titleLines.length * 58;
        if (subLines.length) heroH += 14 + subLines.length * 26;
        if (summaryLines.length) heroH += 22 + summaryLines.length * 32;

        if (!dryRun) {
            var customHeroBg = cfg.heroBg ? resolveColor(cfg.heroBg, '') : '';
            var heroFill = customHeroBg || (palette.isDark ? palette.card : palette.ink);
            var heroText = customHeroBg ? palette.onAccent : (palette.isDark ? palette.ink : palette.bg);
            var heroSubText = customHeroBg
                ? (palette.isDark ? 'rgba(18,19,22,0.86)' : 'rgba(255,255,255,0.9)')
                : (palette.isDark ? palette.inkSoft : 'rgba(246,245,242,0.86)');

            ctx.fillStyle = heroFill;
            ctx.fillRect(PAD, y, CW, heroH);
            if (palette.isDark && !customHeroBg) {
                ctx.strokeStyle = palette.border;
                ctx.lineWidth = 1.5;
                ctx.strokeRect(PAD, y, CW, heroH);
            }

            var hy = y + heroPadY;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'top';
            var cx = PAD + CW / 2;

            if (heroEyebrow) {
                ctx.font = '600 15px ' + SANS;
                ctx.fillStyle = heroSubText;
                ctx.fillText(heroEyebrow, cx, hy);
                hy += 34;
            }

            ctx.font = 'italic 500 48px ' + SERIF;
            ctx.fillStyle = heroText;
            titleLines.forEach(function (line) {
                ctx.fillText(line, cx, hy);
                hy += 58;
            });

            if (subLines.length) {
                hy += 14;
                ctx.font = '500 17px ' + SANS;
                ctx.fillStyle = heroSubText;
                subLines.forEach(function (line) {
                    ctx.fillText(line, cx, hy);
                    hy += 26;
                });
            }

            if (summaryLines.length) {
                hy += 22;
                ctx.font = '400 20px ' + SANS;
                ctx.fillStyle = heroSubText;
                summaryLines.forEach(function (line) {
                    ctx.fillText(line, cx, hy);
                    hy += 32;
                });
            }
        }
        y += heroH + 14;

        if (cfg.bars && cfg.bars.length) {
            var bPadX = 44;
            var bPadY = 36;
            var rowH = 54;
            var bTitleH = cfg.barsTitle ? 34 : 0;
            var barsCardH = bPadY * 2 + bTitleH + cfg.bars.length * rowH - 12;

            if (!dryRun) {
                ctx.fillStyle = palette.card;
                ctx.fillRect(PAD, y, CW, barsCardH);
                ctx.strokeStyle = palette.border;
                ctx.lineWidth = 1.5;
                ctx.strokeRect(PAD, y, CW, barsCardH);

                var by = y + bPadY;
                ctx.textAlign = 'left';
                ctx.textBaseline = 'top';

                if (cfg.barsTitle) {
                    ctx.font = '500 15px ' + MONO;
                    ctx.fillStyle = palette.muted;
                    ctx.fillText(cfg.barsTitle.toUpperCase(), PAD + bPadX, by);
                    by += bTitleH;
                }

                var labelW = 290;
                var pctW = 72;
                var trackX = PAD + bPadX + labelW + 20;
                var trackW = CW - bPadX * 2 - labelW - 20 - pctW - 16;

                cfg.bars.forEach(function (bar) {
                    var barColor = resolveColor(bar.colorVar || bar.color, palette.ink);
                    ctx.font = '500 17px ' + MONO;
                    ctx.fillStyle = barColor;
                    ctx.textAlign = 'left';
                    ctx.fillText(bar.label, PAD + bPadX, by + 6);

                    ctx.fillStyle = palette.border;
                    ctx.fillRect(trackX, by + 13, trackW, 6);

                    var pct = Math.max(0, Math.min(100, Number(bar.value) || 0));
                    ctx.fillStyle = barColor;
                    ctx.fillRect(trackX, by + 13, Math.round(trackW * (pct / 100)), 6);

                    ctx.font = '500 17px ' + MONO;
                    ctx.fillStyle = palette.ink;
                    ctx.textAlign = 'right';
                    ctx.fillText(pct + '%', PAD + CW - bPadX, by + 6);

                    by += rowH;
                });
            }
            y += barsCardH + 14;
        }

        if (cfg.miniGrid && cfg.miniGrid.length) {
            var gap = 14;
            var boxW = (CW - gap) / 2;
            var boxPad = 26;
            var rowStep = 34;

            for (var gi = 0; gi < cfg.miniGrid.length; gi += 2) {
                var leftBox = cfg.miniGrid[gi];
                var rightBox = cfg.miniGrid[gi + 1];
                var maxRows = Math.max(
                    leftBox ? leftBox.rows.length : 0,
                    rightBox ? rightBox.rows.length : 0
                );
                var boxH = boxPad * 2 + 34 + maxRows * rowStep - 8;

                if (!dryRun) {
                    [leftBox, rightBox].forEach(function (box, colIdx) {
                        if (!box) return;
                        var bx = PAD + colIdx * (boxW + gap);
                        ctx.fillStyle = palette.card;
                        ctx.fillRect(bx, y, boxW, boxH);
                        ctx.strokeStyle = palette.border;
                        ctx.lineWidth = 1.5;
                        ctx.strokeRect(bx, y, boxW, boxH);

                        var rY = y + boxPad;
                        var titleColor = resolveColor(box.colorVar, palette.ink);
                        ctx.font = '500 15px ' + MONO;
                        ctx.fillStyle = titleColor;
                        ctx.textAlign = 'left';
                        ctx.textBaseline = 'top';
                        ctx.fillText(box.title.toUpperCase(), bx + boxPad, rY);
                        rY += 34;

                        var mLabelW = 160;
                        var mPctW = 54;
                        var mTrackX = bx + boxPad + mLabelW + 10;
                        var mTrackW = boxW - boxPad * 2 - mLabelW - 10 - mPctW - 10;

                        box.rows.forEach(function (r) {
                            var rColor = resolveColor(r.colorVar || box.colorVar, palette.ink);
                            ctx.font = '400 14px ' + MONO;
                            ctx.fillStyle = palette.ink;
                            ctx.textAlign = 'left';
                            var lbl = r.label.length > 18 ? r.label.slice(0, 17) + '…' : r.label;
                            ctx.fillText(lbl, bx + boxPad, rY + 2);

                            ctx.fillStyle = palette.border;
                            ctx.fillRect(mTrackX, rY + 8, mTrackW, 4);

                            var val = Math.max(0, Math.min(100, Number(r.value) || 0));
                            ctx.fillStyle = rColor;
                            ctx.fillRect(mTrackX, rY + 8, Math.round(mTrackW * (val / 100)), 4);

                            ctx.font = '400 14px ' + MONO;
                            ctx.fillStyle = palette.muted;
                            ctx.textAlign = 'right';
                            ctx.fillText(val + '%', bx + boxW - boxPad, rY + 2);

                            rY += rowStep;
                        });
                    });
                }
                y += boxH + gap;
            }
        }

        if (cfg.notes && cfg.notes.length) {
            var nPadX = 44;
            var nPadY = 34;
            var nInnerW = CW - nPadX * 2;
            var measuredNotes = cfg.notes.map(function (note) {
                ctx.font = '400 22px ' + SANS;
                return {
                    label: note.label,
                    lines: wrapLines(ctx, note.text, nInnerW),
                };
            });

            var notesH = nPadY * 2;
            measuredNotes.forEach(function (mn, idx) {
                notesH += 28 + mn.lines.length * 34;
                if (idx < measuredNotes.length - 1) notesH += 24;
            });

            if (!dryRun) {
                ctx.fillStyle = palette.card;
                ctx.fillRect(PAD, y, CW, notesH);
                ctx.strokeStyle = palette.border;
                ctx.lineWidth = 1.5;
                ctx.strokeRect(PAD, y, CW, notesH);

                var ny = y + nPadY;
                ctx.textAlign = 'left';
                ctx.textBaseline = 'top';
                measuredNotes.forEach(function (mn, idx) {
                    ctx.font = '600 15px ' + SANS;
                    ctx.fillStyle = palette.muted;
                    ctx.fillText((mn.label || '').toUpperCase(), PAD + nPadX, ny);
                    ny += 28;

                    ctx.font = '400 22px ' + SANS;
                    ctx.fillStyle = palette.ink;
                    mn.lines.forEach(function (line) {
                        ctx.fillText(line, PAD + nPadX, ny);
                        ny += 34;
                    });
                    if (idx < measuredNotes.length - 1) ny += 24;
                });
            }
            y += notesH + 14;
        }

        y += 12;
        if (!dryRun) {
            ctx.strokeStyle = palette.border;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(PAD, y);
            ctx.lineTo(PAD + CW, y);
            ctx.stroke();

            ctx.font = '400 15px ' + MONO;
            ctx.fillStyle = palette.muted;
            ctx.textBaseline = 'top';
            ctx.textAlign = 'left';
            ctx.fillText(cfg.footerLeft || 'PERSONA · SELF-REFLECTION SUITE', PAD, y + 18);

            ctx.textAlign = 'right';
            var dateStr = new Date().toLocaleDateString(cfg.isId ? 'id-ID' : 'en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
            });
            ctx.fillText(dateStr.toUpperCase(), PAD + CW, y + 18);
        }
        y += 46 + PAD;

        return y;
    }

    function ensureCanvasFonts() {
        if (!document.fonts || typeof document.fonts.load !== 'function') {
            return Promise.resolve();
        }
        return Promise.all([
            document.fonts.load('italic 500 48px "Cormorant Garamond"').catch(function () {}),
            document.fonts.load('400 22px "Plus Jakarta Sans"').catch(function () {}),
            document.fonts.load('600 16px "Plus Jakarta Sans"').catch(function () {}),
            document.fonts.load('500 17px "IBM Plex Mono"').catch(function () {}),
        ]).then(function () {
            return document.fonts.ready;
        }).catch(function () {});
    }

    function generateSummaryImageBlob(imageConfig) {
        return ensureCanvasFonts().then(function () {
            var palette = getThemePalette();
            var measureCanvas = document.createElement('canvas');
            measureCanvas.width = 1080;
            measureCanvas.height = 100;
            var mCtx = measureCanvas.getContext('2d');
            var totalH = layoutAndDrawCard(mCtx, imageConfig, palette, true);

            var scale = 2;
            var canvas = document.createElement('canvas');
            canvas.width = 1080 * scale;
            canvas.height = totalH * scale;
            var ctx = canvas.getContext('2d');
            ctx.scale(scale, scale);

            ctx.fillStyle = palette.bg;
            ctx.fillRect(0, 0, 1080, totalH);

            ctx.strokeStyle = palette.border;
            ctx.lineWidth = 1.5;
            ctx.strokeRect(28, 28, 1080 - 56, totalH - 56);

            layoutAndDrawCard(ctx, imageConfig, palette, false);

            return new Promise(function (resolve, reject) {
                if (typeof canvas.toBlob === 'function') {
                    canvas.toBlob(function (blob) {
                        if (blob) resolve(blob);
                        else reject(new Error('Failed to create PNG blob'));
                    }, 'image/png');
                } else {
                    reject(new Error('Canvas toBlob unsupported'));
                }
            });
        });
    }

    function canShareImageFiles(filename) {
        if (typeof File === 'undefined' || !navigator || typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') {
            return false;
        }
        try {
            var testFile = new File([new Blob([''], { type: 'image/png' })], filename || 'persona.png', { type: 'image/png' });
            return Boolean(navigator.canShare({ files: [testFile] }));
        } catch (e) {
            return false;
        }
    }

    function openImagePreviewModal(blob, filename, title, isId, extraOptions) {
        var existing = document.getElementById('persona-img-modal');
        if (existing) existing.remove();

        var textToCopy = extraOptions && extraOptions.text ? extraOptions.text : '';
        var supportsNativeShare = canShareImageFiles(filename);
        var imgUrl = URL.createObjectURL(blob);
        var copy = isId
            ? {
                heading: (extraOptions && extraOptions.heading) || 'Bagikan Hasil Tes',
                hint: 'Simpan kartu PNG ini, salin gambar, atau salin ringkasan teksnya.',
                shareImg: '↗ Bagikan Gambar',
                sharedImg: '✓ Dibagikan',
                download: '↓ Unduh PNG',
                downloaded: '✓ Terunduh',
                copyImg: '⎘ Salin Gambar',
                copiedImg: '✓ Gambar Tersalin',
                copyText: '⎘ Salin Teks',
                copiedText: '✓ Teks Tersalin',
                copyUnsupported: 'Gunakan Unduh PNG',
                close: '✕ Tutup',
            }
            : {
                heading: (extraOptions && extraOptions.heading) || 'Share Result',
                hint: 'Save this PNG card, copy the image, or copy the text summary.',
                shareImg: '↗ Share Image',
                sharedImg: '✓ Shared',
                download: '↓ Download PNG',
                downloaded: '✓ Saved',
                copyImg: '⎘ Copy Image',
                copiedImg: '✓ Image Copied',
                copyText: '⎘ Copy Text',
                copiedText: '✓ Text Copied',
                copyUnsupported: 'Use Download PNG',
                close: '✕ Close',
            };

        var backdrop = document.createElement('div');
        backdrop.id = 'persona-img-modal';
        backdrop.className = 'image-modal-backdrop';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');

        var actionsHtml = '';
        if (supportsNativeShare) {
            actionsHtml += '    <button type="button" class="export-btn" id="img-modal-share">' + copy.shareImg + '</button>';
        }
        actionsHtml +=
            '    <button type="button" class="export-btn" id="img-modal-copy">' + copy.copyImg + '</button>' +
            '    <button type="button" class="export-btn" id="img-modal-dl">' + copy.download + '</button>';
        if (textToCopy) {
            actionsHtml += '    <button type="button" class="export-btn" id="img-modal-copy-text">' + copy.copyText + '</button>';
        }

        backdrop.innerHTML =
            '<div class="image-modal-dialog">' +
            '  <div class="image-modal-header">' +
            '    <div>' +
            '      <div class="image-modal-title">' + copy.heading + '</div>' +
            '      <div class="image-modal-hint">' + copy.hint + '</div>' +
            '    </div>' +
            '    <button type="button" class="image-modal-close" id="img-modal-close">' + copy.close + '</button>' +
            '  </div>' +
            '  <div class="image-modal-body">' +
            '    <img src="' + imgUrl + '" alt="' + (title || 'Persona Summary') + '" class="image-modal-preview">' +
            '  </div>' +
            '  <div class="image-modal-actions">' +
            actionsHtml +
            '  </div>' +
            '</div>';

        document.body.appendChild(backdrop);

        function closeModal() {
            backdrop.remove();
            URL.revokeObjectURL(imgUrl);
            document.removeEventListener('keydown', onKeyDown);
        }

        function onKeyDown(e) {
            if (e.key === 'Escape') closeModal();
        }

        document.addEventListener('keydown', onKeyDown);
        backdrop.addEventListener('click', function (e) {
            if (e.target === backdrop) closeModal();
        });

        var closeBtn = document.getElementById('img-modal-close');
        var shareBtn = document.getElementById('img-modal-share');
        var dlBtn = document.getElementById('img-modal-dl');
        var copyBtn = document.getElementById('img-modal-copy');
        var copyTextBtn = document.getElementById('img-modal-copy-text');

        if (closeBtn) closeBtn.addEventListener('click', closeModal);
        if (shareBtn) {
            shareBtn.addEventListener('click', function () {
                shareImageBlob(filename, title || 'PersonA Profile', blob).then(function (status) {
                    if (status === 'shared') flashLabel(shareBtn, copy.sharedImg, copy.shareImg);
                });
            });
        }
        if (dlBtn) {
            dlBtn.addEventListener('click', function () {
                downloadBlob(filename, blob);
                flashLabel(dlBtn, copy.downloaded, copy.download);
            });
        }
        if (copyBtn) {
            copyBtn.addEventListener('click', function () {
                copyImageBlob(blob).then(function (ok) {
                    flashLabel(copyBtn, ok ? copy.copiedImg : copy.copyUnsupported, copy.copyImg);
                });
            });
        }
        if (copyTextBtn) {
            copyTextBtn.addEventListener('click', function () {
                copyText(textToCopy).then(function (ok) {
                    flashLabel(copyTextBtn, ok ? copy.copiedText : copy.copyUnsupported, copy.copyText);
                });
            });
        }
    }

    function openShareModal(options, triggerBtn) {
        if (!options || !options.imageConfig) return;
        var isId = Boolean(options.isId);
        var pngFilename = options.imageFilename || (options.filename ? options.filename.replace(/\.txt$/i, '.png') : 'persona-profile.png');
        var origLabel = triggerBtn ? triggerBtn.textContent : '';
        if (triggerBtn) {
            triggerBtn.disabled = true;
            triggerBtn.textContent = isId ? 'Membuat…' : 'Rendering…';
        }
        generateSummaryImageBlob(options.imageConfig).then(function (blob) {
            if (triggerBtn) {
                triggerBtn.disabled = false;
                triggerBtn.textContent = origLabel;
            }
            openImagePreviewModal(blob, pngFilename, options.title, isId, {
                heading: options.modalHeading || options.title,
                text: options.text || '',
            });
        }).catch(function () {
            if (triggerBtn) {
                triggerBtn.disabled = false;
                triggerBtn.textContent = origLabel;
            }
        });
    }

    function flashLabel(btn, tempText, originalText) {
        btn.textContent = tempText;
        btn.classList.add('is-done');
        clearTimeout(btn._resetTimer);
        btn._resetTimer = setTimeout(function () {
            btn.textContent = originalText;
            btn.classList.remove('is-done');
        }, 2200);
    }

    function renderExportBar(resultEl, options) {
        if (!resultEl || !options || !options.text) return;
        var existingId = options.id || 'persona-export-bar';
        var existing = document.getElementById(existingId);
        if (existing) existing.remove();

        var isId = Boolean(options.isId);
        var pngFilename = options.imageFilename || (options.filename ? options.filename.replace(/\.txt$/i, '.png') : 'persona-profile.png');

        var labels = isId
            ? {
                shareImg: '↗ Bagikan Gambar',
                sharing: 'Membuat gambar…',
                sharedImg: '✓ Gambar Dibagikan',
                dlImg: '↓ Unduh Gambar',
                downloadedImg: '✓ PNG Terunduh',
                copy: '⎘ Salin Teks',
                copied: '✓ Teks Tersalin',
                failed: 'Gagal',
            }
            : {
                shareImg: '↗ Share Image',
                sharing: 'Rendering…',
                sharedImg: '✓ Image Shared',
                dlImg: '↓ Download PNG',
                downloadedImg: '✓ PNG Saved',
                copy: '⎘ Copy Text',
                copied: '✓ Text Copied',
                failed: 'Failed',
            };

        var bar = document.createElement('div');
        bar.id = existingId;
        bar.className = 'export-bar';

        var shareImgBtn = document.createElement('button');
        shareImgBtn.type = 'button';
        shareImgBtn.className = 'export-btn';
        shareImgBtn.textContent = labels.shareImg;
        shareImgBtn.addEventListener('click', function () {
            if (!options.imageConfig) return;
            shareImgBtn.disabled = true;
            shareImgBtn.textContent = labels.sharing;
            generateSummaryImageBlob(options.imageConfig).then(function (blob) {
                return shareImageBlob(pngFilename, options.title || 'PersonA Profile', blob).then(function (status) {
                    shareImgBtn.disabled = false;
                    shareImgBtn.textContent = labels.shareImg;
                    if (status === 'shared') {
                        flashLabel(shareImgBtn, labels.sharedImg, labels.shareImg);
                    } else if (status === 'fallback') {
                        openImagePreviewModal(blob, pngFilename, options.title, isId, {
                            heading: options.modalHeading || options.title,
                            text: options.text || '',
                        });
                    }
                });
            }).catch(function () {
                shareImgBtn.disabled = false;
                flashLabel(shareImgBtn, labels.failed, labels.shareImg);
            });
        });

        var dlImgBtn = document.createElement('button');
        dlImgBtn.type = 'button';
        dlImgBtn.className = 'export-btn';
        dlImgBtn.textContent = labels.dlImg;
        dlImgBtn.addEventListener('click', function () {
            if (!options.imageConfig) return;
            dlImgBtn.disabled = true;
            dlImgBtn.textContent = labels.sharing;
            generateSummaryImageBlob(options.imageConfig).then(function (blob) {
                dlImgBtn.disabled = false;
                downloadBlob(pngFilename, blob);
                flashLabel(dlImgBtn, labels.downloadedImg, labels.dlImg);
            }).catch(function () {
                dlImgBtn.disabled = false;
                flashLabel(dlImgBtn, labels.failed, labels.dlImg);
            });
        });

        var copyBtn = document.createElement('button');
        copyBtn.type = 'button';
        copyBtn.className = 'export-btn';
        copyBtn.textContent = labels.copy;
        copyBtn.addEventListener('click', function () {
            copyText(options.text).then(function (ok) {
                flashLabel(copyBtn, ok ? labels.copied : labels.failed, labels.copy);
            });
        });

        bar.appendChild(shareImgBtn);
        bar.appendChild(dlImgBtn);
        bar.appendChild(copyBtn);

        var anchor = options.insertBeforeEl || resultEl.querySelector('#overall-unlock-banner') || resultEl.querySelector('#restart-btn');
        if (anchor && anchor.parentNode === resultEl) {
            resultEl.insertBefore(bar, anchor);
        } else {
            resultEl.appendChild(bar);
        }
    }

    function renderQuizOverallCta(resultEl, isId) {
        if (!resultEl || !isAllComplete()) return;
        var existing = document.getElementById('overall-unlock-banner');
        if (existing) existing.remove();

        var homeHref = isId ? '../../id/index.html#overall-section' : '../index.html#overall-section';

        var banner = document.createElement('a');
        banner.id = 'overall-unlock-banner';
        banner.href = homeHref;
        banner.className = 'btn-overall-link';
        banner.textContent = isId
            ? 'Semua 4 tes selesai. Lihat Hasil Kepribadian Keseluruhan →'
            : 'All 4 tests complete. View Overall Personality Result →';

        var restartBtn = resultEl.querySelector('#restart-btn');
        if (restartBtn && restartBtn.parentNode) {
            restartBtn.parentNode.insertBefore(banner, restartBtn);
        } else {
            resultEl.appendChild(banner);
        }
    }

    function initQuizLeaveGuard() {
        var quizEl = document.getElementById('quiz');
        var resultEl = document.getElementById('result');
        if (!quizEl || !resultEl) return;

        var isId = document.documentElement.lang === 'id';
        var guardActive = false;
        var isLeaving = false;
        var leaveFallbackTimer = null;

        function isQuizInProgress() {
            var qDisplay = getComputedStyle(quizEl).display;
            var rDisplay = getComputedStyle(resultEl).display;
            return qDisplay !== 'none' && rDisplay === 'none';
        }

        function armHistoryGuard() {
            if (isLeaving || guardActive || !isQuizInProgress()) return;
            try {
                if (!(history.state && history.state.personaQuizGuard)) {
                    history.pushState({ personaQuizGuard: true }, '', window.location.href);
                }
                guardActive = true;
            } catch (e) {}
        }

        function getHomeHref() {
            var homeLink = document.querySelector('header .eyebrow a') || document.querySelector('.btn-home');
            if (homeLink && homeLink.getAttribute('href')) {
                return homeLink.href;
            }
            return isId ? '../../id/index.html' : '../index.html';
        }

        function openLeaveWarningModal(opts) {
            var existing = document.getElementById('persona-leave-modal');
            if (existing) existing.remove();

            var counterEl = document.getElementById('q-counter');
            var counterText = counterEl && counterEl.textContent ? counterEl.textContent.trim() : '';

            var copy = isId
                ? {
                    eyebrow: 'Tes Sedang Berlangsung',
                    title: 'Keluar dari tes ini?',
                    desc: 'Progres dan jawabanmu di tes ini akan hilang jika kamu meninggalkan halaman sekarang.',
                    progress: counterText ? 'Progres saat ini: ' + counterText : '',
                    stay: 'Lanjut Mengerjakan',
                    leave: 'Keluar Tes',
                }
                : {
                    eyebrow: 'Test In Progress',
                    title: 'Leave this test?',
                    desc: 'Your current answers and progress will be lost if you leave this page now.',
                    progress: counterText ? 'Current progress: ' + counterText : '',
                    stay: 'Stay on Test',
                    leave: 'Leave Test',
                };

            var backdrop = document.createElement('div');
            backdrop.id = 'persona-leave-modal';
            backdrop.className = 'image-modal-backdrop';
            backdrop.setAttribute('role', 'alertdialog');
            backdrop.setAttribute('aria-modal', 'true');
            backdrop.setAttribute('aria-labelledby', 'leave-modal-title');
            backdrop.setAttribute('aria-describedby', 'leave-modal-desc');

            backdrop.innerHTML =
                '<div class="leave-modal-dialog">' +
                '  <div class="leave-modal-body">' +
                '    <div class="leave-modal-eyebrow">' + copy.eyebrow + '</div>' +
                '    <div class="leave-modal-title" id="leave-modal-title">' + copy.title + '</div>' +
                '    <p class="leave-modal-desc" id="leave-modal-desc">' + copy.desc + '</p>' +
                (copy.progress ? '<div class="leave-modal-progress">' + copy.progress + '</div>' : '') +
                '  </div>' +
                '  <div class="leave-modal-actions">' +
                '    <button type="button" class="leave-btn-leave" id="leave-modal-confirm">' + copy.leave + '</button>' +
                '    <button type="button" class="leave-btn-stay" id="leave-modal-stay">' + copy.stay + '</button>' +
                '  </div>' +
                '</div>';

            document.body.appendChild(backdrop);

            var stayBtn = document.getElementById('leave-modal-stay');
            var leaveBtn = document.getElementById('leave-modal-confirm');

            function close(triggerStay) {
                backdrop.remove();
                window.removeEventListener('keydown', onModalKeydown, true);
                if (triggerStay && opts && typeof opts.onStay === 'function') {
                    opts.onStay();
                }
            }

            function onModalKeydown(e) {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    close(true);
                    return;
                }
                if (/^[1-5]$/.test(e.key)) {
                    e.stopImmediatePropagation();
                }
            }

            window.addEventListener('keydown', onModalKeydown, true);

            backdrop.addEventListener('click', function (e) {
                if (e.target === backdrop) close(true);
            });

            if (stayBtn) {
                stayBtn.addEventListener('click', function () {
                    close(true);
                });
                stayBtn.focus();
            }

            if (leaveBtn) {
                leaveBtn.addEventListener('click', function () {
                    isLeaving = true;
                    close(false);
                    if (opts && typeof opts.onLeave === 'function') {
                        opts.onLeave();
                    }
                });
            }
        }

        var startBtn = document.getElementById('start-btn');
        if (startBtn) {
            startBtn.addEventListener('click', function () {
                setTimeout(armHistoryGuard, 0);
            });
        }

        var restartBtn = document.getElementById('restart-btn');
        if (restartBtn) {
            restartBtn.addEventListener('click', function () {
                setTimeout(armHistoryGuard, 0);
            });
        }

        quizEl.addEventListener('click', armHistoryGuard);

        if (typeof MutationObserver !== 'undefined') {
            var observer = new MutationObserver(function () {
                if (isQuizInProgress()) {
                    armHistoryGuard();
                }
            });
            observer.observe(quizEl, { attributes: true, attributeFilter: ['style', 'class'] });
            observer.observe(resultEl, { attributes: true, attributeFilter: ['style', 'class'] });
        }

        document.addEventListener('click', function (e) {
            if (isLeaving || !isQuizInProgress()) return;
            var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
            if (!link) return;
            var rawHref = link.getAttribute('href');
            if (!rawHref || rawHref.charAt(0) === '#') return;
            if (link.target === '_blank') return;

            e.preventDefault();
            var destination = link.href;
            var isLangSwitch = link.classList.contains('lang-btn');
            var dir = isLangSwitch
                ? (/\/id(\/|$)/.test(new URL(destination, window.location.href).pathname) ? 'lang-to-id' : 'lang-to-en')
                : 'back';
            openLeaveWarningModal({
                onStay: function () {
                    armHistoryGuard();
                },
                onLeave: function () {
                    if (window.PersonaNav && typeof window.PersonaNav.navigate === 'function') {
                        window.PersonaNav.navigate(destination, dir, { langBtn: isLangSwitch ? link : null });
                    } else {
                        window.location.href = destination;
                    }
                },
            });
        }, true);

        window.addEventListener('popstate', function () {
            if (isLeaving) return;

            if (isQuizInProgress()) {
                guardActive = false;
                openLeaveWarningModal({
                    onStay: function () {
                        armHistoryGuard();
                    },
                    onLeave: function () {
                        var fallbackUrl = getHomeHref();
                        clearTimeout(leaveFallbackTimer);
                        leaveFallbackTimer = setTimeout(function () {
                            window.location.href = fallbackUrl;
                        }, 200);
                        window.history.back();
                    },
                });
            } else if (guardActive) {
                guardActive = false;
                isLeaving = true;
                window.history.back();
            }
        });

        window.addEventListener('pagehide', function () {
            clearTimeout(leaveFallbackTimer);
        });

        window.addEventListener('beforeunload', function (e) {
            clearTimeout(leaveFallbackTimer);
            if (isLeaving || !isQuizInProgress()) return;
            if (document.getElementById('persona-leave-modal')) return;
            e.preventDefault();
            e.returnValue = '';
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initQuizLeaveGuard);
    } else {
        initQuizLeaveGuard();
    }

    window.PersonaStore = {
        TESTS: TESTS,
        loadAll: loadAll,
        save: save,
        clearAll: clearAll,
        completedCount: completedCount,
        isAllComplete: isAllComplete,
        copyText: copyText,
        downloadText: downloadText,
        generateSummaryImageBlob: generateSummaryImageBlob,
        openShareModal: openShareModal,
        renderExportBar: renderExportBar,
        renderQuizOverallCta: renderQuizOverallCta,
    };
})();
