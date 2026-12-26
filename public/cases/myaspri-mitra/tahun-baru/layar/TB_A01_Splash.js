daftar("TB_A01_Splash","\nbody{margin:0}\n*{box-sizing:border-box}\na{color:#6A090C;text-decoration:none}a:hover{color:#A63730}\n.au{animation:au .55s cubic-bezier(.2,.7,.2,1) both}\n@keyframes au{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}\n.fade{animation:fade .4s ease both}@keyframes fade{from{opacity:0}to{opacity:1}}\n.pop{animation:pop .55s cubic-bezier(.2,1.4,.4,1) both}@keyframes pop{0%{opacity:0;transform:scale(.6)}100%{opacity:1;transform:scale(1)}}\n.float{animation:float 4s ease-in-out infinite}@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}\n.ripple{position:absolute;left:50%;top:50%;width:150px;height:150px;margin:-75px 0 0 -75px;border-radius:50%;border:1px solid rgba(255,255,255,.35);animation:ripple 3.2s cubic-bezier(.2,.6,.3,1) infinite}\n@keyframes ripple{0%{transform:scale(.7);opacity:0}25%{opacity:1}100%{transform:scale(2.6);opacity:0}}\n.load{width:40%;height:100%;border-radius:6px;background:#FFFFFF;animation:load 1.6s ease-in-out infinite}\n@keyframes load{0%{transform:translateX(-110%)}100%{transform:translateX(260%)}}\n.glow{position:absolute;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.14),transparent 62%);left:-30px;top:120px;animation:float 6s ease-in-out infinite}\n@media (prefers-reduced-motion: reduce){*,*::before,*::after{animation:none !important;transition:none !important}}\n\n\n.ico3{background:#FDEAEA !important;border:1px solid #F3E4E2 !important;box-shadow:none !important}\n.clay{transform:none !important;background:#FFFFFF !important;box-shadow:0 10px 22px -14px rgba(30,0,4,.5) !important}\n.clay img,.clay svg{transform:none !important}\n.clay-wrap,.float{animation:none !important;transform:none !important}\n.scrim{z-index:30 !important}\n.sheet,.center{z-index:31 !important}\n.pill,.badge,.gpill{background:transparent !important;border:0 !important;box-shadow:none !important;padding:0 !important;height:auto !important;min-height:0 !important;border-radius:0 !important;line-height:1.3 !important;display:inline-flex !important;align-items:center !important;gap:4px}\n.badge{color:#6A090C !important;font-weight:800 !important}\n.hero .badge,.hero .pill{color:rgba(255,255,255,.92) !important}\n.pill.glass,.gpill{color:rgba(255,255,255,.92) !important;font-weight:800 !important}\n\n\n.btn,.btn2{height:38px !important;border-radius:6px !important;font-size:13px !important;font-weight:700 !important;box-shadow:none !important;gap:6px !important}\n.btn{box-shadow:0 6px 14px -10px rgba(106,9,12,.55) !important}\n.ghost{height:34px !important;font-size:12.5px !important;font-weight:700 !important}\n.t{font-weight:700 !important}\n.c,.m,.hsub,.note,.kv,.drow .k,.cm,.trust,.ms{font-weight:400 !important}\n.c{line-height:1.4 !important}\n.note{font-size:12px !important;padding:9px 11px !important;border-radius:7px !important}\n.sec{font-size:14px !important;font-weight:800 !important}\n.lbl{font-weight:700 !important;font-size:12px !important}\n.drow .v,.cell b{font-weight:600 !important}\n.htitle{font-size:22px !important}\n.field{height:42px !important;border-radius:7px !important;font-weight:600 !important}\n.card{gap:10px}\n\n\n.stepw{display:flex;flex-direction:column;gap:6px}\n.stepw .stl{display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;color:#625B58;line-height:1.3}\n.stepw .stl b{color:#6A090C;font-weight:800}\n.ckl{display:flex;flex-direction:column;gap:7px;margin:0;padding:0;list-style:none}\n.ckl li{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:600;color:#1F1B1A;line-height:1.35}\n.ckl li svg{flex:none}\n\n\n*{scrollbar-width:none !important;-ms-overflow-style:none !important}\n*::-webkit-scrollbar{display:none !important;width:0 !important;height:0 !important}\ntextarea.field{height:auto !important;min-height:84px;padding:10px 14px !important}\n\n\n/* icons: no frame, size by role */\n.ill{width:30px !important;height:30px !important;background:transparent !important;border:0 !important;border-radius:0 !important;overflow:visible !important}\n.ill img,.ill>img{width:30px !important;height:30px !important}\n.ill.sm,.ill.s{width:24px !important;height:24px !important}\n.ill.sm img,.ill.s img,.ill.s>img{width:24px !important;height:24px !important}\n.ill.lg{width:36px !important;height:36px !important}\n.ill.lg img,.ill.lg>img{width:36px !important;height:36px !important}\n.ill.xl{width:48px !important;height:48px !important}\n.ill.xl img,.ill.xl>img{width:48px !important;height:48px !important}\n.ico,.ico3{width:26px !important;height:26px !important;background:transparent !important;border:0 !important;box-shadow:none !important;border-radius:0 !important;color:#6A090C}\n.ico svg,.ico3 svg{width:20px;height:20px}\n.ico.lg{width:32px !important;height:32px !important}\n.ico.xl{width:48px !important;height:48px !important}\n.ico.xl svg{width:40px;height:40px}\n.ico.s,.ico3.s{width:24px !important;height:24px !important}\n/* controls */\n.tog{width:36px !important;height:20px !important}\n.tog::after{top:2px !important;left:2px !important;width:16px !important;height:16px !important}\n.tog.on::after{transform:translateX(16px) !important}\n.btn,.btn2{height:36px !important;font-size:13px !important;font-weight:600 !important;border-radius:9px !important}\n.ghost{font-size:12.5px !important;font-weight:600 !important}\n/* type scale */\n.t{font-size:13px !important;font-weight:600 !important;line-height:1.35 !important}\n.c{font-size:12px !important;font-weight:400 !important;line-height:1.45 !important}\n.m{font-size:11px !important;font-weight:400 !important}\n.sec{font-size:14px !important;font-weight:700 !important}\n.lbl{font-size:11.5px !important;font-weight:600 !important}\n.htitle{font-size:20px !important;font-weight:800 !important;line-height:1.2 !important}\n.hsub{font-size:12px !important;font-weight:400 !important}\n.kv{font-size:12px !important}\n.drow .v,.cell b{font-weight:600 !important}\n.nav a{font-weight:500 !important}.nav a.on{font-weight:700 !important}\n.ell{min-width:0}\n.hero .ill{background:#FFFFFF !important;border-radius:10px !important;width:44px !important;height:44px !important}\n.hero .ill img,.hero .ill>img{width:32px !important;height:32px !important}\n\n\n.tog{width:38px !important;height:22px !important;padding:0 !important;border:0 !important;border-radius:999px !important;box-sizing:border-box !important;display:inline-block;vertical-align:middle;appearance:none;-webkit-appearance:none}\n.tog::after{content:\"\" !important;position:absolute !important;top:3px !important;left:3px !important;width:16px !important;height:16px !important;border-radius:999px !important;background:#FFFFFF !important;box-shadow:0 1px 2px rgba(0,0,0,.22) !important;transform:none !important;transition:transform .2s ease !important}\n.tog.on::after{transform:translateX(16px) !important}\n\n\n/* Tema Tahun Baru 2027: malam marun, kembang api emas */\n.hero{background:linear-gradient(168deg,#1F0712 0%,#4C0A15 44%,#8F2423 100%) !important}\n.hero::before,.hero::after{display:none !important}\n.hero>.tb-langit{position:absolute !important;z-index:0 !important}\n[data-tb]{isolation:isolate}\n.tb-langit{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit}\n.tb-langit svg{position:absolute;display:block;overflow:visible}\n.tb-depan{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}\n.tb-depan{z-index:60}\n.tb-lampu{left:0;top:0}\n.tb-lampu .b{animation:tb-nyala 2.8s ease-in-out infinite,tb-ayun 3.4s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 0}\n.tb-lampu .b:nth-of-type(3n+1){animation-delay:-.9s}.tb-lampu .b:nth-of-type(3n+2){animation-delay:-1.9s}\n@keyframes tb-nyala{0%,100%{opacity:1}50%{opacity:.42}}\n.tb-kilat .tb-lampu .b{animation-duration:.32s}\n@keyframes tb-kedip{0%,100%{opacity:.75}50%{opacity:.15}}\n.tb-petasan{position:absolute;left:0;top:0;width:360px;height:100%}\n.tb-kota .j{animation:tb-kedip 5s ease-in-out infinite}.tb-kota .j.k{animation-delay:-2.4s}\n/* tepi emas tipis */\n.panel{box-shadow:0 -1px 0 rgba(255,214,107,.75),0 -10px 26px -12px rgba(255,190,90,.38) !important}\n.panel.page{background:#FFFFFF !important;overflow-y:auto !important}\n.sheet{box-shadow:0 -1.5px 0 #E9B949 !important}\n.dialog{border-top:1.5px solid #E9B949}\n.btn:not(.off){box-shadow:inset 0 0 0 1px rgba(255,214,107,.5),0 6px 14px -10px rgba(106,9,12,.55) !important}\n.btn::after{background:linear-gradient(110deg,transparent 35%,rgba(255,214,107,.42) 50%,transparent 65%) !important}\n.btn2:hover{border-color:#E9B949}\n.sec::before{width:17px !important;height:14px !important;margin:0 -1px 0 -1px;transform:none;border-radius:0 !important;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 16'%3E%3Cpath d='M1 9.8L14.4 2.4V14.2L1 11.4Z' fill='%23C2453B'/%3E%3Cpath d='M4.6 7.8L7.6 6.1V12.8L4.6 12.2ZM10.6 4.5L13 3.1V13.9L10.6 13.4Z' fill='%23E9B949'/%3E%3Cellipse cx='14.6' cy='8.3' rx='1.9' ry='6' fill='%238E1418'/%3E%3Cpath d='M17.6 4.6L19.4 3.2M18.2 8.2H20M17.6 11.8L19.4 13.2' stroke='%23E9B949' stroke-width='1.2' stroke-linecap='round'/%3E%3C/svg%3E\") center/contain no-repeat !important;transform-origin:10% 60%;animation:tb-tiup 5.2s ease-in-out infinite}\n@keyframes tb-tiup{0%,62%,100%{transform:none}68%{transform:rotate(-14deg) scale(.9)}74%{transform:rotate(-14deg) scale(1.22)}79%{transform:rotate(-10deg) scale(.96)}84%{transform:rotate(-12deg) scale(1.16)}92%{transform:none}}\n.chip.on{background:#FFF3D9 !important;border-color:#EBCB8A !important}\n.seg .on{box-shadow:inset 0 0 0 1px #EBCB8A,0 2px 6px -3px rgba(106,9,12,.3) !important}\n.nav a.on:not(.lv)::before{background:#FFF0CF !important}\n.nav .live{box-shadow:0 0 0 4px #FFFFFF,inset 0 0 0 1px rgba(255,214,107,.6),0 10px 18px -8px rgba(106,9,12,.7) !important}\n.nav .live::before{background:conic-gradient(from 0deg,rgba(233,185,73,0) 0deg,rgba(233,185,73,1) 70deg,rgba(233,185,73,0) 140deg,rgba(166,55,48,0) 190deg,rgba(166,55,48,.8) 250deg,rgba(166,55,48,0) 320deg) !important}\n.wk .bar>i,.ppg>i{background:linear-gradient(90deg,#8E1418,#E9B949) !important}\n.tog.on:not(.green){box-shadow:inset 0 0 0 1px rgba(255,214,107,.6)}\n.hero .glass{border-color:rgba(255,226,160,.32) !important}\n/* hitung mundur di Beranda */\n.tb-hm{position:relative;flex:none;display:flex;align-items:center;gap:10px;height:48px;padding:0 12px;border-radius:10px;overflow:hidden;color:#FFF7E6;text-decoration:none;background:linear-gradient(100deg,#1F0712,#5A0D18 62%,#8F2423);box-shadow:inset 0 0 0 1px rgba(255,214,107,.42)}\n.tb-hm:hover{color:#FFF7E6}\n.tb-hm.jalan{height:80px;padding:0 11px 30px;gap:8px}\n.tb-hm.jalan .ket span{white-space:nowrap;letter-spacing:-.01em}.tb-hm.jalan .jam{font-size:14px;gap:2px}.tb-hm.jalan .jam small{font-size:9.5px;margin-right:2px}.tb-hm.jalan .jam small:last-child{margin-right:0}\n.tb-hm .lampion{flex:none;width:17px;height:23px;animation:tb-ayun 2.2s ease-in-out infinite alternate;transform-origin:50% 0}\n.tb-hm .aspal{position:absolute;left:0;right:0;bottom:0;height:15px;background:rgba(10,2,6,.5)}\n.tb-hm .aspal::before{content:\"\";position:absolute;left:-28px;right:0;top:7px;height:1.4px;background:repeating-linear-gradient(90deg,#E9B949 0 12px,transparent 12px 28px);opacity:.7;animation:tb-aspal 1.1s linear infinite}\n.tb-hm .tb-jalan{bottom:0}\n@keyframes tb-aspal{to{transform:translateX(28px)}}\n.tb-hm .ket{flex:1;min-width:0;display:flex;flex-direction:column;line-height:1.3}\n.tb-hm .ket b{font-size:12.5px;font-weight:700}.tb-hm .ket span{font-size:11px;color:#F3D9B4}\n.tb-hm .jam{flex:none;display:flex;align-items:baseline;gap:3px;font-variant-numeric:tabular-nums;color:#FFD66B;font-size:15px;font-weight:800}\n.tb-hm .jam small{font-size:10px;font-weight:600;color:#F3D9B4;margin-right:3px}\n@media (prefers-reduced-motion: reduce){.tb-langit *,.sec::before{animation:none !important}}\n.panel.page>.card,.panel.page>section{flex-shrink:0 !important}\n.tb-jalan{position:absolute;left:0;width:360px;z-index:2;pointer-events:none}\n.xfull{background:transparent !important}\n.tb-kota{position:absolute;width:360px;pointer-events:none}\n/* langit malam: indigo di atas, turun ke marun di dekat atap */\n.hero{background:linear-gradient(172deg,#1A1238 0%,#43143F 48%,#7E2336 84%,#99383A 100%) !important}\n[data-tb=\"splash\"]{background:linear-gradient(172deg,#150F30 0%,#3C143F 46%,#8A2838 84%,#B04A3C 100%) !important}\n.tb-hm{background:linear-gradient(100deg,#1A1238,#4A1540 58%,#8E2B36) !important}\n@keyframes tb-ayun{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}\n/* latar halaman putih: kota pucat dan lampion, selalu di belakang isi */\n.panel{isolation:isolate}\n.tb-alas{position:absolute;left:0;top:0;width:100%;height:100%;z-index:-1;overflow:hidden;pointer-events:none;border-radius:inherit}\n/* bar kemajuan jadi sumbu yang menyala */\n[data-tb]:not([data-tb=\"tenang\"]) :is(.wk .bar,.ppg,.pg:not(.ok)):has(>i){overflow:visible !important}\n[data-tb]:not([data-tb=\"tenang\"]) :is(.wk .bar,.ppg,.pg:not(.ok))>i{position:relative}\n[data-tb]:not([data-tb=\"tenang\"]) :is(.wk .bar,.ppg,.pg:not(.ok))>i::before,[data-tb]:not([data-tb=\"tenang\"]) :is(.wk .bar,.ppg,.pg:not(.ok))>i::after{content:\"\";position:absolute;right:-10px;top:50%;width:20px;height:20px;margin-top:-10px;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cdefs%3E%3CradialGradient id='g'%3E%3Cstop offset='0' stop-color='%23FFC94D' stop-opacity='.75'/%3E%3Cstop offset='1' stop-color='%23FFC94D' stop-opacity='0'/%3E%3C/radialGradient%3E%3C/defs%3E%3Ccircle cx='12' cy='12' r='11' fill='url(%23g)'/%3E%3Cpath d='M14.4 12.5L22.8 14.2M13.9 13.5L17.6 16.2M13.1 14.1L16.3 20.4M12.1 14.4L12.1 18.0M11.0 14.2L7.5 22.0M10.2 13.5L6.6 16.5M9.7 12.6L2.9 14.3M9.6 11.5L6.1 10.8M10.1 10.5L3.2 5.4M10.9 9.9L8.8 5.8M11.9 9.6L11.8 2.6M13.0 9.8L14.5 6.5M13.8 10.5L20.4 4.9M14.3 11.4L18.8 10.3' stroke='%23E8952E' stroke-width='1.1' stroke-linecap='round'/%3E%3Ccircle cx='12' cy='12' r='2.6' fill='%23FFF4D2' stroke='%23F2B33D' stroke-width='.9'/%3E%3C/svg%3E\") center/contain no-repeat;animation:tb-sumbu .84s linear infinite}\n[data-tb]:not([data-tb=\"tenang\"]) :is(.wk .bar,.ppg,.pg:not(.ok))>i::after{animation:tb-sumbu 1.3s linear infinite reverse;opacity:.7}\n@keyframes tb-sumbu{0%{transform:rotate(0) scale(.82)}22%{transform:rotate(46deg) scale(1.12)}41%{transform:rotate(90deg) scale(.7)}63%{transform:rotate(128deg) scale(1.2)}82%{transform:rotate(170deg) scale(.88)}100%{transform:rotate(206deg) scale(.82)}}\n@media (prefers-reduced-motion: reduce){.tb-lampu .b,.tb-hm *,.wk .bar>i::before,.ppg>i::before,.pg>i::before{animation:none !important}}\n\n.hero .tb-judul{flex:1;min-width:0;font-size:17px !important;line-height:1.25 !important}\n","<a data-tb=\"splash\" href=\"TB_A02_Onboarding.dc.html\" aria-label=\"Lanjut ke onboarding\" style=\"position: relative; width: 360px; height: 800px; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; background: linear-gradient(172deg, #1F0712 0%, #4C0A15 46%, #A33429 100%); font-family: 'Nunito Sans', system-ui, sans-serif; color: #FFFFFF; text-decoration: none\"><span class=\"tb-langit\" aria-hidden=\"true\"><span class=\"tb-petasan\"><dc-import name=\"TB_Petasan\" latar=\"transparent\" tinggi=\"800\" gaya=\"splash\" hint-size=\"360px,800px\"><\/dc-import><\/span><span class=\"tb-kota\" style=\"left: 0; bottom: 0px\"><dc-import name=\"TB_Kota\" latar=\"transparent\" tinggi=\"60\" gaya=\"splash\" hint-size=\"360px,60px\"><\/dc-import><\/span><span class=\"tb-jalan\" style=\"bottom: 0.0px\"><dc-import name=\"TB_Kurir\" latar=\"transparent\" tinggi=\"70\" ukuran=\"70\" alas=\"0\" mulai=\"2600\" hint-size=\"360px,70px\"><\/dc-import><\/span><svg class=\"tb-lampu\" width=\"360\" height=\"22\" viewBox=\"0 0 360 22\"><path d=\"M-4 0Q44 11 92 1Q138 11 184 0Q230 11 276 1Q320 11 364 0\" fill=\"none\" stroke=\"#FFE3A1\" stroke-opacity=\".5\" stroke-width=\".8\"><\/path><g class=\"b\"><circle cx=\"15.2\" cy=\"7\" r=\"5\" fill=\"#FFD66B\" opacity=\".22\"><\/circle><circle cx=\"15.2\" cy=\"6.8\" r=\"2\" fill=\"#FFD66B\"><\/circle><\/g><g class=\"b\"><circle cx=\"44\" cy=\"9.2\" r=\"5\" fill=\"#FF8A6B\" opacity=\".22\"><\/circle><circle cx=\"44\" cy=\"8.9\" r=\"2\" fill=\"#FF8A6B\"><\/circle><\/g><g class=\"b\"><circle cx=\"72.8\" cy=\"7.6\" r=\"5\" fill=\"#FFF1C9\" opacity=\".22\"><\/circle><circle cx=\"72.8\" cy=\"7.4\" r=\"2\" fill=\"#FFF1C9\"><\/circle><\/g><g class=\"b\"><circle cx=\"110.4\" cy=\"7.6\" r=\"5\" fill=\"#FFD66B\" opacity=\".22\"><\/circle><circle cx=\"110.4\" cy=\"7.4\" r=\"2\" fill=\"#FFD66B\"><\/circle><\/g><g class=\"b\"><circle cx=\"138\" cy=\"9.2\" r=\"5\" fill=\"#FF8A6B\" opacity=\".22\"><\/circle><circle cx=\"138\" cy=\"8.9\" r=\"2\" fill=\"#FF8A6B\"><\/circle><\/g><g class=\"b\"><circle cx=\"165.6\" cy=\"7\" r=\"5\" fill=\"#FFF1C9\" opacity=\".22\"><\/circle><circle cx=\"165.6\" cy=\"6.8\" r=\"2\" fill=\"#FFF1C9\"><\/circle><\/g><g class=\"b\"><circle cx=\"202.4\" cy=\"7\" r=\"5\" fill=\"#FFD66B\" opacity=\".22\"><\/circle><circle cx=\"202.4\" cy=\"6.8\" r=\"2\" fill=\"#FFD66B\"><\/circle><\/g><g class=\"b\"><circle cx=\"230\" cy=\"9.2\" r=\"5\" fill=\"#FF8A6B\" opacity=\".22\"><\/circle><circle cx=\"230\" cy=\"8.9\" r=\"2\" fill=\"#FF8A6B\"><\/circle><\/g><g class=\"b\"><circle cx=\"257.6\" cy=\"7.6\" r=\"5\" fill=\"#FFF1C9\" opacity=\".22\"><\/circle><circle cx=\"257.6\" cy=\"7.4\" r=\"2\" fill=\"#FFF1C9\"><\/circle><\/g><g class=\"b\"><circle cx=\"293.6\" cy=\"7.6\" r=\"5\" fill=\"#FFD66B\" opacity=\".22\"><\/circle><circle cx=\"293.6\" cy=\"7.4\" r=\"2\" fill=\"#FFD66B\"><\/circle><\/g><g class=\"b\"><circle cx=\"320\" cy=\"9.2\" r=\"5\" fill=\"#FF8A6B\" opacity=\".22\"><\/circle><circle cx=\"320\" cy=\"8.9\" r=\"2\" fill=\"#FF8A6B\"><\/circle><\/g><g class=\"b\"><circle cx=\"346.4\" cy=\"7\" r=\"5\" fill=\"#FFF1C9\" opacity=\".22\"><\/circle><circle cx=\"346.4\" cy=\"6.8\" r=\"2\" fill=\"#FFF1C9\"><\/circle><\/g><\/svg><\/span><span class=\"glow\" aria-hidden=\"true\"><\/span><span style=\"position: relative; width: 150px; height: 150px; display: flex; align-items: center; justify-content: center\"><span class=\"ripple\" aria-hidden=\"true\"><\/span><span class=\"ripple\" aria-hidden=\"true\" style=\"animation-delay: 1.05s\"><\/span><span class=\"ripple\" aria-hidden=\"true\" style=\"animation-delay: 2.1s\"><\/span><img class=\"pop\" src=\"aset/21d1f1aa7b.webp\" alt=\"Logo MyAspri Mitra\" style=\"position: relative; width: 112px; height: auto; display: block; animation-delay: .15s\"><\/span><span class=\"au\" style=\"display: flex; flex-direction: column; align-items: center; gap: 4px; animation-delay: .55s\"><span style=\"font-size: 22px; font-weight: 700; letter-spacing: -0.02em\">MyAspri Mitra<\/span><span style=\"font-size: 13px; font-weight: 600; color: rgba(255,255,255,.84)\">Kerja fleksibel, penghasilan jelas<\/span><span style=\"margin-top: 14px; font-size: 14px; font-weight: 700; color: #FFD66B\">Selamat Tahun Baru 2027<\/span><\/span><span class=\"fade\" style=\"position: absolute; left: 50%; bottom: 132px; width: 96px; height: 4px; margin-left: -48px; border-radius: 6px; background: rgba(255,255,255,.22); overflow: hidden; animation-delay: .9s\"><span class=\"load\" style=\"display: block\"><\/span><\/span><span class=\"fade\" style=\"position: absolute; bottom: 104px; font-size: 11px; font-weight: 600; color: rgba(255,255,255,.7); animation-delay: 1s\">Portal resmi mitra MyAspri<\/span><canvas class=\"tb-depan\" aria-hidden=\"true\"><\/canvas><\/a>",(DCLogic)=>{
class Component extends DCLogic {
componentDidMount() { this.tbMulai(); }
componentWillUnmount() { (this.tbLepas || []).forEach((f) => f()); }
tbMulai() {
const akar = document.querySelector('[data-tb]');
if (!akar) return;
const mode = akar.getAttribute('data-tb');
const depan = akar.querySelector('.tb-depan');
const langit = akar.querySelector('.tb-langit');
const hero = langit ? langit.parentElement : null;
/* satu kembang api berbentuk bunga: kelopak membuka, melengkung, lalu luruh */
const PALET = [['#FFE7A6', '#FFC94D', '#F08A4B'], ['#FFF6DF', '#FFDF9A', '#E9A23B'], ['#FFD9C7', '#FF9B7A', '#E2553F'], ['#C98A1B', '#DD9A2B', '#B3361F']];
const halus = (u) => { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
const lepasLandas = (u) => 1 - Math.pow(1 - Math.max(0, Math.min(1, u)), 2.7);
const mekar = (k, x, y, R, warna, umur, benih) => {
if (umur <= 0 || umur >= 1) return;
const P = PALET[warna % 4], pudar = 1 - halus((umur - 0.5) / 0.5);
/* cahaya lembut di tengah saat mulai membuka */
if (umur < 0.42) {
const c = 1 - halus(umur / 0.42), g = k.createRadialGradient(x, y, 0, x, y, R * (0.35 + 0.5 * lepasLandas(umur * 3)));
g.addColorStop(0, 'rgba(255,240,205,' + (0.62 * c).toFixed(3) + ')'); g.addColorStop(0.4, 'rgba(255,190,95,' + (0.2 * c).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,150,80,0)');
k.globalAlpha = 1; k.fillStyle = g; k.beginPath(); k.arc(x, y, R, 0, 6.3); k.fill();
}
k.lineJoin = 'round'; k.lineCap = 'butt';
/* tiga lapis kelopak; lapis dalam membuka belakangan */
[[8, 9, 1, 0, 0], [8, 7, 0.68, 0.05, 0.39], [6, 5, 0.38, 0.1, 0.2]].forEach(([kelopak, helai, skala, telat, putar], lapis) => {
const s = (umur - telat) / (1 - telat); if (s <= 0) return;
const ekor = Math.max(0, s - (0.2 + 0.46 * s)), langkah = 10, jalur = [[], [], [], [], []];
for (let a = 0; a < kelopak; a++) {
const sumbu = (a / kelopak) * Math.PI * 2 + putar + benih;
for (let b = 0; b < helai; b++) {
const d = helai === 1 ? 0 : (b / (helai - 1)) * 2 - 1, lebar = (Math.PI / kelopak) * 1.02 * d;
const ujung = R * skala * (1 - 0.2 * Math.abs(d) * Math.abs(d)) * (0.97 + 0.06 * Math.sin(a * 7.3 + b * 3.1 + benih * 9));
const titik = [];
for (let c = 0; c <= langkah; c++) {
const u = ekor + ((s - ekor) * c) / langkah, e = lepasLandas(u * 1.12);
const sudut = sumbu + lebar * (1.25 * Math.sin(Math.PI * Math.min(1, e * 0.92)) * 0.62 + 0.42 * e);
titik.push(x + Math.cos(sudut) * ujung * e, y + Math.sin(sudut) * ujung * e + R * 0.2 * u * u);
}
for (let q = 0; q < 5; q++) jalur[q].push(titik.slice(q * 4, q * 4 + 6));
}
}
const tulis = (daftar) => { k.beginPath(); daftar.forEach((t) => { k.moveTo(t[0], t[1]); k.quadraticCurveTo(2 * t[2] - (t[0] + t[4]) / 2, 2 * t[3] - (t[1] + t[5]) / 2, t[4], t[5]); }); k.stroke(); };
const terang = pudar * (lapis === 0 ? 1 : 0.8), kecil = R < 34 ? 0.82 : 1;
k.strokeStyle = P[1]; k.globalAlpha = 0.07 * terang; k.lineWidth = 3.4 * kecil; tulis(jalur[4]); tulis(jalur[3]);
[[P[2], 0.1, 0.5], [P[2], 0.24, 0.62], [P[1], 0.4, 0.76], [P[1], 0.6, 0.9], [P[lapis === 2 ? 1 : 0], 0.88, 1.02]].forEach(([w, a, l], q) => { k.strokeStyle = w; k.globalAlpha = a * terang; k.lineWidth = l * kecil; tulis(jalur[q]); });
});
/* serbuk berkelip yang turun pelan */
if (umur > 0.4) {
const v = (umur - 0.4) / 0.6; k.fillStyle = P[0];
for (let a = 0; a < 26; a++) {
const s = a * 2.399 + benih, r = R * (0.45 + 0.6 * ((a * 0.618) % 1)), kelip = 0.5 + 0.5 * Math.sin(umur * 38 + a * 2.1);
k.globalAlpha = Math.sin(Math.PI * v) * 0.75 * kelip; k.beginPath(); k.arc(x + Math.cos(s) * r, y + Math.sin(s) * r + R * (0.12 + 0.3 * v), 0.75, 0, 6.3); k.fill();
}
}
k.globalAlpha = 1;
};
/* roket naik dengan ekor lembut */
const naik = (k, x, y, tinggi, u) => {
if (u <= 0 || u >= 1) return;
const pos = (v) => { const e = 1 - Math.pow(1 - Math.max(0, v), 2); return [x + Math.sin(e * 3) * 3 * (1 - e), y + tinggi * (1 - e)]; };
k.lineCap = 'round'; k.strokeStyle = '#FFE9BD';
for (let a = 0; a < 6; a++) { const p = pos(u - 0.05 * (a + 1)), q = pos(u - 0.05 * a); k.globalAlpha = 0.8 * (1 - a / 6) * Math.min(1, (1 - u) * 5); k.lineWidth = 1.6 - a * 0.2; k.beginPath(); k.moveTo(p[0], p[1]); k.lineTo(q[0], q[1]); k.stroke(); }
k.globalAlpha = 1;
};
const TEROMPET = "<svg width='100%' height='100%' style='display:block;overflow:visible' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 16'><path d='M1 9.8L14.4 2.4V14.2L1 11.4Z' fill='#C2453B'/><path d='M4.6 7.8L7.6 6.1V12.8L4.6 12.2ZM10.6 4.5L13 3.1V13.9L10.6 13.4Z' fill='#E9B949'/><ellipse cx='14.6' cy='8.3' rx='1.9' ry='6' fill='#8E1418'/></svg>";
const diam = matchMedia('(prefers-reduced-motion: reduce)');
const lepas = (this.tbLepas = []);
const dengar = (el, nama, f, o) => { el.addEventListener(nama, f, o); lepas.push(() => el.removeEventListener(nama, f, o)); };
const lapis = (kanvas) => {
let bintik = [], bunga = [], jalan = 0, w = 0, h = 0, k = null;
const siap = () => {
if (w === kanvas.offsetWidth && h === kanvas.offsetHeight && k) return;
w = kanvas.offsetWidth; h = kanvas.offsetHeight;
const r = Math.min(2, window.devicePixelRatio || 1);
kanvas.width = w * r; kanvas.height = h * r;
k = kanvas.getContext('2d'); k.setTransform(r, 0, 0, r, 0, 0);
};
let lalu = 0;
const gambar = (t) => {
const d = Math.min(2.4, lalu ? (t - lalu) / 16.7 : 1); lalu = t;
k.clearRect(0, 0, w, h);
const sisa = [];
bintik.forEach((p) => {
if (p.tunda > 0) { p.tunda -= d; sisa.push(p); return; }
if (p.jejak) { p.jejak.push(p.x, p.y); if (p.jejak.length > p.pj) p.jejak.splice(0, 2); }
p.vx *= Math.pow(p.seret, d); p.vy = p.vy * Math.pow(p.seret, d) + p.berat * d;
p.x += p.vx * d; p.y += p.vy * d; p.umur -= p.susut * d;
if (p.umur <= 0 || p.y > h + 12) return;
k.globalAlpha = Math.min(1, p.umur * 1.4);
if (p.kertas) {
p.putar += p.laju * d; k.save(); k.translate(p.x + Math.sin(p.putar) * 3, p.y); k.rotate(p.putar);
k.fillStyle = p.warna; k.fillRect(-p.uk, -p.uk * 0.45 * Math.abs(Math.cos(p.putar)) - 0.4, p.uk * 2, p.uk * 0.9 * Math.abs(Math.cos(p.putar)) + 0.8); k.restore();
} else {
const g = p.jejak, m = g.length / 2, terang = Math.min(1, p.umur * 1.5) * (p.umur < 0.45 ? 0.7 + 0.3 * Math.sin(p.umur * 60 + p.fase) : 1);
k.strokeStyle = p.warna; k.lineCap = 'round'; k.lineJoin = 'round';
for (let a = 0; a < 3; a++) {
const dari = Math.floor((m * a) / 3);
k.globalAlpha = Math.max(0, terang * (0.22 + a * 0.36)); k.lineWidth = p.uk * (0.55 + a * 0.24);
k.beginPath(); k.moveTo(g[dari * 2] ?? p.x, g[dari * 2 + 1] ?? p.y);
for (let b = dari + 1; b < Math.min(m, Math.floor((m * (a + 1)) / 3) + 1); b++) k.lineTo(g[b * 2], g[b * 2 + 1]);
if (a === 2) k.lineTo(p.x, p.y);
k.stroke();
}
}
sisa.push(p);
});
bintik = sisa.concat(baru); baru = []; k.globalAlpha = 1;
bunga = bunga.filter((f) => t - f.awal < 2900);
bunga.forEach((f) => mekar(k, f.x, f.y, f.R, f.warna, (t - f.awal) / 2900, f.benih));
if (bintik.length || bunga.length) { jalan = requestAnimationFrame(gambar); } else { jalan = 0; lalu = 0; k.clearRect(0, 0, w, h); }
};
let baru = [];
const mulai = (isi) => { if (diam.matches) return; siap(); if (jalan) { baru = baru.concat(isi); } else { bintik = isi; lalu = 0; jalan = requestAnimationFrame(gambar); } };
const ledak = (x, y, besar) => { if (diam.matches) return; siap(); bunga.push({ x, y, R: besar ? 62 : 42, warna: 3, benih: Math.random() * 6, awal: performance.now() }); if (!jalan) { jalan = requestAnimationFrame(gambar); } };
const percik = (x, y, n) => {
const isi = [];
for (let i = 0; i < n; i++) {
const s = (i / n) * Math.PI * 2 + Math.random() * 0.3, v = 1.7 + Math.random() * 1.3;
isi.push({ x, y, vx: Math.cos(s) * v, vy: Math.sin(s) * v, seret: 0.93, berat: 0.03, umur: 0.9, susut: 0.034, uk: 1.4, warna: ['#E9B949', '#C98A1B', '#D9573F'][i % 3], jejak: [], pj: 10, fase: 0 });
}
mulai(isi);
};
const kertas = (n, terompet) => {
if (diam.matches) return; siap();
/* terompet mengintip dari balik halaman putih, meniup, lalu masuk lagi; selalu di belakang teks */
if (terompet && langit) [true, false].forEach((kiri) => {
const el = document.createElement('span'); el.style.cssText = 'position:absolute;z-index:1;width:62px;height:50px;bottom:' + (hero ? 19 : 0) + 'px;' + (kiri ? 'left:-6px' : 'right:-6px'); el.innerHTML = TEROMPET; langit.appendChild(el);
const s = kiri ? 1 : -1, tf = (x, y, r, k) => ({ transform: 'scaleX(' + s + ') translate(' + x + 'px,' + y + 'px) rotate(' + r + 'deg) scale(' + k + ')' });
el.animate([tf(-60, 44, 10, 0.8), { ...tf(0, 0, -34, 1), offset: 0.12 }, { ...tf(-3, 3, -38, 0.94), offset: 0.17 }, { ...tf(3, -4, -34, 1.14), offset: 0.21 }, { ...tf(0, 0, -36, 1), offset: 0.3 }, { ...tf(3, -3, -34, 1.12), offset: 0.36 }, { ...tf(0, 0, -36, 1), offset: 0.45 }, { ...tf(2, -3, -34, 1.1), offset: 0.52 }, { ...tf(0, 0, -36, 1), offset: 0.62 }, { ...tf(0, 0, -34, 1), offset: 0.82 }, tf(-60, 44, 6, 0.85)], { duration: 3200, easing: 'ease-in-out' }).onfinish = () => el.remove();
});
const isi = [];
for (let i = 0; i < n; i++) {
const kiri = i % 2;
isi.push({ kertas: true, tunda: (terompet ? 26 : 0) + Math.random() * (terompet ? 56 : 16), x: terompet ? (kiri ? 50 : w - 50) : kiri ? -4 : w + 4, y: terompet ? (hero ? hero.offsetHeight - 62 : h * 0.2) + Math.random() * 12 : h * 0.34 + Math.random() * 30, vx: (kiri ? 1 : -1) * (2 + Math.random() * 4.6), vy: -5.4 - Math.random() * 4.6, seret: 0.982, berat: 0.15, umur: 1.5, susut: 0.0085, putar: Math.random() * 6, laju: 0.08 + Math.random() * 0.14, uk: 2.4 + Math.random() * 1.6, warna: ['#E9B949', '#FFD66B', '#C2453B', '#8E1418', '#F6B8A4', '#0F8A5F'][i % 6] });
}
mulai(isi);
};
lepas.push(() => cancelAnimationFrame(jalan));
return { ledak, percik, kertas };
};
const A = depan ? lapis(depan) : null;
const titik = (e, el) => { const r = el.getBoundingClientRect(), s = r.width / el.offsetWidth || 1; return [(e.clientX - r.left) / s, (e.clientY - r.top) / s]; };
const kilat = () => { akar.classList.add('tb-kilat'); const j = setTimeout(() => akar.classList.remove('tb-kilat'), 1300); lepas.push(() => clearTimeout(j)); };
dengar(akar, 'pointerdown', (e) => {
const kena = e.target.closest('a,button,input,textarea,[role="switch"]');
if (hero && hero.contains(e.target) && mode !== 'tenang' && !(kena && kena !== akar)) {
const [x, y] = titik(e, hero); akar.dispatchEvent(new CustomEvent('petasan', { detail: { x, y, besar: hero.offsetHeight > 300 } })); kilat(); return;
}
/* bagian kosong halaman putih: lepaskan satu lampion */
const alas = akar.querySelector('.panel > .tb-alas');
if (alas && !kena && mode !== 'tenang' && alas.parentElement.contains(e.target)) { const [x, y] = titik(e, alas); akar.dispatchEvent(new CustomEvent('lampion', { detail: { x, y } })); return; }
if (A && kena && !kena.matches('input,textarea') && !kena.closest('.keypad')) { const [x, y] = titik(e, akar); A.percik(x, y, mode === 'tenang' ? 6 : 12); }
});
/* berulang dengan jeda, hanya saat layar terlihat */
const nanti = (f, t) => { const j = setTimeout(f, t); lepas.push(() => clearTimeout(j)); };
const ulang = (aksi, tiap) => {
if (!('IntersectionObserver' in window)) return;
let jam = 0;
const putar = (ke) => { if (!document.hidden && !diam.matches) aksi(ke); jam = setTimeout(() => putar(ke + 1), tiap); };
const lihat = new IntersectionObserver((d) => { const ya = d[d.length - 1].isIntersecting; if (ya && !jam) { jam = setTimeout(() => putar(0), 450); } else if (!ya) { clearTimeout(jam); jam = 0; } }, { threshold: 0.4 });
lihat.observe(akar); lepas.push(() => { lihat.disconnect(); clearTimeout(jam); });
};
if (mode === 'splash') ulang(kilat, 8600);
if (mode === 'pesta' && A) ulang((ke) => { A.kertas(ke ? 44 : 64, true); kilat(); }, 9000);
/* latar tetap di tempat saat halaman digulir */
const alasGulir = akar.querySelector('.panel > .tb-alas');
if (alasGulir) dengar(alasGulir.parentElement, 'scroll', () => { alasGulir.style.transform = 'translateY(' + alasGulir.parentElement.scrollTop + 'px)'; }, { passive: true });
/* ikon melompat bergiliran seperti gelombang, lalu berhenti sebentar */
if (mode === 'biasa' || mode === 'pesta') {
const ikon = [...akar.querySelectorAll('.panel img')].filter((i) => i.offsetWidth >= 18 && i.offsetWidth <= 48 && !i.closest('.map,.sheet')).slice(0, 14);
if (ikon.length) ulang(() => ikon.forEach((el, i) => el.animate([{ transform: 'none' }, { transform: 'translateY(-4px) rotate(-7deg)', offset: 0.35 }, { transform: 'translateY(0) rotate(5deg)', offset: 0.65 }, { transform: 'none' }], { duration: 720, delay: 900 + i * 110, easing: 'ease-in-out' })), 7800);
}
/* geser untuk terima: kenop benar-benar bisa ditarik */
const kenop = akar.querySelector('a > .nudge');
if (kenop && A) {
const jalur = kenop.parentElement; let awal = null, gerak = 0, tuntas = false, geser = false;
jalur.style.touchAction = 'pan-y'; jalur.setAttribute('draggable', 'false');
const maks = () => jalur.clientWidth - kenop.offsetWidth - 8;
const skala = () => jalur.getBoundingClientRect().width / jalur.offsetWidth || 1;
dengar(jalur, 'dragstart', (e) => e.preventDefault());
dengar(jalur, 'pointerdown', (e) => { awal = e.clientX; gerak = 0; geser = false; kenop.style.animation = 'none'; kenop.style.transition = 'none'; });
dengar(window, 'pointermove', (e) => { if (awal === null) return; gerak = Math.max(0, Math.min(maks(), (e.clientX - awal) / skala())); if (gerak > 5) geser = true; kenop.style.transform = 'translateX(' + gerak + 'px)'; });
const lepasJari = () => {
if (awal === null) return; awal = null; kenop.style.transition = 'transform .25s ease';
if (gerak > maks() * 0.62) {
tuntas = true; kenop.style.transform = 'translateX(' + maks() + 'px)';
A.ledak(jalur.offsetLeft + jalur.offsetWidth - 40, akar.offsetHeight - 90, true); A.kertas(40);
const j = setTimeout(() => { jalur.click(); tuntas = false; }, diam.matches ? 0 : 620); lepas.push(() => clearTimeout(j));
} else { kenop.style.transform = 'none'; }
};
dengar(window, 'pointerup', lepasJari); dengar(window, 'pointercancel', lepasJari);
dengar(jalur, 'click', (e) => { if (geser) { geser = false; if (e.isTrusted) { e.preventDefault(); e.stopPropagation(); } } }, true);
}
/* strip hitung mundur: kembang api menyala di layar ini */
const strip = akar.querySelector('.tb-hm');
if (strip && A) dengar(strip, 'click', () => {
akar.dispatchEvent(new CustomEvent('kurir'));
kilat();
[[90, 210, 0], [270, 160, 260], [180, 300, 560], [70, 420, 820], [290, 380, 1050]].forEach(([x, y, t], i) => nanti(() => A.ledak(x, y, i % 2 === 0), t));
A.kertas(48);
});
/* hitung mundur ke 1 Januari 2027 */
const angka = akar.querySelectorAll('[data-hm]');
if (angka.length) {
const hitung = () => {
const s = ((x) => (x > 0 ? x : 432000 + (x % 432000)))(Math.floor((new Date(2027, 0, 1) - new Date()) / 1000));
const isi = { h: Math.floor(s / 86400), j: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, d: s % 60 };
angka.forEach((el) => { const v = String(isi[el.getAttribute('data-hm')]).padStart(2, '0'); if (el.textContent !== v) { el.textContent = v; if (!diam.matches) el.animate([{ transform: 'translateY(-45%)', opacity: 0.2 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'ease-out' }); } });
};
hitung(); const j = setInterval(hitung, 1000); lepas.push(() => clearInterval(j));
}
}
renderVals() {
return {};
}
}
return Component;});
