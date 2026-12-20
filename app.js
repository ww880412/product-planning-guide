const icons = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  up: 'M12 20V4l-6 6m6-6 6 6',
  chevron: 'm9 6 6 6-6 6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4',
  moon: 'M20.8 14a9 9 0 0 1-11-11A9.25 9.25 0 1 0 20.8 14Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5',
  play:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M10 8l6 4-6 4Z',
  copy:'M9 8h10q2 0 2 2v9q0 2-2 2H10q-2 0-2-2v-9q0-2 2-2M15 5V4q0-1-2-1H5Q3 3 3 5v8q0 2 2 2',
  tick:'m5 12 4 4L19 6',
  plus:'M5 12h14M12 5v14',
  book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  box:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16',
  message:'M21 15q0 3-3 3H9l-6 4V6q0-3 3-3h12q3 0 3 3zM7 9h10M7 13h6',
  file:'M14 2H6Q4 2 4 4v16q0 2 2 2h12q2 0 2-2V8zM14 2v6h6M8 12h8M8 16h5',
  shield:'M12 2 3 6v5q1 8 9 11 8-3 9-11V6zM8 12l3 3 5-6',
  checkfile:'M14 2H6Q4 2 4 4v16q0 2 2 2h12q2 0 2-2V8zM14 2v6h6m-12 6 3 3 5-6',
  layers:'m12 2 10 5-10 5L2 7ZM2 12l10 5 10-5M2 17l10 5 10-5',
  history:'M3 11a9 9 0 1 1 2 7M3 4v7h7m2-4v6l4 2'
};
const one = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const icon = k => '<svg aria-hidden="true" width="20" height="20" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>';
all('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const root = document.documentElement;
function themeLabel() {
  const dark = root.dataset.theme === 'dark';
  const label = dark ? '切换浅色模式' : '切换深色模式';
  one('#theme').innerHTML = icon(dark?'sun':'moon');
  one('#theme').title = label;
  one('#theme').setAttribute('aria-label',label);
}
themeLabel();
one('#theme').onclick=()=>{
  root.dataset.theme = root.dataset.theme==='dark' ? 'light':'dark';
  try {localStorage.setItem('planning-theme',root.dataset.theme)} catch {}
  themeLabel();
};
let notifyTimer;
all('button[data-copy]').forEach(button=>{
  button.onclick=async ()=>{
    const text=one(button.dataset.copy).textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      const toast=one('.toast');
      toast.textContent='已复制到剪贴板';
      toast.classList.add('shown');
      clearTimeout(notifyTimer);
      notifyTimer=setTimeout(()=>toast.classList.remove('shown'),1850);
    } catch {
      const area=one('#fallback textarea');
      area.value=text;
      one('#fallback').showModal();
      area.select();
    }
  };
});
if(one('.toc')) {
  const links=all('.toc nav a');
  function markSection(){
    const done=window.innerHeight+window.scrollY>=document.body.scrollHeight-3;
    const active=done?links.at(-1):links.filter(a=>one(a.hash).getBoundingClientRect().top<151).at(-1)||links[0];
    links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
  }
  addEventListener('scroll',markSection,{passive:true});
  addEventListener('resize',markSection);
  markSection();
}
if(one('#case')){
  const cases=[
    {
      quote:'“能给全公司加个提醒，减少上线缺陷吗？”',
      before:'立即自研全公司日夜班催办机器人。',
      after:'日班复用已有提醒，优先给两支夜班团队补上临期提醒。',
      steps:[
        ['同一个诉求，日班和夜班缺的不同','研发主管想减少退款规则变更造成的上线缺陷。日班有提醒，夜班交班时常漏审。先看什么？','日班开通现有配置即可。两支夜班团队已经指定评审人，但交班时容易忘记复核，现有提醒不覆盖这个时段。','把漏审记录和缺陷复盘对起来，查两组是否有相同成因。'],
        ['把下一版的投入留给夜班','两支夜班团队单独试过临期提醒，效果达标、打扰可控。平台组能交付，错过切换要等一季，延期代价高于推迟报表。怎么选？','日班不新增。夜班优先在工作台补提醒，允许报表延期。另做独立机器人和推广到其他团队都缺依据。','先核预算与准入，确认平台组能持续维护。'],
        ['交班时，让评审人看见待审变更','把夜班提醒写成一项产品规划。用户为什么换、怎么验收、比人工催办多解决了什么？','主管逐人催办改为向已指派的评审人发临期提醒。两队同类变更发布后 30 天的缺陷率从 4% 降到 3.5%，两期各 200 次发布。','看缺陷率和打扰负担。相对人工节省多少时间还要实测。若无改善，重查成因。'],
        ['保留投入，纠正数字，缩小范围','只读检查原稿“夜班缺陷率从 4% 降到 2.5%，全部团队都能达到”。试点记录是 3.5%，只覆盖两队。','保留两队夜班投入。实测降幅为 0.5 个百分点，不能写成 1.5 个百分点。其他团队没有同条件记录。','建议改为“两支夜班团队试点期间，缺陷率由 4% 降至 3.5%。扩大前先验证同类交接风险”。']
      ]
    },
    {
      quote:'“审批太慢了，给合同加个 AI 预审吧。”',
      before:'开发 AI 预审，用材料核查速度验收。',
      after:'先核签字等待的原因，用提交到批准的总时长验证。',
      steps:[
        ['审批慢，时间花在哪里？','业务关心提交到批准的总时长。十笔合同中，约八成时间在等签字，值得加 AI 预审吗？','加快条款核查可能有用，但即使核查不耗时，大部分等待依然存在。十单只能帮助选择下一步验证方向。','对照同类快单和慢单，区分授权排队、补件和条款核查。'],
        ['先查授权和排队，保留预审候选','已有流程支持代理签字。比较授权轮值和 AI 预审的代价，什么条件下才考虑后者？','轮值要协调授权和人员，可能减少等待。预审需要维护规则。尚无证据表明它能解决签字排队。','若排队解决后，材料核查仍拖慢总周期，再比较预审和人工。'],
        ['把验证范围限定在一个业务组','只决定在一组试轮值两周。在没有采购决定前，规划里怎么写？','业务组负责人验收提交到批准的总时长，记录风险漏审和人力负担。先补同类合同基线和最低样本要求。','达不到预期或风险增加就停。预算归属、技术准入和采购人仍要核实。'],
        ['缩短核查时间，不能直接算审批提速','检查“材料核查提速一半，审批周期也能减半，推向全公司”。现有材料只有十单的等待记录。','两项降幅都没有试验依据。只保留缩短总周期的目标。一个组的试验决定也没有覆盖其他团队。','建议改为“在一个业务组试行两周轮值，对照同类合同的审批总时长和风险”。']
      ]
    }
  ];
  let selected=0,step=0;
  function show(){
    const c=cases[selected], [title,q,analysis,next]=c.steps[step];
    one('#quote').textContent=c.quote;
    one('#before').textContent=c.before;
    one('#after').textContent=c.after;
    one('#result').innerHTML='<h3>'+title+'</h3><p id="question">'+q+'</p><p>'+analysis+'</p><p class="suggest"><strong>下一步</strong>'+next+'</p>';
    one('#next').innerHTML=step===3?'从头看'+icon('history'):'下一步'+icon('arrow');
    all('[data-case]').forEach((b,i)=>b.setAttribute('aria-pressed',i===selected));
    all('[data-step]').forEach((b,i)=>b.setAttribute('aria-pressed',i===step));
  }
  all('[data-case]').forEach((b,i)=>b.onclick=()=>{selected=i;step=0;show()});
  all('[data-step]').forEach((b,i)=>b.onclick=()=>{step=i;show()});
  one('#next').onclick=()=>{step=(step+1)%4;show()};
  show();
}

const routes = all('[data-route]');
for (const button of routes) {
  button.onclick = () => {
    for (const other of routes) {
      other.setAttribute('aria-pressed', String(button === other));
      one('#'+other.getAttribute('aria-controls')).hidden = button !== other;
    }
    if (matchMedia('(max-width:740px)').matches) {
      one('.panels').scrollIntoView({block: 'nearest'});
    }
  };
}
