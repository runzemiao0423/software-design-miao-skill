/** Shared progress drives geometry and backdrop together. No hidden visual timings. */
export function createProgressMotion({durationMs,ease,render,initial=0,onFinish,clock={request:f=>requestAnimationFrame(f),cancel:id=>cancelAnimationFrame(id)},reduced=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):null}){
 if(!(durationMs>0)||typeof ease!=='function'||typeof render!=='function')throw Error('��Ҫ��ʽָ����ȷ�ϻ���ȷ��ע��ѡ�� durationMs��ease �� render');
 if(initial!==0&&initial!==1)throw Error('initial ��������̬ 0 �� 1');
 let progress=initial,target=initial,frame=null,last=null,destroyed=false;
 const emit=()=>render(ease(progress),progress);
 const stop=()=>{if(frame!==null)clock.cancel(frame);frame=null;last=null;};
 const finish=()=>{const completed=target;stop();emit();onFinish?.(completed===1?'open':'closed');};
 function tick(now){frame=null;if(destroyed)return;if(last===null)last=now;const delta=Math.max(0,now-last)/durationMs;last=now;progress+=Math.sign(target-progress)*Math.min(delta,Math.abs(target-progress));emit();if(progress===target)finish();else frame=clock.request(tick);}
 const parse=t=>{if(t!=='open'&&t!=='closed')throw Error('δ֪����Ŀ��');return t==='open'?1:0;};
 function settle(t){if(destroyed)return;target=parse(t);stop();progress=target;emit();}
 const preference=()=>{if(reduced?.matches)settle(target===1?'open':'closed');};
 reduced?.addEventListener('change',preference);emit();
 return {setTarget(t){if(destroyed)return;const next=parse(t);if(next===target&&frame!==null)return;target=next;if(reduced?.matches){settle(t);onFinish?.(t);return;}if(progress===target)return;if(frame===null)frame=clock.request(tick);},settle,destroy(){if(destroyed)return;stop();destroyed=true;reduced?.removeEventListener('change',preference);},get state(){return {progress,target:target===1?'open':'closed',running:frame!==null};}};
}
export function scrollProgress(scrollTop,{start,distance}){if(!Number.isFinite(start)||!(distance>0))throw Error('����ӳ����Ҫ��ʽ start ������ distance');return Math.max(0,Math.min(1,(scrollTop-start)/distance));}
export function bindScrollGlass(scroller,layer,options){let frame=null;const update=()=>{frame=null;layer.style.setProperty('--miao-scroll-progress',String(scrollProgress(scroller.scrollTop,options)));};const handle=()=>{if(frame===null)frame=requestAnimationFrame(update);};scroller.addEventListener('scroll',handle,{passive:true});update();return()=>{scroller.removeEventListener('scroll',handle);if(frame!==null)cancelAnimationFrame(frame);layer.style.removeProperty('--miao-scroll-progress');};}
export function triggerOrigin(trigger,container){const from=trigger.getBoundingClientRect(),to=container.getBoundingClientRect();return {x:from.left+from.width/2-to.left,y:from.top+from.height/2-to.top};}
export function bindPressFeedback(element){const clear=()=>{delete element.dataset.pressed;};const down=e=>{if(e.pointerType==='touch'||e.pointerType==='pen')element.dataset.pressed='true';};element.addEventListener('pointerdown',down);for(const event of ['pointerup','pointercancel','pointerleave','lostpointercapture'])element.addEventListener(event,clear);return()=>{clear();element.removeEventListener('pointerdown',down);for(const event of ['pointerup','pointercancel','pointerleave','lostpointercapture'])element.removeEventListener(event,clear);};}
