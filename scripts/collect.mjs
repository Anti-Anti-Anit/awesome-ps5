#!/usr/bin/env node
// 采集 GitHub 上与 PS5 相关、star 数超过 MIN_STARS 的项目，自动分类后合并进 data/projects.json。
// 用法：node scripts/collect.mjs [--dry-run] [--lists-only]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = join(root, 'data');
const catalogPath = join(dataDir, 'projects.json');
const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
const dryRun = process.argv.includes('--dry-run');
// --lists-only：只跑策展列表渠道，调试第四条矿脉时用，省掉前面十几分钟的关键词与作者扫描
const listsOnly = process.argv.includes('--lists-only');

const MIN_STARS = 30;

// 门槛只有一个来源。QUERIES 里 65 条检索串各自写死了 stars:>50，只改常量不改它们，
// 搜索渠道会悄悄比 README 公布的门槛更窄，所以统一按 MIN_STARS 重写数字。
const withFloor = (q) => q.replace(/stars:>\d+/, `stars:>${MIN_STARS}`);
const token = process.env.GITHUB_TOKEN || execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'awesome-ps5' };

const QUERIES = [
  'ps5 stars:>50',
  '"playstation 5" stars:>50',
  'playstation5 stars:>50',
  'topic:ps5 stars:>50',
  'topic:playstation-5 stars:>50',
  'topic:ps5-homebrew stars:>50',
  // 细粒度话题标签是作者自己打的，能捞到描述里不写 PS5 的载荷与工具仓库
  'topic:ps5-payload stars:>50',
  'topic:ps5-emulator stars:>50',
  'topic:ps5-tools stars:>50',
  'topic:etahen stars:>50',
  'topic:shadowmountplus stars:>50',
  'topic:dualsense stars:>50',
  'topic:playstation-homebrew stars:>50',
  'topic:ps5-jailbreak stars:>50',
  'prospero stars:>50',
  'prospero payload stars:>50',
  'orbis ps5 stars:>50',
  'ps4 ps5 stars:>50',
  'ps4 ps5 exploit stars:>50',
  'ps5 homebrew stars:>50',
  'ps5 jailbreak stars:>50',
  'ps5 exploit stars:>50',
  'ps5 payload stars:>50',
  'ps5 hen stars:>50',
  'ps5 elf loader stars:>50',
  'ps5 webkit stars:>50',
  'dbj stars:>50',
  'y2jb stars:>50',
  'hyperluck stars:>50',
  'mauveglue stars:>50',
  'ps5 pkg stars:>50',
  'fpkg stars:>50',
  'ps5 installer stars:>50',
  'ps5 dump stars:>50',
  'ps5 save editor stars:>50',
  'ps5 cheat stars:>50',
  'ps5 patch stars:>50',
  'ps5 emulator stars:>50',
  'ps5 translation layer stars:>50',
  'kyty stars:>50',
  'ps5 linux stars:>50',
  'ps5 freebsd stars:>50',
  'ps5 sdk stars:>50',
  'ps5 devkit stars:>50',
  'ps5 uart stars:>50',
  'ps5 repair stars:>50',
  'ps5 ftp stars:>50',
  'ps5 file manager stars:>50',
  'ps5 store stars:>50',
  'ps5 firmware stars:>50',
  'ps5 updater stars:>50',
  'ps5 trophy stars:>50',
  'psn api stars:>50',
  'ps5 discord stars:>50',
  'dualsense stars:>50',
  'dualsense windows stars:>50',
  'adaptive trigger stars:>50',
  'haptic feedback ps5 stars:>50',
  'ps5 remote play stars:>50',
  'chiaki stars:>50',
  'moonlight ps5 stars:>50',
  'ps5 capture stars:>50',
  'ps5 camera stars:>50',
  'psvr2 stars:>50',
  'ps vr 2 stars:>50',
  'ps5 guide stars:>50',
  'ps5 homebrew catalog stars:>50',
  'playstation 5 emulator stars:>50',
  'ps5 reverse engineering stars:>50'
];

// 只在 README 里顺带提到 PS5 的通用工具、导购与 SEO / 恶意软件垃圾仓库
const NOISE = [
  /vpn|proxy|翻墙|fanqiang|socks|shadowsocks/i,
  /shopping|amazon|walmart|best ?buy|ebay|scalping (bot|list)|price alert/i,
  /cryptocurrenc|crypto ?(mining|farm|market)|blockchain|\bweb3\b|bitcoin|macroeconomics|homework|course material|openwrt|\.config|dotfiles/i,
  /tokeniz|morphological|natural language|word embedding|elasticsearch/i,
  /terraform|\bphp\b|\bbrew (install|cask|tap|formula)\b|version manager|node\.?js version|switch versions/i,
  /hexo theme|wordpress|chrome extension|font detection|manga translation/i,
  /cisco|cheatsheet|interview question|roadmap|crm|saas|landing page|\bportfolio\b|resume/i,
  /meta ?quest|oculus|spatial sdk|\bquest ?(?:[23]|pro)\b|\bpico ?[45]\b|apple vision/i,
  /\bmod menu\b|pokemon trainer|trainer database|\besp\b|cheat database|free download|keygen|\bcrack(ed)?\b ?(download|free|full|20\d\d)|\b20\d\d\b.*(best|top|guide)/i,
  /rom download|roms? (for|site)|游戏下载|资源下载|全网最全|download mirrors|\btorrent\b/i,
  /remote desktop|screen ?cast|virtual display|gamepad viewer/i,
  /\bnews\b|leaks?|release date|early access guide|wallpaper|statue|collector figurine/i,
  /ssl.?kill.?switch|ssl ?pinning|certificate (validation|pinning)|\bcydia\b|jailbreak.*\b(ios|iphone|ipad)\b|\bpalera1n\b/i,
  /tegra ?3\b|nexus ?7|\bouya\b|debric(k|ing) (of |a )?(nexus|tegra|android)/i,
  /source code is cloned from|clone[d]? (from|of) .{0,30}\b(upstream|original)\b|sync(ed)? every .{0,20}commit|\bre-?upload(ed)?\b/i,
  // 降到 30★ 后冒出来的两个缩写撞名：PS5 = Photoshop 5、DBJ = JDBC
  /photoshop|\bjdbc\b/i
];

// 账号名批量注册的特征：长数字串、-alt 后缀；仓库名里的年份是 SEO 垃圾的常见信号
const SPAM_NAME = /\d{5,}|-alt$|-20\d\d|\b20\d\d\b|download(er)?-?bot|premium|cracked/i;

// 名称与描述必须直接命中 PS5 本体或生态；只提「PlayStation」的多平台项目不算。
// prospero 只认完整词形与派生名：裸 prosper 会命中「IMC Prosperity」商业模拟。
// orbis 是 PS4 的代号、不是 PS5 的，同名的加密货币链和咨询工具都曾被它捞进来，故整词删除。
const PS5 =
  /\bps ?5\b|playstation ?5|\bps5[-_]|_ps5\b|\bprospero\b|prosperoeden|prospero-win|prosperostore|dualsense|dual-sense|hyperluck|mauveglue|playstation ?homebrew|libSce|shadowmount|tv4play|\bpsvr\b|ps ?vr ?2|y2jb|\bdbj\b|enhancement suite/i;

// 只有「PS5 / PlayStation 5」本体字样才算硬证据，DualSense、PSVR 这些生态词不算
const PS5_CORE = /\bps ?5\b|playstation ?5|\bps5[-_]|_ps5\b/i;

// 其他主机/平台：名称里没有 PS5、描述里又并列出现两个以上，说明是通用多平台项目。
// 一条正则只算一个平台；PS4 不算对手——本表有意收录 PS4/PS5 共用的破解工具链。
const RIVAL = [
  /\bps[123]\b|playstation [123]\b/i, /\bvita\b|psvita|ps vita|\bpsp\b/i,
  /\bswitch\b|nintendo|\bwii\b/i, /gamecube|\bgc\b/i, /\bn64\b/i, /\bnds\b|\b3ds\b|luma3ds/i,
  /\bxbox\b/i, /steamdeck|steam deck|gamepass/i, /\bsega\b/i, /\bmame\b|arcade/i,
  /\bios\b|iphone|ipad|android|palera1n/i, /\b(dreamcast|snes|genesis|turbografx|\bpce\b|atari|amiga)\b/i
];

// 只写别家主机、通篇不见 PS5 的项目（含策展列表与话题兜底进来的）
const NEIGHBOR = /\bgodmode9\b|\bcitra\b|\bciaca\b|luma3ds|nintendontdog|psp homebrew|\bdsieware\b/i;

// 已知作者与组织：按账号搜过门槛的仓库，捞关键词搜不到的 payload、工具与移植
const AUTHORS = [
  'ps5-payload-dev', 'EchoStretch', 'elripalda', 'Gezine', 'PS5Dev', 'drakmor', 'itsPLK', 'SvenGDK',
  'mihawk-99', 'ZiZc3', 'darkxex', 'soniciso1', 'zecoxao', 'kerrdec97', 'ps5-linux', 'aarvsn',
  'Swordpdf', 'holdmysocks', 'ntfargo', 'Cryptogenic', 'idlesauce', 'fail0verflow', 'cragson',
  'aydencharles', 'Nazky', 'knutwurst', 'notmaj0r', 'owendswang', 'Loopayeh', 'gasb07', 'earthonion',
  'NookieAI', 'nexgen999', 'illusionyy', 'VivaLaVent', 'chiaki-ng', 'Geocld', 'JibbSmart', 'Paliverse',
  'HamzaYslmn', 'Al-Azif', 'flatz'
];

// 别人手工维护的 PS5 策展列表：里面的仓库已经过一轮人工筛选（列表本身是证据）
const LIST_SOURCES = ['darkxex/ps5-homebrew-catalog'];

// 有的列表不把条目写在 README 里，而是一个应用一个 JSON（darkxex 用 apps/<titleid>.json）。
// README 里只剩 5 个链接，数据文件里却有 180 多个 source_repo——真正的矿脉在数据里。
const DATA_FILES = { 'darkxex/ps5-homebrew-catalog': /^apps\/[^/]+\.json$/ };

// 一份正常的策展列表 README 至少几 KB，低于这个阈值就当作没读到正文
const MIN_README = 2000;

// 中间设备有时会吞掉 Accept，回的是 /readme 的 JSON（content 是 base64）。
// 那份 JSON 里正好有两条 github.com/x/y，会被当成「列表只有 2 个链接」，整条渠道静默空转。
const readmeText = (body) => {
  if (/^\s*\{/.test(body) && /"content"\s*:/.test(body)) {
    try { return Buffer.from(JSON.parse(body).content ?? '', 'base64').toString('utf8'); } catch { return ''; }
  }
  return body;
};

// 已知作者仓库的话题兜底：描述里不写 PS5 也算。prospero / orbis 同样只认完整词形，
// 免得同名加密货币链与商业模拟的 topic 把无关项目捞进来
const TOPIC_PS5 = /playstation.?5|\bps5\b|ps5-|-ps5|playstation-homebrew|ps5-homebrew|ps5-jailbreak|\bprospero\b|dualsense/i;

// 越具体的规则越靠前，避免「PS5 emulator」被通吃的 linux / store 规则抢先命中
const RULES = [
  ['scalper', /stock|restock|buy bot|purchase bot|scalper/i],
  ['exploit', /exploit|jailbrok|jailbre?ak|\bdjb?\b|bd-?j|webkit|umtx|arb\.? ?r\/w|code exec|\bpoc\b|uaf|use-after-free|y2jb|mauveglue|hyperluck/i],
  ['hen', /payload|kernel patch|\bhen\b|hen ?core|kstuff|elf ?loader|elfldr|\bsdk\b|debugger|\bdaemon\b|\bblob\b/i],
  ['emulator', /\bemulat|translation layer|compatibility layer|port .*ps5|ps5.*\bport\b|\bkyty\b|\brecomp/i],
  ['onconsole', /pcsx2|rpcs3|dolphin|retroarch|xenia|xemu|snes9x|cemu|duckstation|ppsspp|swanstation|wine|proton/i],
  ['dualsense', /dualsense|dual-sense|adaptive trigger|haptic/i],
  ['pkg', /\bpkg\b|fpkg|\bpfs\b|\bpup\b|\bself\b|compress|lz4|ffpfsc|exfat|package builder|\bdump\b/i],
  ['patch', /patch|backport|cheat|60 ?fps|fps unlock|\bdlc\b|save editor|updater/i],
  ['linux', /\blinux\b|bazzite|distro|\bbc-?250\b|vulkan driver|freebsd/i],
  ['streaming', /chiaki|remote ?play|moonlight|\bportal\b|stream|broadcast|sunshine|rtsp/i],
  ['psn', /\bpsn\b|troph|home assistant|\bmqtt\b|homebridge|account/i],
  ['dualsense', /dualshock|controller|gamepad/i],
  ['hardware', /\bnor\b|uart|fan control|camera|devkit|testkit|repair|service tool|esp32|bluetooth bridge|\bdongle\b/i],
  ['store', /store|library|package manager|sender|upload|\bftp\b|file manager|vault|catalog|index|installer|manager/i],
  ['apps', /\bapp\b|client|iptv|kodi|vlc|llama|\bllm\b|theme|\bui\b|\bdashboard\b/i],
  ['guide', /guide|documentation|tutorial|handbook|wiki|catalog|compatibility list/i]
];

// 仓库名是最强的分类信号，先按名称匹配，再用名称+描述+话题兜底。
// 都没命中时落到 fallback 分区，而不是把过了全部证据校验的仓库丢掉——
// 证据成立、只是词表没覆盖，属于白捡的收录，进 apps 等人来挪。
const classify = (name, hay, fallback = 'apps') => {
  for (const probe of [name, hay]) {
    for (const [cat, re] of RULES) if (re.test(probe)) return cat;
  }
  return fallback;
};

// 单个作者在列表里最多占 8 条：一个移植农场就能刷出几十个仓库，会把整个分类淹掉
const MAX_PER_AUTHOR = 8;
const authorShare = new Map();
for (const p of catalog.projects) {
  const a = p.repo.split('/')[0].toLowerCase();
  authorShare.set(a, (authorShare.get(a) ?? 0) + 1);
}

const known = new Set(catalog.projects.map((p) => p.repo.toLowerCase()));
// 人工判定不收的仓库（含原因）写在这里，脚本永远不会再把它们捡回来
const blockedPath = join(dataDir, 'blocked.json');
const blocked = existsSync(blockedPath) ? JSON.parse(readFileSync(blockedPath, 'utf8')).blocked : [];
for (const b of blocked) known.add(b.repo.toLowerCase());
const added = [];
const skipped = new Set();
const starDropped = new Set();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Search API 限额约 30 次/分钟，403 基本都是限流而不是权限问题；
// 本机到 api.github.com 还会偶发 TLS reset，两类故障都退避重试。
async function search(url) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    let res;
    try {
      res = await fetch(url, { headers });
    } catch {
      await sleep(5000 * attempt);
      continue;
    }
    if (res.ok) return res.json();
    if (res.status !== 403 && res.status !== 429) return null;
    await sleep(15000 * attempt);
  }
  return null;
}

// curated：来自别人维护的策展列表，已经过人工筛选，可以放宽 fork 与「描述必须写 PS5」两条
const consider = (item, { attested = false, curated = false, fallback = 'apps' } = {}) => {
  const name = item.full_name;
  if (known.has(name.toLowerCase()) || skipped.has(name)) return;
  // 单独计数：策展渠道一次掏进来几百条链接，绝大多数死在门槛上，不记就看不出差距来自哪里
  if (item.stargazers_count <= MIN_STARS) {
    starDropped.add(name);
    return;
  }
  const title = `${name} ${item.description ?? ''}`;
  const topics = (item.topics ?? []).join(' ');
  const hay = `${title} ${topics}`;
  const keep = (why) => {
    skipped.add(name);
    if (process.env.COLLECT_DEBUG) console.log(`  – ${name} → ${why}`);
  };
  const rivals = RIVAL.filter((re) => re.test(hay)).length;
  const noise = NOISE.find((re) => re.test(hay));
  const movedFork = item.fork || /^fork of\b/i.test(item.description ?? '');
  // 已知作者的仓库常常不写「PS5」，靠话题兜底；陌生账号仍要求名称或描述直白命中
  if (item.archived) keep('已归档');
  // 成立不满 30 天的仓库来不及判断真假：刷星号、AI 生成的假项目、来路不明的移植都长这样
  else if (item.created_at && Date.now() - Date.parse(item.created_at) < 30 * 86400000) keep('仓库成立不满 30 天');
  else if (movedFork && !(curated && PS5.test(title) && item.stargazers_count >= 100)) keep('fork 或搬运');
  else if (!item.description && !PS5.test(name) && !TOPIC_PS5.test(topics)) keep('既没描述也没 PS5 话题');
  else if (SPAM_NAME.test(name)) keep('疑似垃圾仓库');
  else if (noise) keep(`噪音 ${noise.source.slice(0, 44)}`);
  else if (NEIGHBOR.test(title) && !PS5_CORE.test(title)) keep('主体是别家平台而非 PS5');
  else if (!PS5.test(title) && !curated && !(attested && TOPIC_PS5.test(topics))) keep('名称与描述未提及 PS5');
  else if (rivals >= 2 && !PS5.test(name)) keep('并列多平台，PS5 只是其一');
  else {
    const cat = classify(name, hay, fallback);
    const author = name.split('/')[0].toLowerCase();
    if ((authorShare.get(author) ?? 0) >= MAX_PER_AUTHOR) keep(`作者已占满 ${MAX_PER_AUTHOR} 条`);
    else {
      known.add(name.toLowerCase());
      authorShare.set(author, (authorShare.get(author) ?? 0) + 1);
      // 靠仓库名过闸的条目可能根本没有 description；写成 null 会让摘要与 README 生成一起炸掉
      added.push({ repo: name, cat, zh: item.description ?? '', en: item.description ?? '', auto: true });
    }
  }
};

for (const raw of listsOnly ? [] : QUERIES) {
  const q = withFloor(raw);
  await sleep(2200);
  for (let page = 1; page <= 3; page++) {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&per_page=100&page=${page}&sort=stars&order=desc`;
    const json = await search(url);
    if (!json) {
      console.error(`⚠️  搜索失败：${q} p${page}`);
      break;
    }
    const items = json.items ?? [];
    // topic: 检索的结果本身就是 PS5 话题，可以让话题来作证
    for (const item of items) consider(item, { attested: q.startsWith('topic:') });
    if (items.length < 100) break;
    await sleep(2200);
  }
}

// 关键词搜不到的角落（payload、存档工具、逆向笔记）靠扫已知作者的仓库补齐
for (const author of listsOnly ? [] : AUTHORS) {
  await sleep(2200);
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(withFloor(`user:${author} stars:>50`))}&per_page=100&sort=stars&order=desc`;
  const json = await search(url);
  if (!json) {
    console.error(`⚠️  列举失败：${author}`);
    continue;
  }
  for (const item of json.items ?? []) consider(item, { attested: true });
}

// 策展列表：README 链接与数据文件里的 source_repo 合在一起，再逐个补元数据，走同一套过滤
const getJson = async (url) => {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url, { headers });
      if (res.ok) return await res.json();
      if (res.status !== 403 && res.status !== 429) return null;
    } catch { /* TLS 抖动，退避后重来 */ }
    await sleep(8000 * attempt);
  }
  return null;
};

for (const src of LIST_SOURCES) {
  await sleep(2200);
  const links = new Set();
  const addPair = (owner, name) => {
    if (/^(github|apps|orgs|topics|features|collections|login|settings|discussions|sponsors|user-attachments)$/i.test(owner)) return;
    if (/\.(md|png|jpe?g|svg|yml|yaml|json|gif|txt)$/i.test(name)) return;
    links.add(`${owner}/${name}`);
  };
  const scan = (text) => {
    const before = links.size;
    for (const m of String(text).matchAll(/github\.com\/([\w.-]+)\/([\w.-]+)/g)) addPair(m[1], m[2]);
    return links.size - before;
  };

  let raw = '';
  let seen = 0;
  for (let attempt = 1; attempt <= 4 && raw.length < MIN_README; attempt++) {
    try {
      const res = await fetch(`https://api.github.com/repos/${src}/readme`, { ...headers, Accept: 'application/vnd.github.raw' });
      if (res.ok) {
        const text = readmeText(await res.text());
        if (text.length >= MIN_README) raw = text;
        else seen = text.length;
      } else if (res.status !== 403 && res.status !== 429) break;
    } catch { /* TLS 抖动，退避后重来 */ }
    if (raw.length < MIN_README) await sleep(8000 * attempt);
  }
  if (!raw) console.error(`⚠️  列表正文读取失败：${src}（最后一次只有 ${seen} 字节）`);
  const fromReadme = scan(raw);

  let fromData = 0;
  let files = [];
  if (DATA_FILES[src]) {
    const tree = await getJson(`https://api.github.com/repos/${src}/git/trees/HEAD?recursive=1`);
    files = (tree?.tree ?? []).filter((t) => t.type === 'blob' && DATA_FILES[src].test(t.path));
    for (const f of files) {
      await sleep(400);
      const path = f.path.split('/').map(encodeURIComponent).join('/');
      const body = await getJson(`https://api.github.com/repos/${src}/contents/${path}`);
      if (body) fromData += scan(readmeText(JSON.stringify(body)));
    }
  }

  let hit = 0;
  for (const full of links) {
    if (known.has(full.toLowerCase()) || skipped.has(full)) continue;
    hit++;
    await sleep(900);
    const item = await getJson(`https://api.github.com/repos/${full}`);
    if (item?.full_name) consider(item, { curated: true });
  }
  console.log(`列表 ${src}：README ${fromReadme} 条 + ${files.length} 个数据文件贡献 ${fromData} 条，共 ${links.size} 个仓库，其中 ${hit} 个是新的`);
}

if (skipped.size) console.log(`跳过 ${skipped.size} 个候选（设 COLLECT_DEBUG=1 查看原因）`);
if (starDropped.size) console.log(`另有 ${starDropped.size} 个候选未过 star 门槛（> ${MIN_STARS}）`);

if (!added.length) {
  console.log('✅ 没有新项目');
  process.exit(0);
}

const byCat = {};
for (const a of added) byCat[a.cat] = (byCat[a.cat] ?? 0) + 1;
console.log(`发现 ${added.length} 个新项目：`);
for (const [cat, n] of Object.entries(byCat)) console.log(`  ${cat}: ${n}`);
for (const a of added) console.log(`  + [${a.cat}] ${a.repo} (${(a.zh || '（无描述）').slice(0, 60)})`);

if (dryRun) {
  console.log('（dry-run，未写入 data/projects.json）');
  process.exit(0);
}

catalog.projects.push(...added);
const dump = (obj) =>
  `{\n "categories": [\n${obj.categories.map((c) => '  ' + JSON.stringify(c)).join(',\n')}\n ],\n "projects": [\n${obj.projects
    .map((p) => '  ' + JSON.stringify(p))
    .join(',\n')}\n ]\n}\n`;
writeFileSync(catalogPath, dump(catalog));
console.log(`✅ 已写入 data/projects.json（共 ${catalog.projects.length} 个项目），记得运行 node scripts/update.mjs`);
