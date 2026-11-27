(()=>{
  const KEY='qnet-study-manager-v1';
  const names=['计算机网络体系结构','物理层','数据链路层','网络层','传输层','应用层'];
  const WEEK_TASK_COUNT=4,ALL_TASK_COUNT=58;
  const $=id=>document.getElementById(id);
  const dateISO=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
  function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return {}}}
  function currentWeek(start){if(!start)return 0;const days=Math.floor((new Date(dateISO()+'T00:00:00')-new Date(start+'T00:00:00'))/86400000);if(days<0)return 1;return days<4?1:Math.min(7,2+Math.floor((days-4)/7))}
  function render(){const data=read(),settings=data.settings||{},week=currentWeek(settings.startDate),phases=week===1?'启程绘图':week>=2&&week<=5?'深耕精进':week>=6?'查漏验收':'尚未开始';$('summaryWeek').textContent=week?`第 ${week} 周 · ${phases}`:'尚未设置开始日期';
    const today=dateISO(),pending=(data.reviews||[]).filter(x=>x.status==='pending'&&x.dueDate<=today);$('summaryReviews').textContent=`${pending.length} 项${pending.some(x=>x.dueDate<today)?'（含逾期）':''}`;
    const tasks=data.tasks||{},weekDone=Array.from({length:WEEK_TASK_COUNT},(_,i)=>tasks[`w${week}-${i}`]===true).filter(Boolean).length,totalDone=Math.min(ALL_TASK_COUNT,Object.values(tasks).filter(value=>value===true).length);$('summaryWeekProgressText').textContent=`${weekDone} / ${WEEK_TASK_COUNT} 项`;$('summaryWeekProgressFill').style.width=`${weekDone/WEEK_TASK_COUNT*100}%`;$('summaryWeekProgress').setAttribute('aria-valuenow',String(weekDone));$('summaryTotalProgressText').textContent=`${totalDone} / ${ALL_TASK_COUNT} 项 · ${Math.round(totalDone/ALL_TASK_COUNT*100)}%`;$('summaryTotalProgressFill').style.width=`${totalDone/ALL_TASK_COUNT*100}%`;$('summaryTotalProgress').setAttribute('aria-valuenow',String(totalDone));
    const logs=(data.dailyLogs||[]).slice().filter(x=>x&&x.date).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||String(b.id||'').localeCompare(String(a.id||'')));const latest=logs[0];$('summaryLog').textContent=latest?latest.date:'暂无记录';$('summaryLogDetail').textContent=latest?`${latest.chapter===''||latest.chapter==null?'未标注章节':`第 ${Number(latest.chapter)+1} 章 · ${names[Number(latest.chapter)]||''}`} · ${Number(latest.minutes)||0} 分钟`:'保存学习记录后，这里会显示最近日期、章节和时长。';
    const link=$('continueStudy');link.href='./study-plan.html'+(pending.length?'#reviews':week?'#week'+week:'#home');
  }
  function setupTimeline(){
    const rows=[...document.querySelectorAll('.timeline-item')];
    const measure=()=>rows.forEach(row=>{
      const track=row.querySelector('.timeline-track'),copy=track&&track.querySelector('.timeline-copy'),windowEl=row.querySelector('.timeline-title-window');if(!track||!copy||!windowEl)return;
      const overflow=copy.scrollWidth>windowEl.clientWidth+2;row.classList.toggle('is-overflowing',overflow);
      let clone=track.querySelector('[data-timeline-clone]');
      if(overflow&&!clone){clone=copy.cloneNode(true);clone.dataset.timelineClone='';clone.setAttribute('aria-hidden','true');track.appendChild(clone)}
      else if(!overflow&&clone)clone.remove();
      if(overflow)row.tabIndex=0;else row.removeAttribute('tabindex');
    });
    measure();if(document.fonts?.ready)document.fonts.ready.then(measure);if('ResizeObserver'in window){const observer=new ResizeObserver(measure);rows.forEach(row=>observer.observe(row))}else window.addEventListener('resize',measure);
  }
  setupTimeline();
  render();window.addEventListener('storage',e=>{if(!e.key||e.key===KEY)render()});window.addEventListener('pageshow',render);document.addEventListener('visibilitychange',()=>{if(!document.hidden)render()});
})();
