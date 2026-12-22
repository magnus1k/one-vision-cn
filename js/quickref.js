document.addEventListener('DOMContentLoaded', async function () {
    const tableHead = document.getElementById('quickrefHead');
    const tableBody = document.getElementById('quickrefBody');
    const searchInput = document.getElementById('quickrefSearch');
    const filtersEl = document.getElementById('quickrefFilters');
    const statusEl = document.getElementById('quickrefStatus');
    const tabButtons = document.querySelectorAll('.ov-cn-tab');

    let data = { characters: [], classes: [] };
    let activeTab = 'characters';
    let activeFilter = 'all';

    const CHAR_FILTERS = [
        { id: 'all', label: '全部' },
        { id: 'L', label: '秩序线 (L)' },
        { id: 'N', label: '中立线 (N)' },
        { id: 'C', label: '混沌线 (C)' },
        { id: 'common', label: '通用路线' },
        { id: 'CODA', label: 'CODA' },
    ];

    const CLASS_FILTERS = [
        { id: 'all', label: '全部' },
        { id: 'shop', label: '商店购买' },
        { id: 'craft', label: '合成配方' },
        { id: 'drop', label: '敌人掉落' },
        { id: 'trait', label: '有移动特性' },
    ];

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function renderFilters() {
        const list = activeTab === 'characters' ? CHAR_FILTERS : CLASS_FILTERS;
        filtersEl.innerHTML = list.map(f =>
            `<button type="button" class="ov-cn-chip${activeFilter === f.id ? ' active' : ''}" data-filter="${f.id}">${f.label}</button>`
        ).join('');
        filtersEl.querySelectorAll('.ov-cn-chip').forEach(btn => {
            btn.addEventListener('click', function () {
                activeFilter = this.getAttribute('data-filter');
                renderFilters();
                renderTable();
            });
        });
    }

    function matchCharFilter(row) {
        const ch = row.chapter || '';
        if (activeFilter === 'all') return true;
        if (activeFilter === 'L') return ch.includes('秩序线') || ch.includes('(L');
        if (activeFilter === 'N') return ch.includes('中立线') || ch.includes('N)');
        if (activeFilter === 'C') return ch.includes('混沌线') || ch.includes('C)');
        if (activeFilter === 'CODA') return ch.includes('CODA');
        if (activeFilter === 'common') {
            return !ch.includes('秩序线') && !ch.includes('中立线') && !ch.includes('混沌线') && !ch.includes('CODA');
        }
        return true;
    }

    function matchClassFilter(row) {
        const ob = row.obtain || '';
        const tr = row.trait || '';
        if (activeFilter === 'all') return true;
        if (activeFilter === 'shop') return ob.includes('商店购买');
        if (activeFilter === 'craft') return ob.includes('合成配方');
        if (activeFilter === 'drop') return ob.includes('敌人掉落');
        if (activeFilter === 'trait') return tr && tr !== '—' && tr !== '-';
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
            activeFilter = 'all';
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
