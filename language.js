'use strict';
(()=>{
 const select=document.getElementById('gameLanguage'),key='fogbell-language';
 let lang='zh';
 try{lang=localStorage.getItem(key)||lang}catch{}
 select.value=lang;
 select.onchange=()=>{try{localStorage.setItem(key,select.value)}catch{}location.reload()};
 if(lang!=='en')return;
 document.documentElement.lang='en';document.title='Fogbell Realms';
 const phrases={
 '穿过松林和废矿，敲响失落的古钟。':'Cross the pine forest and abandoned mines to ring the lost bells.',
 '攀过折页石庭，校准潮汐星台。集齐三位守主的传承，进入雾冠王城。':'Climb the stone court, align the tidal observatory, and claim three shrine legacies to enter the royal city.',
 '演武场可直接挑战四阵。主线冒险从铜帆港出发。':'Fight four arena waves or begin the story at Copper Sail Harbor.',
 '进入演武场':'Enter arena','继续冒险':'Continue adventure','确认重新开始':'Confirm new game','重新开始本地冒险？':'Start a new adventure?','将覆盖这一份冒险进度。':'This replaces the current save.','重新开始':'New game','保留进度':'Keep save','启程':'Start adventure','雾钟':'Fogbell ','大陆':'Realms','巡钟人':'Bell Keeper','去港口中央找守钟人':'Find the bell keeper in the center of the harbor','唤醒古钟':'Ring the ancient bells','寻找三位守主的传承':'Claim the three shrine legacies','回铜帆港向守钟人报信':'Return to the bell keeper at Copper Sail Harbor','铜帆领主 · 自由探索':'Lord of Copper Sail · Free exploration','铜帆港':'Copper Sail Harbor','赤砂矿庭':'Red Sand Quarry','鸣苇神庙':'Reed Shrine','风籁神庙':'Wind Shrine','余烬神庙':'Ember Shrine','沉轨神庙':'Sunken Rail Shrine','烬环火山':'Ember Volcano','炉山驿':'Furnace Station','断潮演武场':'Tidebreak Arena','雾冠王城':'Mistcrown Citadel','雾冠魔王':'Mistcrown Overlord','击败':'Defeat ','按住划动 · 松开挥出':'Drag to aim, release to swing','持盾＋左键':'Block + LMB','持盾 / 瞄准':'Block / aim','左键':'LMB','右键':'RMB','空格':'Space','中键':'MMB','盾反':'Parry','跳跃':'Jump','锁定':'Lock on','闪避':'Dodge','背包与装备':'Inventory & gear','怪物图鉴':'Bestiary','战斗手册':'Combat guide','背包':'Inventory','地图':'Map','视角':'Camera','休息一下':'Paused','行囊':'Pack','关闭音效':'Mute audio','开启音效':'Enable audio','生命':'Health','药瓶':'Flasks','保存':'Save','铜铢':'coins','护甲':'Armor','佩剑':'Sword','级':' Lv.','收起地图':'Close map','返回':'Back','继续':'Continue','旅行短剑':'Traveler sword','柳木盾':'Willow shield','持盾':'Block','松开左键':'Release LMB','蓄力重斩':'Charged strike','交锋':'Engaged','收招':'Recovering','上车':'Board','下车':'Dismount','矿车棚':'Cart station','矿车':'Minecart','乘车或击打加速':'Ride or strike to accelerate','击打矿车撞门':'Strike the cart to break the gate','点亮三盏石灯':'Light the three lamps','步行至东厅敲响铜铃':'Ring the bell in the east hall','已解封':' cleared','购买':'Buy','装备':'Equip','武器':'Weapons','材料':'Materials','技能':'Skills','盾牌':'Shields','服装':'Clothing','料理':'Cooking','精力':'Stamina','对话':'Talk','交易':'Trade',
 'iPad / 触屏：本作需要键盘 + 鼠标，没有触屏模式，在电脑上玩更爽。':'iPad / touch: this one needs a keyboard and mouse — there is no touch mode. It plays much better on a computer.',
 'iPad 触屏模式':'iPad touch mode'
 };

 const dictionary=Object.assign(Object.create(null),window.fogbellEnglish||{},phrases,{
  '语言':'Language','继续冒险':'Continue adventure','交谈':'Conversation','守钟人 · 阿岚':'Aran, Bell Keeper','铸剑师':'Swordsmith','矿车 · E 乘车或击打加速':'Minecart · E to ride, strike to accelerate',
  '霜松狼王':'Frostpine Wolf King','赤齿地君':'Redfang Burrow Lord','裂骨岩母':'Bonecrag Matriarch','榆木棒':'Elm Club','雁翎刀':'Feather Saber','白蜡长枪':'Ash Spear','月纹斧':'Moonsigil Axe','锻岩锤':'Stoneforge Hammer','灰羽弓':'Greyfeather Bow','雾冠长剑':'Mistcrown Longsword','铆铜圆盾':'Bronze Buckler','塔纹大盾':'Tower Shield','巡钟披风':'Bellkeeper Cloak','铁叶锁甲':'Ironleaf Mail','赤猎战衣':'Red Hunter Garb','岚帆斗篷':'Galesail Cloak','陨星追击':'Meteor Strike','岚帆':'Galesail','风举':'Updraft','引潮':'Tide Pull','缚星索':'Star Snare','穿云':'Cloudpiercer','裂甲':'Armor Break','石衣':'Stoneguard','回春':'Renewal','回响':'Echo','青纹晶':'Azure Crystal','鲜肉':'Fresh Meat','香叶':'Aromatic Leaf','野浆果':'Wild Berries','坐标':'Coordinates','未觉醒':'Dormant','火':'Fire','水':'Water','土':'Earth','光':'Light','风':'Wind','影':'Shadow','铜帆领主':'Lord of Copper Sail'
 });
 const hasHan=/[\u3400-\u9fff]/;
 const keys=Object.keys(dictionary).filter(k=>k&&hasHan.test(k)).sort((a,b)=>b.length-a.length);
 const escape=k=>k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const pattern=new RegExp(keys.map(escape).join('|'),'g');
 function translate(text){
  if(!hasHan.test(text))return text;
  const trimmed=text.trim();
  if(dictionary[trimmed])return text.replace(trimmed,()=>dictionary[trimmed]);
  return text.replace(pattern,(k,i)=> (i&&/[\w\u3400-\u9fff]/.test(text[i-1])?' ':'')+dictionary[k]);
 }
 window.fogbellText=translate;
 const attributes=['aria-label','title','placeholder','alt'];
 function attrs(el){for(const k of attributes){const v=el.getAttribute(k);if(v&&hasHan.test(v)){const t=translate(v);if(t!==v)el.setAttribute(k,t)}}}
 function convert(node){
  if(node.nodeType===3){if(node.parentElement?.closest('script,style,select'))return;const old=node.data,next=translate(old);if(next!==old)node.data=next;return}
  if(node.nodeType!==1||node.matches('script,style,select'))return;
  attrs(node);
  const walk=document.createTreeWalker(node,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT);
  while(walk.nextNode()){const n=walk.currentNode;if(n.nodeType===3)convert(n);else attrs(n)}
 }
 convert(document.body);
 new MutationObserver(records=>{for(const r of records){if(r.type==='attributes')attrs(r.target);else if(r.type==='characterData')convert(r.target);else for(const n of r.addedNodes)convert(n)}}).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attributes});
})();
