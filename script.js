const quotes = [
    { text: "生活不是等待暴风雨过去，而是学会在雨中跳舞。", author: "维维安·格林" },
    { text: "成功不是终点，失败也不是致命的，继续前进的勇气才是最重要的。", author: "温斯顿·丘吉尔" },
    { text: "今天的你是你过去习惯的结果；你的未来，取决于你今天的选择。", author: "哈尔·埃尔罗德" },
    { text: "不要害怕完美，因为你永远达不到它。", author: "萨尔瓦多·达利" },
    { text: "做你自己，因为其他人都已经有人做了。", author: "奥斯卡·王尔德" },
    { text: "只有那些敢于冒险走得很远的人，才能知道自己能走多远。", author: "T.S.艾略特" },
    { text: "未来属于那些相信梦想之美的人。", author: "埃莉诺·罗斯福" },
    { text: "你不需要看到整个楼梯，只要迈出第一步。", author: "马丁·路德·金" },
    { text: "最好的时光是现在，最好的地方是这里，最好的人是你。", author: "未知" },
    { text: "每一次跌倒都是为了更好地站起来。", author: "未知" },
    { text: "不要等待机会，而要创造机会。", author: "乔治·伯纳德·肖" },
    { text: "生活就像骑自行车，要保持平衡，就必须不断前进。", author: "阿尔伯特·爱因斯坦" },
    { text: "你的限制就是你的想象力。", author: "未知" },
    { text: "成功是99%的努力加上1%的灵感。", author: "托马斯·爱迪生" },
    { text: "昨天是历史，明天是 mystery，今天是礼物。", author: "埃莉诺·罗斯福" },
    { text: "相信自己，你已经走了一半的路。", author: "西奥多·罗斯福" },
    { text: "不要因为结束而哭泣，微笑吧，为你的曾经拥有。", author: "苏斯博士" },
    { text: "改变你的想法，你就改变了你的世界。", author: "诺曼·文森特·皮尔" },
    { text: "困难往往是机会的伪装。", author: "未知" },
    { text: "每一天都是一个新的开始。", author: "未知" }
];

const colors = [
    { primary: '#4a90e2', secondary: '#e8f4f8' },
    { primary: '#e74c3c', secondary: '#fde8e6' },
    { primary: '#2ecc71', secondary: '#e8f8f0' },
    { primary: '#f39c12', secondary: '#fef5e7' },
    { primary: '#9b59b6', secondary: '#f4ecf7' },
    { primary: '#1abc9c', secondary: '#e8f8f5' },
    { primary: '#e67e22', secondary: '#fef0e6' },
    { primary: '#3498db', secondary: '#ebf5fb' },
    { primary: '#c0392b', secondary: '#fadbd8' },
    { primary: '#16a085', secondary: '#d5f4e6' }
];

const icons = ['💭', '✨', '🌟', '💡', '🎯', '🚀', '🌈', '🎨', '⭐', '🔥'];

let counter = 0;

const card = document.getElementById('inspirationCard');
const quoteText = document.getElementById('quoteText');
const authorText = document.getElementById('authorText');
const generateBtn = document.getElementById('generateBtn');
const counterElement = document.getElementById('counter');

function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

let currentStyleElement = null;

function generateInspiration() {
    const quote = getRandomItem(quotes);
    const color = getRandomItem(colors);
    const icon = getRandomItem(icons);
    
    card.classList.remove('fade-in');
    void card.offsetWidth;
    card.classList.add('fade-in');
    
    quoteText.textContent = quote.text;
    authorText.textContent = quote.author ? `— ${quote.author}` : '';
    
    const quoteIcon = card.querySelector('.quote-icon');
    quoteIcon.textContent = icon;
    
    card.style.backgroundColor = color.secondary;
    
    if (currentStyleElement) {
        currentStyleElement.remove();
    }
    
    currentStyleElement = document.createElement('style');
    currentStyleElement.textContent = `
        #inspirationCard::before {
            background: ${color.primary} !important;
        }
        .generate-btn {
            background: ${color.primary} !important;
            box-shadow: 0 4px 15px ${color.primary}40 !important;
        }
        .generate-btn:hover {
            background: ${color.primary}dd !important;
            box-shadow: 0 6px 20px ${color.primary}60 !important;
        }
        .stats span {
            color: ${color.primary} !important;
        }
    `;
    document.head.appendChild(currentStyleElement);
    
    counter++;
    counterElement.textContent = counter;
}

generateBtn.addEventListener('click', generateInspiration);

window.addEventListener('load', () => {
    generateInspiration();
});

