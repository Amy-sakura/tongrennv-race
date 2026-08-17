(function () {
  'use strict';

  var DATA = window.SITE_DATA || {};
  var novels = DATA.novels || {};
  var authors = DATA.authors || {};
  var authorList = Object.keys(authors)
    .map(function (k) { return authors[k]; })
    .filter(function (a) { return a.work_count > 0; })
    .sort(function (a, b) { return b.work_count - a.work_count; });

  // 固定模板名单（长佩作者二选一，对应 固定模板.jpg）
  var FIXED_NAMES = [
    '金刚圈', '断金刀', '回南雀', '林啸也', '子鹿', '潭石', '池总渣', '狮子歌歌',
    '落回', '阿哩兔', '冰块儿', '公子优', '迟小椰', '麦香鸡呢', '杨溯', '云上飞鱼',
    'ranana', '冻柠红', '空菊', '高台树色', '娜可露露', 'PEPA', '荷煜', '姜可是',
    'Shrimp', '清明谷雨', '木更木更', '芥菜糊糊', '图南鲸', '松子茶', '二蛋', '林子律',
    '困崽', '冷山就木', '布洛卡区', 'Ashitaka', '木三观', '苏二两', '阿列夫零', '柏君',
    '折周', '大风不是木偶', '里伞', '不执灯', '它似蜜', '余酲', '塞纳左岸', '绿山',
    'Llosa', '一杯燕', '放野燈', '蜜秋', '堆肥大佬', '反舌鸟', '尤里麦', '卡比丘',
    '白芥子', '满楼招', '靠靠', '绊倒铁盒', '久陆', '在下小神 j', '钱塘路', '静安路 1 号'
  ];

  // 同人女 XP 池：参考 tag1~5（长佩书库分类），分 人设 / 题材 / 情节 三板块
  var XP_GROUPS = {
    '人设': [
      '职业', '校园', '青春', '日常', '豪门', '医生', '总裁', '年下', '年上',
      '第一人称', '天之骄子', '人外', '万人迷', '美强惨', '病娇', '钓系', '高岭之花',
      '疯批', '腹黑', '扮猪吃虎', '团宠', '忠犬', '白切黑', '女性成长',
      '强强', '欢喜冤家', '青梅竹马', '天作之合', '年龄差', '死对头', '情投意合',
      '恨海情天', '师徒', '拉扯', '双向奔赴', '互宠', '前世今生', '群像', '互攻'
    ],
    '题材': [
      { name: '娱乐圈', desc: '围绕明星、剧组、舞台的设定' },
      { name: '成长', desc: '主角一路蜕变成长' },
      { name: '市井', desc: '市井烟火气里的日常' },
      { name: '权谋', desc: '权力斗争与机关算尽' },
      { name: '宅斗', desc: '宅院内的明争暗斗' },
      { name: '穿书', desc: '穿进书里改变剧情' },
      { name: '机甲', desc: '机甲与战争的世界' },
      { name: '推理', desc: '抽丝剥茧的谜题' },
      { name: '游戏', desc: '以游戏世界为舞台' },
      { name: '体育竞技', desc: '赛场上的热血较量' },
      { name: '萌宠', desc: '毛茸茸的治愈日常' },
      { name: '民俗', desc: '民间传说与民俗怪谈' },
      { name: '买股', desc: '多股感情线任你押注' },
      { name: '悬疑', desc: '迷雾重重的悬念' },
      { name: '刑侦', desc: '破案与追凶' },
      { name: '种田', desc: '慢节奏的经营生活' },
      { name: '公路', desc: '一路同行的旅途' },
      { name: '论坛体', desc: '以网络帖子形式叙事' },
      { name: '电竞', desc: '键盘上的巅峰对决' },
      { name: '美食', desc: '以食为引的烟火故事' },
      { name: '基建', desc: '从零建造一方天地' },
      { name: '非遗', desc: '传统文化与手艺传承' },
      { name: '旅行', desc: '路上的相遇与告别' },
      { name: '商战', desc: '商业场上的博弈' },
      { name: '古代', desc: '架空或写实的古代背景' },
      { name: '年代文', desc: '特定年代的时代记忆' },
      { name: '现代', desc: '当代都市背景' },
      { name: '未来', desc: '未来世界设定' },
      { name: '民国', desc: '民国时期的风云' },
      { name: '仙侠', desc: '御剑飞升的仙途' },
      { name: '武侠', desc: '江湖恩怨、快意恩仇' },
      { name: '修真', desc: '修炼成道的世界' },
      { name: '末世', desc: '末日废土求生' },
      { name: 'ABO', desc: '信息素与标记设定' },
      { name: '克苏鲁', desc: '不可名状的恐怖' },
      { name: '江湖', desc: '刀光剑影的江湖' },
      { name: '废土', desc: '灾变后的荒芜世界' },
      { name: '哨向', desc: '哨兵与向导的精神结合' },
      { name: '星际', desc: '太空与文明碰撞' },
      { name: '赛博朋克', desc: '高科技、低生活' },
      { name: '无限流', desc: '穿梭副本的生死循环' },
      { name: '快穿', desc: '一个世界接一个世界' },
      { name: '欧风', desc: '西式背景与气质' },
      { name: '系统', desc: '带系统的金手指' },
      { name: '科幻', desc: '科技与想象' },
      { name: '西幻', desc: '魔法、龙与中世纪' },
      { name: '网游', desc: '以网络游戏为舞台' },
      '失忆', '升级流', '金手指', '自我攻略', '阴差阳错', '马甲', '玄学', '暗恋',
      '重生', '逆袭', '直掰弯', '修罗场', '白月光', '穿越', '打脸', '复仇',
      '竹马竹马', '热血', '甜宠', '狗血', 'BE', '轻松', '正剧', '爽文',
      '港风', '现实向', '酸甜', '搞笑', '死遁', '替身', '虐恋'
    ],
    '情节': [
      { name: '阴阳两隔', desc: '生死相隔，爱而不得的机制', tags: ['宿命', '虐恋'] },
      { name: '破镜重圆', desc: '分开之后，宿命般的重逢', tags: ['羁绊', '宿命', '日常甜'] },
      { name: '追妻火葬场', desc: '先虐后追，回头求爱', tags: ['占有', '救赎'] },
      { name: '强制爱', desc: '一方强势困住另一方', tags: ['占有', '权力差'] },
      { name: '相爱相杀', desc: '一边恨一边爱', tags: ['对抗', '占有'] },
      { name: '久别重逢', desc: '多年后再见的悸动', tags: ['羁绊', '宿命'] },
      { name: '双向暗恋', desc: '两个人都偷偷喜欢', tags: ['羁绊', '日常甜'] },
      { name: '双向奔赴', desc: '互相奔向对方', tags: ['羁绊', '救赎', '日常甜'] },
      { name: '暗恋成真', desc: '喜欢的人刚好也喜欢你', tags: ['羁绊', '日常甜'] },
      { name: '强取豪夺', desc: '用权势得到你', tags: ['占有', '权力差'] },
      { name: '替身白月光', desc: '爱与替身的错位', tags: ['宿命', '占有'] },
      { name: '死遁追悔', desc: '假死离开后的悔恨', tags: ['宿命', '虐恋'] },
      { name: '养成', desc: '看着你长大、再占有你', tags: ['占有', '救赎', '权力差'] },
      { name: '救赎', desc: '互相治愈彼此', tags: ['救赎', '羁绊'] },
      { name: '背德禁忌', desc: '越界的危险关系', tags: ['背德', '对抗'] },
      { name: '日常甜', desc: '平淡又甜的小日子', tags: ['日常甜', '羁绊'] },
      { name: '镜花水月', desc: '可望而不可即的幻梦', tags: ['宿命', '暗恋'] },
      { name: '枯木逢春', desc: '死寂之后，旧情复燃', tags: ['宿命', '救赎'] },
      { name: '烂人真心', desc: '烂人掏出一颗真心', tags: ['占有', '救赎'] },
      { name: '圣人私心', desc: '高高在上的圣人动了私心', tags: ['背德', '权力差'] },
      { name: '欢喜冤家', desc: '吵吵闹闹却越靠越近', tags: ['日常甜', '羁绊'] },
      { name: '宿敌变恋人', desc: '从死对头到枕边人', tags: ['对抗', '羁绊'] },
      { name: '骨科', desc: '血缘之内的禁忌之爱', tags: ['背德', '占有'] },
      { name: '伪骨科', desc: '没有血缘的"家人"之恋', tags: ['背德', '羁绊'] },
      { name: '爱而不得', desc: '喜欢却注定得不到', tags: ['宿命', '虐恋'] },
      { name: '先婚后爱', desc: '从一纸婚约开始心动', tags: ['羁绊', '日常甜'] },
      { name: '默默守护', desc: '不说出口的深情守望', tags: ['暗恋', '救赎'] },
      { name: '一起腐烂', desc: '一起沉沦、互相拖住', tags: ['占有', '救赎', '背德'] },
      { name: '大胆示爱', desc: '直球告白，坦荡热烈', tags: ['日常甜', '羁绊'] },
      { name: '霸总娇妻', desc: '强势总裁与他的娇妻', tags: ['占有', '权力差', '日常甜'] },
      { name: '追夫火葬场', desc: '先虐夫后追夫', tags: ['占有', '救赎'] },
      { name: '老夫老妻', desc: '多年伴侣的平淡温存', tags: ['日常甜', '羁绊'] },
      { name: '露水姻缘', desc: '一夜欢愉，聚散无凭', tags: ['宿命', '虐恋'] },
      { name: '白头偕老', desc: '一起走到白头的承诺', tags: ['羁绊', '日常甜'] },
      { name: '日久生情', desc: '相处着相处着就心动了', tags: ['羁绊', '日常甜'] },
      { name: '一见钟情', desc: '一眼就沦陷', tags: ['宿命', '羁绊'] },
      { name: '君臣', desc: '王座之下，君臣之间', tags: ['权力差', '占有'] },
      { name: '主仆', desc: '主与仆的越界牵绊', tags: ['权力差', '占有'] },
      { name: '错位时空', desc: '时间错位里相遇相爱', tags: ['宿命', '羁绊'] },
      { name: '兰因絮果', desc: '开始美好，结局离散', tags: ['宿命', '虐恋'] },
      { name: '明媒正娶', desc: '光明正大地把你娶回家', tags: ['日常甜', '羁绊'] },
      { name: '地下情', desc: '见不得光的秘密恋情', tags: ['背德', '占有'] }
    ]
  };

  var XP_TAG_COLORS = {
    '宿命': ['#dce8f6', '#4a6a8f'],
    '背德': ['#e8dcf5', '#6d4a8f'],
    '羁绊': ['#f7e3e7', '#a15a6b'],
    '占有': ['#f5dcdc', '#a14a4a'],
    '救赎': ['#e3f0f7', '#4a7fa1'],
    '对抗': ['#f6e8d9', '#9a6a3a'],
    '日常甜': ['#fcf3d9', '#8a723a'],
    '权力差': ['#e4e7ec', '#5a6472'],
    '虐恋': ['#f0dce8', '#8f4a6b'],
    '甜宠': ['#fbe8e0', '#a16a4a'],
    '强取豪夺': ['#efe2f2', '#7a4a8f'],
    '暗恋': ['#e2f0ec', '#3a7a6a']
  };
  var XP_PALETTE = [
    ['#dce8f6', '#4a6a8f'], ['#f7e3e7', '#a15a6b'], ['#e3f0f7', '#4a7fa1'],
    ['#f5dcdc', '#a14a4a'], ['#e8dcf5', '#6d4a8f'], ['#fcf3d9', '#8a723a'],
    ['#e4e7ec', '#5a6472'], ['#f0dce8', '#8f4a6b']
  ];

  function tagBubble(t) {
    var c = XP_TAG_COLORS[t] || XP_PALETTE[hashStr(t) % XP_PALETTE.length];
    return el('span', { class: 'tag-bubble', style: 'background:' + c[0] + ';color:' + c[1] }, [t]);
  }

  function normName(s) {
    return (s || '').replace(/\s+/g, '').toLowerCase();
  }

  // ---------- 小工具 ----------
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'onclick') node.onclick = attrs[k];
        else if (k === 'class') node.className = attrs[k];
        else if (k === 'dataset') Object.assign(node.dataset, attrs[k]);
        else if (k === 'style') node.style.cssText = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c == null) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function fmt(n) {
    if (n == null) return '';
    if (n >= 100000000) return (n / 100000000).toFixed(1) + '亿';
    if (n >= 10000) return (n / 10000).toFixed(1) + '万';
    return String(n);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function hashStr(s) {
    var h = 0;
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) {
      t = el('div', { id: 'toast', class: 'toast' });
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 1800);
  }

  // ---------- CN 名（Served by） ----------
  var cnAsked = false;
  function storeGet(k) {
    try { return localStorage.getItem(k) || ''; } catch (e) { return ''; }
  }
  function storeSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) { /* 忽略 */ }
  }
  function getCn() {
    return storeGet('yd_cn') || '匿名读者';
  }
  function showCnPrompt(onDone) {
    var inp = el('input', { class: 'search', placeholder: '你的 CN 昵称（可跳过）', type: 'text', maxlength: '20' });
    inp.value = storeGet('yd_cn');
    function close() {
      if (mask.parentNode) mask.parentNode.removeChild(mask);
      if (onDone) onDone();
    }
    var mask = el('div', { class: 'cn-mask' }, [
      el('div', { class: 'cn-card card' }, [
        el('div', { class: 'section-title' }, ['入店前，先报个名字']),
        el('div', { class: 'muted', style: 'margin-bottom:12px' }, ['给结果图留个名字吧']),
        inp,
        el('div', { class: 'actions' }, [
          el('button', { class: 'btn', onclick: function () {
            storeSet('yd_cn', (inp.value || '').trim() || '匿名读者');
            close();
          } }, ['确认']),
          el('button', { class: 'btn ghost', onclick: function () {
            if (!storeGet('yd_cn')) storeSet('yd_cn', '匿名读者');
            close();
          } }, ['跳过'])
        ])
      ])
    ]);
    document.body.appendChild(mask);
  }
  function ensureCn() {
    if (cnAsked) return;
    cnAsked = true;
    if (storeGet('yd_cn')) return;
    showCnPrompt();
  }

  // ---------- 全局状态 ----------
  var game = {
    mode: null,          // 'works' | 'authors'
    author: null,
    pool: [],
    rounds: [],
    r: 0,
    m: 0,
    champion: null,
    eliminated: []
  };

  function resetGame(mode) {
    game.mode = mode;
    game.author = null;
    game.pool = [];
    game.rounds = [];
    game.r = 0;
    game.m = 0;
    game.champion = null;
    game.eliminated = [];
  }

  function startTournament(pool) {
    var level = shuffle(pool);
    // 非 2 的幂时补「轮空」，自动晋级
    var n = 1;
    while (n < level.length) n *= 2;
    while (level.length < n) level.push({ bye: true });
    var rounds = [];
    while (level.length > 1) {
      var matches = [];
      for (var i = 0; i < level.length; i += 2) {
        matches.push({ a: level[i], b: level[i + 1], winner: null });
      }
      rounds.push(matches);
      level = matches.map(function () { return null; }); // 下一层先占位
    }
    return rounds;
  }

  function currentMatch() {
    return game.rounds[game.r][game.m];
  }

  function chooseWinner(winner) {
    var match = currentMatch();
    match.winner = winner;
    game.eliminated.push(winner === match.a ? match.b : match.a);
    if (game.m + 1 < game.rounds[game.r].length) {
      game.m++;
      render();
      return;
    }
    var wins = game.rounds[game.r].map(function (x) { return x.winner; });
    if (wins.length === 1) {
      game.champion = wins[0];
      render();
      return;
    }
    var next = game.rounds[game.r + 1];
    for (var i = 0; i < wins.length; i += 2) {
      next[i / 2].a = wins[i];
      next[i / 2].b = wins[i + 1];
    }
    game.r++;
    game.m = 0;
    render();
  }

  function diagnosisFor(champ, mode) {
    var key = mode === 'works' ? (champ.name || '') : (champ.name || '');
    var h = hashStr(key + String(Date.now() % 7));
    var temp = (36.8 + (h % 32) / 10).toFixed(1);
    var texts = [
      '灵魂温度 ' + temp + '℃，对本命持续过敏中',
      '此方对症，宜每日服用，忌断更',
      '医嘱：' + key + ' 的文字，睡前服用效果最佳',
      '确诊为深度沦陷，药效可维持一生',
      '处方已开，请按时回访，勿擅自停药'
    ];
    return { temp: temp, text: texts[h % texts.length] };
  }

  function worksOf(author) {
    return (author.works || [])
      .map(function (id) { return novels[id]; })
      .filter(Boolean);
  }

  // ---------- 视图 ----------
  var app = document.getElementById('app');

  function render() {
    if (game.rounds.length) {
      if (game.champion) {
        if (game.mode === 'xp') { renderXPResult(); return; }
        renderResult();
        return;
      }
      renderBattle();
      return;
    }
    if (game.mode === 'works') { renderHome(); return; }
    if (game.mode === 'authors') { renderAuthorsSetup(); return; }
    if (game.mode === 'xp') { renderXPSetup(); return; }
    renderHome();
  }

  function topbar(title) {
    return el('div', { class: 'topbar' }, [
      el('a', { href: '#/', class: 'brand' }, ['原耽文字处方笺']),
      title ? el('span', { class: 'muted' }, [title]) : null
    ]);
  }

  function renderHome() {
    app.innerHTML = '';
    var state = { q: '', sort: 'fans' };

    var navbar = el('div', { class: 'navbar' }, [
      el('span', { class: 'brand' }, ['原耽文字处方笺']),
      el('div', { class: 'nav-tabs' }, [
        el('button', { class: 'nav-tab on', onclick: function () { location.hash = '#/'; } }, ['作品心动争夺赛']),
        el('a', { class: 'nav-tab', href: '#/authors' }, ['谁是你的良药']),
        el('a', { class: 'nav-tab', href: '#/xp' }, ['同人女XP大混战']),
        el('span', { class: 'nav-tab soon' }, ['从夯到拉锐评'])
      ])
    ]);
    app.appendChild(navbar);

    var hero = el('div', { class: 'card hero' }, [
      el('div', { class: 'deco d1' }, [el('img', { src: 'assets/capsule_star.png', class: 'blend', style: 'width:110px;transform:rotate(-16deg)' })]),
      el('h1', {}, ['原耽文字处方笺']),
      el('div', { class: 'slogan' }, ['生活无解，原耽有方']),
      el('div', { class: 'dream cursive' }, ['做个好梦 · Have a nice dream']),
      el('div', { class: 'hero-search' }, [
        (function () {
          var s = el('input', { class: 'search', placeholder: '搜索作者名…', type: 'text' });
          s.oninput = function () { state.q = s.value.trim(); renderList(); };
          return s;
        })(),
        el('button', { class: 'btn', onclick: randomAuthor }, ['随机'])
      ]),
      el('div', { class: 'sub-line' }, [
        '给你的本命作者办一场真正的文字巅峰对决 · ' + authorList.length + ' 位作者 · ' + Object.keys(novels).length + ' 部作品'
      ]),
      (function () {
        var nameSpan = el('span', {}, ['留名：' + getCn()]);
        var line = el('div', { class: 'cn-line' }, [
          nameSpan,
          el('button', { class: 'linklike', onclick: function () {
            showCnPrompt(function () { nameSpan.textContent = '留名：' + getCn(); });
          } }, ['换一个'])
        ]);
        return line;
      })()
    ]);
    app.appendChild(hero);

    var filterBar = el('div', { class: 'card filter-bar' }, [
      el('span', { class: 'label' }, ['排序']),
      (function () {
        var wrap = el('div', { class: 'chip-row', style: 'margin:0' });
        [['fans', '粉丝量'], ['works', '作品数']].forEach(function (o) {
          var chip = el('button', { class: 'chip' + (state.sort === o[0] ? ' on' : ''), onclick: function () {
            state.sort = o[0];
            wrap.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('on'); });
            chip.classList.add('on');
            renderList();
          } }, [o[1]]);
          wrap.appendChild(chip);
        });
        return wrap;
      })()
    ]);
    app.appendChild(filterBar);

    var configWrap = el('div', { class: 'card', style: 'display:none' });
    app.appendChild(configWrap);

    var listBox = el('div', { class: 'author-list card', style: 'padding:0' });
    app.appendChild(listBox);

    function sortedList() {
      var q = state.q;
      var list = authorList.filter(function (a) { return !q || (a.name || '').indexOf(q) >= 0; });
      list.sort(function (a, b) {
        if (state.sort === 'works') return b.work_count - a.work_count;
        return (b.fans || 0) - (a.fans || 0);
      });
      return list;
    }

    function renderList() {
      listBox.innerHTML = '';
      var list = sortedList();
      if (!list.length) {
        listBox.appendChild(el('div', { class: 'muted', style: 'padding:16px' }, ['没有找到该作者']));
        return;
      }
      list.forEach(function (a) {
        var row = el('div', { class: 'author-row' }, [
          avatarNode(a, 46),
          el('div', { class: 'meta' }, [
            el('b', {}, [a.name, a.annual_count ? el('span', { class: 'badge' }, [a.annual_count + ' 次上榜']) : null]),
            el('span', {}, [worksOf(a).length + ' 部作品'])
          ]),
          el('div', { class: 'stat' }, [
            el('b', {}, [a.fans ? fmt(a.fans) : '—']),
            el('span', {}, ['粉丝'])
          ])
        ]);
        row.onclick = function () { showWorksConfig(a); };
        listBox.appendChild(row);
      });
    }

    function showWorksConfig(author) {
      game.author = author;
      resetGame('works');
      game.author = author;
      var works = worksOf(author);
      if (works.length < 8) {
        configWrap.style.display = 'block';
        configWrap.innerHTML = '';
        configWrap.appendChild(el('div', { class: 'muted' }, ['该作者作品不足 8 部，无法开赛，换一位试试']));
        return;
      }
      var target = 8;
      var selected = {};
      configWrap.style.display = 'block';
      configWrap.innerHTML = '';
      configWrap.appendChild(el('div', { class: 'muted', style: 'margin-bottom:8px' }, [
        '已选作者：' + author.name + '（' + works.length + ' 部作品）— 点气泡自选，或随机选满'
      ]));
      var chips = el('div', { class: 'chip-row' });
      [8, 16, 32].forEach(function (n) {
        var chip = el('button', { class: 'chip' + (n === 8 ? ' on' : ''), dataset: { n: n } }, [n + ' 强']);
        if (works.length < n) chip.disabled = true;
        chip.onclick = function () {
          target = n;
          chips.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('on'); });
          chip.classList.add('on');
          var keys = Object.keys(selected);
          if (keys.length > target) {
            selected = {};
            keys.slice(0, target).forEach(function (k) { selected[k] = true; });
            bubbles.querySelectorAll('.work-bubble').forEach(function (b) {
              b.classList.toggle('on', !!selected[b.dataset.id]);
            });
          }
          syncStart();
        };
        chips.appendChild(chip);
      });
      configWrap.appendChild(chips);

      var bubbles = el('div', { class: 'work-bubbles' });
      works.forEach(function (w) {
        var b = el('button', { class: 'work-bubble', dataset: { id: w.id } }, [w.name]);
        b.onclick = function () {
          if (selected[w.id]) {
            delete selected[w.id];
            b.classList.remove('on');
          } else {
            if (Object.keys(selected).length >= target) {
              toast('已选满 ' + target + ' 本，可先取消再选');
              return;
            }
            selected[w.id] = true;
            b.classList.add('on');
          }
          syncStart();
        };
        bubbles.appendChild(b);
      });
      configWrap.appendChild(bubbles);

      var counter = el('div', { class: 'muted', style: 'margin-top:6px' }, ['已选 0 / ' + target]);
      configWrap.appendChild(counter);

      var startBtn = el('button', { class: 'btn', onclick: function () {
        var pool = works.filter(function (w) { return selected[w.id]; });
        if (pool.length !== target) { toast('请先选满 ' + target + ' 本'); return; }
        startWorksGame(author, pool);
      } }, ['开始对决']);

      configWrap.appendChild(el('div', { class: 'actions' }, [
        el('button', { class: 'btn ghost small', onclick: function () {
          selected = {};
          works.forEach(function (w) { if (Object.keys(selected).length < target) selected[w.id] = true; });
          bubbles.querySelectorAll('.work-bubble').forEach(function (b) {
            b.classList.toggle('on', !!selected[b.dataset.id]);
          });
          syncStart();
        } }, ['随机选满']),
        el('button', { class: 'btn ghost small', onclick: function () {
          selected = {};
          bubbles.querySelectorAll('.work-bubble').forEach(function (b) { b.classList.remove('on'); });
          syncStart();
        } }, ['清空']),
        startBtn
      ]));

      function syncStart() {
        var n = Object.keys(selected).length;
        counter.textContent = '已选 ' + n + ' / ' + target;
        startBtn.disabled = n !== target;
      }
      syncStart();
    }

    function randomAuthor() {
      var cand = authorList.filter(function (a) { return worksOf(a).length >= 8; });
      if (!cand.length) { toast('暂时没有可开赛的作者'); return; }
      showWorksConfig(cand[Math.floor(Math.random() * cand.length)]);
    }

    renderList();
    app.appendChild(el('div', { class: 'foot' }, ['原型仅供演示 · 数据来源长佩公开页面']));
  }

  function avatarNode(author, size) {
    var ph = el('span', {}, [(author.name || '?').slice(0, 1)]);
    var img = el('img', { src: author.avatar || '', alt: author.name || '', referrerpolicy: 'no-referrer' });
    img.onerror = function () { img.style.display = 'none'; };
    var wrap = el('div', { class: 'avatar', style: size ? 'width:' + size + 'px;height:' + size + 'px' : '' }, [ph, img]);
    return wrap;
  }


  function startWorksGame(author, pool) {
    resetGame('works');
    game.author = author;
    game.pool = shuffle(pool);
    game.rounds = startTournament(game.pool);
    render();
  }

  function renderAuthorsSetup(mode) {
    mode = mode || 'fixed';
    app.innerHTML = '';
    app.appendChild(el('a', { class: 'back-home', href: '#/' }, ['← 返回首页']));
    app.appendChild(el('h2', { class: 'battle-title serif' }, ['谁是你的良药']));
    app.appendChild(el('div', { class: 'battle-sub' }, ['选出你的本命作者']));

    var allCand = authorList.filter(function (a) { return a.work_count >= 1; });
    var fixedSet = {};
    FIXED_NAMES.forEach(function (n) { fixedSet[normName(n)] = true; });
    var fixedCand = allCand.filter(function (a) { return fixedSet[normName(a.name)]; });
    var cand = mode === 'fixed' ? fixedCand : allCand;
    var target = 16;
    var selected = {};
    var chips, bubbles, counter, startBtn, syncStart;

    var card = el('div', { class: 'card' });
    app.appendChild(card);

    var modeRow = el('div', { class: 'chip-row' });
    [['all', '全部作者'], ['fixed', '固定模板']].forEach(function (o) {
      var mc = el('button', { class: 'chip' + (mode === o[0] ? ' on' : ''), onclick: function () {
        renderAuthorsSetup(o[0]);
      } }, [o[1]]);
      modeRow.appendChild(mc);
    });
    card.appendChild(modeRow);

    card.appendChild(el('div', { class: 'muted', style: 'margin-bottom:8px' }, [
      mode === 'fixed'
        ? '固定模板 · 长佩作者二选一名单（共 ' + fixedCand.length + ' 位，可自选或随机选满）'
        : '全部作者（共 ' + allCand.length + ' 位）— 点气泡自选，或随机选满'
    ]));

    chips = el('div', { class: 'chip-row' });
    [8, 16, 32, 64].forEach(function (n) {
      var chip = el('button', { class: 'chip' + (n === target ? ' on' : ''), dataset: { n: n } }, [n + ' 位']);
      chip.onclick = function () {
        target = n;
        chips.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('on'); });
        chip.classList.add('on');
        var keys = Object.keys(selected);
        if (keys.length > target) {
          selected = {};
          keys.slice(0, target).forEach(function (k) { selected[k] = true; });
          bubbles.querySelectorAll('.work-bubble').forEach(function (b) {
            b.classList.toggle('on', !!selected[b.dataset.id]);
          });
        }
        syncStart();
      };
      chips.appendChild(chip);
    });
    card.appendChild(chips);

    bubbles = el('div', { class: 'work-bubbles' });
    cand.forEach(function (a) {
      var b = el('button', { class: 'work-bubble', dataset: { id: a.id } }, [a.name]);
      b.onclick = function () {
        if (selected[a.id]) {
          delete selected[a.id];
          b.classList.remove('on');
        } else {
          if (Object.keys(selected).length >= target) {
            toast('已选满 ' + target + ' 位，可先取消再选');
            return;
          }
          selected[a.id] = true;
          b.classList.add('on');
        }
        syncStart();
      };
      bubbles.appendChild(b);
    });
    card.appendChild(bubbles);

    counter = el('div', { class: 'muted', style: 'margin-top:6px' });
    card.appendChild(counter);

    startBtn = el('button', { class: 'btn', onclick: function () {
      var pool = cand.filter(function (a) { return selected[a.id]; });
      if (pool.length !== target) { toast('请先选满 ' + target + ' 位'); return; }
      startAuthorsGame(pool);
    } }, ['开始对决']);

    card.appendChild(el('div', { class: 'actions' }, [
      el('button', { class: 'btn ghost small', onclick: function () {
        selected = {};
        cand.forEach(function (a) { if (Object.keys(selected).length < target) selected[a.id] = true; });
        bubbles.querySelectorAll('.work-bubble').forEach(function (b) {
          b.classList.toggle('on', !!selected[b.dataset.id]);
        });
        syncStart();
      } }, ['随机选满']),
      el('button', { class: 'btn ghost small', onclick: function () {
        selected = {};
        bubbles.querySelectorAll('.work-bubble').forEach(function (b) { b.classList.remove('on'); });
        syncStart();
      } }, ['清空']),
      startBtn
    ]));

    syncStart = function () {
      var n = Object.keys(selected).length;
      counter.textContent = '已选 ' + n + ' / ' + target;
      startBtn.disabled = n !== target;
    };
    syncStart();
  }

  function renderXPSetup() {
    app.innerHTML = '';
    app.appendChild(el('a', { class: 'back-home', href: '#/' }, ['← 返回首页']));
    app.appendChild(el('h2', { class: 'battle-title serif' }, ['同人女XP大混战']));
    app.appendChild(el('div', { class: 'battle-sub' }, ['选一个板块，直接开始对决']));
    var wrap = el('div', { class: 'entry-grid' });
    app.appendChild(wrap);
    Object.keys(XP_GROUPS).forEach(function (g) {
      var items = XP_GROUPS[g];
      var card = el('div', { class: 'card entry xp-board' }, [
        el('h3', {}, [g]),
        el('p', { class: 'muted' }, [items.length + ' 个设定'])
      ]);
      card.onclick = function () { startXPGame(g); };
      wrap.appendChild(card);
    });
  }

  function startXPGame(group) {
    var pool = XP_GROUPS[group].map(function (it) {
      if (typeof it === 'string') return { name: it, group: group };
      return { name: it.name, group: group, desc: it.desc || '', tags: it.tags || [] };
    });
    resetGame('xp');
    game.xpGroup = group;
    game.pool = pool;
    game.rounds = startTournament(pool);
    render();
  }

  function renderXPResult() {
    var champ = game.champion;
    app.innerHTML = '';
    app.appendChild(el('h2', { class: 'battle-title serif' }, ['同人女XP大混战']));
    app.appendChild(el('div', { class: 'card', style: 'text-align:center' }, [
      (function () {
        return el('canvas', { id: 'rx-canvas', width: 720, height: 1900, style: 'max-width:100%;height:auto;border-radius:12px' });
      })(),
      el('div', { class: 'actions' }, [
        el('button', { class: 'btn', onclick: saveRx }, ['保存结果图']),
        el('button', { class: 'btn ghost', onclick: renderXPSetup }, ['再来一局']),
        el('a', { class: 'btn ghost', href: '#/' }, ['返回首页'])
      ])
    ]));
    drawXPReport(document.getElementById('rx-canvas'), champ);
  }

  // 根据前三 XP 推荐同标签书（人设 / 题材 板块）
  function recommendBooks(xpNames) {
    var out = [];
    Object.keys(novels).forEach(function (id) {
      var n = novels[id];
      var hay = (n.tags || []).concat(
        n.type ? [n.type] : [],
        n.cate1 ? [n.cate1] : [],
        n.cate2 ? n.cate2.split(/[\/\s]+/) : []
      );
      var hit = xpNames.filter(function (x) { return hay.indexOf(x) >= 0; });
      if (!hit.length) return;
      out.push({ n: n, hit: hit, score: hit.length });
    });
    out.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return (b.n.popularity || 0) - (a.n.popularity || 0);
    });
    return out.slice(0, 3);
  }

  var XP_SUMMARY = {
    '羁绊': '喜欢细水长流，时间是最好的滤镜，日复一日的陪伴更打动你。',
    '占有': '渴望唯一与掌控，越贴近越安心。',
    '宿命': '相信缘分天定，错过的都会重逢。',
    '救赎': '爱是互相治愈，温柔能照亮深渊。',
    '对抗': '势均力敌的拉扯最让你上头。',
    '日常甜': '平淡生活里的糖最珍贵。',
    '权力差': '身份与权力落差让你心跳加速。',
    '背德': '越界的禁忌感让你欲罢不能。',
    '虐恋': '疼痛与深情并存，越虐越爱。',
    '甜宠': '无条件的偏爱与宠溺。',
    '暗恋': '没说出口的心事最动人。'
  };

  // 同人女XP结果报告图（参考 同人女XP结果图.jpg）
  function drawXPReport(c, champ) {
    var ctx = c.getContext('2d');
    var W = c.width, H = c.height;
    var ink = '#3f4650', sub = '#9aa3ad', pink = '#c98b9c', dusty = '#7cb1d2';
    var vivid = {
      '羁绊': '#e07a9e', '占有': '#c0392b', '宿命': '#5b7fc4', '救赎': '#58b3a5',
      '对抗': '#e67e22', '日常甜': '#f5b041', '权力差': '#7f8c8d', '背德': '#8e44ad',
      '虐恋': '#b03a5b', '甜宠': '#f1948a', '暗恋': '#76b7c9'
    };
    ctx.fillStyle = '#fdfcf8';
    ctx.fillRect(0, 0, W, H);

    function center(t, y, size, fill, bold) {
      ctx.textAlign = 'center';
      ctx.fillStyle = fill;
      ctx.font = (bold ? 'bold ' : '') + size + 'px "Noto Serif SC",serif';
      ctx.fillText(t, W / 2, y);
    }
    function centerAt(x, t, y, size, fill, bold) {
      ctx.textAlign = 'center';
      ctx.fillStyle = fill;
      ctx.font = (bold ? 'bold ' : '') + size + 'px "Noto Serif SC",serif';
      ctx.fillText(t, x, y);
    }
    function left(t, x, y, size, fill, bold) {
      ctx.textAlign = 'left';
      ctx.fillStyle = fill;
      ctx.font = (bold ? 'bold ' : '') + size + 'px "PingFang SC",sans-serif';
      ctx.fillText(t, x, y);
    }
    function box(x, y, w, h, fill, stroke) {
      roundRect(ctx, x, y, w, h, 14);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    function wrapText(t, maxW) {
      ctx.font = 'bold 20px "PingFang SC",sans-serif';
      var lines = [];
      var cur = '';
      for (var i = 0; i < t.length; i++) {
        var test = cur + t[i];
        if (cur && ctx.measureText(test).width > maxW) {
          lines.push(cur);
          cur = t[i];
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
      return lines;
    }

    center('你的 XP 报告', 62, 32, dusty, true);
    var boardCount = game.xpGroup ? ((XP_GROUPS[game.xpGroup] || []).length) : 0;
    center(boardCount + ' 个 xp 两两 PK，层层淘汰，决出你内心最吃的那一个', 98, 14, sub, false);

    // 冠军 / 亚军 两个框
    var runner = null;
    for (var i = game.eliminated.length - 1; i >= 0; i--) {
      if (game.eliminated[i] && !game.eliminated[i].bye) { runner = game.eliminated[i]; break; }
    }
    box(64, 128, 268, 178, 'rgba(235,188,194,.30)', '#ebbcc2');
    centerAt(198, '冠军', 166, 15, ink, true);
    centerAt(198, champ.name || '—', 238, 44, ink, true);
    box(388, 128, 268, 178, '#faf8f6', '#d9cfc0');
    centerAt(522, '亚军', 166, 15, ink, true);
    centerAt(522, runner ? (runner.name || '—') : '—', 238, 38, ink, true);

    // XP 排行榜
    var tally = {};
    var totalWins = 0;
    for (var r = 0; r < game.rounds.length; r++) {
      for (var mi = 0; mi < game.rounds[r].length; mi++) {
        var m = game.rounds[r][mi];
        if (!m.winner || !m.winner.tags) continue;
        totalWins++;
        m.winner.tags.forEach(function (t) { tally[t] = (tally[t] || 0) + 1; });
      }
    }
    var sorted = Object.keys(tally).sort(function (a, b) { return tally[b] - tally[a]; }).slice(0, 5);
    var max = sorted.length ? tally[sorted[0]] : 1;
    var ry = 336;
    if (sorted.length) {
      var rankH = 76 + sorted.length * 48;
      box(64, ry, 592, rankH, '#fffdf9', '#d2b6b7');
      left('XP 排行榜', 84, ry + 30, 17, ink, true);
      var yy = ry + 60;
      sorted.forEach(function (t) {
        var pct = Math.round(tally[t] / totalWins * 100);
        left(t, 90, yy + 12, 16, ink, true);
        var col = vivid[t] || '#d2b6b7';
        ctx.fillStyle = '#f1ece6';
        roundRect(ctx, 200, yy, 260, 16, 8);
        ctx.fill();
        ctx.fillStyle = col;
        roundRect(ctx, 200, yy, Math.max(6, 260 * tally[t] / max), 16, 8);
        ctx.fill();
        ctx.textAlign = 'right';
        ctx.fillStyle = ink;
        ctx.font = 'bold 16px "PingFang SC",sans-serif';
        ctx.fillText(pct + '%', W - 92, yy + 14);
        yy += 48;
      });
      left('基于你全部 ' + totalWins + ' 次选择统计', 84, ry + rankH - 18, 13, sub, false);
      ry += rankH + 22;
    }

    // 六强 & 一句话画像 一个框
    var top6 = [champ].concat(game.eliminated.slice().reverse().filter(function (it) { return it && !it.bye; })).slice(0, 6);
    var sixH = 84 + Math.ceil(top6.length / 2) * 40;
    var hasTag = !!sorted[0];
    var portrait = hasTag
      ? wrapText('一句话画像：你是「' + sorted[0] + '」型选手，' + (XP_SUMMARY[sorted[0]] || '这一挂最能戳中你。'), 540)
      : ['一句话画像：这一挂最能戳中你。'];
    if (hasTag) sixH += 92;
    sixH += (portrait.length - 1) * 28;
    box(64, ry, 592, sixH, '#fffdf9', '#d9cfc0');
    left('六强 & 共同点', 84, ry + 30, 17, ink, true);
    var sy = ry + 62;
    if (hasTag) {
      var cnt6 = top6.filter(function (it) { return it.tags && it.tags.indexOf(sorted[0]) >= 0; }).length;
      left('六强中有 ' + cnt6 + '/' + top6.length + ' 个带「' + sorted[0] + '」标签，这是你最明显的倾向。', 84, sy, 13, sub, false);
      sy += 24;
    }
    for (var i2 = 0; i2 < top6.length; i2 += 2) {
      left((i2 + 1) + '. ' + top6[i2].name, 84, sy, 16, i2 === 0 ? pink : ink, i2 === 0);
      if (top6[i2 + 1]) left((i2 + 2) + '. ' + top6[i2 + 1].name, 360, sy, 16, ink, false);
      sy += 38;
    }
    sy += 4;
    if (hasTag) {
      portrait.forEach(function (ln) {
        left(ln, 84, sy, 20, dusty, true);
        sy += 28;
      });
    } else {
      left(portrait[0], 84, sy, 20, dusty, true);
    }
    ry += sixH + 22;

    // 冠军晋级之路：每轮胜者一个框
    var journeyH = 62 + game.rounds.length * 60;
    box(64, ry, 592, journeyH, '#fffdf9', '#d9cfc0');
    left('冠军晋级之路', 84, ry + 30, 17, ink, true);
    var jy = ry + 52;
    for (var r2 = 0; r2 < game.rounds.length; r2++) {
      var mm = null;
      for (var mj = 0; mj < game.rounds[r2].length; mj++) {
        if (game.rounds[r2][mj].winner === champ) { mm = game.rounds[r2][mj]; break; }
      }
      var txt = '第 ' + (r2 + 1) + ' 轮';
      if (mm) {
        var op = mm.a === champ ? mm.b : mm.a;
        txt += op && op.bye ? ' 轮空晋级' : ' vs ' + (op ? op.name : '?') + ' 胜';
      }
      box(84, jy, 552, 46, '#f6f2ee', '#e5dccd');
      center(txt, jy + 30, 15, ink, true);
      jy += 58;
    }
    ry += journeyH + 22;

    // 为你推荐 · 前三 XP 同标签书
    if (game.xpGroup === '人设' || game.xpGroup === '题材') {
      var tallyName = {};
      for (var tr = 0; tr < game.rounds.length; tr++) {
        for (var tm = 0; tm < game.rounds[tr].length; tm++) {
          var w = game.rounds[tr][tm].winner;
          if (w && !w.bye && w.name) tallyName[w.name] = (tallyName[w.name] || 0) + 1;
        }
      }
      var top3 = Object.keys(tallyName).sort(function (a, b) { return tallyName[b] - tallyName[a]; }).slice(0, 3);
    } else if (game.xpGroup === '情节') {
      var top3 = sorted.slice(0, 3);
    }
    if (top3 && top3.length) {
      var recs = recommendBooks(top3);
      if (recs.length) {
        var recH = 70 + recs.length * 46;
        box(64, ry, 592, recH, '#fffdf9', '#d9cfc0');
        left('为你推荐 · 前三 XP 同标签书', 84, ry + 30, 17, ink, true);
        var ryy = ry + 54;
        recs.forEach(function (rec, ri) {
          left(String(ri + 1).padStart(2, '0'), 84, ryy, 15, pink, true);
          var t = rec.n.name || '';
          ctx.font = 'bold 16px "PingFang SC",sans-serif';
          if (ctx.measureText(t).width > 190) {
            while (t.length && ctx.measureText(t + '…').width > 190) t = t.slice(0, -1);
            t += '…';
          }
          left(t, 120, ryy, 16, ink, true);
          left(rec.n.author || '', 322, ryy, 14, sub, false);
          var cx = 420;
          rec.hit.forEach(function (tg) {
            var col = vivid[tg] || '#d2b6b7';
            ctx.font = 'bold 12px "PingFang SC",sans-serif';
            var tw = ctx.measureText(tg).width + 16;
            ctx.fillStyle = '#f1ece6';
            roundRect(ctx, cx, ryy - 12, tw, 18, 9);
            ctx.fill();
            ctx.textAlign = 'center';
            ctx.fillStyle = col;
            ctx.fillText(tg, cx + tw / 2, ryy + 1);
            cx += tw + 8;
          });
          ryy += 46;
        });
      }
    }
  }

  function startAuthorsGame(pool) {
    resetGame('authors');
    game.pool = shuffle(pool);
    game.rounds = startTournament(game.pool);
    render();
  }

  function fighterNodeWorks(item) {
    var tags = (item.tags || []).slice(0, 4).join(' · ');
    var card = el('div', { class: 'fighter' }, [
      el('div', { class: 'thumb' }, [
        el('span', { class: 'ph' }, [item.name || '作品封面']),
        el('img', { src: item.cover || '', alt: item.name || '', referrerpolicy: 'no-referrer' })
      ]),
      el('h4', {}, [item.name || '未知作品']),
      el('div', { class: 'tags' }, [tags || (item.type || '')]),
      el('div', { class: 'muted', style: 'margin-top:4px' }, [item.word_count ? fmt(item.word_count) + ' 字' : ''])
    ]);
    card.querySelector('img').onerror = function () { this.style.display = 'none'; };
    card.onclick = function () { chooseWinner(item); };
    return card;
  }

  function fighterNodeAuthor(item, big) {
    var card = el('div', { class: 'fighter' + (big ? ' final' : '') }, [
      el('div', { style: 'display:flex;justify-content:center;margin-bottom:4px' }, [avatarNode(item, big ? 120 : 72)]),
      el('h4', {}, [item.name || '未知作者']),
      el('div', { class: 'tags' }, [item.work_count + ' 部作品']),
      el('div', { class: 'muted', style: 'margin-top:4px' }, [item.fans ? fmt(item.fans) + ' 粉丝' : (item.annual_count ? item.annual_count + ' 次上榜' : '')])
    ]);
    card.onclick = function () { chooseWinner(item); };
    return card;
  }

  function fighterNodeXP(item) {
    var card = el('div', { class: 'fighter xp' }, [el('h4', {}, [item.name || '?'])]);
    if (item.desc) card.appendChild(el('div', { class: 'xp-def', style: 'text-align:center' }, [item.desc]));
    if (item.tags && item.tags.length) {
      card.appendChild(el('div', { class: 'xp-tags', style: 'text-align:center;margin-top:6px' }, item.tags.map(tagBubble)));
    }
    card.onclick = function () { chooseWinner(item); };
    return card;
  }

  function renderBattle() {
    var match = currentMatch();
    if (match.a && match.a.bye && match.b) { chooseWinner(match.b); return; }
    if (match.b && match.b.bye && match.a) { chooseWinner(match.a); return; }
    var isFinal = game.rounds[game.r].length === 1;
    app.innerHTML = '';
    var title = game.mode === 'works' ? '作品心动争夺赛' : (game.mode === 'xp' ? '同人女XP大混战' : '谁是你的良药');

    var total = game.rounds.reduce(function (s, r) { return s + r.length; }, 0);
    var played = game.rounds.slice(0, game.r).reduce(function (s, r) { return s + r.length; }, 0) + game.m;
    app.appendChild(el('h2', { class: 'battle-title serif' }, [title]));
    app.appendChild(el('div', { class: 'battle-sub' }, [
      game.mode === 'works' ? game.author.name + ' 的作品对决' : (game.mode === 'xp' ? (game.xpGroup || 'XP') + ' 淘汰赛 · 选出最吃的那一个' : '作者对决')
    ]));
    var head = el('div', { class: 'battle-head center' }, [
      el('span', { class: 'progress-badge' }, ['第 ' + (game.r + 1) + ' 轮 · 第 ' + (game.m + 1) + ' 场']),
      el('span', { class: 'progress' }, ['共 ' + total + ' 场 · 已进行 ' + played + ' 场'])
    ]);
    app.appendChild(head);

    var a = game.mode === 'works' ? fighterNodeWorks(match.a) : (game.mode === 'xp' ? fighterNodeXP(match.a) : fighterNodeAuthor(match.a, isFinal));
    var b = game.mode === 'works' ? fighterNodeWorks(match.b) : (game.mode === 'xp' ? fighterNodeXP(match.b) : fighterNodeAuthor(match.b, isFinal));
    app.appendChild(el('div', { class: 'duel' }, [a, el('div', { class: 'vs' }, ['VS']), b]));

    app.appendChild(el('div', { class: 'actions' }, [
      el('button', { class: 'btn ghost small', onclick: function () {
        resetGame(game.mode);
        game.mode === 'works' ? renderHome() : (game.mode === 'xp' ? renderXPSetup() : renderAuthorsSetup());
      } }, ['放弃重来']),
      el('a', { class: 'btn ghost small', href: '#/' }, ['返回首页'])
    ]));
  }

  function renderResult() {
    var champ = game.champion;
    var diag = diagnosisFor(champ, game.mode);
    app.innerHTML = '';
    app.appendChild(topbar(game.mode === 'works' ? '作品心动争夺赛' : '谁是你的良药'));

    var hero = el('div', { class: 'card result-hero' }, [
      el('div', { class: 'muted' }, ['本场冠军']),
      el('div', { class: 'big serif' }, [champ.name || '—']),
      el('div', { class: 'muted' }, [game.mode === 'works'
        ? ((champ.author || '') + (champ.word_count ? ' · ' + fmt(champ.word_count) + ' 字' : ''))
        : (champ.work_count + ' 部作品' + (champ.fans ? ' · ' + fmt(champ.fans) + ' 粉丝' : ''))]),
      el('div', { class: 'thermo' }, [el('span', { class: 'dot', style: 'left:' + Math.min(92, Math.max(8, ((parseFloat(diag.temp) - 36.5) / 4) * 84 + 8)) + '%' })]),
      el('div', { class: 'treat serif' }, [diag.text])
    ]);
    app.appendChild(hero);

    var rank = el('ol', { class: 'rank-list' });
    var order = [champ].concat(game.eliminated.slice().reverse());
    order.forEach(function (it, idx) {
      rank.appendChild(el('li', {}, [
        el('span', { class: 'no' + (idx === 0 ? ' top' : '') }, [String(idx + 1)]),
        el('span', { style: 'flex:1' }, [it.name || '—']),
        el('span', { class: 'muted' }, [game.mode === 'works'
          ? ((it.author || '') + (it.word_count ? ' · ' + fmt(it.word_count) : ''))
          : (it.work_count + ' 部')])
      ]));
    });
    app.appendChild(el('div', { class: 'card' }, [el('div', { class: 'section-title' }, ['本场排名']), rank]));

    var canvasBox = el('div', { class: 'card', style: 'text-align:center' }, [
      el('div', { class: 'section-title' }, ['专属处方笺']),
      (function () {
        var cvH = game.mode === 'authors' ? Math.max(1050, game.pool.length * 30 + 260) : 960;
        var cvW = game.mode === 'authors' && game.pool.length >= 64 ? 1080 : 720;
        return el('canvas', { id: 'rx-canvas', width: cvW, height: cvH, style: 'max-width:100%;height:auto;border-radius:12px' });
      })(),
      el('div', { class: 'actions' }, [
        el('button', { class: 'btn', onclick: saveRx }, ['保存处方笺']),
        el('button', { class: 'btn ghost', onclick: function () {
          resetGame(game.mode);
          game.mode === 'works' ? renderHome() : renderAuthorsSetup();
        } }, ['再来一局']),
        el('a', { href: '#/', class: 'btn ghost' }, ['返回首页'])
      ])
    ]);
    app.appendChild(canvasBox);
    drawPrescription(champ, diag);
  }

  function drawPrescription(champ, diag) {
    var c = document.getElementById('rx-canvas');
    if (!c) return;
    if (game.mode === 'works') return drawTicket(c, champ);
    return drawBracket(c, champ, diag);
  }

  var avatarCache = {};
  function loadImg(url, cb) {
    if (typeof Image === 'undefined' || !url) { cb(null); return; }
    var img = new Image();
    var done = false;
    var triedPlain = false;
    function finish(v) { if (!done) { done = true; cb(v); } }
    img.referrerPolicy = 'no-referrer';
    img.crossOrigin = 'anonymous';
    img.onload = function () { finish(img); };
    img.onerror = function () {
      if (!triedPlain) {
        triedPlain = true;
        img.crossOrigin = null;
        img.src = url;
      } else {
        finish(null);
      }
    };
    img.src = url;
  }

  function ensureAvatars(cb) {
    if (typeof Image === 'undefined') { cb(); return; }
    var pending = 0;
    game.pool.forEach(function (it) {
      if (!it || !it.avatar || avatarCache[it.id] !== undefined) return;
      avatarCache[it.id] = null;
      loadImg(it.avatar, function (img) {
        avatarCache[it.id] = img;
        if (--pending === 0) cb();
      });
      pending++;
    });
    if (pending === 0) cb();
  }

  function drawTicket(c, champ) {
    var ctx = c.getContext('2d');
    var W = 720, H = 1100;
    var px = 85, py = 36, pw = 550, ph = H - 72;
    var seed = hashStr(champ.name || 'x');
    var ink = '#3f4650', sub = '#9aa3ad', pink = '#c98b9c';

    ctx.fillStyle = '#f4f1ec';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(184,208,229,.28)';
    roundRect(ctx, px - 22, py - 22, pw + 44, ph + 44, 24);
    ctx.fill();
    ctx.fillStyle = '#fdfcf8';
    roundRect(ctx, px, py, pw, ph, 10);
    ctx.fill();
    ctx.strokeStyle = '#ddd6c8';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    function mono(size, bold) {
      ctx.font = (bold ? 'bold ' : '') + size + 'px "Courier New", "PingFang SC", monospace';
    }
    function centerText(t, y, size, fill, bold) {
      ctx.textAlign = 'center';
      ctx.fillStyle = fill;
      mono(size, bold);
      ctx.fillText(t, W / 2, y);
    }
    function dashedY(y) {
      ctx.setLineDash([8, 7]);
      ctx.strokeStyle = '#d9cfc0';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(px + 18, y);
      ctx.lineTo(px + pw - 18, y);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#f4f1ec';
      ctx.beginPath(); ctx.arc(px, y, 9, -Math.PI / 2, Math.PI / 2); ctx.fill();
      ctx.beginPath(); ctx.arc(px + pw, y, 9, Math.PI / 2, Math.PI * 1.5); ctx.fill();
    }
    function dateStr() {
      var n = new Date();
      return n.getFullYear() + '.' + String(n.getMonth() + 1).padStart(2, '0') + '.' + String(n.getDate()).padStart(2, '0') +
        '  ' + String(n.getHours()).padStart(2, '0') + ':' + String(n.getMinutes()).padStart(2, '0');
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = ink;
    ctx.font = 'bold 34px "Noto Serif SC",serif';
    ctx.fillText(champ.author || champ.name, W / 2, 98);
    centerText('★ ★ ★  R E C E I P T  ★ ★ ★', 128, 13, sub);
    dashedY(152);

    [['Date', dateStr()], ['Terminal', '01-MAIN'], ['Served by', getCn()]].forEach(function (p, i) {
      var yy = 186 + i * 26;
      ctx.textAlign = 'left'; ctx.fillStyle = sub; mono(14, false);
      ctx.fillText(p[0], px + 24, yy);
      ctx.textAlign = 'right'; ctx.fillStyle = ink; mono(14, false);
      ctx.fillText(p[1], px + pw - 24, yy);
    });

    var cw = 260, chh = 347, cx = W / 2 - cw / 2, cy = 268;
    drawCoverFrame(ctx, cx, cy, cw, chh);
    if (typeof Image !== 'undefined') {
      var img = new Image();
      img.referrerPolicy = 'no-referrer';
      img.crossOrigin = 'anonymous';
      img.onload = function () { drawCover(ctx, img, cx, cy, cw, chh); };
      img.onerror = function () { drawCoverFallback(ctx, champ.name, cx, cy, cw, chh); };
      img.src = champ.cover || '';
    } else {
      drawCoverFallback(ctx, champ.name, cx, cy, cw, chh);
    }

    dashedY(652);
    centerText('[ L O W · F I D E L I T Y  P R I N T ]', 680, 12, sub);

    var order = [champ].concat(game.eliminated.slice().reverse()).slice(0, 3);
    var y0 = 716;
    order.forEach(function (it, i) {
      var yy = y0 + i * 38;
      ctx.textAlign = 'left';
      ctx.fillStyle = i === 0 ? pink : sub;
      mono(15, i === 0);
      ctx.fillText(String(i + 1).padStart(2, '0'), px + 24, yy);
      ctx.fillStyle = i === 0 ? ink : '#5d6672';
      ctx.fillText(it.name, px + 74, yy);
      ctx.textAlign = 'right';
      ctx.fillStyle = i === 0 ? pink : '#5d6672';
      mono(13, i === 0);
      ctx.fillText(it.cp || '—', px + pw - 24, yy);
    });

    dashedY(y0 + 120);
    ctx.textAlign = 'left'; ctx.fillStyle = ink; mono(18, true);
    ctx.fillText('TOTAL', px + 24, y0 + 152);
    var total = 0;
    order.forEach(function (it, i) { total += 8 + ((seed >> (i * 3)) % 9200) / 100; });
    ctx.textAlign = 'right'; ctx.fillStyle = pink; mono(18, true);
    ctx.fillText('¥' + total.toFixed(2), px + pw - 24, y0 + 152);

    var digits = String(seed).padStart(13, '0').slice(0, 13);
    centerText(digits, y0 + 194, 14, ink);
    centerText('T H A N K  Y O U', y0 + 230, 15, ink);
    centerText('H A V E  A  N I C E  D A Y', y0 + 254, 15, ink);
    centerText('Retain this COPY for your records.', y0 + 286, 10, '#b8a99a');
    dashedY(py + ph - 26);
  }

  function drawCoverFrame(ctx, x, y, w, h) {
    ctx.fillStyle = '#f1ede6';
    roundRect(ctx, x, y, w, h, 14);
    ctx.fill();
    ctx.strokeStyle = '#e5dccd';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  function drawCoverFallback(ctx, name, x, y, w, h) {
    ctx.textAlign = 'center';
    ctx.fillStyle = '#b8a99a';
    ctx.font = '16px "Noto Serif SC",serif';
    ctx.fillText(name || '作品封面', x + w / 2, y + h / 2);
  }

  function drawCover(ctx, img, x, y, w, h) {
    ctx.save();
    roundRect(ctx, x, y, w, h, 14);
    ctx.clip();
    var ir = img.width / img.height;
    var r = w / h;
    var dw, dh, dx = x, dy = y;
    if (ir > r) { dh = h; dw = h * ir; dx = x + (w - dw) / 2; }
    else { dw = w; dh = w / ir; dy = y + (h - dh) / 2; }
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();
    ctx.strokeStyle = '#e5dccd';
    ctx.lineWidth = 1.5;
    roundRect(ctx, x, y, w, h, 14);
    ctx.stroke();
  }

  function drawBracket(c, champ, diag) {
    var ctx = c.getContext('2d');
    var W = c.width, H = c.height;
    var N = game.pool.length;
    var rounds = game.rounds;
    var R = rounds.length;
    var top = 170, bottom = H - 54;
    var colW = (W - 84) / (R + 1);
    var pillW = Math.min(colW - 26, 168);

    ctx.fillStyle = '#fdfcf8';
    ctx.fillRect(0, 0, W, H);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#9aa3ad';
    ctx.font = '14px "PingFang SC",sans-serif';
    ctx.fillText('谁是你的良药 · 本命签表', W / 2, 40);

    function slotY(r, s) {
      var count = N >> r;
      return top + (bottom - top) * (s + 0.5) / count;
    }
    function roundLabel(r) {
      var count = N >> r;
      if (count === 4) return '半决赛';
      if (count === 2) return '决赛';
      return count + ' 强';
    }

    ctx.textAlign = 'center';
    ctx.fillStyle = '#b8a99a';
    ctx.font = '12px "PingFang SC",sans-serif';
    for (var r = 0; r < R; r++) {
      ctx.fillText(roundLabel(r), 42 + colW * r + colW / 2, 150);
    }
    ctx.fillStyle = '#ebbcc2';
    ctx.font = 'bold 14px "PingFang SC",sans-serif';
    ctx.fillText('冠军', 42 + colW * R + colW / 2, 150);

    for (var r = 0; r < R; r++) {
      var x = 42 + colW * r;
      var matches = rounds[r];
      for (var i = 0; i < matches.length; i++) {
        var m = matches[i];
        var yA = slotY(r, i * 2);
        var yB = slotY(r, i * 2 + 1);
        var nextY = r + 1 < R ? slotY(r + 1, i) : slotY(R, 0);
        ctx.strokeStyle = '#d9cfc0';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x + pillW / 2 + 4, yA);
        ctx.lineTo(x + colW / 2, yA);
        ctx.lineTo(x + colW / 2, nextY);
        ctx.lineTo(x + colW - pillW / 2 - 4, nextY);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x + pillW / 2 + 4, yB);
        ctx.lineTo(x + colW / 2, yB);
        ctx.lineTo(x + colW / 2, nextY);
        ctx.stroke();
        drawPill(ctx, x + 12, yA - 11, pillW, 22, m.a, m.winner === m.a);
        drawPill(ctx, x + 12, yB - 11, pillW, 22, m.b, m.winner === m.b);
      }
    }

    // champion column at far right
    var cx = 42 + colW * R + colW / 2;
    var cy = slotY(R, 0);
    ctx.strokeStyle = '#d9cfc0';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - colW / 2 + pillW / 2 + 4, cy);
    ctx.lineTo(cx - pillW / 2 - 4, cy);
    ctx.stroke();
    var img = avatarCache[champ.id];
    var ar = 40;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy - 64, ar, 0, Math.PI * 2);
    ctx.clip();
    if (img) {
      var s = Math.max((ar * 2) / img.width, (ar * 2) / img.height);
      ctx.drawImage(img, cx - (img.width * s) / 2, cy - 64 - (img.height * s) / 2, img.width * s, img.height * s);
    } else {
      var g = ctx.createLinearGradient(cx - ar, cy - 64 - ar, cx + ar, cy - 64 + ar);
      g.addColorStop(0, '#b8d0e5');
      g.addColorStop(1, '#ebbcc2');
      ctx.fillStyle = g;
      ctx.fillRect(cx - ar, cy - 64 - ar, ar * 2, ar * 2);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 32px "Noto Serif SC",serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((champ.name || '?').slice(0, 1), cx, cy - 64 + 2);
      ctx.textBaseline = 'alphabetic';
    }
    ctx.restore();
    ctx.strokeStyle = '#ebbcc2';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy - 64, ar, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#c98b9c';
    ctx.font = 'bold 20px "Noto Serif SC",serif';
    ctx.textAlign = 'center';
    ctx.fillText(champ.name || '—', cx, cy + 6);
    ctx.fillStyle = '#9aa3ad';
    ctx.font = '12px "PingFang SC",sans-serif';
    ctx.fillText((champ.work_count || 0) + ' 部' + (champ.fans ? ' · ' + fmt(champ.fans) + ' 粉' : ''), cx, cy + 30);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#9aa3ad';
    ctx.font = '14px "Noto Serif SC",serif';
    ctx.fillText(diag.text, W / 2, H - 22);

    if (!avatarCache._started) {
      avatarCache._started = true;
      ensureAvatars(function () { drawBracket(c, champ, diag); });
    }
  }

  function drawPill(ctx, x, y, w, h, item, win) {
    ctx.fillStyle = win ? 'rgba(235,188,194,.35)' : '#fff';
    roundRect(ctx, x, y, w, h, h / 2);
    ctx.fill();
    ctx.strokeStyle = win ? '#ebbcc2' : '#d9cfc0';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    var t = (item && item.name) || '—';
    var img = item && item.id ? avatarCache[item.id] : null;
    var cy = y + h / 2;
    if (img) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(x + 13, cy, 8, 0, Math.PI * 2);
      ctx.clip();
      var s = Math.max(16 / img.width, 16 / img.height);
      ctx.drawImage(img, x + 13 - 8, cy - 8, img.width * s, img.height * s);
      ctx.restore();
    } else {
      ctx.fillStyle = 'rgba(184,208,229,.4)';
      ctx.beginPath();
      ctx.arc(x + 13, cy, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#6c7686';
      ctx.font = '10px "Noto Serif SC",serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText((t || '?').slice(0, 1), x + 13, cy);
      ctx.textBaseline = 'alphabetic';
    }
    ctx.fillStyle = win ? '#c98b9c' : '#3f4650';
    ctx.textAlign = 'left';
    ctx.font = '12px "Noto Serif SC",serif';
    if (ctx.measureText) {
      while (ctx.measureText(t).width > w - 34 && t.length > 1) t = t.slice(0, -1);
    }
    ctx.fillText(t, x + 26, y + 15);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function saveRx() {
    var c = document.getElementById('rx-canvas');
    if (!c) return;
    var url;
    try {
      url = c.toDataURL('image/png');
    } catch (e) {
      toast('封面为外部图片，浏览器禁止保存该画布');
      return;
    }
    var a = document.createElement('a');
    a.download = '原耽文字处方笺.png';
    a.href = url;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast('处方笺已保存');
  }

  // ---------- 路由 ----------
  function route() {
    var h = location.hash || '#/';
    if (h === '#/works') { resetGame('works'); render(); return; }
    if (h === '#/authors') { resetGame('authors'); render(); return; }
    if (h === '#/xp') { resetGame('xp'); render(); return; }
    resetGame(null);
    render();
  }

  window.addEventListener('hashchange', route);
  route();
  ensureCn();
})();
