/* ==========================================================================
 * gta-campus.js — GTA 暗黑霓虹校园地图独立页逻辑（仅由 gta-campus.html 引用）
 * 依赖按序加载：leaflet.js → leaflet-tilelayer-colorfilter.min.js → 本文件
 * 单一 IIFE，不污染全局；坐标按高德瓦片校准，直接使用，不做任何坐标系转换。
 * ========================================================================== */
(function(){
'use strict';

if (typeof L === 'undefined' || typeof L.tileLayer.colorFilter !== 'function') {
  var box=document.getElementById('bootErr');
  if(box){box.style.display='grid';}
  return;
}

var CENTER=[43.91361,125.39697], INIT_ZOOM=17;
var TAP_TOLERANCE=25;          // 与 map.options.tapTolerance 对齐
var DEDUP_MS=380;

/* 西门为给定精确坐标；其余 4 点为中心点周边的相对摆位，上线后可在这一个数组里直接改坐标 */
var SPOTS=[
  {name:'安全屋', lat:43.91442, lng:125.39545, color:'#ff2d95', popupClass:'pp-pink',
   desc:'任务结束后的藏身点，进入即可保存进度、甩掉追兵。',
   svg:'<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>'},
  {name:'图书馆', lat:43.91378, lng:125.39612, color:'#00e5ff', popupClass:'pp-cyan',
   desc:'情报检索中枢，安静区域，开火会触发通缉热度。',
   svg:'<path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a2 2 0 0 1 2 2 2 2 0 0 1 2-2h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a2 2 0 0 0-2 1 2 2 0 0 0-2-1z"/>'},
  {name:'食堂', lat:43.91272, lng:125.39766, color:'#ffd400', popupClass:'pp-yellow',
   desc:'补给点：回血套餐与能量饮料，营业时段人多眼杂。',
   svg:'<path d="M3 2v7c0 1.1.9 2 2 2a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>'},
  {name:'体育场', lat:43.91496, lng:125.39812, color:'#39ff14', popupClass:'pp-green',
   desc:'开放地形，适合载具追逐与耐力挑战，掩体稀少。',
   svg:'<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>'},
  {name:'西门', lat:43.911905, lng:125.391629, color:'#c56cff', popupClass:'pp-purple',
   desc:'校区西侧出入口，接驳主干道，撤离路线起点。',
   svg:'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'}
];

/* 地图：Leaflet 1.9.4 下 tap 仅提前派发 click，tapTolerance 控制触摸抖动容差 */
var map=L.map('map',{
  center:CENTER,
  zoom:INIT_ZOOM,
  minZoom:3,
  maxZoom:18,
  tap:true,
  tapTolerance:TAP_TOLERANCE,
  zoomControl:true,
  dragging:true,
  touchZoom:true,        // 捏合缩放
  doubleClickZoom:true,
  scrollWheelZoom:true,
  attributionControl:true
});

/* 高德瓦片 + GTA 暗黑霓虹滤镜（colorFilter 工厂 API，滤镜只挂在瓦片层容器上） */
L.tileLayer.colorFilter(
  'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}',
  {
    subdomains:'1234',
    maxZoom:18,
    maxNativeZoom:18,
    attribution:'&copy; <a href="https://amap.com/" rel="noopener">高德地图 AutoNavi</a>',
    filter:[
      'grayscale:100%',
      'invert:100%',
      'contrast:118%',
      'brightness:88%',
      'sepia:32%',
      'hue-rotate:250deg',
      'saturate:210%'
    ]
  }
).addTo(map);

/* 扫描线 + 暗角 FX pane（500 层，pointer-events:none，不碰 marker/tile） */
var fxPane=map.createPane('fxPane');
fxPane.style.zIndex='500';
fxPane.style.pointerEvents='none';
var fx=document.createElement('div');
fx.className='gta-fx';
fxPane.appendChild(fx);

/* 五个 divIcon 标记 + 移动端轻触/微动/拖拽判定 */
var legendList=document.getElementById('legendList');

SPOTS.forEach(function(spot){
  var icon=L.divIcon({
    className:'',
    iconSize:[38,38],
    iconAnchor:[19,19],
    popupAnchor:[0,-20],
    html:'<div class="gta-blip" style="--blip:'+spot.color+'">'
        + '<span class="blip-pulse"></span>'
        + '<span class="blip-core"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
        + 'stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+spot.svg+'</svg></span>'
        + '<span class="blip-label">'+spot.name+'</span></div>'
  });

  var marker=L.marker([spot.lat,spot.lng],{icon:icon,keyboard:true,alt:spot.name,riseOnHover:true});

  marker.bindPopup(
    '<h3>'+spot.name+'</h3><p>'+spot.desc+'</p>',
    {className:'gta-popup '+spot.popupClass, minWidth:170, autoPan:true,
     autoPanPadding:L.point(28,28), closeButton:true}
  );

  /* click/tap 双绑去重：1.9.4 无独立 tap 事件，tap 监听为前向兜底，真正生效的是 click */
  var lastFire=0;
  function openOnce(){
    var now=Date.now();
    if(now-lastFire<DEDUP_MS){return;}
    lastFire=now;
    marker.openPopup();
  }
  marker.on('click tap',openOnce);

  /* 触摸位移守卫：位移超过 tapTolerance 视为拖图，吞掉随后的 click；8px 级微动不受影响 */
  marker.on('add',function(){
    var el=marker.getElement();
    if(!el){return;}
    var startX=0,startY=0,armed=false,cancelled=false;
    L.DomEvent.on(el,'touchstart',function(e){
      var t=e.touches[0];
      startX=t.clientX;startY=t.clientY;armed=true;cancelled=false;
    });
    L.DomEvent.on(el,'touchmove',function(e){
      if(!armed){return;}
      var t=e.touches[0];
      if(Math.hypot(t.clientX-startX,t.clientY-startY)>TAP_TOLERANCE){cancelled=true;}
    });
    L.DomEvent.on(el,'touchend',function(){
      if(cancelled){
        L.DomEvent.on(el,'click',function swallow(ev){
          L.DomEvent.stopPropagation(ev);
          L.DomEvent.preventDefault(ev);
          L.DomEvent.off(el,'click',swallow);
        });
      }
      window.setTimeout(function(){armed=false;cancelled=false;},450);
    });
    L.DomEvent.on(el,'touchcancel',function(){armed=false;cancelled=false;});
  });

  marker.addTo(map);

  /* 图例 */
  var li=document.createElement('li');
  li.innerHTML='<span class="dot" style="--d:'+spot.color+'"></span><span>'+spot.name+'</span>';
  li.addEventListener('click',function(){
    map.flyTo([spot.lat,spot.lng],Math.max(17,map.getZoom()),{duration:.6});
    marker.openPopup();
    var nodes=legendList.querySelectorAll('li');
    nodes.forEach(function(n){n.classList.remove('active');});
    li.classList.add('active');
  });
  legendList.appendChild(li);
});

/* 弹窗关闭时清掉图例高亮 */
map.on('popupclose',function(){
  legendList.querySelectorAll('li').forEach(function(n){n.classList.remove('active');});
});

/* HUD 交互 */
document.getElementById('recenterBtn').addEventListener('click',function(){
  map.flyTo(CENTER,INIT_ZOOM,{duration:.6});
  map.closePopup();
});
var legend=document.getElementById('legend');
document.getElementById('legendToggle').addEventListener('click',function(){
  legend.classList.toggle('collapsed');
});
if(window.innerWidth>640){legend.classList.remove('collapsed');}
})();
