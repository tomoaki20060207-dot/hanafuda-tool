// カードデータ定義
const cardsData = [
    // 1月 松
    {id:1, name:"松に鶴", month:1, type:0}, {id:2, name:"松に赤短", month:1, type:2, isRed:true}, {id:3, name:"松のカス1", month:1, type:3}, {id:4, name:"松のカス2", month:1, type:3},
    // 2月 梅
    {id:5, name:"梅に鶯", month:2, type:1}, {id:6, name:"梅に赤短", month:2, type:2, isRed:true}, {id:7, name:"梅のカス1", month:2, type:3}, {id:8, name:"梅のカス2", month:2, type:3},
    // 3月 桜
    {id:9, name:"桜に幕", month:3, type:0}, {id:10, name:"桜に赤短", month:3, type:2, isRed:true}, {id:11, name:"桜のカス1", month:3, type:3}, {id:12, name:"桜のカス2", month:3, type:3},
    // 4月 藤
    {id:13, name:"藤にホトトギス", month:4, type:1}, {id:14, name:"藤に短冊", month:4, type:2, isKusa:true}, {id:15, name:"藤のカス1", month:4, type:3}, {id:16, name:"藤のカス2", month:4, type:3},
    // 5月 菖蒲
    {id:17, name:"菖蒲に八橋", month:5, type:1}, {id:18, name:"菖蒲に短冊", month:5, type:2, isKusa:true}, {id:19, name:"菖蒲のカス1", month:5, type:3}, {id:20, name:"菖蒲のカス2", month:5, type:3},
    // 6月 牡丹
    {id:21, name:"牡丹に蝶", month:6, type:1}, {id:22, name:"牡丹に青短", month:6, type:2, isBlue:true}, {id:23, name:"牡丹のカス1", month:6, type:3}, {id:24, name:"牡丹のカス2", month:6, type:3},
    // 7月 萩
    {id:25, name:"萩に猪", month:7, type:1}, {id:26, name:"萩に短冊", month:7, type:2, isKusa:true}, {id:27, name:"萩のカス1", month:7, type:3}, {id:28, name:"萩のカス2", month:7, type:3},
    // 8月 ススキ
    {id:29, name:"ススキに月", month:8, type:0}, {id:30, name:"ススキに雁", month:8, type:1}, {id:31, name:"ススキのカス1", month:8, type:3}, {id:32, name:"ススキのカス2", month:8, type:3},
    // 9月 菊
    {id:33, name:"菊に盃", month:9, type:1}, {id:34, name:"菊に青短", month:9, type:2, isBlue:true}, {id:35, name:"菊のカス1", month:9, type:3}, {id:36, name:"菊のカス2", month:9, type:3},
    // 10月 紅葉
    {id:37, name:"紅葉に鹿", month:10, type:1}, {id:38, name:"紅葉に青短", month:10, type:2, isBlue:true}, {id:39, name:"紅葉のカス1", month:10, type:3}, {id:40, name:"紅葉のカス2", month:10, type:3},
    // 11月 柳
    {id:41, name:"柳に小野道風", month:11, type:0, isRain:true}, {id:42, name:"柳に燕", month:11, type:1}, {id:43, name:"柳に短冊", month:11, type:2}, {id:44, name:"柳のカス", month:11, type:3}, 
    // 12月 桐
    {id:45, name:"桐に鳳凰", month:12, type:0}, {id:46, name:"桐のカス1", month:12, type:3, isColor:true}, {id:47, name:"桐のカス2", month:12, type:3}, {id:48, name:"桐のカス3", month:12, type:3}
];

const selectedCards = new Set();

// カテゴリ定義
const categories = [
    { id: 0, name: "光 (20点)", class: "hikari" },
    { id: 1, name: "タネ (10点)", class: "tane" },
    { id: 2, name: "短 (5点)", class: "tan" },
    { id: 3, name: "カス (1点)", class: "kasu" }
];

function init() {
    const container = document.getElementById('cards-container');
    
    categories.forEach(cat => {
        // カテゴリのヘッダー
        const catDiv = document.createElement('div');
        catDiv.className = `card-category ${cat.class}`;
        catDiv.innerHTML = `<div class="category-title"><span>${cat.name}</span></div>`;
        
        // グリッドコンテナ
        const gridDiv = document.createElement('div');
        gridDiv.className = 'card-grid';

        // そのカテゴリに属するカードを抽出
        const catCards = cardsData.filter(c => c.type === cat.id);
        
        catCards.forEach(card => {
            const btn = document.createElement('div');
            btn.className = 'card-btn';
            btn.onclick = () => toggleCard(card.id, btn);
            btn.id = `card-${card.id}`;
            
            // 表示用パーツ
            let points = cat.id === 0 ? 20 : cat.id === 1 ? 10 : cat.id === 2 ? 5 : 1;
            
            btn.innerHTML = `
                <div class="card-name">${card.name}</div>
                <div class="card-month">${card.month}月</div>
                <div class="card-points">${points}点</div>
            `;
            gridDiv.appendChild(btn);
        });

        catDiv.appendChild(gridDiv);
        container.appendChild(catDiv);
    });
}

function toggleCard(id, btnElement) {
    if (selectedCards.has(id)) {
        selectedCards.delete(id);
        btnElement.classList.remove('selected');
    } else {
        selectedCards.add(id);
        btnElement.classList.add('selected');
    }
}

function calculateScore() {
    if (selectedCards.size === 0) {
        alert("札を選択してください。");
        return;
    }

    const cards = Array.from(selectedCards).map(id => cardsData.find(c => c.id === id));
    let yakuList = [];
    
    // 1. 札の基本点計算
    let cardPoints = 0;
    let hikariCount = 0;
    let rainMan = false;
    
    let redTan = 0;
    let blueTan = 0;
    let kusaTan = 0;

    let ino = false, shika = false, cho = false;
    let maku = false, tsuki = false, sake = false;

    cards.forEach(c => {
        if (c.type === 0) { // 光
            cardPoints += 20;
            hikariCount++;
            if (c.isRain) rainMan = true;
            if (c.name === "桜に幕") maku = true;
            if (c.name === "ススキに月") tsuki = true;
        } else if (c.type === 1) { // タネ
            cardPoints += 10;
            if (c.name === "萩に猪") ino = true;
            if (c.name === "紅葉に鹿") shika = true;
            if (c.name === "牡丹に蝶") cho = true;
            if (c.name === "菊に盃") sake = true;
        } else if (c.type === 2) { // 短
            cardPoints += 5;
            if (c.isRed) redTan++;
            if (c.isBlue) blueTan++;
            if (c.isKusa) kusaTan++;
        } else { // カス
            cardPoints += 1;
        }
    });

    // 2. 役の判定
    
    // 五光 (200)
    if (hikariCount === 5) {
        yakuList.push({name: "五光", pt: 200});
    }
    // 四光 (60) - 雨を含まない
    else if (hikariCount === 4 && !rainMan) {
        yakuList.push({name: "四光", pt: 60});
    }
    // 雨四光 (40) - 雨を含む
    else if (hikariCount === 4 && rainMan) {
        yakuList.push({name: "雨四光", pt: 40});
    }
    // 三光 (30) - 雨を含まない
    else if (hikariCount === 3 && !rainMan) {
        yakuList.push({name: "三光", pt: 30});
    }

    // 猪鹿蝶 (20)
    if (ino && shika && cho) {
        yakuList.push({name: "猪鹿蝶", pt: 20});
    }

    // 赤短 (40)
    if (redTan === 3) {
        yakuList.push({name: "赤短", pt: 40});
    }

    // 青短 (40)
    if (blueTan === 3) {
        yakuList.push({name: "青短", pt: 40});
    }

    // 草短 (20)
    if (kusaTan === 3) {
        yakuList.push({name: "草短", pt: 20});
    }

    // 飲み (30)
    if (maku && tsuki && sake) {
            yakuList.push({name: "飲み", pt: 30});
    }

    // 合計計算
    let yakuPoints = yakuList.reduce((sum, y) => sum + y.pt, 0);
    
    // 表示生成
    let html = `<p><strong>札の点数:</strong> ${cardPoints}点</p>`;
    if (yakuList.length > 0) {
        html += `<p><strong>成立役:</strong></p><ul>`;
        yakuList.forEach(y => {
            html += `<li>${y.name} (${y.pt}貫)</li>`;
        });
        html += `</ul>`;
        html += `<p><strong>役の合計:</strong> ${yakuPoints}貫</p>`;
    } else {
        html += `<p>成立した役はありません。</p>`;
    }

    document.getElementById('result-detail').innerHTML = html;
    document.getElementById('result-total').innerText = `総合評価値: ${cardPoints + yakuPoints}`;
    document.getElementById('result-area').style.display = 'block';
}

function resetSelection() {
    selectedCards.clear();
    document.querySelectorAll('.card-btn').forEach(b => b.classList.remove('selected'));
    document.getElementById('result-area').style.display = 'none';
}

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(screenId).classList.add('active');
    window.scrollTo(0,0);
}

// 初期化
window.onload = init;