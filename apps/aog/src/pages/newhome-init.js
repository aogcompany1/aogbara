// 새 홈페이지 동작 (슬라이드, 브랜드 줄, 서비스 칸, 연도별 현장, 문의 폼)
let started=false
export default function init(){
  if(started)return
  started=true

{
  /* 폰·태블릿은 작은 사진(-m) */
  const MOB=matchMedia('(max-width:820px)').matches;
  const pic=f=>MOB&&/\.jpg$/.test(f)?f.replace(/\.jpg$/,'-m.jpg'):f;
  if(MOB)document.querySelectorAll('#slides img[src]').forEach(i=>{i.src=pic(i.getAttribute('src'))});
  const imgs=[...document.querySelectorAll('#slides img')],dots=document.getElementById('dots');
  let cur=0,timer=null;
  dots.innerHTML=imgs.map((_,i)=>`<button type="button" aria-label="${i+1}번 사진" aria-pressed="${i===0}"></button>`).join('');
  const load=i=>{const im=imgs[i];if(im&&!im.getAttribute('src')&&im.dataset.src)im.src=pic(im.dataset.src);return im};
  const ready=im=>im.complete&&im.naturalWidth>0;
  const swap=i=>{imgs[cur].classList.remove('on');cur=i;imgs[cur].classList.add('on');dots.querySelectorAll('button').forEach((b,k)=>b.setAttribute('aria-pressed',k===cur));load((cur+1)%imgs.length)};
  const show=i=>{const im=load(i);if(ready(im))swap(i);else im.addEventListener('load',()=>swap(i),{once:true})};
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const start=()=>{if(!reduce)timer=setInterval(()=>show((cur+1)%imgs.length),5500)};
  dots.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;clearInterval(timer);show([...dots.children].indexOf(b));start()});
  start();

  /* 투입했던 현장과 브랜드: 이름을 더하려면 아래 목록에 한 칸만 추가하세요. 한글 설명이 있으면 ['영문','한글'] */
  const BR=[
    [["GOYARD"], ["CHANEL"], ["HERMÈS"], ["LOUIS VUITTON"], ["DIOR"], ["BOTTEGA VENETA"], ["SWAROVSKI"], ["BREITLING"], ["BULGARI"], ["CELINE"], ["PATEK PHILIPPE"], ["DAMIANI"], ["LONGCHAMP"], ["BURBERRY"], ["BACCARAT"], ["STONE ISLAND"], ["DIESEL"], ["UGG"], ["PORSCHE"], ["BMW"], ["LAND ROVER"], ["BENTLEY"], ["SULWHASOO", "설화수"], ["SUECOMMA BONNIE", "슈콤마보니"]],
    [["KOREA BLOCKCHAIN WEEK", "코리아블록체인위크"], ["KBW IMPACT"], ["APPLE", "VIP 행사"], ["PARIS SAINT-GERMAIN", "서울 매장 행사"], ["SEOUL FASHION WEEK", "서울패션위크"], ["모터쇼", "포르쉐 부스 · 일산"], ["HYUNDAI CARD", "전시 · 공연 VIP 부스"], ["SAMSUNG", "갤럭시 행사 · 가족 행사"], ["NETFLIX", "넷플릭스코리아"], ["SK", "홍대 플래그십"], ["MUSINSA", "홍대"], ["KOLON", "런칭 행사"], ["NU SKIN", "킨텍스 행사"], ["BMW 7", "런칭 · 영종도"], ["LAND ROVER", "시승 드라이브"], ["PORSCHE", "기공식 · 성수 행사"], ["KIA", "EV4 행사 · 광명 콘서트"], ["SIMMONS", "이천 시몬스 테라스"], ["DISNEY", "성수 팝업스토어"], ["슈퍼모델 선발대회"], ["블록체인 행사", "워커힐"], ["COEX 행사"], ["까사포페", "가구 브랜드 행사"], ["서울식품유통대전"], ["드림고", "코엑스"]],
    [["청룡영화상"], ["FANDING", "팬 행사"], ["팬미팅 · 팬사인회"], ["콘서트 VIP 부스"], ["송파낭만페스타"], ["노원 인상파전", "작품 야간 경호"], ["전국노래자랑", "장충체육관"], ["반얀트리 풀파티"], ["당현천 벚꽃음악회"], ["철원 DMZ 락페스티벌"], ["리스닝 이벤트"]],
    [["송파문화재단"], ["노원문화재단"], ["리움미술관"], ["예술의전당"], ["서울시립미술관"], ["DDP", "동대문디자인플라자"], ["COEX"], ["KINTEX"], ["WALKERHILL", "그랜드 워커힐 서울"], ["THE HYUNDAI SEOUL", "더현대 서울"], ["LOTTE AVENUEL", "롯데 에비뉴엘"], ["SHINSEGAE", "신세계백화점 강남"], ["GALLERIA", "갤러리아 명품관"], ["INCHEON AIRPORT", "인천공항 면세점 명품관"], ["THE SHILLA", "신라호텔"], ["JOSUN PALACE", "조선 팰리스"]]
  ];
  const BRN=['명품 브랜드','기업 · 전시 · 컨퍼런스','공연 · 문화 행사','공공 · 문화기관 · 주요 행사장'];
  const li=x=>`<li${/[가-힣]/.test(x[0])?' class="ko"':''}>${x[0]}${x[1]?`<small>${x[1]}</small>`:''}</li>`;
  const rows=document.getElementById('brows');
  rows.innerHTML=BR.map((g,i)=>`<div class="brow"><h3>${BRN[i]}</h3><div class="tr"><ul style="--dur:${Math.max(24,g.length*3.2)}s">${g.map(li).join('')}</ul></div></div>`).join('');
  const fitB=()=>rows.querySelectorAll('.brow').forEach((r,i)=>{const ul=r.querySelector('ul'),tr=r.querySelector('.tr');ul.innerHTML=BR[i].map(li).join('');ul.classList.add('still');if(ul.scrollWidth>tr.clientWidth){ul.innerHTML+=ul.innerHTML;ul.classList.remove('still')}});
  fitB();addEventListener('resize',fitB);

  const svc=[['경호','VIP·주요 인사 근접 경호','bvlgari-cd-1','22% 30%','escort'],['경비 · 매장 상주','매장·시설 상주 보안','goyard','25% 50%','security'],['의전 · 수행','귀빈 도착부터 이동·일정 동행까지','svc-river','62% 50%','protocol'],['행사','팝업·론칭의 줄과 혼잡 관리','queue','80% 50%','event'],['레드카펫 · 포토월','행사장 동선과 포토월 관리','psg','60% 50%','event'],['발렛','브랜드 행사와 매장 차량 관리','valet','30% 50%','valet'],['드라이버','의전 차량 운행','supercar','','driver'],['학생 야간 지도','수학여행·단체 숙박 학생 야간 안전 지도','bg-left2','38% 60%','security'],['팝업·전시 야간 보안','영업 종료 후 팝업·전시 설치물 야간 상주','bvlgari','','security'],['쥬얼리 촬영','고가 쥬얼리 촬영 현장 상주 보안','jewelry','','security'],['출입 통제','행사장 입구 신원 확인과 안내','kia-musinsa','','event'],['설치·사전 경비','행사 전 설치부터 철수까지 현장을 지킵니다','setup','100% 50%','event']];
  document.getElementById('svcList').innerHTML=svc.map(s=>`<a href="/services/${s[4]}/"><img src="${pic('/site/'+s[2]+'.jpg')}" alt="" loading="lazy"${s[3]?` style="object-position:${s[3]}"`:''}><div><h3>${s[0]}</h3><p>${s[1]}</p></div></a>`).join('');

  /* 연도별 현장: 일정표로 확인한 곳만. ph에 사진 파일 이름을 넣으면 클릭했을 때 보여요 (예: ph:['works/ddp-chanel-1.jpg']) */
  const W={
    2026:[
      ['명품·브랜드',[
        ['고야드 매장 상주 가드','신세계 강남 등 전국 5개 매장',['goyard.jpg']],
        ['DDP 샤넬 행사','5월 25~26일 · 주·야간 경호',[]],
        ['DDP 에르메스 행사','DDP',[]],
        ['샤넬 팝업','주·야간 상주 경비',[]],
        ['샤넬 DJ 이벤트','신세계 강남 · 잠실 에비뉴엘',[]],
        ['샤넬 행사','11월 행사 경호',[]],
        ['샤넬 쥬얼리 촬영','촬영 현장 경호',[]],
        ['고야드 팝업','신세계 강남 1층',['goyard-popup.jpg']],
        ['불가리 팝업','잠실 · 11월 · 주·야간 상주 경비',['bvlgari-jamsil.jpg','bvlgari.jpg']],
        ['불가리 행사','청담 · 10월 28일 · 대기 줄 안내',['bvlgari-cd-1.jpg']],
        ['루이비통','도산 · 3~4월 · 매장 출입 안내',['lv-1.jpg','lv-2.jpg']],
        ['셀린느 행사','행사 경호',[]],
        ['다미아니 행사','23명 투입',[]],
        ['롱샴 포토콜','행사 경호',[]],
        ['UGG 팝업','북촌',[]],
        ['보테가 베네타','성수 · 1월 28일',['bottega-26.jpg','bottega-26-2.jpg']],
        ['무신사 개러지 TAKE STAGE','홍대 · 3월 1일',['musinsa-garage.jpg']],
        ['더 퍼스트 팬 팝업','7월 2일',['firstfan.jpg']],
        ['아리랑 소주 출시 행사','아베크 청담 · 8월 15일 · 입장 줄 안내',['arirang.jpg']],
        ['까사포페 행사','11월 24~25일 · 35명 투입',['fope.jpg']]]],
      ['자동차 브랜드',[
        ['BMW','발렛 · 의전 드라이버',[]],
        ['지커 강남센터 오픈','5월 6일',['zeekr.jpg']]]],
      ['기업·전시',[
        ['KBW 2026','코리아블록체인위크 · 워커힐 · 9월 29~30일',['kbw26-3.jpg','kbw26-2.jpg','kbw26-4.jpg']]
      ]],
      ['문화·행사',[
        ['한복문화주간','국립중앙박물관 · 10월 21일 · 행사 경호',['hanbok-day.jpg','hanbok-2.jpg','hanbok.jpg']],
        ['머니픽 페스타','10월 18일 · 공연장 행사 경호',['moneypick.jpg']],
        ['여의도 불꽃축제','9월 5일 · 라운지 출입 관리',['fireworks-1.jpg','fireworks-2.jpg']],
        ['노원문화재단 인상파전','작품 야간 경호 · 2025.12~2026.5',['nowon.jpg']],
        ['가구박물관 행사','행사 경호',[]],
        ['코엑스 행사','행사 경호',[]]]]],
    2025:[
      ['명품·브랜드',[
        ['갤러리아 샤넬','10월 16일',['galleria-1.jpg','galleria-2.jpg']],
        ['설화수','잠실 에비뉴엘 · 4월 10일',['sulwha25.jpg']],
        ['슈콤마보니','무신사 스토어 성수 · 3월 18일',['shu-1.jpg','shu-2.jpg']],
        ['폴로 랄프 로렌 행사','한남동 · 3월 26일',['polo-1.jpg','polo-2.jpg']],
        ['펜디 행사','앤더슨씨 성수 · 3월 29~31일',['fendi-1.jpg','fendi-2.jpg']],
        ['포멜라토 팝업','4월 30일',['pomellato.jpg']],
        ['롱샴 팝업','신세계 강남 · 6월 4일',['longchamp.jpg']],
        ['더현대 포토콜','7월',[]],
        ['디올 〈디자이너 오브 드림스〉','DDP · 4월 19일',['dior-ddp.jpg']],
        ['파텍필립','가드',[]],
        ['디올','4월 23일 · 야간 보안',[]],
        ['샤넬 하이주얼리 팝업','성수 · 4월 · 주·야간 보안',[]],
        ['샤넬 명동 롯데','6월 20일 · 행사 경호',['chanel-lotte.jpg','chanel-lotte-2.jpg']],
        ['샤넬 신세계 강남','6월 21일 · 행사 경호',[]],
        ['다미아니','9월 14일 · 야외 행사장',['damiani.jpg']],
        ['락피쉬웨더웨어','도산 · 9월 29일',['rockfish.jpg']],
        ['샤넬 명동 에비뉴엘','10월 18일 · 매장 경호',['chanel-avenuel.jpg']],
        ['샤넬 더 헤리티지','신세계 · 10월 24일',['chanel-heritage.jpg']],
        ['샤넬 판교 현대 팝업','12월 6일',['pangyo-25.jpg']],
        ['백화점 3곳 연속 행사','잠실 에비뉴엘 · 명동 롯데 · 신세계 강남',[]]]],
      ['자동차 브랜드',[
        ['기아 EV4 × 무신사 팝업','성수 · 4월 4일',['kia-musinsa.jpg']],
        ['기아 EV4','하남 행사',[]]]],
      ['기업·전시',[
        ['애플 VIP 행사','9월 15~19일',[]],
        ['KBW IMPACT','코리아블록체인위크 · 9월 22~23일',['kbw25-1.jpg','kbw25-2.jpg','kbw25-3.jpg']],
        ['서울패션페스타','DDP · 9월 18일 · 야간 경비',['sff-2.jpg']],
        ['빗썸 삼성점','9월 25일 · 행사 경호',['bithumb.jpg']],
        ['CJ온스타일 컴온스타일','4월 3일 · 행사장 출입 관리',['cj.jpg']],
        ['드리미 매장 오픈','4월 11일',['dreame.jpg']],
        ['AI World 2025','컨퍼런스 입구 안내',['aiworld.jpg']],
        ['서울식품유통대전','5월',[]],
        ['성수 야간 행사','7월 5일',[]]]],
      ['문화·행사',[
        ['월드 K-POP 페스티벌','DDP · 12월 31일 · 공연 경호',['wkf-2.jpg','wkf-1.jpg']],
        ['송파낭만페스타','송파문화재단 · 10월 11일',['songpa-1.jpg','songpa-2.jpg']],
        ['당현천 벚꽃음악회','4월 4일 · 공연 경호',['dang-1.jpg','dang-2.jpg']],
        ['철원 DMZ 피스트레인 뮤직페스티벌','6월 13일',['dmz-1.jpg','dmz-2.jpg']],
        ['서울시립미술관','5월 29일 · 행사 경호',['sema.jpg']],
        ['해피뉴리클 콘서트','이화여대 대강당 · 1월 18일',['ewha.jpg']],
        ['영등포 버스킹','6월 28일',['busking.jpg']],
        ['아티스트 리스닝 이벤트','성수 · 7월 8일',['listening.jpg']],
        ['석촌호수 행사','잠실',[]],
        ['워커힐 블록체인 행사','워커힐',[]],
        ['롯데월드몰 행사','잠실 · 잔디광장 야간 설치 경비',['lawn-night.jpg']],
        ['광화문광장 행사','9월 · 10월',['gwanghwamun-2.jpg','gwanghwamun.jpg']],
        ['삼성 가족 행사','10월 16일',[]],
        ['VIP 수행','9~10월 일정 수행',[]],
        ['팬딩(Fanding) 행사','행사 경호',[]]]]],
    2024:[
      ['명품·브랜드',[
        ['파리 생제르맹(PSG) 서울','3월 · 레드카펫·포토월',['psg.jpg','psg-2.jpg']],
        ['샤넬 매장 가드','6월 27일',['chanel-store-1.jpg','chanel-store-2.jpg']],
        ['보테가 베네타 행사','성수 · 8월 · 야간 행사 경호',['bottega.jpg']],
        ['생로랑 행사','윤보선 고택 · 8월 31일',['ysl.jpg']],
        ['샤넬 파인 주얼리 팝업','성수 · 7월 3일 · 의전·수행',[]],
        ['설화수 포토콜','롯데 에비뉴엘 잠실 · 8월 29일',['sulwhasoo.jpg']],
        ['샤넬 DJ 이벤트','신세계 강남 · 9월 26일',['chanel-ssg-2.jpg','chanel-ssg-3.jpg']],
        ['샤넬 에비뉴엘','9월 27일',['chanel-av24-1.jpg','chanel-av24-2.jpg']],
        ['브라이틀링 포토콜','롯데 에비뉴엘 잠실 · 10월 7일',['breitling.jpg','breitling-2.jpg']],
        ['스와로브스키','성수 · 10월 17일',['swarovski.jpg']],
        ['메종 키츠네','신사 · 10월 24일',['kitsune.jpg']],
        ['샤넬 파인 주얼리','신세계 강남 · 11월 8일',['chanel-fj-1.jpg','chanel-fj-2.jpg']],
        ['샤넬 한강 행사','11월 11일 · 경호 · 발렛',['valet.jpg']],
        ['샤넬 신세계 강남','11월 15일 · 매장 가드',['chanel-1115-1.jpg','chanel-1115-2.jpg']],
        ['샤넬 백화점 매장','11월 19일 · 매장 가드',['chanel-1119-1.jpg','chanel-1119-2.jpg']],
        ['샤넬 신세계백화점','11월 22일',['chanel-1122.jpg']],
        ['신세계백화점 명품관 야간','11월 22일 · 야간 보안',['vca-night.jpg']],
        ['압구정 현대 포토월','행사 경호',[]],
        ['명동 행사','행사 경호',[]],
        ['성수 행사','12월 11일 · 대기 줄 관리',['seongsu-1211.jpg']]]],
      ['기업·전시',[
        ['숭실 개교 127주년 행사','더 플라자 · 10월 10일',['soongsil-1.jpg','soongsil-2.jpg']],
        ['에스콰이어 타운하우스 2024','성수 · 11월 7일',['esquire-1.jpg','esquire-2.jpg']]]],
      ['문화·행사',[
        ['홍대 티팩토리','7월 25일 · 행사장 안전 관리',['tfactory.jpg']],
        ['오버더피치 행사','안전요원',[]],
        ['노원어린이극장 공연','공연 경호',[]],
        ['인도네시아 · 필리핀 공연','공연 경호',[]],
        ['순천 · 춘천 지방 행사','행사 경호',[]],
        ['속초 라마다','야간 경비',[]],
        ['팬딩(Fanding) 행사','행사 경호',[]]]]],
    2023:[
      ['명품·브랜드',[
        ['고야드 야외시설물 상주가드','11월 · 광장 조형물',['goyard-plaza.jpg']],
        ['샤넬','에비뉴엘 · 청담 · 신세계 강남 · 더현대 · 판교·압구정 현대 · 대구 신세계',[]],
        ['샤넬 코코 팝업','신세계 강남 · 10월',[]],
        ['샤넬 어린이대공원 행사','하루 20~30명 · 7월',[]],
        ['샤넬 한강 행사','주간 11명 · 야간 4명',[]],
        ['인천공항 샤넬','12월',[]],
        ['루이비통 팝업','롯데월드타워 · 7~8월',[]],
        ['루이비통 도산공원','주·야간 보안',[]],
        ['루이비통 청담','차량 통제 · 동선 안내',[]],
        ['디올 성수 행사','주간 8명 · 야간 4명',[]],
        ['에르메스','신라호텔 행사',[]],
        ['파텍필립 전시','조선 팰리스 · 갤러리아',[]],
        ['버버리 팝업','성수 · 11월 · 한 달 상주',['burberry-23.jpg']],
        ['셀린느 미디어데이','11명',[]],
        ['디젤 행사','한남동 · 주·야간',[]],
        ['스톤아일랜드','행사 · 발렛',[]],
        ['메종 바카라','행사 경호',[]],
        ['인천공항 면세점 명품관','8~10월 상주',[]],
        ['갤러리아 압구정','팝업 · 상주',[]],
        ['롯데 명동 본점','매장 가드',[]],
        ['디즈니 팝업','성수',[]],
        ['무신사','홍대 · 14명',[]],
        ['SK 플래그십','홍대 · 7~9월 상주',[]],
        ['삼성 갤럭시','성수 행사 · 스튜디오',[]],
        ['넷플릭스코리아','행사 경호',[]],
        ['코오롱 런칭 행사','행사 경호',[]],
        ['서울패션위크','동대문 DDP',[]]]],
      ['자동차 브랜드',[
        ['레인지로버','시승 셔틀 · 드라이버 · 최대 10명',[]],
        ['포르쉐','모터쇼 부스 · 성수 행사 · 기공식',[]],
        ['BMW','의전 드라이버',[]]]],
      ['기업·전시',[
        ['포제스 한강 견본주택','광진 · 12월 25일',['posses.jpg']]]],
      ['문화·행사',[
        ['플라시도 도밍고 내한공연','코엑스 D홀 · 11월 18일',['domingo-1.jpg','domingo-2.jpg']],
        ['리움미술관','24명',[]],
        ['예술의전당','가드',[]],
        ['서울미술관','전시 세팅 가드',[]],
        ['청룡영화제','메인 드라이버',[]],
        ['현대카드','공연 VIP 부스 · 이태원 전시',[]],
        ['코리아블록체인위크','10명',[]],
        ['드림고 행사','코엑스 · 11월',[]],
        ['경복궁','주·야간 가드',[]],
        ['남산서울타워 포토콜','17명',[]],
        ['장충체육관 행사','전국노래자랑 등',[]],
        ['전쟁기념관 행사','용산 · 10명',[]],
        ['뉴스킨 행사','킨텍스 · 13명',[]],
        ['용평리조트','연중 근무',[]],
        ['이천 시몬스 테라스','12월',[]],
        ['DDP 연말 행사','17명 + 15명',[]],
        ['반얀트리 풀파티','8명',[]],
        ['팬딩(Fanding) 행사','행사 경호',[]],
        ['한화포레나 천안신부 행사','천안 · 11월 11일',['forena.jpg']]]]],
    2022:[
      ['명품·브랜드',[
        ['현대백화점 판교','매장 가드',[]],
        ['롯데 에비뉴엘 잠실','매장 가드',[]],
        ['갤러리아 압구정','매장 가드',[]],
        ['패션쇼 행사','행사 경호',[]]]],
      ['자동차 브랜드',[
        ['BMW 7시리즈 런칭','영종도',[]],
        ['레인지로버','시승 드라이브',[]],
        ['벤틀리','행사 발렛',[]]]],
      ['문화·행사',[
        ['여의도 더현대','팬사인회 · 촬영 현장',[]],
        ['수원컨벤션센터','행사 경호',[]],
        ['이천 시몬스 테라스','행사 경호',[]]]]]
  };
  /* 마지막 줄에 한 단어만 남지 않게: 끝 두 낱말을 붙임 */
  const NW='p,h2,h3,li,small,strong,figcaption,dd,.pcard small,.pnames p';
  const noWidow=root=>root.querySelectorAll(NW).forEach(el=>{
    if(el.closest('header,nav,.mq,.brands,.bar,.mnav,.yrs,dialog')||el.dataset.nw)return;
    const t=el.textContent.trim();if(t.length<14||t.split(/\s+/).length<3)return;
    const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);let n,last=null;while(n=w.nextNode())if(n.textContent.trim())last=n;
    if(!last)return;const v=last.textContent.replace(/\s+$/,''),i=v.lastIndexOf(' ');
    if(i>0&&v.length-i<=12){last.textContent=v.slice(0,i)+'\u00a0'+v.slice(i+1)+last.textContent.slice(v.length);el.dataset.nw=1}
  });
  const years=Object.keys(W).sort((a,b)=>b-a);
  const MORE=6;
  const cnt=y=>W[y].reduce((n,g)=>n+g[1].length,0);
  const SHOWNUM=false;const NUM={};{let n=0;years.forEach(y=>W[y].forEach((g,gi)=>g[1].forEach((x,k)=>x[2].forEach((f,i)=>{NUM[y+'|'+gi+'|'+k+'|'+i]=++n}))))}
  const yrs=document.getElementById('yrs'),yb=document.getElementById('ybody');
  yrs.innerHTML=years.map((y,i)=>`<button type="button" role="tab" id="t${y}" aria-controls="ybody" aria-selected="${i===0}" tabindex="${i===0?0:-1}" data-y="${y}">${y}<small>${cnt(y)}곳</small></button>`).join('');
  const showY=y=>{
    yrs.querySelectorAll('button').forEach(b=>{const on=b.dataset.y===y;b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
    yb.setAttribute('aria-labelledby','t'+y);if(typeof showM==='function')showM(y);
    setTimeout(()=>{noWidow(yb);noWidow(ym)});
    yb.innerHTML=W[y].map((g,gi)=>`<div class="grp"><h3>${g[0]}</h3><ul>${g[1].map((x,k)=>`<li${k>=MORE?' class="x"':''}><button type="button" data-y="${y}" data-g="${gi}" data-k="${k}"><div><b>${x[0]}</b><span>${x[1]}</span></div><i${x[2].length?'':' class="np"'}>${x[2].length?(SHOWNUM?'No.'+x[2].map((f,i)=>NUM[y+'|'+gi+'|'+k+'|'+i]).join('·'):'사진 '+x[2].length):'보기'} ›</i></button></li>`).join('')}</ul>${g[1].length>MORE?`<button type="button" class="more" aria-expanded="false">${g[0]} ${g[1].length-MORE}곳 더 보기</button>`:''}</div>`).join('');
  };
  const ym=document.getElementById('ymob');
  const showM=y=>{
    const it=[];W[y].forEach((g,gi)=>g[1].forEach((x,k)=>it.push([gi,k,x])));
    const ph=it.filter(i=>i[2][2].length),np=it.filter(i=>!i[2][2].length),M2=innerWidth>620?9:8;
    ym.innerHTML=`<div class="pcards">${ph.map(([gi,k,x],j)=>`<button type="button" class="pcard${j>=M2?' x':''}" data-y="${y}" data-g="${gi}" data-k="${k}"><span class="pimg"><img src="${pic('/site/'+x[2][0])}" alt="" loading="lazy">${x[2].length>1?`<em>${x[2].length}장</em>`:''}${SHOWNUM?`<b class="pno">No.${x[2].map((f,i)=>NUM[y+'|'+gi+'|'+k+'|'+i]).join('·')}</b>`:''}</span><strong>${x[0]}</strong><small>${x[1]}</small></button>`).join('')}</div>${ph.length>M2?`<button type="button" class="more2" aria-expanded="false">사진 있는 현장 ${ph.length-M2}곳 더 보기</button>`:''}${np.length?`<div class="pnames"><h3>그 밖의 투입 현장 ${np.length}곳</h3><p>${np.map(i=>i[2][0]).join('<i> · </i>')}</p></div>`:''}`;
  };
  ym.addEventListener('click',e=>{const m=e.target.closest('button.more2');if(!m)return;const o=ym.querySelector('.pcards').classList.toggle('open');m.setAttribute('aria-expanded',o);if(o)m.remove()});
  yrs.addEventListener('click',e=>{const b=e.target.closest('button');if(b)showY(b.dataset.y)});
  yb.addEventListener('click',e=>{const m=e.target.closest('button.more');if(!m)return;const g=m.closest('.grp');const o=g.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'접기':m.textContent;if(!o){showY(document.querySelector('#yrs [aria-selected=true]').dataset.y);document.getElementById('works').scrollIntoView()}});
  yrs.addEventListener('keydown',e=>{const i=years.indexOf(document.activeElement.dataset.y);if(i<0)return;let j=i;if(e.key==='ArrowRight')j=Math.min(i+1,years.length-1);else if(e.key==='ArrowLeft')j=Math.max(i-1,0);else return;e.preventDefault();showY(years[j]);document.getElementById('t'+years[j]).focus()});
  showY(years[0]);
  noWidow(document.body);

  const dlg=document.getElementById('ph');
  document.getElementById('works').addEventListener('click',e=>{
    const b=e.target.closest('button[data-k]');if(!b)return;
    const x=W[b.dataset.y][b.dataset.g][1][b.dataset.k];
    document.getElementById('phY').textContent=b.dataset.y;
    document.getElementById('phT').textContent=x[0];
    document.getElementById('phD').textContent=x[1];
    document.getElementById('phG').className='phg '+(x[2].length===1?'n1':x[2].length===3?'nm n3':x[2].length?'nm':'n0');
    document.getElementById('phG').innerHTML=x[2].length?x[2].map((f,i)=>{const im=`<img src="${pic('/site/'+f)}" alt="${x[0]} 현장 사진" loading="lazy">`;return SHOWNUM?`<figure class="pf">${im}<b class="pno">No.${NUM[b.dataset.y+'|'+b.dataset.g+'|'+b.dataset.k+'|'+i]}</b></figure>`:im}).join(''):`<div class="tcard"><small>${b.dataset.y} · ${W[b.dataset.y][b.dataset.g][0]}</small><strong>${x[0]}</strong><i></i><span>${x[1]}</span><em>A.O.G COMPANY · ALWAYS ON GUARD</em></div>`;
    document.getElementById('phF').textContent=x[2].length>1&&MOB?'옆으로 넘겨 보세요 · 사진 '+x[2].length+'장':'';document.getElementById('phG').scrollLeft=0;
    dlg.showModal();
  });
  document.getElementById('phX').addEventListener('click',()=>dlg.close());
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});


  const etc=document.getElementById('etcChk'),etcT=document.getElementById('etcTxt');etc.addEventListener('change',()=>{etcT.hidden=!etc.checked;if(etc.checked)etcT.focus()});
  /* 보내기: 견적 문의·지원하기 모두 여기 한 곳에서 보냄 (받는 방법을 바꿀 때 여기만 고치면 됨) */
  const SEND_TO='ops@aogcompany.co.kr';const PREVIEW=false;
  const deliver=(subject,lines,done,after)=>{
    if(PREVIEW){return}
    location.href='mailto:'+SEND_TO+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(lines.join('\n'));
    done.textContent='메일 앱이 열리면 보내기를 눌러 주세요. '+after;
  };
  const picked=name=>[...document.querySelectorAll('input[name='+name+']:checked')].map(c=>c.value);
  document.getElementById('f').addEventListener('submit',e=>{
    e.preventDefault();const dn=document.getElementById('done');
    const etc=document.getElementById('etcTxt').value.trim();
    const sv=picked('svc').map(v=>v==='기타'&&etc?'기타('+etc+')':v);
    const tel=document.getElementById('tel').value.trim();
    if(!tel){dn.textContent='연락받을 번호를 적어 주세요.';document.getElementById('tel').focus();return}
    deliver('[홈페이지 견적 문의] '+(sv[0]||'문의'),['필요한 서비스: '+(sv.join(', ')||'-'),'인원: '+(document.getElementById('cnt').value||'-'),'날짜: '+(document.getElementById('day').value||'-'),'연락받을 번호: '+tel],dn,'바로 상담은 02-6951-3636으로 연락 주세요.');
  });
  document.getElementById('jf').addEventListener('submit',e=>{
    e.preventDefault();const dn=document.getElementById('jdone');
    const nm=document.getElementById('jname').value.trim(),tel=document.getElementById('jtel').value.trim();
    if(!nm){dn.textContent='이름을 적어 주세요.';document.getElementById('jname').focus();return}
    if(!tel){dn.textContent='연락처를 적어 주세요.';document.getElementById('jtel').focus();return}
    const fd=picked('jfield');
    deliver('[홈페이지 지원] '+nm+(fd.length?' · '+fd.join(', '):''),['이름: '+nm,'연락처: '+tel,'희망 분야: '+(fd.join(', ')||'-'),'경력: '+(document.getElementById('jexp').value||'-'),'경력 내용: '+(document.getElementById('jnote').value.trim()||'-'),'시작 가능한 날: '+(document.getElementById('jday').value||'-'),'가능한 때: '+(picked('jwhen').join(', ')||'-')],dn,'궁금한 점은 010-3223-3632로 연락 주세요.');
  });


  /* 톡상담: PC는 오른쪽 작은 창(채널 홈), 막히면 새 탭. 폰·태블릿은 카카오톡 바로 열기 */
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[data-kakao]');if(!a)return;
    if(!matchMedia('(hover:hover) and (pointer:fine) and (min-width:941px)').matches)return;
    e.preventDefault();
    const w=420,h=680,l=Math.max(0,(screen.availWidth||screen.width)-w-40),t=Math.max(0,Math.round(((screen.availHeight||screen.height)-h)/2));
    const win=window.open('https://pf.kakao.com/_zxozxfn','aogkakao',`width=${w},height=${h},left=${l},top=${t},resizable=yes,scrollbars=yes`);
    if(!win||win.closed||typeof win.closed==='undefined')window.open('https://pf.kakao.com/_zxozxfn','_blank','noopener');else win.focus();
  });
  /* 폰·태블릿: 견적 문의·함께하기는 접어 두고 누르면 열기 */
  const FOLD=matchMedia('(max-width:940px)').matches;
  [['contact','견적 문의 작성하기'],['join','지원서 작성하기']].forEach(([id,t])=>{const sec=document.getElementById(id),f=sec.querySelector('form'),b=document.createElement('button');b.type='button';b.className='btn p fopen';b.textContent=t;f.before(b);if(FOLD)sec.classList.add('fold');b.addEventListener('click',()=>{sec.classList.remove('fold');const i=f.querySelector('input:not([type=checkbox]),select');i&&i.focus({preventScroll:true})})});
  const unfold=h=>{const x=h&&h.length>1&&document.getElementById(h.slice(1));if(x&&x.classList.contains('fold'))x.classList.remove('fold')};
  document.addEventListener('click',e=>{const a=e.target.closest('a[href="#contact"],a[href="#join"]');if(a)unfold(a.getAttribute('href'))});
  if(location.hash)unfold(location.hash);
  /* 폰·태블릿 메뉴 */
  const mb=document.querySelector('.mbtn'),mn=document.getElementById('mnav');
  const setM=o=>{if(o)mn.style.top=Math.max(0,document.querySelector('header').getBoundingClientRect().bottom)+'px';mn.hidden=!o;mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'메뉴 닫기':'메뉴 열기');document.documentElement.classList.toggle('mopen',o)};
  mb.addEventListener('click',()=>setM(mn.hidden));
  mn.addEventListener('click',e=>{if(e.target.closest('a'))setM(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mn.hidden){setM(false);mb.focus()}});
  addEventListener('resize',()=>{if(innerWidth>940&&!mn.hidden)setM(false)});
  /* 크루랑 화면 탭 */
  {const tl=document.querySelector('.crt'),tb=[...tl.querySelectorAll('[role=tab]')];
   const sel=i=>{tb.forEach((t,k)=>{const on=k===i;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;document.getElementById(t.getAttribute('aria-controls')).hidden=!on});tb[i].scrollIntoView({block:'nearest',inline:'nearest',behavior:'smooth'})};
   tl.addEventListener('click',e=>{const t=e.target.closest('[role=tab]');if(t)sel(tb.indexOf(t))});
   tl.addEventListener('keydown',e=>{const i=tb.indexOf(document.activeElement);if(i<0)return;let j=i;if(e.key==='ArrowRight')j=(i+1)%tb.length;else if(e.key==='ArrowLeft')j=(i-1+tb.length)%tb.length;else return;e.preventDefault();sel(j);tb[j].focus()});}
}

}
