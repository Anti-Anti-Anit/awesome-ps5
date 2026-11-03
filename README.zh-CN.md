# Awesome PS5 [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

[English](README.md) · **简体中文**

![Projects](https://img.shields.io/badge/projects-328-brightgreen)
![Stars](https://img.shields.io/badge/stars-146238-yellow)
![Updated](https://img.shields.io/badge/updated-2026-11-03-blue)

> 收录 GitHub 上所有 **star 数 > 30** 的 PlayStation 5 相关项目，覆盖越狱、homebrew、模拟器、游戏包工具、Linux、串流与手柄生态。

- 共 **328** 个项目，合计 **146,238** star
- 数据同步于 2026-11-03，其中 13 个仓库已归档（🪦），80 条由脚本自动收录（🆕）
- 表格按 star 数排序；GitHub Actions 每 24 小时自动采集新仓库、分类并刷新 star 数

## 目录

- [🎮 PS5 模拟器与转译层](#-ps5-模拟器与转译层)
- [🕹️ PS5 上的模拟器与移植游戏](#-ps5-上的模拟器与移植游戏)
- [🔓 越狱与漏洞利用](#-越狱与漏洞利用)
- [🧩 HEN、载荷与运行时](#-hen载荷与运行时)
- [📦 游戏包 / fPKG / 压缩](#-游戏包--fpkg--压缩)
- [🗂️ 应用商店、包管理与文件传输](#-应用商店包管理与文件传输)
- [🧪 游戏补丁、60FPS 与金手指](#-游戏补丁60fps-与金手指)
- [🐧 Linux 与系统](#-linux-与系统)
- [📡 串流与 Remote Play](#-串流与-remote-play)
- [🏆 PSN、账号与智能家居](#-psn账号与智能家居)
- [🔧 硬件、维修与外设](#-硬件维修与外设)
- [🎛️ DualSense 手柄](#-dualsense-手柄)
- [📺 PS5 原生应用与界面](#-ps5-原生应用与界面)
- [🛒 抢购与库存告警（历史）](#-抢购与库存告警历史)
- [📚 教程与兼容表](#-教程与兼容表)

### 🎮 PS5 模拟器与转译层

在 PC 上运行 PS5 游戏，或把 PS5 可执行文件移植到其他平台。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [boykopovar/AnyPS5](https://github.com/boykopovar/AnyPS5) | 50,828 | 自动把 PS5 可执行文件移植到 Linux / Windows |
| [KytyPS5/KytyPS5](https://github.com/KytyPS5/KytyPS5) | 10,546 | PS5 转译层，支持 Windows / Linux / macOS |
| [sharpemu/sharpemu](https://github.com/sharpemu/sharpemu) | 6,520 | 实验性 PS5 模拟器 |
| [InoriRus/Kyty](https://github.com/InoriRus/Kyty) | 3,243 | PS4 / PS5 模拟器原版项目 |
| [Jetsku/KytyPS5](https://github.com/Jetsku/KytyPS5) | 560 | KytyPS5 分支，合并着色器与渲染修复 |
| [ymatrix1/PortPS5](https://github.com/ymatrix1/PortPS5) | 426 | 把解密后的 PS5 游戏重链接为 Windows 原生程序 |
| [Force67/prosperity](https://github.com/Force67/prosperity) | 411 | PS4 / PS5 低层模拟（LLE）研究 |
| [mpereiraesaa/prospero-win](https://github.com/mpereiraesaa/prospero-win) | 247 | PS5 homebrew 的 Windows 兼容运行时 |
| [mattias800/prosper](https://github.com/mattias800/prosper) | 216 | 用户态 PS5 → PC 兼容层 |
| [aarvsn/Ryty](https://github.com/aarvsn/Ryty) | 130 | PS4 / PS5 可执行文件移植工具（ELF / SPIR-V） |
| [iStark/PS5PCEM](https://github.com/iStark/PS5PCEM) | 79 | PS5 PC 模拟器（实验） |
| [mircowuffwuff/sharpdroid](https://github.com/mircowuffwuff/sharpdroid) | 61 | 在 Android 上运行 SharpEmu 的壳应用 |
| [claimore22/ps5rs](https://github.com/claimore22/ps5rs) 🆕 | 47 | Rust 写的 PS5 逆向与加载框架：SELF / ELF / PRX 解析、NID 求解、导入分析、交互看板，外加纯 Rust HLE 模块的加载器 + 模拟器流水线 |
| [daeken/EmpireOfSteel](https://github.com/daeken/EmpireOfSteel) 🆕 | 32 | C# 写的 PS4 / PS5 模拟器原型 |

### 🕹️ PS5 上的模拟器与移植游戏

以 homebrew 形式在越狱 PS5 上运行其他主机的游戏。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [Swordpdf/PS5SX2](https://github.com/Swordpdf/PS5SX2) | 1,620 | PCSX2 的 PS5 移植，原生运行 PS2 游戏 |
| [premohq/PS5-ECAM](https://github.com/premohq/PS5-ECAM) | 434 | 在 PS5 上跑 Wii U / 3DS / DS / Switch 游戏 |
| [mihawk-99/PS5_RetroArch](https://github.com/mihawk-99/PS5_RetroArch) | 423 | PS5 版 RetroArch，35 个核心 / 44 个平台 |
| [BrinooTk/PS5X360](https://github.com/BrinooTk/PS5X360) | 399 | 基于 Xenia Canary 的 Xbox 360 模拟器 |
| [holdmysocks/mcla-recomp](https://github.com/holdmysocks/mcla-recomp) | 228 | 《湾岸午夜俱乐部：洛杉矶》静态重编译，PC + PS5 |
| [elripalda/Porpoise-Dolphin-Emulator-for-PS5](https://github.com/elripalda/Porpoise-Dolphin-Emulator-for-PS5) | 220 | Dolphin 移植，在 PS5 上玩 GameCube / Wii |
| [ZiZc3/XPSemu](https://github.com/ZiZc3/XPSemu) | 204 | Xemu 移植，初代 Xbox 模拟器 |
| [Swordpdf/ProsperoEden](https://github.com/Swordpdf/ProsperoEden) 🆕 | 162 | Eden（Switch 模拟器）的非官方 PS5 主机端移植，画面、音频、手柄与存档已跑通的早期 Alpha |
| [kamb205/KB-RPCS3](https://github.com/kamb205/KB-RPCS3) | 101 | RPCS3 的非官方 PS5 移植 |
| [SynoPiia/PSXS5](https://github.com/SynoPiia/PSXS5) | 98 | PS1 模拟器，基于 PCSX-ReARMed |
| [darkxex/SwanStationPS5](https://github.com/darkxex/SwanStationPS5) | 94 | PS1 模拟器，基于 SwanStation |
| [lavavex/rpcs3-PS5](https://github.com/lavavex/rpcs3-PS5) | 85 | 把 RPCS3 编译成 PS5 原生应用（实验） |
| [elripalda/gta4-ps5](https://github.com/elripalda/gta4-ps5) | 80 | GTA IV 三部曲在越狱 PS5 上原生运行 |
| [felipeAguiarCode/PS5EmuShell](https://github.com/felipeAguiarCode/PS5EmuShell) | 76 | PS5 上的模拟器 / 重编译游戏启动器 |
| [aarvsn/PS5Droid](https://github.com/aarvsn/PS5Droid) | 71 | 在 PS5 上运行 Android 游戏 |
| [MisterTemaki/snes9xPS5](https://github.com/MisterTemaki/snes9xPS5) | 65 | Snes9x 的 PS5 移植 |
| [Phi1ow/mkwii-ps5](https://github.com/Phi1ow/mkwii-ps5) | 61 | 《马里奥赛车 Wii》静态重编译 |
| [egycnq/EmuC0re](https://github.com/egycnq/EmuC0re) | 54 | 借助 LuaC0re JIT 在 PS5 上跑 x86_64 模拟器 |

### 🔓 越狱与漏洞利用

WebKit / 内核 / 虚拟机管理程序漏洞，以及漏洞托管服务。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [ntfargo/Relapse-Exploit](https://github.com/ntfargo/Relapse-Exploit) | 2,644 | PS5 7.00 – 13.60 的完整漏洞利用链 |
| [Gezine/Y2JB](https://github.com/Gezine/Y2JB) | 1,655 | 利用 PS5 YouTube 应用实现用户态代码执行 |
| [Al-Azif/ps4-exploit-host](https://github.com/Al-Azif/ps4-exploit-host) | 1,220 | 一键漏洞托管服务（PS4 / PS5） |
| [Cryptogenic/PS5-IPV6-Kernel-Exploit](https://github.com/Cryptogenic/PS5-IPV6-Kernel-Exploit) | 932 | WebKit 内核漏洞，可任意读写 |
| [PS5Dev/Byepervisor-Reborn](https://github.com/PS5Dev/Byepervisor-Reborn) | 531 | PS5 虚拟机管理程序漏洞利用（复活版） |
| [drakmor/nanoDNS](https://github.com/drakmor/nanoDNS) | 518 | PS4 / PS5 的 DNS 代理服务器 |
| [n0llptr/remote_lua_loader](https://github.com/n0llptr/remote_lua_loader) | 458 | 远程 Lua 载荷加载器 |
| [ZigZagBoi1/PS5-14.10-Research](https://github.com/ZigZagBoi1/PS5-14.10-Research) | 429 | 14.10 固件的开放研究：Lua 用户态实验 |
| [Gezine/BD-JB5](https://github.com/Gezine/BD-JB5) | 427 | PS5 蓝光 BD-JB 漏洞 |
| [PS5Dev/Byepervisor](https://github.com/PS5Dev/Byepervisor) | 391 | 1.xx – 2.xx 固件的 HV 漏洞 |
| [pastawithpesto/PS5-14.10-Jailbreak-Research](https://github.com/pastawithpesto/PS5-14.10-Jailbreak-Research) | 357 | 14.10 固件 WebKit 越狱研究 |
| [Gezine/Luac0re](https://github.com/Gezine/Luac0re) | 335 | mast1c0re 变体，用 Lua 简化漏洞开发 |
| [ntfargo/CSSFontFace-Exploit](https://github.com/ntfargo/CSSFontFace-Exploit) | 327 | WebKit CSSFontFace UAF（PS4 / PS5） |
| [Viktorious-x/ps5-bdjb-modified-ISOs](https://github.com/Viktorious-x/ps5-bdjb-modified-ISOs) | 292 | 用于 BD-JB 漏洞的修改版 ISO |
| [PS5Dev/PS5-UMTX-Jailbreak](https://github.com/PS5Dev/PS5-UMTX-Jailbreak) | 282 | 基于 WebKit 的内核漏洞与越狱 |
| [matem6/P2JB-Y2JB-Porting](https://github.com/matem6/P2JB-Y2JB-Porting) | 274 | Y2JB 越狱移植（kqueueex cr_ref 溢出） |
| [McCaulay/mast1c0re](https://github.com/McCaulay/mast1c0re) | 261 | 通过游戏存档在 PS4 / PS5 上执行载荷 |
| [NetflixNHack/Netflix-N-Hack](https://github.com/NetflixNHack/Netflix-N-Hack) 🆕 | 251 | MITM 劫持 Netflix PS5 应用向 localhost 取 JS 的行为，把自定义脚本注入报错页面（4.03–12.xx） |
| [ChendoChap/PS5-Webkit-Execution](https://github.com/ChendoChap/PS5-Webkit-Execution) | 247 | PS5 4.03 的 ROP 用户态执行 |
| [TheWizWikii/TheWizWikii.github.io](https://github.com/TheWizWikii/TheWizWikii.github.io) | 170 | PS3 / PS4 / PS5 浏览器漏洞托管站 |
| [idlesauce/umtx2](https://github.com/idlesauce/umtx2) | 164 | 基于 WebKit 的内核漏洞与越狱 |
| [hammer-83/ps5-jar-loader](https://github.com/hammer-83/ps5-jar-loader) | 159 | 通过 BD-J 漏洞远程加载 JAR |
| [jordyidk/slopkit](https://github.com/jordyidk/slopkit) | 145 | 9.00 – 12.00 的一键网页越狱 |
| [zecoxao/zecoxao.github.io](https://github.com/zecoxao/zecoxao.github.io) | 118 | PS 场景网站托管 |
| [Helloyunho/yarpe](https://github.com/Helloyunho/yarpe) 🪦 | 117 | Ren'Py 游戏存档漏洞利用 |
| [soniciso1/relapse](https://github.com/soniciso1/relapse) | 114 | Relapse 漏洞利用的相关工具 |
| [Gezine/ArtemisLuaLoader](https://github.com/Gezine/ArtemisLuaLoader) 🪦 | 100 | 从存档运行任意 Lua 脚本 |
| [fail0verflow/prosperous](https://github.com/fail0verflow/prosperous) | 99 | PS5 漏洞研究工具 |
| [frwololo/PS4_PS5-ESP8266-Server](https://github.com/frwololo/PS4_PS5-ESP8266-Server) | 95 | ESP8266 / ESP32 漏洞托管 + DNS 劫持 |
| [fail0verflow/ps5-umtxdbg](https://github.com/fail0verflow/ps5-umtxdbg) | 84 | UMTX 漏洞调试器 |
| [soniciso1/ps5-hv-writeups](https://github.com/soniciso1/ps5-hv-writeups) | 82 | PS5 hypervisor 研究笔记 |
| [cragson/a53-code-exec](https://github.com/cragson/a53-code-exec) | 73 | ≤ 11.60 固件在 a53 上的代码执行 PoC |
| [jaigaresc/Poops-PS5-Java](https://github.com/jaigaresc/Poops-PS5-Java) | 71 | poops_ps5 UAF 漏洞的 Java / BD-J 实现 |
| [edisnord/relapse-y2jb](https://github.com/edisnord/relapse-y2jb) | 63 | Relapse 移植到 Y2JB |
| [BringusStudios/luckma-ps5](https://github.com/BringusStudios/luckma-ps5) 🆕 | 47 | 用 Luckfox SBC 做载体的 PS5 自动越狱与 Linux 加载器 |
| [Al-Azif/chukei-dns](https://github.com/Al-Azif/chukei-dns) 🆕 | 45 | 轻量 DNS 中继，支持 DoH 与中间人改写，用来把主机指向自建漏洞页 |
| [MeisterLone/no_ctrl](https://github.com/MeisterLone/no_ctrl) 🆕 | 38 | fsc2h_ctrl 系统调用里的 PS5 内核漏洞 PoC（≤ 10.40 固件） |
| [zecoxao/FTPS5](https://github.com/zecoxao/FTPS5) 🆕 | 33 | 跑在 4.03 / 4.50 / 4.51 WebKit 漏洞上的 PS5 FTP 服务 |
| [idlesauce/PS5-Exploit-Host-Self-Host-Tool](https://github.com/idlesauce/PS5-Exploit-Host-Self-Host-Tool) 🆕 | 32 | 自建 PS5 漏洞托管页面的一体化工具 |
| [psxdev/bd-jb](https://github.com/psxdev/bd-jb) 🆕 | 31 | 面向 prospero 的 BD-J 越狱 |

### 🧩 HEN、载荷与运行时

载荷加载器、内核补丁、SDK 与调试器。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [itsPLK/ps5-webkit-autoloader](https://github.com/itsPLK/ps5-webkit-autoloader) | 1,344 | 越狱后自动注入载荷的加载器 |
| [EchoStretch/kstuff-lite](https://github.com/EchoStretch/kstuff-lite) | 882 | kstuff 内核补丁轻量版 |
| [etaHEN/etaHEN](https://github.com/etaHEN/etaHEN) | 830 | 一体化 HEN 载荷 |
| [itsPLK/ps5-payload-manager](https://github.com/itsPLK/ps5-payload-manager) | 706 | Web 面板管理、导入与自动更新载荷 |
| [aydencharles/onionHEN](https://github.com/aydencharles/onionHEN) | 492 | HEN 激活器 |
| [ps5-payload-dev/sdk](https://github.com/ps5-payload-dev/sdk) | 274 | 基于动态链接的 PS5 载荷 SDK |
| [Michele-M-Media/HYPERHEN](https://github.com/Michele-M-Media/HYPERHEN) | 249 | HEN 实现 |
| [ps5-payload-dev/websrv](https://github.com/ps5-payload-dev/websrv) | 225 | 8080 端口的 Web 服务器载荷 |
| [PS5Dev/PS5SDK](https://github.com/PS5Dev/PS5SDK) | 221 | 构建与越狱加载器兼容的载荷 SDK |
| [ps5-payload-dev/ftpsrv](https://github.com/ps5-payload-dev/ftpsrv) | 205 | FTP 服务器载荷（PS4 / PS5） |
| [itsPLK/ps5-payloads-mirror](https://github.com/itsPLK/ps5-payloads-mirror) | 192 | 常用载荷镜像 |
| [flatz/ida_ps5_elf_plugin](https://github.com/flatz/ida_ps5_elf_plugin) | 156 | IDA 的 PS5 ELF 加载插件 |
| [ps5-payload-dev/elfldr](https://github.com/ps5-payload-dev/elfldr) | 154 | 9021 端口接收 ELF 载荷 |
| [Pharaoh2k/ps5debug-NG](https://github.com/Pharaoh2k/ps5debug-NG) | 126 | ps5debug 调试器载荷（TCP 协议） |
| [xvvulcanvx/PS5-TabShifter](https://github.com/xvvulcanvx/PS5-TabShifter) 🆕 | 107 | 主机端载荷：在“游戏 / 媒体”标签间移动应用，隐藏离线 PSN 冗余（5.00 – 13.60） |
| [cragson/ps5-hen](https://github.com/cragson/ps5-hen) | 104 | 支持 1.00 – 4.51 的 HEN |
| [aydencharles/kylin-core-release](https://github.com/aydencharles/kylin-core-release) | 92 | kylin 内核补丁发行版 |
| [ArkSama/PS5-Lapy-JB-Daemon](https://github.com/ArkSama/PS5-Lapy-JB-Daemon) | 92 | 独立越狱守护进程，兼容 etaHEN API |
| [ps5-payload-dev/offact](https://github.com/ps5-payload-dev/offact) | 89 | 离线账号激活 |
| [GronedWaffel/etahen-11.00-13.60](https://github.com/GronedWaffel/etahen-11.00-13.60) | 88 | etaHEN 2.5B 的统一移植（11.00 – 13.60） |
| [lvndry/ps5-firmware-pin](https://github.com/lvndry/ps5-firmware-pin) | 78 | 锁定固件版本，阻止强制升级 |
| [buzzer-re/PS5_kldload](https://github.com/buzzer-re/PS5_kldload) | 73 | 仿 FreeBSD kldload 的内核模块加载器 |
| [ps5-payload-dev/fetchpkg](https://github.com/ps5-payload-dev/fetchpkg) | 70 | 按 manifest 抓取游戏更新包 |
| [Nazky/Y2JB-WebUI](https://github.com/Nazky/Y2JB-WebUI) 🆕 | 64 | 主机上跑的本地管理网页：上传与投放载荷、跟 GitHub Releases 自动更新、DNS 黑洞挡系统更新、浏览器里直接管文件，还能设置自动越狱 |
| [drakmor/pgo_stub](https://github.com/drakmor/pgo_stub) 🆕 | 60 | 替换 PS5 PlayGo 运行时库的轻量模块 |
| [owendswang/ps5-syslang](https://github.com/owendswang/ps5-syslang) 🆕 | 59 | 切换 ShellUI 系统语言的小型载荷，基于 ps5-payload-dev/sdk 与自带改动过的 elfldr |
| [Epinorr/y2jb-update-blocker](https://github.com/Epinorr/y2jb-update-blocker) 🆕 | 54 | 改写 YouTube 应用元数据、阻止主机自动升级它的载荷，用来保住 Y2JB 的入口 |
| [EchoStretch/kstuff-toggle](https://github.com/EchoStretch/kstuff-toggle) | 53 | kstuff 内核补丁开关 |
| [cryonumb/elfloader](https://github.com/cryonumb/elfloader) | 51 | 配合 ps5-jar-loader 的 ELF 加载器 |
| [tcatarina/y2jb-updater](https://github.com/tcatarina/y2jb-updater) 🆕 | 50 | Y2JB 作者的配套载荷：在主机上一键把 Y2JB 文件更新到最新版 |
| [ps5-payload-dev/linkdev](https://github.com/ps5-payload-dev/linkdev) 🆕 | 47 | 让越狱主机在无法访问 PSN 时仍能和外设互联的载荷 |
| [itsPLK/ps5-unified-autoloader](https://github.com/itsPLK/ps5-unified-autoloader) 🆕 | 45 | 独立 ELF 载荷：依次清理入口应用与 BD 光驱进程后批量投放载荷，供越狱链路集成而非终端使用 |
| [illusionyy/ps5-fw-spoof](https://github.com/illusionyy/ps5-fw-spoof) 🆕 | 44 | 不写死偏移地把内核数据里的 PS4 SDK 与 PS5 更新版本改成 99.99，绕过版本校验 |
| [buzzer-re/NineS](https://github.com/buzzer-re/NineS) 🆕 | 42 | PlayStation 5 的 ELF 注入器（FreeBSD 侧） |
| [seregonwar/MemDBG](https://github.com/seregonwar/MemDBG) 🆕 | 42 | 面向 PS4 / PS5 homebrew 研究的高性能内存调试与查看套件 |
| [ps5-payload-dev/bdj-ipv6-hen](https://github.com/ps5-payload-dev/bdj-ipv6-hen) 🆕 | 41 | 3.00–4.51 固件可用的 BD-J homebrew 启用器 |
| [Epinorr/ps5-account-activator](https://github.com/Epinorr/ps5-account-activator) 🆕 | 38 | 把离线账号激活与 NP 假登录合成一个 ELF 载荷，一次执行搞定 |
| [kerrdec97/ps5-date-time-sync](https://github.com/kerrdec97/ps5-date-time-sync) 🆕 | 33 | 独立载荷：用公网 NTP 自动把系统日期时间调回来，免得时钟漂移卡住证书校验 |
| [robin2kk/Goldengames-PS5-Autoloader](https://github.com/robin2kk/Goldengames-PS5-Autoloader) 🆕 | 31 | 在 itsPLK WebKit 自动加载器 0.4.0 上做成可安装的 homebrew 启动页：手动 / 自动越狱、同页状态面板、内置载荷库，保留上游署名与 GPL-3.0 |

### 📦 游戏包 / fPKG / 压缩

PKG、PFS、PUP、SELF 的解析、打包与压缩工具。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [seregonwar/PkgToolBox](https://github.com/seregonwar/PkgToolBox) | 659 | PSP / PS3 / PS4 / PS5 PKG 分析与编辑 |
| [SvenGDK/PS-Multi-Tools](https://github.com/SvenGDK/PS-Multi-Tools) | 420 | PS1 – PS5 备份管理与固件工具 |
| [ItsJokerZz/FPKGi](https://github.com/ItsJokerZz/FPKGi) 🪦 | 342 | 开源 PKGi 克隆，覆盖 PSP / Vita / PS3 / PS4 / PS5 |
| [juma-sayeh/PS5-Game-Compressor](https://github.com/juma-sayeh/PS5-Game-Compressor) | 293 | 游戏压缩、解包、校验与修复载荷 |
| [kerrdec97/ps5-exfat-builder](https://github.com/kerrdec97/ps5-exfat-builder) | 269 | exFAT 游戏包构建工具 |
| [pearlxcore/PS5PKGTool](https://github.com/pearlxcore/PS5PKGTool) | 224 | Windows 端 PS5 dump 与镜像管理 |
| [PSBrew/MkPFS](https://github.com/PSBrew/MkPFS) | 193 | 创建与管理未签名 PFS 镜像 |
| [KINGDKAK/PS5-FFPFSC-PRO](https://github.com/KINGDKAK/PS5-FFPFSC-PRO) | 163 | PS5 游戏压缩工具 |
| [thanhsondev/PSVIETHOA-FPKG-Builder](https://github.com/thanhsondev/PSVIETHOA-FPKG-Builder) | 152 | FPKG 构建工具 |
| [Nazky/Lazy_AMPR](https://github.com/Nazky/Lazy_AMPR) | 140 | 把 ampr 游戏重新压缩为 LZ4 |
| [AphelionWasTaken/PySN](https://github.com/AphelionWasTaken/PySN) | 139 | PS3 / PS4 / PS5 更新包下载器 |
| [kerrdec97/PS5-Backport-GUI](https://github.com/kerrdec97/PS5-Backport-GUI) | 126 | PS5 降级移植图形界面 |
| [zerodaysofficial/ps5-exfat-pkg-builder-v1](https://github.com/zerodaysofficial/ps5-exfat-pkg-builder-v1) | 125 | exFAT → PKG 构建工具 |
| [gameboy829/PS5-LZ4-Game-Compressor](https://github.com/gameboy829/PS5-LZ4-Game-Compressor) | 117 | LZ4 游戏压缩（测试版） |
| [SvenGDK/LibProsperoPKG](https://github.com/SvenGDK/LibProsperoPKG) 🪦 | 98 | 创建与修改 PS5 PKG / GP5 / PFS 的库 |
| [kerrdec97/exFAT-Ripper](https://github.com/kerrdec97/exFAT-Ripper) | 81 | exFAT 游戏库抓取工具 |
| [zecoxao/ps5-pup-decrypt](https://github.com/zecoxao/ps5-pup-decrypt) | 72 | 通过主机解密的 PUP 工具 |
| [Cryptogenic/PS5-SELF-Decrypter](https://github.com/Cryptogenic/PS5-SELF-Decrypter) | 72 | 便携载荷，解密 PS5 SELF 文件 |
| [knutwurst/ps5-ultrapack](https://github.com/knutwurst/ps5-ultrapack) | 64 | 构建 fPKG / .ffpfsc 容器 |
| [DNNDHH/PS5-PKGs](https://github.com/DNNDHH/PS5-PKGs) | 59 | 官方 PKG 构建工具集 |
| [zecoxao/ps5-pup-unpacker](https://github.com/zecoxao/ps5-pup-unpacker) | 55 | PUP 解包工具 |
| [SvenGDK/PS-Classics-fPKG-Builder](https://github.com/SvenGDK/PS-Classics-fPKG-Builder) 🪦 | 52 | 把 PS1 / PS2 / PSP 游戏打包成 fPKG |
| [idlesauce/ps5-self-pager](https://github.com/idlesauce/ps5-self-pager) 🆕 | 49 | 又一个 PS5 SELF 解密 / 重打包工具 |
| [1jtp8sobiu/ps5-pkg](https://github.com/1jtp8sobiu/ps5-pkg) 🆕 | 46 | PS5 标题 ID 与 XML 元数据表（TSV / JSON）加更新检查脚本，2021 年后停更 |
| [rajeshca911/PS5-BACKPORK-KITCHEN](https://github.com/rajeshca911/PS5-BACKPORK-KITCHEN) 🆕 | 46 | 把高固件游戏二进制降级移植到低固件的 VB.NET 工具，项目已宣布停止维护 |
| [SKFU/ps5tools](https://github.com/SKFU/ps5tools) 🆕 | 45 | PS5 文件工具箱：PKG 与 Pup 固件相关操作 |
| [bizkut/ps5-ffpfs-cli](https://github.com/bizkut/ps5-ffpfs-cli) 🆕 | 42 | 为 ShadowMountPlus 打包 .ffpfsc homebrew 镜像的跨平台 CLI / GUI：先出未压缩 pfs_image.dat 再塞进压缩容器，免掉 exFAT loopback |
| [c0w-ar/ps5-bar-tool](https://github.com/c0w-ar/ps5-bar-tool) 🆕 | 41 | 解析并导出 PS5 备份 / 恢复（BAR）文件的工具 |
| [strongt1me/PS5-Dump-Image-Converter](https://github.com/strongt1me/PS5-Dump-Image-Converter) 🆕 | 31 | PS5 dump 与镜像的转换 / 解包 / 校验，兼带构建 PS4、PS5 包并直连主机操作，Win / Linux / macOS 三平台，内置 7-Zip 与 AMPR PackTools |

### 🗂️ 应用商店、包管理与文件传输

向主机安装游戏、管理文件、下载与备份。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [saawant12/orbit-store-ps5](https://github.com/saawant12/orbit-store-ps5) | 1,320 | PS5 下载管理器，带电视端应用与手机遥控 |
| [phantomptr/ps5upload](https://github.com/phantomptr/ps5upload) | 1,022 | 向越狱 PS5 推送游戏、应用与 homebrew |
| [overdriveps5/overdrive-releases](https://github.com/overdriveps5/overdrive-releases) | 753 | Overdrive 发行版 |
| [D3ATHLY/blackbox](https://github.com/D3ATHLY/blackbox) | 706 | PS5 包安装器 |
| [darkxex/ProsperoStore](https://github.com/darkxex/ProsperoStore) | 484 | PS5 原生应用商店 |
| [pegasus-ps5/pegasus-dl](https://github.com/pegasus-ps5/pegasus-dl) | 455 | 在 PS5 上直连下载游戏包 |
| [elripalda/RecompStore](https://github.com/elripalda/RecompStore) | 330 | 重编译 homebrew 应用商店 |
| [deox1111/ps5-library](https://github.com/deox1111/ps5-library) | 306 | 越狱 PS5 游戏库：选游戏即下载安装 |
| [notmaj0r/ProsperoMgr](https://github.com/notmaj0r/ProsperoMgr) | 292 | PS5 全能管理器 |
| [owendswang/ps5-web-file-manager](https://github.com/owendswang/ps5-web-file-manager) | 285 | 带 Web UI 的文件管理器 |
| [itsPLK/ps5-pkg-manager](https://github.com/itsPLK/ps5-pkg-manager) | 241 | 简洁的包管理器 |
| [JVK3R/JobeesLair](https://github.com/JVK3R/JobeesLair) | 229 | 内容中立的 homebrew 索引与媒体框架 |
| [earthonion/garlic-savemgr](https://github.com/earthonion/garlic-savemgr) | 191 | 本地存档管理器 |
| [EchoStretch/ps5-app-dumper](https://github.com/EchoStretch/ps5-app-dumper) | 189 | 应用导出（dump）工具 |
| [Loopayeh/pkg-sender](https://github.com/Loopayeh/pkg-sender) | 189 | 局域网安装 PS4 / PS5 包 |
| [Loopayeh/pkg-viewer](https://github.com/Loopayeh/pkg-viewer) | 187 | 查看 PS3 / PS4 / PS5 包信息与封面 |
| [gasb07/ps4mount](https://github.com/gasb07/ps4mount) | 185 | U 盘中的游戏包免安装直接挂载 |
| [NookieAI/PS5-Game-Scraper](https://github.com/NookieAI/PS5-Game-Scraper) | 162 | 浏览、搜索与下载 PS5 游戏 |
| [quer3q/ps5-dump-forge](https://github.com/quer3q/ps5-dump-forge) | 153 | 跨平台的 PS5 dump 工具集 |
| [EchoStretch/dump_runner](https://github.com/EchoStretch/dump_runner) | 121 | dump 运行器 |
| [NookieAI/PS5-Vault](https://github.com/NookieAI/PS5-Vault) | 115 | 扫描、整理并通过 FTP 传输游戏备份 |
| [iharosi/ps5-wake](https://github.com/iharosi/ps5-wake) 🪦 | 112 | 发现并唤醒 PS5 |
| [nexgen999/PS5-Repository-List](https://github.com/nexgen999/PS5-Repository-List) | 109 | PS5 软件仓库列表 |
| [manos555555/PS5-Suite](https://github.com/manos555555/PS5-Suite) | 107 | 一体化管理套件：并行传输、挂载、存档 |
| [s0liton/RommPS](https://github.com/s0liton/RommPS) | 106 | RomM 服务器客户端 |
| [jamesst20/ps5-y2jb-installer](https://github.com/jamesst20/ps5-y2jb-installer) 🆕 | 101 | 桌面 / 安卓端一键工具：装 YouTube、写入 download0.dat、离线激活本地账号并阻止更新，把主机调整成 Y2JB 需要的状态 |
| [NookieAI/PS4-Vault](https://github.com/NookieAI/PS4-Vault) | 100 | 扫描、整理 PKG 游戏库并通过局域网装进越狱主机的桌面工具（GoldHEN / etaHEN，PS4 与 PS5） |
| [nexgen999/PS5-Super-PLDMGR-Auto-Updater](https://github.com/nexgen999/PS5-Super-PLDMGR-Auto-Updater) | 99 | PLDMGR 自动更新工具 |
| [EchoStretch/dump_installer](https://github.com/EchoStretch/dump_installer) | 93 | dump 安装器 |
| [NookieAI/kura](https://github.com/NookieAI/kura) | 87 | 扫描、识别、整理并传输 PS1–PS5 与 Vita 游戏库，自带一个管安装、金手指、存档与风扇的 PS5 载荷 |
| [ChillQuant/direct-stream-ps5](https://github.com/ChillQuant/direct-stream-ps5) | 81 | 并行下载流引擎与本地 Web 面板 |
| [OptiTronOffical/OptiStore](https://github.com/OptiTronOffical/OptiStore) 🆕 | 75 | PS4 / PS5 游戏包库浏览前端 |
| [ItsBlurf/BFpilot](https://github.com/ItsBlurf/BFpilot) | 67 | 浏览器文件管理器 |
| [holdmysocks/ps5-tailscale](https://github.com/holdmysocks/ps5-tailscale) | 63 | Tailscale 组网，远程访问主机 |
| [heni0xyz/PS5Save](https://github.com/heni0xyz/PS5Save) | 55 | U 盘存档备份工具 |
| [IRONB0SS/PSXhub](https://github.com/IRONB0SS/PSXhub) | 52 | 局域网传输零售 PKG |
| [MestreTM/ps5_pkg_virtual_shop](https://github.com/MestreTM/ps5_pkg_virtual_shop) 🆕 | 42 | 自建 PS5 商店并管理自己的 PKG |
| [ghost1372/PSXMaster](https://github.com/ghost1372/PSXMaster) 🆕 | 39 | WinUI 桌面应用：往 PS5 / PS4 传数据并管理游戏 |

### 🧪 游戏补丁、60FPS 与金手指

游戏补丁系统、降级移植、帧率解锁与作弊码仓库。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [illusionyy/PS-Game-Patch](https://github.com/illusionyy/PS-Game-Patch) | 413 | PS4 / PS5 游戏补丁集 |
| [TeeKay87/HEN-Cheats-Collection](https://github.com/TeeKay87/HEN-Cheats-Collection) | 295 | PS4 / PS5 作弊码合集 |
| [notmaj0r/CheatRunner](https://github.com/notmaj0r/CheatRunner) | 284 | 网页版 PS5 金手指加载器 |
| [BestPig/BackPork](https://github.com/BestPig/BackPork) | 275 | 把系统库侧加载进 PS5 游戏 |
| [knutwurst/ps5-patchdl](https://github.com/knutwurst/ps5-patchdl) | 214 | 从任意浏览器下载官方游戏更新 |
| [illusionyy/ps-patch-system](https://github.com/illusionyy/ps-patch-system) | 203 | PS4 / PS5 应用补丁系统 |
| [gasb07/NeoEnabler](https://github.com/gasb07/NeoEnabler) | 198 | 让缺少 PS4 支持的游戏也能打补丁 |
| [tsuramatsu1/apr-emu-updater](https://github.com/tsuramatsu1/apr-emu-updater) | 114 | APR Emu 的网页更新器 |
| [eladharels/ps5-60FPS](https://github.com/eladharels/ps5-60FPS) | 112 | 60FPS 解锁补丁 |
| [spfi970/PS5_etaHEN_Cheat_Repository](https://github.com/spfi970/PS5_etaHEN_Cheat_Repository) | 100 | etaHEN 作弊码仓库 |
| [drakmor/dlc_emu](https://github.com/drakmor/dlc_emu) | 82 | 通过配置暴露 DLC 条目的替代模块 |
| [Nazky/Auto-Backpork](https://github.com/Nazky/Auto-Backpork) | 80 | 自动生成 backpork 降级补丁 |
| [porhe911/Common-FPS-for-PS5](https://github.com/porhe911/Common-FPS-for-PS5) 🆕 | 34 | PS5 上跑 PS4 / PS5 游戏的通用实时帧率叠加层，独立 ELF 与 etaHEN 插件两种形态 |

### 🐧 Linux 与系统

在 PS5 上运行 Linux，以及 BC-250（PS5 APU）相关项目。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [ps5-linux/ps5-linux-loader](https://github.com/ps5-linux/ps5-linux-loader) | 515 | 利用 HV 漏洞运行自定义引导的 Linux 载荷 |
| [VivaLaVent/ps5-bazzite-deck](https://github.com/VivaLaVent/ps5-bazzite-deck) | 440 | PS5 上的 Bazzite 游戏模式镜像 |
| [akandr/bc250](https://github.com/akandr/bc250) | 426 | BC-250 上的 Ollama + Vulkan 推理配置 |
| [mihawk-99/PS5_MihawkOS](https://github.com/mihawk-99/PS5_MihawkOS) | 359 | Windows 风格的 PS5 homebrew 系统 |
| [soniciso1/ps5-linux-loader](https://github.com/soniciso1/ps5-linux-loader) | 298 | 支持 13.60 / PS5 Pro 的 Linux 引导分支 |
| [pLabs5/pLinux5-NG](https://github.com/pLabs5/pLinux5-NG) 🪦 | 196 | 面向 8.xx – 13.xx 高版本固件的 Linux |
| [mihawk-99/PS5_Vulkan](https://github.com/mihawk-99/PS5_Vulkan) | 119 | 基于 Mesa / RADV 的 PS5 原生 Vulkan 驱动 |
| [ps5-linux/ps5-linux-image](https://github.com/ps5-linux/ps5-linux-image) | 107 | Linux 镜像构建器 |
| [ps5-linux/ps5-linux-patches](https://github.com/ps5-linux/ps5-linux-patches) | 56 | 在 PS5 上运行所需的 Linux 补丁 |
| [mihawk-99/PS5_Mesa](https://github.com/mihawk-99/PS5_Mesa) 🆕 | 48 | Mesa 26.2 分叉：为 PS5 新增 winsys，从 homebrew 里跑 RADV 与 ACO 着色器编译，是 PS5_Vulkan 计划的路线 B |
| [soniciso1/ps5-linux-archive](https://github.com/soniciso1/ps5-linux-archive) 🆕 | 40 | PS5 Linux 归档：加载器、内核补丁、镜像构建器、工具、Wi-Fi 驱动与可直接启动的发行版镜像快照（2026-09-15） |
| [mpereiraesaa/ps5-vulkan](https://github.com/mpereiraesaa/ps5-vulkan) 🆕 | 32 | 为原生 PS5 homebrew 实验性实现的 Vulkan 图形与计算 API（gfx1013） |

### 📡 串流与 Remote Play

PS5 远程游玩客户端、推流与远程控制。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [chiaki-ng/chiaki-ng](https://github.com/chiaki-ng/chiaki-ng) | 2,946 | 新一代开源 PS Remote Play 客户端 |
| [leolobato/playden-ps5](https://github.com/leolobato/playden-ps5) 🆕 | 975 | 在越狱 PS5 上串流 Steam 库里的 Windows 游戏 |
| [Geocld/PeaSyo](https://github.com/Geocld/PeaSyo) | 387 | Android 开源远程游玩客户端 |
| [chiaki-ng/akira](https://github.com/chiaki-ng/akira) | 244 | Switch 上的 PS Remote Play 界面（基于 chiaki-ng） |
| [dhleong/playactor](https://github.com/dhleong/playactor) | 157 | 与 PlayStation 设备交互的工具 |
| [LedyBacer/ProsperoLight](https://github.com/LedyBacer/ProsperoLight) | 148 | Moonlight 的非官方 PS5 移植（串流） |
| [jbg77/chiaki](https://github.com/jbg77/chiaki) | 96 | Chiaki 远程游玩分支 |
| [atameric/ps5-portal-high-bitrate](https://github.com/atameric/ps5-portal-high-bitrate) | 94 | PlayStation Portal 高码率实验工具 |
| [ForWard-Technologies-LLC/Pylux](https://github.com/ForWard-Technologies-LLC/Pylux) | 88 | 跨平台 PS4 / PS5 远程游玩客户端 |
| [Axixi2233/chiaki-android](https://github.com/Axixi2233/chiaki-android) | 81 | Chiaki Android 分支 |
| [cy33hc/ps5-ezremote-client](https://github.com/cy33hc/ps5-ezremote-client) | 80 | 简化的远程游玩客户端 |
| [ywnico/vitaki-fork](https://github.com/ywnico/vitaki-fork) | 79 | Chiaki 的 PS Vita 分支 |
| [Geocld/PeaSyo4Desk](https://github.com/Geocld/PeaSyo4Desk) | 71 | PeaSyo 桌面客户端 |
| [thiagomiranda3/PlaystationMacro](https://github.com/thiagomiranda3/PlaystationMacro) | 68 | PS4 / PS5 远程游玩自动化工具 |
| [ktnrg45/pyremoteplay](https://github.com/ktnrg45/pyremoteplay) 🪦 | 56 | PlayStation Remote Play 的 Python API |
| [idlesauce/ps5-remoteplay-get-pin](https://github.com/idlesauce/ps5-remoteplay-get-pin) | 54 | 获取离线激活账号的遥控游玩配对码 |
| [urlynn/PSLinkB](https://github.com/urlynn/PSLinkB) | 52 | PS5 画面直推 B 站直播（免采集卡） |
| [IceNoproblem/PS5LiveBridge](https://github.com/IceNoproblem/PS5LiveBridge) 🆕 | 45 | PS5 直播桥：直接把画面推到 B 站，弹幕叠在游戏画面上 |
| [ko1N/mouseplay](https://github.com/ko1N/mouseplay) 🆕 | 37 | 给 Remote Play 上的 PS4 / PS5 加键鼠与宏 |

### 🏆 PSN、账号与智能家居

PSN API、奖杯数据、账号工具与 Home Assistant 集成。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [FunkeyFlo/ps5-mqtt](https://github.com/FunkeyFlo/ps5-mqtt) | 592 | 把 PS5 接入 Home Assistant |
| [achievements-app/psn-api](https://github.com/achievements-app/psn-api) | 432 | PSN 奖杯、用户与游戏数据 API（JS） |
| [Tustin/psn-php](https://github.com/Tustin/psn-php) | 374 | PSN API 的 PHP 封装 |
| [earthonion/np-fake-signin](https://github.com/earthonion/np-fake-signin) 🪦 | 147 | 在 PS4 / PS5 上伪造 PSN 登录状态 |
| [kopiro/homebridge-playstation](https://github.com/kopiro/homebridge-playstation) | 118 | Homebridge 插件：接入 PlayStation |
| [MangoScango/ps5-account-tools](https://github.com/MangoScango/ps5-account-tools) | 116 | PS5 账号处理工具 |
| [RavelloH/PSGameSpider](https://github.com/RavelloH/PSGameSpider) | 73 | 抓取 PS Store 全量游戏信息并生成站点 |
| [ArkSama/PS5-PHU-Trophy-System](https://github.com/ArkSama/PS5-PHU-Trophy-System) 🆕 | 43 | 给越狱主机的 dump 游戏安装 / 解锁奖杯，覆盖 4.03 到 12.70（含 PS5 Pro）24 个固件 |
| [iharosi/ha-ps5-remoteplay](https://github.com/iharosi/ha-ps5-remoteplay) 🆕 | 34 | Home Assistant 集成：通过局域网 Remote Play 唤醒、待机并跟踪 PS5 状态 |

### 🔧 硬件、维修与外设

NOR 读写、UART、摄像头、开发机与主机维修工具。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [TheCod3rYouTube/PS5NorModifier](https://github.com/TheCod3rYouTube/PS5NorModifier) | 1,084 | 重写 PS5 NOR 的 Windows 工具 |
| [BnuuySolutions/PSVR2Toolkit](https://github.com/BnuuySolutions/PSVR2Toolkit) 🆕 | 813 | 改造官方 PSVR2 PC 驱动与应用的第三方工具，优化头显在 PC 上的使用体验 |
| [Hackinside/PS5_camera_files](https://github.com/Hackinside/PS5_camera_files) | 166 | PS5 摄像头相关文件 |
| [GuillaumeMrNiato/PS5-Devkit-Testkit-Console-Manager](https://github.com/GuillaumeMrNiato/PS5-Devkit-Testkit-Console-Manager) | 146 | 开发机 / 测试机管理工具 |
| [amoamare/Console-Service-Tool](https://github.com/amoamare/Console-Service-Tool) | 110 | PS5 UART 读码与 NOR 工具 |
| [symbrkrs/ps5-uart](https://github.com/symbrkrs/ps5-uart) | 97 | 与 PS5 EMC / EFC 交互 |
| [andy-man/ps5-wee-tools](https://github.com/andy-man/ps5-wee-tools) | 80 | PS5 NOR 操作工具 |
| [raleighlittles/PlayStation-Camera-Firmware-Loader](https://github.com/raleighlittles/PlayStation-Camera-Firmware-Loader) | 55 | 给 PS5 摄像头刷自定义固件 |
| [drakmor/fan_target](https://github.com/drakmor/fan_target) | 52 | PS5 风扇转速控制 |
| [JX5S/DP_aux_emulator](https://github.com/JX5S/DP_aux_emulator) 🆕 | 48 | 改写 DP-AUX 通道数据的转接板，主要用来纠正 PSVR2 谎报信息导致 PC 用不了的问题 |
| [BnuuySolutions/PSVR2Toolkit.VRCFT](https://github.com/BnuuySolutions/PSVR2Toolkit.VRCFT) 🆕 | 47 | 基于 PSVR2 Toolkit 的非官方 VRCFaceTracking 模块，提供眼动追踪 |
| [jfedor2/wheel-adapter](https://github.com/jfedor2/wheel-adapter) 🆕 | 45 | 让老罗技方向盘能在 PS5 上用的转接板固件 |
| [DrYenyen/Drive-Cloning-For-PS4-PS5](https://github.com/DrYenyen/Drive-Cloning-For-PS4-PS5) 🆕 | 37 | PS4 / PS5 存储克隆的调研笔记与操作步骤 |
| [Hackinside/Playstation-camera-drivers](https://github.com/Hackinside/Playstation-camera-drivers) 🆕 | 35 | PS4 / PS5 摄像头的驱动、固件与 USB 设备树查看工具 |
| [Everlite/EverLive](https://github.com/Everlite/EverLive) 🆕 | 34 | 圆刚 GC573 采集卡的纯用户态 VFIO 驱动与游戏画面层：1440p120 / 4K60、L-PCM 音频，零 blob 零 DKMS |
| [unterschall/psvr2-linux-adapter](https://github.com/unterschall/psvr2-linux-adapter) 🆕 | 33 | 让 PSVR2 能在 Linux 上使用的适配工程 |
| [AdamChesters/psvr2passthrough](https://github.com/AdamChesters/psvr2passthrough) 🆕 | 33 | PSVR2 的 OpenXR 透视相机层，在 PC 上做混合现实 |

### 🎛️ DualSense 手柄

PS5 手柄的驱动、固件、自适应扳机与跨平台工具。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [awalol/DS5Dongle](https://github.com/awalol/DS5Dongle) | 3,010 | 把 Pico 2 W 变成 DualSense 无线接收器 |
| [Paliverse/DualSenseX](https://github.com/Paliverse/DualSenseX) 🆕 | 1,654 | PC 端连接 DualSense，启用自适应扳机并模拟 Xbox 360 / DualShock 4 手柄 |
| [JibbSmart/JoyShockMapper](https://github.com/JibbSmart/JoyShockMapper) | 876 | 用手柄当鼠标键盘，支持 DualSense 体感 |
| [daidr/dualsense-tester](https://github.com/daidr/dualsense-tester) | 588 | 浏览器里测试 DualSense / Edge |
| [HamzaYslmn/Forza-Horizon-DualSense-Python](https://github.com/HamzaYslmn/Forza-Horizon-DualSense-Python) 🆕 | 464 | 《极限竞速：地平线》系列的 DualSense 自适应扳机脚本 |
| [nowrep/dualsensectl](https://github.com/nowrep/dualsensectl) | 452 | Linux 下的 DualSense 控制工具 |
| [WujekFoliarz/DualSenseY-v2](https://github.com/WujekFoliarz/DualSenseY-v2) | 449 | DualSense 增强工具（自适应扳机 / 模拟 Xbox 手柄） |
| [Ohjurot/DualSense-Windows](https://github.com/Ohjurot/DualSense-Windows) | 445 | DualSense 的 Windows API |
| [SundayMoments/DS5_Bridge](https://github.com/SundayMoments/DS5_Bridge) | 414 | Pico 2 W 上的 DualSense 无线桥接 |
| [Denellyne/PCXSense](https://github.com/Denellyne/PCXSense) | 400 | 把 DualSense 输入转成 XInput |
| [JibbSmart/JoyShockLibrary](https://github.com/JibbSmart/JoyShockLibrary) | 317 | 读取 DualSense / DS4 / JoyCon 输入 |
| [ReynArts/ApexSenseBridge](https://github.com/ReynArts/ApexSenseBridge) 🆕 | 239 | 把 PS5 DualSense 自适应扳机 / 触感与触摸板带给飞智 APEX 手柄（Windows） |
| [ds4windowsapp/DS4Windows](https://github.com/ds4windowsapp/DS4Windows) | 228 | 手柄输入映射工具，支持 DualSense |
| [sqlCRT/ds5dongle-bl618-opensource](https://github.com/sqlCRT/ds5dongle-bl618-opensource) | 228 | 基于 BL616/BL618 的 DualSense 无线适配器 |
| [egormanga/SAxense](https://github.com/egormanga/SAxense) | 200 | 蓝牙下的 DualSense 触觉反馈 PoC |
| [r57zone/DSAdvance](https://github.com/r57zone/DSAdvance) | 196 | 把 DualSense 等手柄模拟成 Xbox 手柄 |
| [rodneybakiskan/ps5-esp32](https://github.com/rodneybakiskan/ps5-esp32) | 195 | 用 ESP32 接收 PS5 手柄 |
| [Mxater/DualSenseSupport](https://github.com/Mxater/DualSenseSupport) | 192 | DualSense 初步支持库 |
| [hurryman2212/vds](https://github.com/hurryman2212/vds) | 189 | DualSense / Edge 的虚拟 USB 转蓝牙桥 |
| [flok/pydualsense](https://github.com/flok/pydualsense) | 165 | 用 Python 控制 DualSense |
| [nullkal/UniSense](https://github.com/nullkal/UniSense) 🪦 | 125 | Unity 的 DualSense 扩展 |
| [nondebug/dualsense](https://github.com/nondebug/dualsense) | 123 | DualSense 手柄的技术资料汇总 |
| [josealissonbr/DualSenseAT](https://github.com/josealissonbr/DualSenseAT) 🪦 | 118 | 为更多游戏补上自适应扳机 |
| [BananaWorks07/trigger-control](https://github.com/BananaWorks07/trigger-control) | 94 | 在 Linux / Windows 上控制扳机 |
| [MarcelineVPQ/DS5Dongle-OLED-Edition](https://github.com/MarcelineVPQ/DS5Dongle-OLED-Edition) 🆕 | 91 | Pico 2 W 版 DS5 Dongle：蓝牙连接 DualSense 并伪装成有线（含 OLED 与校准） |
| [xzn/proton-ds5-haptic](https://github.com/xzn/proton-ds5-haptic) | 85 | Proton 中的 DualSense 触觉补丁 |
| [DarknessFX/UEPlaystationGamepad](https://github.com/DarknessFX/UEPlaystationGamepad) 🆕 | 85 | 在 Unreal Engine 5 里用 Raw Input 与 Enhanced Input 接入 PlayStation 手柄的插件 |
| [yesbotics/dualsense-controller-python](https://github.com/yesbotics/dualsense-controller-python) | 84 | DualSense 的 Python 库 |
| [artzox/DS5Dongle-Studio](https://github.com/artzox/DS5Dongle-Studio) | 81 | 在 PC 上获得无线触觉反馈 |
| [tommargar/DualSense4Rockstar](https://github.com/tommargar/DualSense4Rockstar) 🆕 | 81 | GTA V / RDR 2 的 DualSense 自适应扳机 Mod（基于 DSX） |
| [piereacy/FH-DualSense-Enhanced](https://github.com/piereacy/FH-DualSense-Enhanced) 🆕 | 81 | 《极限竞速：地平线》的 DualSense 触感增强 |
| [Paliverse/DualSense-List-of-Firmwares](https://github.com/Paliverse/DualSense-List-of-Firmwares) | 79 | DualSense 官方固件合集 |
| [rafaelvaloto/Dualsense-Multiplatform](https://github.com/rafaelvaloto/Dualsense-Multiplatform) | 72 | 跨平台 Sony 手柄 C++ 库 |
| [marcowindt/ds4macos](https://github.com/marcowindt/ds4macos) | 72 | macOS 上的 DSU 手柄服务 |
| [diegobarbosaa/OmniPad-PS5](https://github.com/diegobarbosaa/OmniPad-PS5) 🆕 | 69 | PS5 通用手柄引擎与 Web 控制面板（FW 7.00 – 13.60） |
| [kungaa/DS5-Linux-Bridge](https://github.com/kungaa/DS5-Linux-Bridge) | 68 | Linux 上基于树莓派的 USB 转蓝牙桥 |
| [Mutcholoko/Haptic-Feedback-Linux](https://github.com/Mutcholoko/Haptic-Feedback-Linux) 🪦 | 67 | Linux 下开启 DualSense 触觉反馈指南 |
| [LikeARealG/ETS2_PS5_DualSense](https://github.com/LikeARealG/ETS2_PS5_DualSense) 🆕 | 65 | 让《欧洲卡车模拟 2》用上 PS5 手柄的触感反馈 |
| [JibbSmart/GamepadMotionHelpers](https://github.com/JibbSmart/GamepadMotionHelpers) | 61 | 纯头文件的体感数据融合与陀螺仪校准库，适配 DualShock 4 / DualSense，输入后端自带（SDL2 等） |
| [MaximumFreak/dsz](https://github.com/MaximumFreak/dsz) | 59 | Windows 上的 DualSense 轻量伴侣工具 |
| [CyberKomodo/CyberKomodo.DualSense](https://github.com/CyberKomodo/CyberKomodo.DualSense) 🆕 | 59 | Unity 的 DualSense 手柄接入插件（USB 与蓝牙） |
| [nsfm/dualsense-ts](https://github.com/nsfm/dualsense-ts) | 58 | DualSense / Access 的 TypeScript 接口 |
| [qingwa2009/MyBLEGamepad](https://github.com/qingwa2009/MyBLEGamepad) 🆕 | 58 | 用 ESP32 自制可模拟 Xbox / Switch Pro / DualSense 的蓝牙手柄 |
| [HamzaYslmn/esp-ps5](https://github.com/HamzaYslmn/esp-ps5) | 57 | ESP32 下的 DualSense 库 |
| [DualSenseClient/DualSenseClient](https://github.com/DualSenseClient/DualSenseClient) | 57 | Windows / Linux 上解锁完整 DualSense 体验 |
| [v1993/evdevhook2](https://github.com/v1993/evdevhook2) 🆕 | 50 | 给现代 Linux 驱动设备用的 Cemuhook UDP 体感服务器（DualSense / DS4 / Joy-Con） |
| [haritha99ch/HorizonHaptics](https://github.com/haritha99ch/HorizonHaptics) 🆕 | 49 | 给《极限竞速：地平线 6》补 DualSense 自适应扳机与触觉反馈 |
| [rafaelvaloto/Pico_W-Dualsense](https://github.com/rafaelvaloto/Pico_W-Dualsense) 🆕 | 45 | 树莓派 Pico W 上的 DualSense 蓝牙经典固件 |
| [SafaElmali/dualsense-studio](https://github.com/SafaElmali/dualsense-studio) 🆕 | 43 | 浏览器里的 DualSense 游乐场：3D 拆件、摇杆准度测试、把触摸板当画板 |
| [AarveeGill/Phantom-Sense](https://github.com/AarveeGill/Phantom-Sense) 🆕 | 40 | 用 USB/IP 转发把完整 DualSense / Edge 特性（自适应扳机、触觉、陀螺仪、触摸板）带进 Steam Deck 的 Moonlight / Sunshine 串流 |
| [KITATUS/DualSenseWindows_UE4](https://github.com/KITATUS/DualSenseWindows_UE4) 🆕 | 38 | Ohjurot DualSense-Windows 的 UE4 插件移植 |
| [bibuq0/DSdongle-bl616](https://github.com/bibuq0/DSdongle-bl616) 🆕 | 38 | 基于 LCTech BL616 开发板的 DualSense 无线适配器固件：手柄经蓝牙 HID 接入 dongle，再以 USB HID 透传成标准有线手柄，附带调参与按键映射上位机 |
| [Sonny-lyc/dualsense-sfx-haptics](https://github.com/Sonny-lyc/dualsense-sfx-haptics) 🆕 | 37 | Hook FMOD 引擎，让 PC 版《只狼》只在音效上震动，音乐与语音不动 |
| [Sar1911/DualSenseCompanion](https://github.com/Sar1911/DualSenseCompanion) 🆕 | 34 | PC 游戏用的 DualSense 伴侣应用 |
| [cow-killer/dualsense-led-configurator](https://github.com/cow-killer/dualsense-led-configurator) 🆕 | 31 | Linux 下修改 DualSense 灯效的配置工具 |

### 📺 PS5 原生应用与界面

运行在 PS5 上的媒体应用、AI、UI 与开发资料。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [cobanov/PS5LM](https://github.com/cobanov/PS5LM) | 798 | 在越狱 PS5 上跑 llama.cpp 本地大模型 |
| [abhi245y/PS5LM-Plus](https://github.com/abhi245y/PS5LM-Plus) | 498 | PS5 本地大模型运行方案的扩展版 |
| [ZiZc3/LiveShell](https://github.com/ZiZc3/LiveShell) | 198 | PS5 主界面动态背景 |
| [X-F1REBALL-X/HearBridge-PS5](https://github.com/X-F1REBALL-X/HearBridge-PS5) | 193 | 让越狱 PS5 的游戏音频输出到任意蓝牙耳机 |
| [RafaelNGP/xbox-cloud-gaming-ps5](https://github.com/RafaelNGP/xbox-cloud-gaming-ps5) | 187 | PS5 上的 Xbox 云游戏应用 |
| [Sp9nky/unofficial-stremio-ps5-port](https://github.com/Sp9nky/unofficial-stremio-ps5-port) | 98 | 非官方 Stremio 客户端 |
| [davidkgriggs/PS5ish](https://github.com/davidkgriggs/PS5ish) | 97 | Playnite 的 PS5 风格主题 |
| [ThatGuyKalvin/ProsperoTV](https://github.com/ThatGuyKalvin/ProsperoTV) | 88 | PS5 原生 IPTV 客户端 |
| [ZiZc3/VLC](https://github.com/ZiZc3/VLC) | 76 | PS5 版 VLC |
| [elripalda/psgfx](https://github.com/elripalda/psgfx) | 70 | 为 PS5 应用与游戏定制图标与背景 |
| [quatrixone/ProsperoAI](https://github.com/quatrixone/ProsperoAI) | 68 | 在 PS5 GPU 上跑的聊天应用 |
| [SvenGDK/SharpProspero](https://github.com/SvenGDK/SharpProspero) | 60 | C# 的 PS5 SDK 与工具链 |
| [VivaLaVent/kodi-ps5](https://github.com/VivaLaVent/kodi-ps5) | 56 | Kodi 22 的非官方 PS5 移植 |
| [imtumbleweed/ps5.js](https://github.com/imtumbleweed/ps5.js) | 53 | 用原生 JS / CSS 复刻 PS5 界面 |
| [TheCriicom/omega-dashboard](https://github.com/TheCriicom/omega-dashboard) 🆕 | 50 | homebrew 主机的替代 Home 面板：自带 homebrew 商店、主题定制、音乐与电台、手机遥控、派对语音、27 种语言，C/SDL2 客户端 + 可自建 Node.js 服务端，明确不含游戏与盗版目录 |
| [sainsaji/EVO-PLAYER-PS5](https://github.com/sainsaji/EVO-PLAYER-PS5) 🆕 | 49 | 越狱 PS5 原生播放器：USB、内置存储、SMB / FTP、IPTV 与 Emby / Jellyfin / Stremio，主机硬解 4K 10-bit HDR 与杜比视界，界面直接用 sceAgc 在 GPU 上渲染 |
| [02dnot/Jelly5](https://github.com/02dnot/Jelly5) 🆕 | 41 | 越狱 PS5 上的 Jellyfin / Emby 原生客户端：自有液态玻璃界面，硬件解码 4K HDR |
| [TheKersalMassive/ReskinPS5](https://github.com/TheKersalMassive/ReskinPS5) 🆕 | 39 | 把 PC 启动器 Playnite 换皮成 PS5 主界面 |
| [ItsBlurf/BFplayer](https://github.com/ItsBlurf/BFplayer) 🆕 | 36 | PS5 媒体 / 视频播放器兼媒体库：字幕、多音轨、画面比例与裁剪等播放设置 |

### 🛒 抢购与库存告警（历史）

首发缺货时期的抢购脚本，多数已停止维护。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [camtheperson/get-my-ps5](https://github.com/camtheperson/get-my-ps5) | 353 | 命令行抢购 PS5（已过时） |
| [dkkocab/WebSiteBot_PS5](https://github.com/dkkocab/WebSiteBot_PS5) | 347 | Walmart 抢购脚本（已过时） |
| [eg9y/PS5bot](https://github.com/eg9y/PS5bot) 🪦 | 236 | 库存监控与自动下单（已过时） |

### 📚 教程与兼容表

上手教程、固件与游戏兼容表、逆向工程笔记。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [mothenjoyer69/bc250-documentation](https://github.com/mothenjoyer69/bc250-documentation) | 572 | BC-250（PS5 APU）矿板使用文档 |
| [mikeroyal/Game-Console-Dev-Guide](https://github.com/mikeroyal/Game-Console-Dev-Guide) | 359 | 面向 PS5 等主机的游戏开发指南 |
| [darkxex/ps5-homebrew-catalog](https://github.com/darkxex/ps5-homebrew-catalog) | 66 | 社区维护的 PS5 homebrew 目录，一个应用一个 JSON（含来源仓库与校验和） |

## 收录标准

- 项目主题必须与 PS5 直接相关：主机本体（固件、越狱、homebrew、硬件）、PS5 生态（DualSense、Remote Play、PSN）或 PS5 游戏资源与补丁。
- star 数 > 30，仓库公开可访问。
- 仅在 README 中顺带提到 PS5 的项目（通用代理工具、通用模拟器、通用购物机器人等）不收。
- 同一项目的普通 fork 与换皮版不收，除非维护状况明显更好。
- 除关键词检索外，采集脚本还会扫 PS5 场景已知作者的仓库与社区维护的 PS5 目录；成立不满 30 天的仓库先观察一段时间，同一位作者在列表里最多占 8 条。
- 抢购脚本保留在独立分区，仅作历史记录。
- 标注 🆕 的条目由脚本自动采集并分类，欢迎提 PR 修正其分类与描述。

## 免责声明

本项目仅做索引，不托管任何游戏内容。越狱、安装非官方软件可能违反 Sony 的服务条款、导致主机封禁或保修失效，风险自负。请仅在你自己拥有的设备上操作，并遵守当地法律。

## 贡献

发现遗漏或 star 数已跌破门槛的项目，欢迎提 Issue / PR：

1. 在 [data/projects.json](data/projects.json) 中按分类追加条目（仓库名 + 一句话中英说明）。
2. 运行 `node scripts/update.mjs` 重新生成两个 README。
3. 提交 PR。

## 更新

[GitHub Action](.github/workflows/update.yml) 每 24 小时执行一次下面两个脚本并自动提交，让列表自行保持更新。本地手动执行：

```bash
node scripts/collect.mjs  # 采集新仓库并自动分类
node scripts/update.mjs   # 刷新 star 数与两个 README
```

## 许可证

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)
