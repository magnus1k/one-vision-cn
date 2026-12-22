document.addEventListener('DOMContentLoaded', async function () {
    const tableHead = document.getElementById('quickrefHead');
    const tableBody = document.getElementById('quickrefBody');
    const searchInput = document.getElementById('quickrefSearch');
    const filtersEl = document.getElementById('quickrefFilters');
    const statusEl = document.getElementById('quickrefStatus');
    const tabButtons = document.querySelectorAll('.ov-cn-tab');

    let data = { characters: [], classes: [] };
    let activeTab = 'characters';
    let selectedRoutes = new Set();
    let selectedChapters = new Set();
    let selectedClassFilters = new Set();
    let selectedClassChapters = new Set();

    const CHAR_FILTERS = [
        { id: 'all', label: '全部路线' },
        { id: 'L', label: '秩序线 (L)' },
        { id: 'N', label: '中立线 (N)' },
        { id: 'C', label: '混沌线 (C)' },
        { id: 'common', label: '通用路线' },
    ];

    const CHAR_CHAPTERS = [
        { id: 'all', label: '全部章节' },
        { id: 'ch1', label: '第1章' },
        { id: 'ch2', label: '第2章' },
        { id: 'ch3', label: '第3章' },
        { id: 'ch4', label: '第4章' },
        { id: 'coda', label: 'CODA' },
    ];

    const CLASS_FILTERS = [
        { id: 'all', label: '全部来源' },
        { id: 'shop', label: '商店购买' },
        { id: 'craft', label: '合成配方' },
        { id: 'drop', label: '敌人掉落' },
        { id: 'steal', label: '偷窃获得' },
        { id: 'trait', label: '有移动特性' },
    ];

    const CLASS_CHAPTERS = [
        { id: 'all', label: '全部章节' },
        { id: 'ch1', label: '第1章' },
        { id: 'ch2', label: '第2章' },
        { id: 'ch3', label: '第3章' },
        { id: 'ch4', label: '第4章' },
        { id: 'coda', label: 'CODA' },
        { id: 'other', label: '其他/合成' },
    ];

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function isActive(set, id) {
        return id === 'all' ? set.size === 0 : set.has(id);
    }

    function toggleSet(set, id) {
        if (id === 'all') {
            set.clear();
        } else if (set.has(id)) {
            set.delete(id);
        } else {
            set.add(id);
        }
    }

    function renderFilters() {
        if (activeTab === 'characters') {
            const routeHtml = CHAR_FILTERS.map(f =>
                `<button type="button" class="ov-cn-chip${isActive(selectedRoutes, f.id) ? ' active' : ''}" data-group="route" data-filter="${f.id}">${f.label}</button>`
            ).join('');
            const chapterHtml = CHAR_CHAPTERS.map(f =>
                `<button type="button" class="ov-cn-chip${isActive(selectedChapters, f.id) ? ' active' : ''}" data-group="chapter" data-filter="${f.id}">${f.label}</button>`
            ).join('');
            filtersEl.innerHTML =
                `<div class="ov-cn-filter-row"><span class="ov-cn-filter-label">路线：</span>${routeHtml}</div>` +
                `<div class="ov-cn-filter-row"><span class="ov-cn-filter-label">章节：</span>${chapterHtml}</div>`;
        } else {
            const classHtml = CLASS_FILTERS.map(f =>
                `<button type="button" class="ov-cn-chip${isActive(selectedClassFilters, f.id) ? ' active' : ''}" data-group="class" data-filter="${f.id}">${f.label}</button>`
            ).join('');
            const classChHtml = CLASS_CHAPTERS.map(f =>
                `<button type="button" class="ov-cn-chip${isActive(selectedClassChapters, f.id) ? ' active' : ''}" data-group="classChapter" data-filter="${f.id}">${f.label}</button>`
            ).join('');
            filtersEl.innerHTML =
                `<div class="ov-cn-filter-row"><span class="ov-cn-filter-label">来源：</span>${classHtml}</div>` +
                `<div class="ov-cn-filter-row"><span class="ov-cn-filter-label">章节：</span>${classChHtml}</div>`;
        }

        filtersEl.querySelectorAll('.ov-cn-chip').forEach(btn => {
            btn.addEventListener('click', function () {
                const group = this.getAttribute('data-group');
                const val = this.getAttribute('data-filter');
                if (group === 'route') {
                    toggleSet(selectedRoutes, val);
                } else if (group === 'chapter') {
                    toggleSet(selectedChapters, val);
                } else if (group === 'classChapter') {
                    toggleSet(selectedClassChapters, val);
                } else {
                    toggleSet(selectedClassFilters, val);
                }
                renderFilters();
                renderTable();
            });
        });
    }

    function matchSingleRoute(ch, id) {
        if (id === 'L') return ch.includes('秩序线') || ch.includes('(L');
        if (id === 'N') return ch.includes('中立线') || ch.includes('N)');
        if (id === 'C') return ch.includes('混沌线') || ch.includes('C)');
        if (id === 'common') return !ch.includes('秩序线') && !ch.includes('中立线') && !ch.includes('混沌线');
        return true;
    }

    function matchSingleChapter(ch, mainOnly, id) {
        if (id === 'ch1') return mainOnly.includes('第1章');
        if (id === 'ch2') return mainOnly.includes('第2章');
        if (id === 'ch3') return mainOnly.includes('第3章');
        if (id === 'ch4') return mainOnly.includes('第4章');
        if (id === 'coda') return ch.includes('CODA');
        return true;
    }

    function matchCharFilter(row) {
        const ch = row.chapter || '';
        if (selectedRoutes.size > 0) {
            let ok = false;
            for (const id of selectedRoutes) {
                if (matchSingleRoute(ch, id)) { ok = true; break; }
            }
            if (!ok) return false;
        }
        if (selectedChapters.size > 0) {
            const mainOnly = ch.replace(/CODA\s*第\d章/g, '');
            let ok = false;
            for (const id of selectedChapters) {
                if (matchSingleChapter(ch, mainOnly, id)) { ok = true; break; }
            }
            if (!ok) return false;
        }
        return true;
    }

    function matchSingleClassFilter(ob, tr, id) {
        if (id === 'shop') return ob.includes('商店购买');
        if (id === 'craft') return ob.includes('合成配方');
        if (id === 'drop') return ob.includes('敌人掉落');
        if (id === 'steal') return ob.includes('偷窃获得');
        if (id === 'trait') return Boolean(tr && tr !== '—' && tr !== '-');
        return true;
    }

    function matchSingleClassChapter(ob, mainOnly, id) {
        if (id === 'ch1') return mainOnly.includes('第1章');
        if (id === 'ch2') return mainOnly.includes('第2章');
        if (id === 'ch3') return mainOnly.includes('第3章');
        if (id === 'ch4') return mainOnly.includes('第4章');
        if (id === 'coda') return ob.includes('CODA');
        if (id === 'other') {
            return !mainOnly.includes('第1章') && !mainOnly.includes('第2章') &&
                !mainOnly.includes('第3章') && !mainOnly.includes('第4章') && !ob.includes('CODA');
        }
        return true;
    }

    function matchClassFilter(row) {
        const ob = row.obtain || '';
        const tr = row.trait || '';
        if (selectedClassFilters.size > 0) {
            let ok = false;
            for (const id of selectedClassFilters) {
                if (matchSingleClassFilter(ob, tr, id)) { ok = true; break; }
            }
            if (!ok) return false;
        }
        if (selectedClassChapters.size > 0) {
            const mainOnly = ob.replace(/CODA\s*第\d章/g, '');
            let ok = false;
            for (const id of selectedClassChapters) {
                if (matchSingleClassChapter(ob, mainOnly, id)) { ok = true; break; }
            }
            if (!ok) return false;
        }
        return true;
    }

    function renderTable() {
        const q = (searchInput.value || '').trim().toLowerCase();

        if (activeTab === 'characters') {
            tableHead.innerHTML = `
                <tr>
                    <th style="width: 110px;">角色名</th>
                    <th style="width: 170px;">加入章节 / 路线</th>
                    <th style="width: 38%;">招募条件</th>
                    <th>可用职业</th>
                </tr>`;
            const rows = data.characters.filter(row => {
                if (!matchCharFilter(row)) return false;
                if (!q) return true;
                return (row.name + ' ' + row.chapter + ' ' + row.recruit + ' ' + row.classes).toLowerCase().includes(q);
            });
            statusEl.textContent = `显示 ${rows.length} / ${data.characters.length} 名角色`;
            if (!rows.length) {
                tableBody.innerHTML = '<tr><td colspan="4" class="ov-cn-empty">没有匹配的角色记录</td></tr>';
                return;
            }
            tableBody.innerHTML = rows.map(r => `
                <tr>
                    <td class="ov-cn-col-name">${escapeHtml(r.name)}</td>
                    <td class="ov-cn-col-chapter">${escapeHtml(r.chapter)}</td>
                    <td>${escapeHtml(r.recruit)}</td>
                    <td class="ov-cn-col-muted">${escapeHtml(r.classes)}</td>
                </tr>`).join('');
        } else {
            tableHead.innerHTML = `
                <tr>
                    <th style="width: 140px;">职业</th>
                    <th style="width: 72px;">特性</th>
                    <th style="width: 120px;">转职证</th>
                    <th style="width: 36%;">转职证获取方式</th>
                    <th>可用种族 / 角色</th>
                </tr>`;
            const rows = data.classes.filter(row => {
                if (!matchClassFilter(row)) return false;
                if (!q) return true;
                return (row.name + ' ' + row.trait + ' ' + row.mark + ' ' + row.obtain + ' ' + row.users).toLowerCase().includes(q);
            });
            statusEl.textContent = `显示 ${rows.length} / ${data.classes.length} 个职业`;
            if (!rows.length) {
                tableBody.innerHTML = '<tr><td colspan="5" class="ov-cn-empty">没有匹配的职业记录</td></tr>';
                return;
            }
            tableBody.innerHTML = rows.map(r => `
                <tr>
                    <td class="ov-cn-col-name">${escapeHtml(r.name)}</td>
                    <td class="ov-cn-col-trait">${escapeHtml(r.trait)}</td>
                    <td class="ov-cn-col-mark">${escapeHtml(r.mark)}</td>
                    <td>${escapeHtml(r.obtain)}</td>
                    <td class="ov-cn-col-muted">${escapeHtml(r.users)}</td>
                </tr>`).join('');
        }
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            activeTab = this.getAttribute('data-tab');
            selectedRoutes.clear();
            selectedChapters.clear();
            selectedClassFilters.clear();
            selectedClassChapters.clear();
            tabButtons.forEach(b => b.classList.toggle('active', b === this));
            renderFilters();
            renderTable();
        });
    });

    searchInput.addEventListener('input', renderTable);

    try {
        data = await fetchJSON('data/quickref.json');
        document.getElementById('charCount').textContent = data.characters.length;
        document.getElementById('classCount').textContent = data.classes.length;
        renderFilters();
        renderTable();
    } catch (err) {
        statusEl.textContent = '加载速查表数据失败，请刷新页面重试。';
        console.error(err);
    }
});
