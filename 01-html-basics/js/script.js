/* ============================================================
   JavaScript 效果文件 — 给 demo.html 加点交互
   ============================================================ */

// ===== 1. 页面加载完成后执行 =====
window.onload = function() {

    console.log('✅ demo.html 已加载，JS 运行正常！');

    // 根据当前时间显示不同问候语
    var now = new Date();
    var hour = now.getHours();
    var greeting;

    if (hour >= 5 && hour < 12) {
        greeting = '早上好！';
    } else if (hour >= 12 && hour < 18) {
        greeting = '下午好！';
    } else {
        greeting = '晚上好！';
    }

    alert(greeting + ' 欢迎来到 HTML 学习页面！');

    // ===== 暗色模式切换按钮 =====
    var btn = document.createElement('button');
    btn.textContent = '🌙 暗色模式';
    btn.style.position = 'fixed';
    btn.style.bottom = '20px';
    btn.style.right = '20px';
    btn.style.zIndex = '999';
    btn.style.padding = '10px 18px';
    btn.style.border = 'none';
    btn.style.borderRadius = '30px';
    btn.style.cursor = 'pointer';
    btn.style.fontSize = '14px';
    btn.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    btn.style.transition = 'all 0.3s';

    // 判断是否已经暗色模式（通过 localStorage 记住偏好）
    if (localStorage.getItem('darkMode') === 'enabled') {
        enableDarkMode();
        btn.textContent = '☀️ 明亮模式';
    }

    btn.onclick = function() {
        if (document.body.classList.contains('dark-mode')) {
            disableDarkMode();
            btn.textContent = '🌙 暗色模式';
        } else {
            enableDarkMode();
            btn.textContent = '☀️ 明亮模式';
        }
    };

    document.body.appendChild(btn);
};
// 选中页面中所有的 h2，给每个加上点击事件
var h2List = document.querySelectorAll('h2');

for (var i = 0; i < h2List.length; i++) {
    h2List[i].onclick = function() {
        // 每次点击随机生成一个颜色
        var r = Math.floor(Math.random() * 256);
        var g = Math.floor(Math.random() * 256);
        var b = Math.floor(Math.random() * 256);
        this.style.color = 'rgb(' + r + ',' + g + ',' + b + ')';
        // this 指代被点击的那个 h2
    };
}


// ===== 3. 给导航链接加"点击确认"效果 =====
var navLinks = document.querySelectorAll('nav a');

for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].onclick = function() {
        console.log('📍 正在跳转到：' + this.textContent);
        // 在控制台（F12 → Console）可以看到点击记录
    };
}


// ===== 4. 页脚显示实时时钟 =====
function updateClock() {
    var now = new Date();
    var timeStr = now.getFullYear() + '-' +
        pad(now.getMonth() + 1) + '-' +
        pad(now.getDate()) + ' ' +
        pad(now.getHours()) + ':' +
        pad(now.getMinutes()) + ':' +
        pad(now.getSeconds());

    // 查找页脚中的显示位置
    var clockEl = document.getElementById('clock');
    if (clockEl) {
        clockEl.textContent = timeStr;
    }
}

// 补零函数：1 → "01"
function pad(n) {
    return n < 10 ? '0' + n : '' + n;
}

// 每秒更新一次时钟
setInterval(updateClock, 1000);


// ===== 5. 开启暗色模式 =====
function enableDarkMode() {
    document.body.classList.add('dark-mode');
    localStorage.setItem('darkMode', 'enabled');

    // 给所有白色卡片容器加暗色样式
    var cards = document.querySelectorAll('header, nav, section, footer');
    for (var i = 0; i < cards.length; i++) {
        cards[i].style.background = '#2d2d2d';
        cards[i].style.color = '#e0e0e0';
        cards[i].style.boxShadow = '0 2px 12px rgba(0,0,0,0.3)';
    }

    // 调整 h2 颜色
    var h2s = document.querySelectorAll('h2');
    for (var i = 0; i < h2s.length; i++) {
        h2s[i].style.color = '#80bdff';
    }

    document.body.style.background = '#1a1a1a';
}


// 关闭暗色模式
function disableDarkMode() {
    document.body.classList.remove('dark-mode');
    localStorage.removeItem('darkMode');

    // 还原卡片样式（设为空字符串 = 恢复 CSS 文件默认值）
    var cards = document.querySelectorAll('header, nav, section, footer');
    for (var i = 0; i < cards.length; i++) {
        cards[i].style.background = '';
        cards[i].style.color = '';
        cards[i].style.boxShadow = '';
    }

    var h2s = document.querySelectorAll('h2');
    for (var i = 0; i < h2s.length; i++) {
        h2s[i].style.color = '';
    }

    document.body.style.background = '';
}
