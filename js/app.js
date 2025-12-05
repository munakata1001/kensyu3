// DOM要素の取得
const countElement = document.getElementById('count');
const increaseBtn = document.getElementById('increaseBtn');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');

// カウント値の初期化（LocalStorageから読み込み）
let count = parseInt(localStorage.getItem('counterValue')) || 0;

// カウント値の表示を更新
function updateDisplay() {
    countElement.textContent = count;
    // アニメーション効果
    countElement.classList.add('updated');
    setTimeout(() => {
        countElement.classList.remove('updated');
    }, 200);
    
    // LocalStorageに保存
    localStorage.setItem('counterValue', count);
}

// 初期表示
updateDisplay();

// カウントを増やす
increaseBtn.addEventListener('click', () => {
    count++;
    updateDisplay();
});

// カウントを減らす
decreaseBtn.addEventListener('click', () => {
    count--;
    updateDisplay();
});

// リセット
resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay();
});

// キーボードショートカット
document.addEventListener('keydown', (e) => {
    if (e.key === '+' || e.key === '=') {
        count++;
        updateDisplay();
    } else if (e.key === '-') {
        count--;
        updateDisplay();
    } else if (e.key === 'r' || e.key === 'R') {
        count = 0;
        updateDisplay();
    }
});

