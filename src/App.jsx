import { useState } from "react";

const C = {
  bg:"#EEF6E8", card:"#FFFFFF", text:"#1E3320", sub:"#5A7060",
  border:"#C8DEC0", green:"#4A9B5F", amber:"#F5B942",
  red:"#E8756A", purple:"#9C6FE4",
};

const SUBJECTS = [
  { id:"reading", icon:"📖", title:"독서감상문", color:"#4A9B5F", fruit:"🍎",
    topicLabel:"읽은 책 제목", topicPh:"예: 헨젤과 그레텔",
    criteria:[
      {id:"c1",icon:"❓",label:"읽은 까닭",    desc:"이 책을 왜 읽었는지 드러났나요?"},
      {id:"c2",icon:"📝",label:"내용 간추리기",desc:"이야기 흐름이 잘 정리됐나요?"},
      {id:"c3",icon:"💭",label:"생각·느낌",    desc:"내 생각과 이유가 자세한가요?"},
      {id:"c4",icon:"📚",label:"책의 제목",    desc:"책 이름을 빠트리지 않았나요?"},
    ]},
  { id:"present", icon:"🎤", title:"발표하기", color:"#5B8DEF", fruit:"🍊",
    topicLabel:"발표 주제", topicPh:"예: 우리 반 소개",
    criteria:[
      {id:"c1",icon:"🔊",label:"목소리 크기",desc:"친구들이 잘 들릴 만큼 크게 말했나요?"},
      {id:"c2",icon:"👀",label:"눈 맞춤",    desc:"듣는 사람을 바라보며 발표했나요?"},
      {id:"c3",icon:"📋",label:"내용 준비",  desc:"발표할 내용을 잘 준비했나요?"},
      {id:"c4",icon:"⏱",label:"속도와 쉼",  desc:"너무 빠르거나 느리지 않게 말했나요?"},
    ]},
  { id:"experience", icon:"✏️", title:"경험을 나타내는 글", color:"#9C6FE4", fruit:"🌸",
    topicLabel:"경험 또는 시 제목", topicPh:"예: 운동회 날",
    criteria:[
      {id:"c1",icon:"📌",label:"경험이 잘 드러났나요?",desc:"자신이 쓰고 싶었던 경험이 글에 잘 나타났나요?"},
      {id:"c2",icon:"💝",label:"생각·느낌 표현",       desc:"자신의 생각이나 느낌을 잘 표현했나요?"},
      {id:"c3",icon:"🎨",label:"감각적 표현",           desc:"감각적 표현을 사용해 실감나게 표현했나요?"},
    ]},
];

const REFLECT = [
  {id:"r1",icon:"🔍",label:"기준으로 평가했나요?", desc:"느낌이 아닌 기준으로 판단했나요?",       isReflect:true},
  {id:"r2",icon:"💬",label:"솔직하게 평가했나요?", desc:"잘 쓴 척하지 않고 있는 그대로 봤나요?",  isReflect:true},
  {id:"r3",icon:"🌱",label:"고칠 점을 찾았나요?",  desc:"다음엔 무엇을 더 잘할 수 있는지 알았나요?", isReflect:true},
];

const MARK = {
  "○":{sel:"#4A9B5F", bg:"#F0FAF3", fg:"#4A9B5F", w:"매우 잘함"},
  "△":{sel:"#F5B942", bg:"#FFFBF0", fg:"#B07B00", w:"잘함"},
  "✕":{sel:"#E8756A", bg:"#FDF2F1", fg:"#E8756A", w:"보통"},
};

const GROW = [
  "평가를 시작해요!","새싹이 돋았어요 🌿","나무가 자라요 🌳","거의 다 왔어요 🎋","열매가 열렸어요! 🍎",
];
function gStage(i,t){ if(!t)return 0; const r=i/t; return r===0?0:r<=.25?1:r<=.5?2:r<=.75?3:4; }

// ── localStorage 기반 스토리지 ───────────────
const ck = cn => "cls_" + cn.replace(/\s/g,"_");
const sk = (cn,n) => "stu_" + cn.replace(/\s/g,"_") + "_" + n.replace(/\s/g,"_");

function ldC(cn){
  try { const v = localStorage.getItem(ck(cn)); return v ? JSON.parse(v) : null; }
  catch(e){ return null; }
}
function svC(d){
  try { localStorage.setItem(ck(d.className), JSON.stringify(d)); }
  catch(e){ console.error(e); }
}
function ldS(cn,n){
  try { const v = localStorage.getItem(sk(cn,n)); return v ? JSON.parse(v) : null; }
  catch(e){ return null; }
}
function svS(d){
  try { localStorage.setItem(sk(d.className,d.name), JSON.stringify(d)); }
  catch(e){ console.error(e); }
}

// ── 나무·열매 SVG ────────────────────────────
const SPOTS=[
  {x:100,y:44},{x:72,y:58},{x:130,y:56},
  {x:56,y:78},{x:144,y:76},{x:96,y:82},{x:118,y:74},
  {x:68,y:100},{x:132,y:98},{x:100,y:108},
  {x:54,y:118},{x:146,y:116},{x:100,y:126},
];

function FruitTree({ fruits=[], size=200 }){
  return (
    <svg viewBox="0 0 200 210" width={size} height={size} style={{display:"block",margin:"0 auto"}}>
      <ellipse cx="100" cy="200" rx="48" ry="10" fill="rgba(0,0,0,0.07)"/>
      <rect x="88" y="138" width="24" height="52" rx="7" fill="#8B5E3C"/>
      <rect x="92" y="138" width="8"  height="52" rx="4" fill="#A07040" opacity="0.45"/>
      <circle cx="100" cy="88" r="68" fill="#2D6B3E"/>
      <circle cx="70"  cy="75" r="48" fill="#3D7A45"/>
      <circle cx="130" cy="72" r="45" fill="#3D7A45"/>
      <circle cx="100" cy="58" r="42" fill="#4A9B5F"/>
      <circle cx="82"  cy="52" r="22" fill="#5EBF7A" opacity="0.4"/>
      {SPOTS.map((p,i) => i >= fruits.length ? (
        <circle key={"e"+i} cx={p.x} cy={p.y} r="12"
          fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.2)" strokeWidth="1"/>
      ) : null)}
      {fruits.slice(0,SPOTS.length).map((f,i) => {
        const p = SPOTS[i];
        return (
          <g key={"f"+i}>
            {f.shining && (
              <g>
                <circle cx={p.x} cy={p.y} r="22" fill="rgba(255,255,220,0.7)"/>
                <circle cx={p.x} cy={p.y} r="16" fill="rgba(255,255,255,0.5)"/>
                {[0,30,60,90,120,150,180,210,240,270,300,330].map(a => (
                  <line key={a}
                    x1={p.x+13*Math.cos(a*Math.PI/180)} y1={p.y+13*Math.sin(a*Math.PI/180)}
                    x2={p.x+24*Math.cos(a*Math.PI/180)} y2={p.y+24*Math.sin(a*Math.PI/180)}
                    stroke="rgba(255,255,255,0.9)" strokeWidth="1.5" strokeLinecap="round"/>
                ))}
              </g>
            )}
            <text x={p.x} y={p.y+7} fontSize="18" textAnchor="middle">{f.fruit}</text>
            {f.shining && <text x={p.x+13} y={p.y-11} fontSize="8" textAnchor="middle">✨</text>}
          </g>
        );
      })}
      {fruits.length > SPOTS.length && (
        <text x="100" y="178" fontSize="10" textAnchor="middle" fill="#5A7060">
          +{fruits.length-SPOTS.length}개 더
        </text>
      )}
    </svg>
  );
}

function GrowTree({ step, total }){
  const s = gStage(step, total);
  return (
    <svg viewBox="0 0 120 110" width={120} height={110} style={{display:"block",margin:"0 auto"}}>
      <ellipse cx="60" cy="100" rx="38" ry="9" fill="rgba(0,0,0,0.07)"/>
      <rect x="55" y={110-s*10-30} width="10" height={s*10+30} rx="5" fill="#8B5E3C"/>
      {s>=1 && <circle cx="60" cy={85-s*8} r={12+s*8} fill="#2D6B3E"/>}
      {s>=2 && <circle cx="45" cy={78-s*6} r={8+s*6}  fill="#3D7A45"/>}
      {s>=2 && <circle cx="75" cy={76-s*6} r={7+s*6}  fill="#3D7A45"/>}
      {s>=3 && <circle cx="60" cy={62-s*5} r={10+s*4} fill="#4A9B5F"/>}
      {s>=4 && <text x="60" y={73-s*5} fontSize="16" textAnchor="middle">🍎</text>}
    </svg>
  );
}

function BigFruit({ fruit }){
  const rays = [0,30,60,90,120,150,180,210,240,270,300,330];
  return (
    <div style={{position:"relative",display:"inline-flex",alignItems:"center",
      justifyContent:"center",width:140,height:140}}>
      <div style={{position:"absolute",top:0,left:0,right:0,bottom:0,borderRadius:"50%",
        background:"radial-gradient(circle,rgba(255,255,200,0.95) 0%,rgba(255,255,255,0.7) 40%,transparent 70%)"}}/>
      {rays.map(a => (
        <div key={a} style={{position:"absolute",width:2,height:22,
          background:"rgba(255,255,200,0.9)",borderRadius:2,
          top:"50%",left:"50%",transformOrigin:"50% 100%",
          transform:"translate(-50%,-100%) rotate("+a+"deg) translateY(-34px)"}}/>
      ))}
      <div style={{fontSize:72,lineHeight:1,position:"relative",zIndex:1,
        filter:"drop-shadow(0 0 10px rgba(255,255,150,0.9))"}}>{fruit}</div>
      {[[2,null,8,null],[4,null,null,10],[null,8,null,10],[null,10,4,null]].map(([t,r,b,l],i)=>(
        <div key={i} style={{position:"absolute",fontSize:13,zIndex:2,
          ...(t!=null?{top:t}:{}),
          ...(r!=null?{right:r}:{}),
          ...(b!=null?{bottom:b}:{}),
          ...(l!=null?{left:l}:{})}}>✨</div>
      ))}
    </div>
  );
}

// ── 공통 UI ──────────────────────────────────
function Card({ children, style={} }){
  return <div style={{background:"#fff",borderRadius:20,padding:"16px 18px",
    boxShadow:"0 2px 12px rgba(0,0,0,0.06)",...style}}>{children}</div>;
}
function PBtn({ children, onClick, color="#4A9B5F", disabled=false }){
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width:"100%",padding:"14px",borderRadius:16,border:"none",
      background:disabled?"#C8DEC0":color,color:"#fff",fontWeight:700,fontSize:16,
      cursor:disabled?"not-allowed":"pointer",fontFamily:"inherit",
      boxShadow:disabled?"none":"0 3px 14px rgba(0,0,0,0.15)",transition:"all .2s"}}>
      {children}
    </button>
  );
}
function Ghost({ children, onClick }){
  return (
    <button onClick={onClick} style={{width:"100%",padding:"10px",borderRadius:12,
      border:"none",background:"none",color:"#5A7060",fontSize:13,
      cursor:"pointer",fontFamily:"inherit",marginTop:4}}>
      {children}
    </button>
  );
}
function BackBtn({ onClick }){
  return (
    <button onClick={onClick} style={{background:"none",border:"none",color:"#5A7060",
      fontSize:14,cursor:"pointer",fontFamily:"inherit",padding:"4px 0",marginBottom:14}}>
      ← 돌아가기
    </button>
  );
}

// ── 메인 앱 ──────────────────────────────────
export default function App(){
  const [screen,  setScreen]  = useState("classLogin");
  const [classIn, setClassIn] = useState("");
  const [classD,  setClassD]  = useState(null);
  const [userD,   setUserD]   = useState(null);
  const [addName, setAddName] = useState(false);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(false);
  const [subj,    setSubj]    = useState(null);
  const [topic,   setTopic]   = useState("");
  const [crit,    setCrit]    = useState([]);
  const [idx,     setIdx]     = useState(0);
  const [marks,   setMarks]   = useState({});
  const [memo,    setMemo]    = useState("");
  const [isRe,    setIsRe]    = useState(false);
  const [curId,   setCurId]   = useState(null);
  const [origMks, setOrigMks] = useState({});
  const [reflect, setReflect] = useState("");

  const assessments = userD ? (userD.assessments || []) : [];
  const fruits = assessments.map(a => ({ fruit: a.fruit, shining: !!a.revised }));
  const cur = crit[idx];

  // ── 이벤트 핸들러 ─────────────────────────
  function loginClass(){
    if(!classIn.trim()) return;
    setLoading(true);
    let d = ldC(classIn.trim());
    if(!d){ d = {className:classIn.trim(), students:[]}; svC(d); }
    setClassD(d); setScreen("studentList"); setLoading(false);
  }
  function addStudent(){
    if(!newName.trim() || classD.students.includes(newName.trim())) return;
    const u = {...classD, students:[...classD.students, newName.trim()]};
    setClassD(u); svC(u); setAddName(false); setNewName("");
  }
  function pickStudent(name){
    setLoading(true);
    let d = ldS(classD.className, name);
    if(!d){ d = {name, className:classD.className, assessments:[]}; svS(d); }
    setUserD(d); setScreen("dashboard"); setLoading(false);
  }
  function pickSubj(s){
    setSubj(s); setTopic(""); setMarks({}); setIdx(0); setMemo("");
    setIsRe(false); setCurId(null); setOrigMks({}); setReflect("");
    setScreen("topic");
  }
  function startAssess(){
    setCrit([...subj.criteria, ...REFLECT]); setIdx(0); setScreen("assess");
  }
  function saveFirst(){
    const e = {
      id: Date.now().toString(),
      subjectId: subj.id, subjectTitle: subj.title,
      subjectIcon: subj.icon, subjectColor: subj.color,
      fruit: subj.fruit, topic,
      date: new Date().toLocaleDateString("ko-KR",{month:"numeric",day:"numeric"}),
      marks, total: crit.length, memo, revised: null,
    };
    const nd = {...userD, assessments:[...assessments, e]};
    setUserD(nd); svS(nd); setCurId(e.id); setScreen("result");
  }
  function canRevise(){
    return crit.filter(c=>!c.isReflect).some(c=>marks[c.id]==="△"||marks[c.id]==="✕");
  }
  function startRevision(){
    setOrigMks({...marks});
    setScreen("revisePrompt");
  }
  function saveRevised(){
    const upd = assessments.map(a => a.id !== curId ? a : {
      ...a, revised:{ marks, reflection:reflect,
        date:new Date().toLocaleDateString("ko-KR",{month:"numeric",day:"numeric"}) }
    });
    const nd = {...userD, assessments:upd};
    setUserD(nd); svS(nd); setIsRe(false); setScreen("shineResult");
  }

  const wrap = {minHeight:"100vh", background:C.bg,
    fontFamily:"'Noto Sans KR',Apple SD Gothic Neo,sans-serif",
    display:"flex", flexDirection:"column", alignItems:"center", padding:"20px 16px 36px"};
  const mw = {width:"100%", maxWidth:360};

  // ── 반 로그인 ─────────────────────────────
  if(screen==="classLogin") return (
    <div style={{...wrap,justifyContent:"center"}}><div style={mw}>
      <div style={{textAlign:"center",marginBottom:28}}>
        <div style={{fontSize:72}}>🌳</div>
        <div style={{fontSize:26,fontWeight:800,color:C.text,marginTop:6}}>나의 성장 나무</div>
        <div style={{fontSize:13,color:C.sub,marginTop:6,lineHeight:1.6}}>
          자기평가를 할 때마다<br/>나무에 열매가 열려요
        </div>
      </div>
      <Card>
        <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:8}}>우리 반 이름을 입력해요</div>
        <input value={classIn} onChange={e=>setClassIn(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&loginClass()}
          placeholder="예: 사랑둥이반, 4학년 2반"
          style={{width:"100%",padding:"12px 14px",borderRadius:12,
            border:"1.5px solid "+C.border,fontSize:15,color:C.text,
            background:C.bg,outline:"none",fontFamily:"inherit",
            boxSizing:"border-box",marginBottom:12}}/>
        <PBtn onClick={loginClass} disabled={!classIn.trim()||loading}>
          {loading ? "불러오는 중..." : "우리 반 들어가기 🌿"}
        </PBtn>
      </Card>
      <div style={{textAlign:"center",fontSize:12,color:C.sub,marginTop:14}}>
        처음 오는 반은 새 기록이 만들어져요
      </div>
    </div></div>
  );

  // ── 학생 목록 ─────────────────────────────
  if(screen==="studentList") return (
    <div style={wrap}><div style={mw}>
      <div style={{marginBottom:16}}>
        <div style={{fontSize:12,color:C.sub}}>{classD.className}</div>
        <div style={{fontSize:22,fontWeight:800,color:C.text}}>내 이름을 찾아요 👋</div>
      </div>
      <Card style={{marginBottom:10}}>
        {classD.students.length===0 ? (
          <div style={{textAlign:"center",padding:"20px 0",color:C.sub,fontSize:13}}>
            아직 이름이 없어요.<br/>아래에서 내 이름을 추가해요!
          </div>
        ) : (
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {classD.students.map(n=>(
              <button key={n} onClick={()=>pickStudent(n)}
                style={{padding:"12px 16px",borderRadius:12,border:"1.5px solid "+C.border,
                  background:C.bg,color:C.text,fontWeight:600,fontSize:15,
                  cursor:"pointer",textAlign:"left",fontFamily:"inherit",
                  display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontSize:20}}>🙋</span>{n}
              </button>
            ))}
          </div>
        )}
      </Card>
      <Card style={{marginBottom:8}}>
        {addName ? (
          <div>
            <input value={newName} onChange={e=>setNewName(e.target.value)}
              onKeyDown={e=>e.key==="Enter"&&addStudent()}
              placeholder="이름을 입력하세요"
              style={{width:"100%",padding:"12px 14px",borderRadius:12,
                border:"1.5px solid "+C.border,fontSize:15,color:C.text,
                background:C.bg,outline:"none",fontFamily:"inherit",
                boxSizing:"border-box",marginBottom:10}}/>
            <div style={{display:"flex",gap:8}}>
              <PBtn onClick={addStudent} disabled={!newName.trim()}>추가하기</PBtn>
              <button onClick={()=>{setAddName(false);setNewName("");}}
                style={{flex:1,padding:"14px",borderRadius:16,border:"1.5px solid "+C.border,
                  background:"#fff",color:C.sub,fontWeight:600,fontSize:15,
                  cursor:"pointer",fontFamily:"inherit"}}>취소</button>
            </div>
          </div>
        ) : (
          <button onClick={()=>setAddName(true)}
            style={{width:"100%",padding:"12px",borderRadius:12,
              border:"2px dashed "+C.border,background:"none",
              color:C.sub,fontSize:14,cursor:"pointer",fontFamily:"inherit"}}>
            + 내 이름 추가하기
          </button>
        )}
      </Card>
      <Ghost onClick={()=>setScreen("classLogin")}>← 다른 반 선택</Ghost>
    </div></div>
  );

  // ── 대시보드 ──────────────────────────────
  if(screen==="dashboard") return (
    <div style={wrap}><div style={mw}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
        <div>
          <div style={{fontSize:12,color:C.sub}}>{classD?classD.className:""} · {userD?userD.name:""}</div>
          <div style={{fontSize:22,fontWeight:800,color:C.text}}>나의 성장 나무 🌳</div>
        </div>
        <button onClick={()=>setScreen("studentList")}
          style={{background:"none",border:"1px solid "+C.border,borderRadius:10,
            padding:"6px 12px",color:C.sub,fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>
          다른 친구
        </button>
      </div>
      <Card style={{marginBottom:12,textAlign:"center",background:"linear-gradient(160deg,#EEF6E8,#F5F9F0)"}}>
        <div style={{fontSize:12,color:C.sub,marginBottom:6}}>
          평가할 때마다 열매가 열려요 · 재평가하면 빛나요 ✨
        </div>
        <FruitTree fruits={fruits} size={180}/>
        <div style={{display:"flex",justifyContent:"center",gap:16,marginTop:12}}>
          {[
            {n:assessments.length,                          label:"총 평가",    col:C.text},
            {n:fruits.length,                               label:"모은 열매",  col:C.green},
            {n:fruits.filter(f=>f.shining).length,          label:"빛나는 열매",col:C.purple},
          ].map((s,i)=>(
            <div key={i} style={{textAlign:"center",flex:1}}>
              <div style={{fontSize:22,fontWeight:800,color:s.col}}>{s.n}</div>
              <div style={{fontSize:10,color:C.sub}}>{s.label}</div>
            </div>
          ))}
        </div>
      </Card>
      {assessments.length>0 && (
        <Card style={{marginBottom:12}}>
          <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:10}}>평가 기록</div>
          {assessments.slice().reverse().map(a=>(
            <div key={a.id} style={{display:"flex",alignItems:"center",gap:10,
              padding:"8px 0",borderBottom:"1px solid "+C.border}}>
              <div style={{fontSize:24,position:"relative"}}>
                {a.fruit}
                {a.revised&&<span style={{position:"absolute",top:-4,right:-6,fontSize:10}}>✨</span>}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:13,fontWeight:700,color:C.text}}>{a.subjectTitle}</div>
                <div style={{fontSize:12,color:C.sub}}>
                  {a.topic?"『"+a.topic+"』 · ":""}{a.date}
                  {a.revised&&<span style={{color:C.purple,marginLeft:4}}>재평가 완료</span>}
                </div>
              </div>
            </div>
          ))}
        </Card>
      )}
      {assessments.length===0 && (
        <div style={{textAlign:"center",padding:"16px 0",color:C.sub,fontSize:13}}>
          아직 평가 기록이 없어요 🌱<br/>첫 자기평가를 시작해볼까요?
        </div>
      )}
      <PBtn onClick={()=>setScreen("library")}>+ 새 자기평가 시작하기</PBtn>
    </div></div>
  );

  // ── 분야 선택 ─────────────────────────────
  if(screen==="library") return (
    <div style={wrap}><div style={mw}>
      <BackBtn onClick={()=>setScreen("dashboard")}/>
      <div style={{fontSize:20,fontWeight:800,color:C.text,marginBottom:4}}>어떤 자기평가를 할까요?</div>
      <div style={{fontSize:13,color:C.sub,marginBottom:18}}>평가를 마치면 나무에 열매가 열려요</div>
      {SUBJECTS.map(s=>(
        <button key={s.id} onClick={()=>pickSubj(s)}
          style={{width:"100%",background:"#fff",borderRadius:18,padding:"16px 18px",
            marginBottom:10,border:"1.5px solid "+s.color+"44",cursor:"pointer",
            textAlign:"left",boxShadow:"0 2px 8px rgba(0,0,0,0.06)",fontFamily:"inherit"}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:48,height:48,borderRadius:14,background:s.color+"20",
              display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>
              {s.icon}
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:16,fontWeight:700,color:C.text}}>{s.title}</div>
              <div style={{fontSize:12,color:C.sub,marginTop:2}}>
                기준 {s.criteria.length+REFLECT.length}개 · 열매: {s.fruit}
              </div>
            </div>
            <div style={{fontSize:32}}>{s.fruit}</div>
          </div>
        </button>
      ))}
    </div></div>
  );

  // ── 주제 입력 ─────────────────────────────
  if(screen==="topic") return (
    <div style={{...wrap,justifyContent:"center"}}><div style={mw}>
      <div style={{textAlign:"center",marginBottom:20}}>
        <div style={{fontSize:48}}>{subj?subj.icon:""}</div>
        <div style={{fontSize:20,fontWeight:800,color:C.text,marginTop:6}}>{subj?subj.title:""}</div>
        <div style={{fontSize:13,color:C.sub,marginTop:4}}>{subj?subj.topicLabel:""}을 입력해요</div>
      </div>
      <Card>
        <input value={topic} onChange={e=>setTopic(e.target.value)}
          placeholder={subj?subj.topicPh:""}
          style={{width:"100%",padding:"12px 14px",borderRadius:12,
            border:"1.5px solid "+C.border,fontSize:15,color:C.text,
            background:C.bg,outline:"none",fontFamily:"inherit",
            boxSizing:"border-box",marginBottom:12}}/>
        <PBtn onClick={startAssess} color={subj?subj.color:C.green}>평가 시작하기 →</PBtn>
        <Ghost onClick={()=>{setTopic("");startAssess();}}>건너뛰기 →</Ghost>
      </Card>
    </div></div>
  );

  // ── 평가 화면 ─────────────────────────────
  if(screen==="assess" && cur){
    const done = marks[cur.id];
    const pct  = (idx/crit.length)*100;
    const stage = gStage(idx, crit.length);
    return (
      <div style={wrap}><div style={mw}>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,color:C.sub,marginBottom:6}}>
          <span style={{color:cur.isReflect?C.purple:(subj?subj.color:C.green),fontWeight:600}}>
            {cur.isReflect?"🪞 나를 돌아봐요":(subj?subj.icon+" "+subj.title:"")}
            {isRe?" (재평가)":""}
          </span>
          <span>{idx+1} / {crit.length}</span>
        </div>
        <div style={{height:7,background:C.border,borderRadius:99,marginBottom:12,overflow:"hidden"}}>
          <div style={{height:"100%",
            background:cur.isReflect?C.purple:(subj?subj.color:C.green),
            borderRadius:99,width:pct+"%",transition:"width .4s ease"}}/>
        </div>
        <Card style={{textAlign:"center",marginBottom:12,padding:"12px 16px"}}>
          <div style={{fontSize:11,color:C.sub,marginBottom:4}}>
            {isRe?"고쳐보고 다시 평가해요 🌟":"○ △ ✕ 어느 것을 눌러도 나무가 자라요!"}
          </div>
          <GrowTree step={idx} total={crit.length}/>
          <div style={{fontSize:14,fontWeight:700,color:C.green,marginTop:4}}>{GROW[stage]}</div>
        </Card>
        <Card style={{marginBottom:12}}>
          <div style={{fontSize:34,textAlign:"center",marginBottom:6}}>{cur.icon}</div>
          <div style={{fontSize:20,fontWeight:800,color:C.text,textAlign:"center",marginBottom:4}}>{cur.label}</div>
          <div style={{fontSize:13,color:C.sub,textAlign:"center",lineHeight:1.6,marginBottom:18}}>{cur.desc}</div>
          <div style={{height:1,background:C.border,margin:"0 -4px 16px"}}/>
          <div style={{display:"flex",gap:10}}>
            {["○","△","✕"].map(m=>{
              const sel = marks[cur.id]===m;
              const cfg = MARK[m];
              return (
                <button key={m} onClick={()=>setMarks(p=>({...p,[cur.id]:m}))}
                  style={{flex:1,display:"flex",flexDirection:"column",
                    alignItems:"center",gap:4,padding:"14px 6px",
                    borderRadius:16,cursor:"pointer",fontFamily:"inherit",
                    border:"2px solid "+(sel?cfg.sel:C.border),
                    background:sel?cfg.sel:cfg.bg,
                    color:sel?"#fff":cfg.fg,
                    transform:sel?"scale(1.07)":"scale(1)",
                    transition:"all .18s"}}>
                  <span style={{fontSize:28,fontWeight:700,lineHeight:1}}>{m}</span>
                  <span style={{fontSize:11,fontWeight:600}}>{cfg.w}</span>
                </button>
              );
            })}
          </div>
        </Card>
        <div style={{display:"flex",gap:10}}>
          {idx>0 && (
            <button onClick={()=>setIdx(p=>p-1)}
              style={{flex:1,padding:"13px",borderRadius:14,border:"1.5px solid "+C.border,
                background:"#fff",color:C.sub,fontWeight:600,fontSize:14,
                cursor:"pointer",fontFamily:"inherit"}}>← 이전</button>
          )}
          <button
            onClick={()=>{
              if(!done) return;
              if(idx<crit.length-1){ setIdx(p=>p+1); }
              else if(isRe){ setScreen("reviseReflect"); }
              else { setScreen("memo"); }
            }}
            style={{flex:2,padding:"13px",borderRadius:14,border:"none",
              background:done?(subj?subj.color:C.green):C.border,
              color:"#fff",fontWeight:700,fontSize:15,
              cursor:done?"pointer":"not-allowed",
              fontFamily:"inherit",transition:"background .2s"}}>
            {idx<crit.length-1?"다음 →":isRe?"후기 쓰기 →":"완료! 열매 받기 "+(subj?subj.fruit:"")}
          </button>
        </div>
      </div></div>
    );
  }

  // ── 메모 ──────────────────────────────────
  if(screen==="memo") return (
    <div style={{...wrap,justifyContent:"center"}}><div style={mw}>
      <div style={{textAlign:"center",marginBottom:20}}>
        <div style={{fontSize:48}}>✍️</div>
        <div style={{fontSize:18,fontWeight:800,color:C.text,marginTop:6}}>다음을 위한 한마디</div>
        <div style={{fontSize:13,color:C.sub,marginTop:4}}>다음엔 무엇을 가장 먼저 챙길 건가요?</div>
      </div>
      <Card>
        <textarea rows={4} value={memo} onChange={e=>setMemo(e.target.value)}
          placeholder="다음에 가장 먼저 챙길 것을 적어 봐요..."
          style={{width:"100%",padding:"12px",borderRadius:12,
            border:"1.5px solid "+C.border,fontSize:14,color:C.text,
            background:C.bg,outline:"none",resize:"none",
            fontFamily:"inherit",boxSizing:"border-box",lineHeight:1.6,marginBottom:12}}/>
        <PBtn onClick={saveFirst} color={subj?subj.color:C.green}>
          {"저장하고 열매 받기 "+(subj?subj.fruit:"")}
        </PBtn>
        <Ghost onClick={saveFirst}>건너뛰고 저장</Ghost>
      </Card>
    </div></div>
  );

  // ── 결과 ──────────────────────────────────
  if(screen==="result"){
    const last = assessments[assessments.length-1];
    if(!last) return null;
    const showRevise = canRevise();
    return (
      <div style={wrap}><div style={mw}>
        <div style={{textAlign:"center",marginBottom:16}}>
          <div style={{fontSize:80,lineHeight:1}}>{last.fruit}</div>
          <div style={{fontSize:20,fontWeight:800,color:C.green,marginTop:8}}>열매 1개가 나무에 열렸어요!</div>
          <div style={{fontSize:12,color:C.sub,marginTop:4}}>
            {last.subjectIcon} {last.subjectTitle}
            {last.topic?"·『"+last.topic+"』":""} · {last.date}
          </div>
        </div>
        <Card style={{textAlign:"center",marginBottom:12,background:"linear-gradient(160deg,#EEF6E8,#F5F9F0)"}}>
          <FruitTree fruits={fruits} size={160}/>
          <div style={{fontSize:13,fontWeight:700,color:C.green,marginTop:8}}>나무에 열매 {fruits.length}개!</div>
        </Card>
        <Card style={{marginBottom:12}}>
          <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:10}}>기준별 결과</div>
          {crit.map(c=>{
            const m = last.marks[c.id];
            const col = m==="○"?C.green:m==="△"?C.amber:C.red;
            const lbl = m==="○"?"매우 잘함":m==="△"?"잘함":m==="✕"?"보통":"—";
            return (
              <div key={c.id} style={{display:"flex",alignItems:"center",gap:10,
                padding:"8px 0",borderBottom:"1px solid "+C.border}}>
                <span style={{fontSize:16}}>{c.icon}</span>
                <span style={{flex:1,fontSize:13,color:C.text}}>{c.label}</span>
                {c.isReflect&&<span style={{fontSize:10,color:C.purple,
                  background:"rgba(156,111,228,0.1)",padding:"2px 6px",borderRadius:6}}>성찰</span>}
                <span style={{fontSize:14,fontWeight:700,color:col}}>{lbl}</span>
              </div>
            );
          })}
        </Card>
        {showRevise && (
          <Card style={{marginBottom:12,
            background:"linear-gradient(135deg,rgba(156,111,228,0.07),rgba(245,185,66,0.07))",
            border:"1.5px solid rgba(156,111,228,0.2)"}}>
            <div style={{fontSize:14,fontWeight:700,color:C.purple,marginBottom:6}}>
              ✨ 고쳐보고 재평가하면 열매가 빛나요!
            </div>
            <div style={{fontSize:12,color:C.sub,marginBottom:12,lineHeight:1.6}}>
              잘함이나 보통인 부분을 직접 고쳐보고<br/>다시 평가하면 열매가 반짝반짝 빛나요 🌟
            </div>
            <PBtn onClick={startRevision} color={C.purple}>고쳐보고 재평가하기 ✨</PBtn>
          </Card>
        )}
        <PBtn onClick={()=>setScreen("dashboard")}>🌳 내 나무 보러 가기</PBtn>
      </div></div>
    );
  }

  // ── 고쳐보기 안내 ──────────────────────────
  if(screen==="revisePrompt"){
    const weak = crit.filter(c=>!c.isReflect&&(origMks[c.id]==="△"||origMks[c.id]==="✕"));
    return (
      <div style={{...wrap,justifyContent:"center"}}><div style={mw}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:64}}>📝</div>
          <div style={{fontSize:20,fontWeight:800,color:C.text,marginTop:6}}>고쳐보기 시간!</div>
          <div style={{fontSize:13,color:C.sub,marginTop:6,lineHeight:1.8}}>
            아래 기준들을 지금 직접 고쳐봐요.<br/>다 고쳤으면 재평가를 시작해요!
          </div>
        </div>
        <Card style={{marginBottom:12,background:"#FFF9E6",border:"1.5px solid rgba(245,185,66,0.4)"}}>
          <div style={{fontSize:13,fontWeight:700,color:"#B07B00",marginBottom:8}}>고쳐볼 기준</div>
          {weak.map(c=>(
            <div key={c.id} style={{display:"flex",alignItems:"center",gap:8,
              padding:"6px 0",borderBottom:"1px solid rgba(245,185,66,0.25)"}}>
              <span style={{fontSize:14}}>{c.icon}</span>
              <span style={{fontSize:13,color:C.text,flex:1}}>{c.label}</span>
              <span style={{fontSize:14,fontWeight:700,
                color:origMks[c.id]==="△"?C.amber:C.red}}>
                {origMks[c.id]==="△"?"잘함":"보통"}
              </span>
            </div>
          ))}
        </Card>
        <PBtn onClick={()=>{setIsRe(true);setMarks({});setIdx(0);setScreen("assess");}} color={C.purple}>
          다 고쳤어요! 재평가 시작 →
        </PBtn>
        <Ghost onClick={()=>setScreen("dashboard")}>나중에 할래요</Ghost>
      </div></div>
    );
  }

  // ── 재평가 후기 ────────────────────────────
  if(screen==="reviseReflect") return (
    <div style={{...wrap,justifyContent:"center"}}><div style={mw}>
      <div style={{textAlign:"center",marginBottom:20}}>
        <div style={{fontSize:48}}>🌟</div>
        <div style={{fontSize:18,fontWeight:800,color:C.text,marginTop:6}}>재평가 후기 쓰기</div>
        <div style={{fontSize:13,color:C.sub,marginTop:4,lineHeight:1.6}}>
          고쳐보고 다시 평가하면서<br/>무엇을 느꼈나요? 솔직하게 써봐요.
        </div>
      </div>
      <Card>
        <textarea rows={5} value={reflect} onChange={e=>setReflect(e.target.value)}
          placeholder="고쳐보니까 어떤 점이 달라졌나요? 처음 평가와 무엇이 달라졌나요?"
          style={{width:"100%",padding:"12px",borderRadius:12,
            border:"1.5px solid "+C.border,fontSize:14,color:C.text,
            background:C.bg,outline:"none",resize:"none",
            fontFamily:"inherit",boxSizing:"border-box",lineHeight:1.6,marginBottom:12}}/>
        <PBtn onClick={saveRevised} color={C.purple} disabled={!reflect.trim()}>
          후기 저장하고 열매 빛내기 ✨
        </PBtn>
        <Ghost onClick={saveRevised}>건너뛰고 저장</Ghost>
      </Card>
    </div></div>
  );

  // ── 빛나는 열매 결과 ───────────────────────
  if(screen==="shineResult"){
    const updA = userD ? userD.assessments.find(a=>a.id===curId) : null;
    if(!updA) return null;
    const allF = userD.assessments.map(a=>({fruit:a.fruit,shining:!!a.revised}));
    return (
      <div style={wrap}><div style={mw}>
        <div style={{textAlign:"center",marginBottom:16}}>
          <BigFruit fruit={updA.fruit}/>
          <div style={{fontSize:22,fontWeight:800,color:C.purple,marginTop:16}}>
            열매가 빛나기 시작했어요! ✨
          </div>
          <div style={{fontSize:13,color:C.sub,marginTop:6,lineHeight:1.6}}>
            고쳐보고 다시 평가한 노력으로<br/>열매가 반짝반짝 빛나요!
          </div>
        </div>
        <Card style={{textAlign:"center",marginBottom:12,
          background:"linear-gradient(160deg,rgba(156,111,228,0.07),#EEF6E8)"}}>
          <FruitTree fruits={allF} size={160}/>
          <div style={{fontSize:13,fontWeight:700,color:C.purple,marginTop:8}}>
            빛나는 열매 {allF.filter(f=>f.shining).length}개 🌟
          </div>
        </Card>
        {updA.revised && updA.revised.reflection && (
          <Card style={{marginBottom:12,background:"#F9F5FF",border:"1.5px solid rgba(156,111,228,0.2)"}}>
            <div style={{fontSize:12,color:C.purple,fontWeight:600,marginBottom:6}}>내 재평가 후기</div>
            <div style={{fontSize:13,color:C.text,lineHeight:1.7}}>{updA.revised.reflection}</div>
          </Card>
        )}
        <PBtn onClick={()=>setScreen("dashboard")} color={C.purple}>🌳 내 나무 보러 가기</PBtn>
      </div></div>
    );
  }

  return null;
}
