/* Shared world coordinates. No combat decisions, DOM, or saved account data. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.SchoolCombatLayout=api;})(globalThis,()=>{
 const camera={width:480,height:280,formation:{x:0,y:90,width:300,height:190}};
 // Far to near, staggered along the floor's perspective. Front always faces right.
 const slots=Array.from({length:6},(_,index)=>{const row=index%3,front=index<3;return Object.freeze({index,row,front,x:(front?250:130)-row*46,y:174+row*33,scale:1+row*.05,facing:1});});
 function party(index,{mobile=false,height=280}={}){const p=slots[index%6];const limit=Math.min(208,280-62*280/Math.max(180,height)-28);return {...p,y:mobile?limit+(p.y-240)*.66:p.y};}
 function project(width,height){const v=camera.formation,scale=Math.min(width/v.width,height/v.height);return {scale,x:(width-v.width*scale)/2-v.x*scale,y:(height-v.height*scale)/2-v.y*scale};}
 // Measure HUD geometry on layout changes. A new canvas can replace the old
 // one after context loss, so disconnect the previous observer when rebinding.
 let surface, panel, dock, observer;
 function updateDock(){
   const box=surface.getBoundingClientRect(), cards=dock.getBoundingClientRect();
   surface.partyDockTop=box.height && cards.height ? (cards.top-box.top)/box.height : 1;
 }
 function updateCampaignHud(canvas,campaign){
   if(canvas.id!=='battle')return;
   if(surface!==canvas){
     observer?.disconnect();
     panel=canvas.closest('.battle-panel');
     dock=canvas.ownerDocument.getElementById('party');
     if(!panel || !dock)return;
     surface=canvas;
     if(typeof ResizeObserver!=='undefined'){
       observer=new ResizeObserver(updateDock);
       observer.observe(canvas);
       observer.observe(dock);
     }
     updateDock();
   }
   if(panel.classList.contains('campaign')!==campaign){
     panel.classList.toggle('campaign',campaign);
     updateDock();
   }
 }
 return {camera,slots,party,project,updateCampaignHud};
});
