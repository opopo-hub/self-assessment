import { useState } from "react";

// ── 색상 ─────────────────────────────────────
const C = {
  bg:"#EEF6E8", card:"#FFFFFF", text:"#1E3320", sub:"#5A7060",
  border:"#C8DEC0", green:"#4A9B5F", greenD:"#2D6B3E",
  amber:"#F5B942", red:"#E8756A", brown:"#8B5E3C",
};

// ── 분야별 데이터 ─────────────────────────────
const SUBJECTS = [
  { id:"reading",  icon:"📖", title:"독서감상문",    color:"#4A9B5F", fruit:"🍎",
    topicLabel:"읽은 책 제목", topicPh:"예: 헨젤과 그레텔",
    criteria:[
      {id:"c1",icon:"❓",label:"읽은 까닭",    desc:"이 책을 왜 읽었는지 드러났나요?"},
      {id:"c2",icon:"📝",label:"내용 간추리기",desc:"이야기 흐름이 잘 정리됐나요?"},
      {id:"c3",icon:"💭",label:"생각·느낌",    desc:"내 생각과 이유가 자세한가요?"},
      {id:"c4",icon:"📚",label:"책의 제목",    desc:"책 이름을 빠트리지 않았나요?"},
    ]},
  { id:"present",  icon:"🎤", title:"발표하기",      color:"#5B8DEF", fruit:"🍊",
    topicLabel:"발표 주제", topicPh:"예: 우리 반 소개",
    criteria:[
      {id:"c1",icon:"🔊",label:"목소리 크기",desc:"친구들이 잘 들릴 만큼 크게 말했나요?"},
      {id:"c2",icon:"👀",label:"눈 맞춤",    desc:"듣는 사람을 바라보며 발표했나요?"},
      {id:"c3",icon:"📋",label:"내용 준비",  desc:"발표할 내용을 잘 준비했나요?"},
      {id:"c4",icon:"⏱️",label:"속도와 쉼",  desc:"너무 빠르거나 느리지 않게 말했나요?"},
    ]},
  { id:"writing",  icon:"✍️", title:"통일성 있는 글", color:"#E8756A", fruit:"🍇",
    topicLabel:"글의 주제", topicPh:"예: 환경 보호",
    criteria:[
      {id:"c1",icon:"🎯",label:"중심 문장",   desc:"각 문단에 중심 문장이 있나요?"},
      {id:"c2",icon:"🧱",label:"뒷받침 문장", desc:"중심 문장을 설명하는 문장이 있나요?"},
      {id:"c3",icon:"🔗",label:"주제 통일성", desc:"글 전체가 하나의 주제로 이어지나요?"},
      {id:"c4",icon:"🌉",label:"접속어 사용", desc:"문장을 자연스럽게 연결했나요?"},
    ]},
];

const REFLECT = [
  {id:"r1",icon:"🔍",label:"기준으로 평가했나요?", desc:"느낌이 아닌 기준으로 판단했나요?",  isReflect:true},
  {id:"r2",icon:"💬",label:"솔직하게 평가했나요?", desc:"잘 쓴 척하지 않고 있는 그대로 봤나요?",isReflect:true},
  {id:"r3",icon:"🌱",label:"고칠 점을 찾았나요?",  desc:"다음엔 무엇을 더 잘할 수 있는지 알았나요?",isReflect:true},
];

// ── 나무 성장 (진행도 기반, ○△✕ 무관) ─────────
const GROW = [
  {label:"평가를 시작해요!",   detail:"무엇을 눌러도 나무가 자라요"},
  {label:"새싹이 돋았어요 🌿", detail:"잘 하고 있어요!"},
  {label:"나무가 자라요 🌳",   detail:"절반 넘었어요!"},
  {label:"거의 다 왔어요 🎋",  detail:"마지막이 보여요!"},
  {label:"열매가 열렸어요! 🍎",detail:"평가 완료!"},
];
function growStage(answered, total){
  if(!total) return 0;
  const r=answered/total;
  return r===0?0:r<=0.25?1:r<=0.5?2:r<=0.75?3:4;
}

// ── 스토리지 ──────────────────────────────────
const ck = cn=>`cls_${cn.replace(/\s/g,"_")}`;
const sk = (cn,n)=>`stu_${cn.replace(/\s/g,"_")}_${n.replace(/\s/g,"_")}`;

async function ldClass(cn){
  try{ const r=await window.storage.get(ck(cn)); return r?JSON.parse(r.value):null; }catch{return null;}
}
async function svClass(d){
  try{await window.storage.set(ck(d.className),JSON.stringify(d));}catch(e){console.error(e);}
}
async function ldStudent(cn,n){
  try{ const r=await window.storage.get(sk(cn,n)); return r?JSON.parse(r.value):null; }catch{return null;}
}
async function svStudent(d){
  try{await window.storage.set(sk(d.className,d.name),JSON.stringify(d));}catch(e){console.error(e);}
}

// ── 열매 나무 SVG ─────────────────────────────
const SPOTS=[
  {x:100,y:44},{x:72,y:58},{x:130,y:56},
  {x:56,y:78},{x:144,y:76},{x:96,y:82},{x:118,y:74},
  {x:68,y:100},{x:132,y:98},{x:100,y:108},
  {x:54,y:118},{x:146,y:116},{x:100,y:126},
];
function FruitTree({fruits=[],size=200}){
  return(
    <svg viewBox="0 0 200 210" width={size} height={size} style={{display:"block",margin:"0 auto"}}>
      <ellipse cx="100" cy="200" rx="48" ry="10" fill="#00000012"/>
      <rect x="88" y="138" width="24" height="52" rx="7" fill="#8B5E3C"/>
      <rect x="92" y="138" width="8" height="52" rx="4" fill="#A07040" opacity=".45"/>
      <circle cx="100" cy="88" r="68" fill="#2D6B3E"/>
      <circle cx="70" cy="75" r="48" fill="#3D7A45"/>
      <circle cx="130" cy="72" r="45" fill="#3D7A45"/>
      <circle cx="100" cy="58" r="42" fill="#4A9B5F"/>
      <circle cx="82" cy="52" r="22" fill="#5EBF7A" opacity=".4"/>
      {SPOTS.map((p,i)=>(
        <circle key={i} cx={p.x} cy={p.y} r="12"
          fill={i<fruits.length?"#ffffff00":"#ffffff18"}
          stroke={i<fruits.length?"none":"#ffffff2a"} strokeWidth="1"/>
      ))}
      {fruits.slice(0,SPOTS.length).map((f,i)=>(
        <text key={i} x={SPOTS[i].x} y={SPOTS[i].y+8}
          fontSize="19" textAnchor="middle" style={{userSelect:"none"}}>
          {f}
        </text>
      ))}
      {fruits.length>SPOTS.length&&(
        <text x="100" y="178" fontSize="10" textAnchor="middle" fill={C.sub}>
          +{fruits.length-SPOTS.length}개 더
        </text>
      )}
    </svg>
  );
}

// ── 평가 중 나무 성장 (진행도 시각화) ────────────
function GrowTree({answered,total}){
  const s=growStage(answered,total);
  const fills=["#3D7A45","#4A9B5F","#5EBF7A"];
  return(
    <svg viewBox="0 0 120 110" width={120} height={110} style={{display:"block",margin:"0 auto"}}>
      <ellipse cx="60" cy="100" rx="38" ry="9" fill="#00000012"/>
      <rect x="55" y={110-s*10-30} width="10" height={s*10+30} rx="5" fill={C.brown}
        style={{transition:"all .5s"}}/>
      {s>=1&&<circle cx="60" cy={85-s*8} r={12+s*8} fill={fills[0]} style={{transition:"all .5s"}}/>}
      {s>=2&&<circle cx="45" cy={78-s*6} r={8+s*6} fill={fills[1]} style={{transition:"all .5s"}}/>}
      {s>=2&&<circle cx="75" cy={76-s*6} r={7+s*6} fill={fills[1]} style={{transition:"all .5s"}}/>}
      {s>=3&&<circle cx="60" cy={62-s*5} r={10+s*4} fill={fills[2]} style={{transition:"all .5s"}}/>}
      {s>=4&&(
        <text x="60" y={65-s*5+8} fontSize="16" textAnchor="middle">🍎</text>
      )}
    </svg>
  );
}

// ── 공통 컴포넌트 ─────────────────────────────
function Card({children,style={}}){
  return <div style={{background:C.card,borderRadius:20,padding:"16px 18px",
    boxShadow:"0 2px 12px #00000010",...style}}>{children}</div>;
}
function PBtn({children,onClick,color=C.green,disabled=false}){
  return(
    <button onClick={onClick} disabled={disabled} style={{
      width:"100%",padding:"14px",borderRadius:16,border:"none",
      background:disabled?C.border:color,color:"#fff",fontWeight:700,fontSize:16,
      cursor:disabled?"not-allowed":"pointer",fontFamily:"inherit",
      boxShadow:disabled?"none":`0 3px 14px ${color}44`,transition:"all .2s"}}>
      {children}
    </button>
  );
}
function GhostBtn({children,onClick}){
  return(
    <button onClick={onClick} style={{width:"100%",padding:"10px",borderRadius:12,
      border:"none",background:"none",color:C.sub,fontSize:13,
      cursor:"pointer",fontFamily:"inherit",marginTop:4}}>
      {children}
    </button>
  );
}

// ── 메인 앱 ──────────────────────────────────
export default function App(){
  const [screen,setScreen]=useState("classLogin");
  const [classInput,setClassInput]=useState("");
  const [classData,setClassData]=useState(null);
  const [userData,setUserData]=useState(null);
  const [addingName,setAddingName]=useState(false);
  const [newName,setNewName]=useState("");
  const [loading,setLoading]=useState(false);

  const [subject,setSubject]=useState(null);
  const [topic,setTopic]=useState("");
  const [allCrit,setAllCrit]=useState([]);
  const [idx,setIdx]=useState(0);
  const [marks,setMarks]=useState({});
  const [memo,setMemo]=useState("");

  const assessments=userData?.assessments||[];
  const fruits=assessments.map(a=>a.fruit);
  const crit=allCrit[idx];
  const answered=Object.keys(marks).length;
  const gs=growStage(idx,allCrit.length||1); // 진행도 = 몇 번째 기준까지 왔나

  // 반 로그인
  async function handleClassLogin(){
    if(!classInput.trim())return;
    setLoading(true);
    let d=await ldClass(classInput.trim());
    if(!d){d={className:classInput.trim(),students:[]};await svClass(d);}
    setClassData(d);setScreen("studentList");setLoading(false);
  }
  // 이름 추가
  async function handleAddStudent(){
    if(!newName.trim()||classData.students.includes(newName.trim()))return;
    const upd={...classData,students:[...classData.students,newName.trim()]};
    setClassData(upd);await svClass(upd);setAddingName(false);setNewName("");
  }
  // 학생 선택
  async function handleSelectStudent(name){
    setLoading(true);
    let d=await ldStudent(classData.className,name);
    if(!d){d={name,className:classData.className,assessments:[]};await svStudent(d);}
    setUserData(d);setScreen("dashboard");setLoading(false);
  }
  // 분야 선택
  function selectSubject(s){
    setSubject(s);setTopic("");setMarks({});setIdx(0);setMemo("");setScreen("topic");
  }
  // 평가 시작
  function startAssess(){
    setAllCrit([...subject.criteria,...REFLECT]);setIdx(0);setScreen("assess");
  }
  // 저장
  async function saveResult(){
    const entry={
      id:Date.now().toString(),
      subjectId:subject.id,subjectTitle:subject.title,
      subjectIcon:subject.icon,subjectColor:subject.color,
      fruit:subject.fruit,topic,
      date:new Date().toLocaleDateString("ko-KR",{month:"numeric",day:"numeric"}),
      marks,answeredCount:Object.keys(marks).length,total:allCrit.length,memo,
    };
    const nd={...userData,assessments:[...assessments,entry]};
    setUserData(nd);await svStudent(nd);setScreen("result");
  }

  const wrap={minHeight:"100vh",background:C.bg,
    fontFamily:"'Noto Sans KR',Apple SD Gothic Neo,sans-serif",
    display:"flex",flexDirection:"column",alignItems:"center",padding:"20px 16px 36px"};
  const mw={width:"100%",maxWidth:360};

  // ── 반 로그인 ────────────────────────────────
  if(screen==="classLogin") return(
    <div style={{...wrap,justifyContent:"center"}}>
      <div style={mw}>
        <div style={{textAlign:"center",marginBottom:28}}>
          <div style={{fontSize:72}}>🌳</div>
          <div style={{fontSize:26,fontWeight:800,color:C.text,marginTop:6}}>나의 성장 나무</div>
          <div style={{fontSize:13,color:C.sub,marginTop:6,lineHeight:1.6}}>
            자기평가를 할 때마다<br/>나무에 열매가 열려요
          </div>
        </div>
        <Card>
          <div style={{fontSize:13,fontWeight:700,color:C.text,marginBottom:8}}>우리 반 이름을 입력해요</div>
          <input value={classInput} onChange={e=>setClassInput(e.target.value)}
            onKeyDown={e=>e.key==="Enter"&&handleClassLogin()}
            placeholder="예: 사랑둥이반, 4학년 2반"
            style={{width:"100%",padding:"12px 14px",borderRadius:12,
              border:`1.5px solid ${C.border}`,fontSize:15,color:C.text,
              background:C.bg,outline:"none",fontFamily:"inherit",
              boxSizing:"border-box",marginBottom:12}}/>
          <PBtn onClick={handleClassLogin} disabled={!classInput.trim()||loading}>
            {loading?"불러오는 중...":"우리 반 들어가기 🌿"}
          </PBtn>
        </Card>
        <div style={{textAlign:"center",fontSize:12,color:C.sub,marginTop:14}}>
          처음 오는 반은 새 기록이 만들어져요
        </div>
      </div>
    </div>
  );

  // ── 학생 목록 ────────────────────────────────
  if(screen==="studentList") return(
    <div style={wrap}>
      <div style={mw}>
        <div style={{marginBottom:16}}>
          <div style={{fontSize:12,color:C.sub}}>{classData.className}</div>
          <div style={{fontSize:22,fontWeight:800,color:C.text}}>내 이름을 찾아요 👋</div>
        </div>
        <Card style={{marginBottom:10}}>
          {classData.students.length===0?(
            <div style={{textAlign:"center",padding:"20px 0",color:C.sub,fontSize:13}}>
              아직 이름이 없어요.<br/>아래에서 내 이름을 추가해요!
            </div>
          ):(
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {classData.students.map(name=>(
                <button key={name} onClick={()=>handleSelectStudent(name)}
                  style={{padding:"12px 16px",borderRadius:12,
                    border:`1.5px solid ${C.border}`,background:C.bg,
                    color:C.text,fontWeight:600,fontSize:15,cursor:"pointer",
                    textAlign:"left",fontFamily:"inherit",
                    display:"flex",alignItems:"center",gap:10,
                    transition:"border-color .15s"}}>
                  <span style={{fontSize:20}}>🙋</span>{name}
                </button>
              ))}
            </div>
          )}
        </Card>
        <Card style={{marginBottom:8}}>
          {addingName?(
            <>
              <input value={newName} onChange={e=>setNewName(e.target.value)}
                onKeyDown={e=>e.key==="Enter"&&handleAddStudent()}
                placeholder="이름을 입력하세요" autoFocus
                style={{width:"100%",padding:"12px 14px",borderRadius:12,
                  border:`1.5px solid ${C.border}`,fontSize:15,color:C.text,
                  background:C.bg,outline:"none",fontFamily:"inherit",
                  boxSizing:"border-box",marginBottom:10}}/>
              <div style={{display:"flex",gap:8}}>
                <PBtn onClick={handleAddStudent} disabled={!newName.trim()}>추가하기</PBtn>
                <button onClick={()=>{setAddingName(false);setNewName("");}}
                  style={{flex:1,padding:"14px",borderRadius:16,
                    border:`1.5px solid ${C.border}`,background:C.card,
                    color:C.sub,fontWeight:600,fontSize:15,cursor:"pointer",fontFamily:"inherit"}}>
                  취소
                </button>
              </div>
            </>
          ):(
            <button onClick={()=>setAddingName(true)}
              style={{width:"100%",padding:"12px",borderRadius:12,
                border:`2px dashed ${C.border}`,background:"none",
                color:C.sub,fontSize:14,cursor:"pointer",fontFamily:"inherit"}}>
              + 내 이름 추가하기
            </button>
          )}
        </Card>
        <GhostBtn onClick={()=>setScreen("classLogin")}>← 다른 반 선택</GhostBtn>
      </div>
    </div>
  );

  // ── 대시보드 ──────────────────────────────────
  if(screen==="dashboard") return(
    <div style={wrap}>
      <div style={mw}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:14}}>
          <div>
            <div style={{fontSize:12,color:C.sub}}>{classData?.className} · {userData.name}</div>
            <div style={{fontSize:22,fontWeight:800,color:C.text}}>나의 성장 나무 🌳</div>
          </div>
          <button onClick={()=>setScreen("studentList")}
            style={{background:"none",border:`1px solid ${C.border}`,
              borderRadius:10,padding:"6px 12px",color:C.sub,
              fontSize:12,cursor:"pointer",fontFamily:"inherit"}}>
            다른 친구
          </button>
        </div>

        {/* 나무 카드 */}
        <Card style={{marginBottom:12,textAlign:"center",
          background:"linear-gradient(160deg,#EEF6E8,#F5F9F0)"}}>
          <div style={{fontSize:12,color:C.sub,marginBottom:6}}>
            평가를 완료할 때마다 열매가 열려요 🍎🍊🍇
          </div>
          <FruitTree fruits={fruits} size={180}/>
          <div style={{display:"flex",justifyContent:"center",gap:24,marginTop:12}}>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:24,fontWeight:800,color:C.text}}>{assessments.length}</div>
              <div style={{fontSize:11,color:C.sub}}>총 평가 횟수</div>
            </div>
            <div style={{width:1,background:C.border}}/>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:24,fontWeight:800,color:C.green}}>{fruits.length}</div>
              <div style={{fontSize:11,color:C.sub}}>모은 열매</div>
            </div>
          </div>
        </Card>

        {/* 평가 기록 */}
        {assessments.length>0&&(
          <Card style={{marginBottom:12}}>
            <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:10}}>평가 기록</div>
            {assessments.slice().reverse().map(a=>(
              <div key={a.id} style={{display:"flex",alignItems:"center",gap:10,
                padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
                <div style={{fontSize:24}}>{a.fruit}</div>
                <div style={{flex:1}}>
                  <div style={{fontSize:13,fontWeight:700,color:C.text}}>{a.subjectTitle}</div>
                  <div style={{fontSize:12,color:C.sub}}>
                    {a.topic?`『${a.topic}』 · `:""}{a.date}
                  </div>
                </div>
                <div style={{fontSize:12,color:C.sub}}>{a.answeredCount}/{a.total} 완료</div>
              </div>
            ))}
          </Card>
        )}
        {assessments.length===0&&(
          <div style={{textAlign:"center",padding:"16px 0",color:C.sub,fontSize:13}}>
            아직 평가 기록이 없어요 🌱<br/>첫 자기평가를 시작해볼까요?
          </div>
        )}
        <PBtn onClick={()=>setScreen("library")} color={C.green}>+ 새 자기평가 시작하기</PBtn>
      </div>
    </div>
  );

  // ── 분야 라이브러리 ──────────────────────────
  if(screen==="library") return(
    <div style={wrap}>
      <div style={mw}>
        <GhostBtn onClick={()=>setScreen("dashboard")}>← 돌아가기</GhostBtn>
        <div style={{fontSize:20,fontWeight:800,color:C.text,marginBottom:4,marginTop:8}}>
          어떤 자기평가를 할까요?
        </div>
        <div style={{fontSize:13,color:C.sub,marginBottom:18}}>
          평가를 마치면 나무에 열매가 열려요
        </div>
        {SUBJECTS.map(s=>(
          <button key={s.id} onClick={()=>selectSubject(s)}
            style={{width:"100%",background:C.card,borderRadius:18,
              padding:"16px 18px",marginBottom:10,
              border:`1.5px solid ${s.color}44`,cursor:"pointer",
              textAlign:"left",boxShadow:"0 2px 8px #00000010",fontFamily:"inherit"}}>
            <div style={{display:"flex",alignItems:"center",gap:12}}>
              <div style={{width:48,height:48,borderRadius:14,
                background:`${s.color}20`,display:"flex",
                alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0}}>
                {s.icon}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:16,fontWeight:700,color:C.text}}>{s.title}</div>
                <div style={{fontSize:12,color:C.sub,marginTop:2}}>
                  기준 {s.criteria.length+REFLECT.length}개 · 열리는 열매: {s.fruit}
                </div>
              </div>
              <div style={{fontSize:32}}>{s.fruit}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  // ── 주제 입력 ─────────────────────────────────
  if(screen==="topic") return(
    <div style={{...wrap,justifyContent:"center"}}>
      <div style={mw}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:48}}>{subject?.icon}</div>
          <div style={{fontSize:20,fontWeight:800,color:C.text,marginTop:6}}>{subject?.title}</div>
          <div style={{fontSize:13,color:C.sub,marginTop:4}}>{subject?.topicLabel}을 입력해요</div>
        </div>
        <Card>
          <input value={topic} onChange={e=>setTopic(e.target.value)}
            placeholder={subject?.topicPh}
            style={{width:"100%",padding:"12px 14px",borderRadius:12,
              border:`1.5px solid ${C.border}`,fontSize:15,color:C.text,
              background:C.bg,outline:"none",fontFamily:"inherit",
              boxSizing:"border-box",marginBottom:12}}/>
          <PBtn onClick={startAssess} color={subject?.color||C.green}>평가 시작하기 →</PBtn>
          <GhostBtn onClick={()=>{setTopic("");startAssess();}}>건너뛰기 →</GhostBtn>
        </Card>
      </div>
    </div>
  );

  // ── 평가 화면 ─────────────────────────────────
  if(screen==="assess"&&crit){
    const done=marks[crit.id];
    const pct=(idx/allCrit.length)*100;
    const stage=growStage(idx,allCrit.length); // 진행도 = 현재 기준 인덱스 기준

    return(
      <div style={wrap}>
        <div style={mw}>
          {/* 진행 바 */}
          <div style={{display:"flex",justifyContent:"space-between",
            fontSize:12,color:C.sub,marginBottom:6}}>
            <span style={{color:crit.isReflect?"#9C6FE4":subject?.color,fontWeight:600}}>
              {crit.isReflect?"🪞 나를 돌아봐요":`${subject?.icon} ${subject?.title}`}
            </span>
            <span>{idx+1} / {allCrit.length}</span>
          </div>
          <div style={{height:7,background:C.border,borderRadius:99,marginBottom:12,overflow:"hidden"}}>
            <div style={{height:"100%",
              background:crit.isReflect?"#9C6FE4":subject?.color||C.green,
              borderRadius:99,width:`${pct}%`,transition:"width .4s ease"}}/>
          </div>

          {/* 나무 성장 (진행도) */}
          <Card style={{textAlign:"center",marginBottom:12,padding:"12px 16px"}}>
            <div style={{fontSize:11,color:C.sub,marginBottom:4}}>
              ○ △ ✕ 어느 것을 눌러도 나무가 자라요!
            </div>
            <GrowTree answered={idx} total={allCrit.length}/>
            <div style={{fontSize:14,fontWeight:700,color:C.green,marginTop:4}}>
              {GROW[stage].label}
            </div>
            <div style={{fontSize:11,color:C.sub,marginTop:2}}>{GROW[stage].detail}</div>
          </Card>

          {/* 기준 카드 */}
          <Card style={{marginBottom:12}}>
            <div style={{fontSize:34,textAlign:"center",marginBottom:6}}>{crit.icon}</div>
            <div style={{fontSize:20,fontWeight:800,color:C.text,textAlign:"center",marginBottom:4}}>
              {crit.label}
            </div>
            <div style={{fontSize:13,color:C.sub,textAlign:"center",lineHeight:1.6,marginBottom:18}}>
              {crit.desc}
            </div>
            <div style={{height:1,background:C.border,margin:"0 -4px 16px"}}/>
            <div style={{display:"flex",gap:10}}>
              {["○","△","✕"].map(m=>{
                const sel=marks[crit.id]===m;
                const col=m==="○"?C.green:m==="△"?C.amber:C.red;
                return(
                  <button key={m}
                    onClick={()=>setMarks(p=>({...p,[crit.id]:m}))}
                    style={{flex:1,display:"flex",flexDirection:"column",
                      alignItems:"center",gap:4,padding:"14px 6px",
                      borderRadius:16,cursor:"pointer",fontFamily:"inherit",
                      border:`2px solid ${sel?col:C.border}`,
                      background:sel?col:"#FAFAFA",
                      color:sel?"#fff":C.sub,
                      transform:sel?"scale(1.07)":"scale(1)",
                      transition:"all .18s"}}>
                    <span style={{fontSize:28,fontWeight:700,lineHeight:1}}>{m}</span>
                    <span style={{fontSize:10,fontWeight:600}}>
                      {m==="○"?"잘했어요":m==="△"?"아쉬워요":"부족해요"}
                    </span>
                  </button>
                );
              })}
            </div>
          </Card>

          {/* 네비 */}
          <div style={{display:"flex",gap:10}}>
            {idx>0&&(
              <button onClick={()=>setIdx(p=>p-1)}
                style={{flex:1,padding:"13px",borderRadius:14,
                  border:`1.5px solid ${C.border}`,background:C.card,
                  color:C.sub,fontWeight:600,fontSize:14,
                  cursor:"pointer",fontFamily:"inherit"}}>
                ← 이전
              </button>
            )}
            <button
              onClick={()=>{
                if(!done)return;
                if(idx<allCrit.length-1)setIdx(p=>p+1);
                else setScreen("memo");
              }}
              style={{flex:2,padding:"13px",borderRadius:14,border:"none",
                background:done?(subject?.color||C.green):C.border,
                color:"#fff",fontWeight:700,fontSize:15,
                cursor:done?"pointer":"not-allowed",
                fontFamily:"inherit",transition:"background .2s"}}>
              {idx<allCrit.length-1?"다음 →":`완료! 열매 받기 ${subject?.fruit}`}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── 메모 ─────────────────────────────────────
  if(screen==="memo") return(
    <div style={{...wrap,justifyContent:"center"}}>
      <div style={mw}>
        <div style={{textAlign:"center",marginBottom:20}}>
          <div style={{fontSize:48}}>✍️</div>
          <div style={{fontSize:18,fontWeight:800,color:C.text,marginTop:6}}>다음을 위한 한마디</div>
          <div style={{fontSize:13,color:C.sub,marginTop:4}}>다음엔 무엇을 가장 먼저 챙길 건가요?</div>
        </div>
        <Card>
          <textarea rows={4} value={memo} onChange={e=>setMemo(e.target.value)}
            placeholder="다음에 가장 먼저 챙길 것을 적어 봐요..."
            style={{width:"100%",padding:"12px",borderRadius:12,
              border:`1.5px solid ${C.border}`,fontSize:14,color:C.text,
              background:C.bg,outline:"none",resize:"none",
              fontFamily:"inherit",boxSizing:"border-box",lineHeight:1.6,marginBottom:12}}/>
          <PBtn onClick={saveResult} color={subject?.color||C.green}>
            저장하고 열매 받기 {subject?.fruit}
          </PBtn>
          <GhostBtn onClick={saveResult}>건너뛰고 저장</GhostBtn>
        </Card>
      </div>
    </div>
  );

  // ── 결과 ─────────────────────────────────────
  if(screen==="result"){
    const last=userData.assessments[userData.assessments.length-1];
    if(!last)return null;
    return(
      <div style={wrap}>
        <div style={mw}>
          <div style={{textAlign:"center",marginBottom:18}}>
            <div style={{fontSize:80,lineHeight:1}}>{last.fruit}</div>
            <div style={{fontSize:20,fontWeight:800,color:C.green,marginTop:8}}>
              열매 1개가 나무에 열렸어요!
            </div>
            <div style={{fontSize:12,color:C.sub,marginTop:4}}>
              {last.subjectIcon} {last.subjectTitle}
              {last.topic?` · 『${last.topic}』`:""} · {last.date}
            </div>
          </div>

          {/* 나무 */}
          <Card style={{textAlign:"center",marginBottom:12,
            background:"linear-gradient(160deg,#EEF6E8,#F5F9F0)"}}>
            <div style={{fontSize:12,color:C.sub,marginBottom:6}}>내 나무</div>
            <FruitTree fruits={fruits} size={160}/>
            <div style={{fontSize:14,fontWeight:700,color:C.green,marginTop:8}}>
              나무에 열매 {fruits.length}개 열렸어요!
            </div>
          </Card>

          {/* 기준별 결과 */}
          <Card style={{marginBottom:12}}>
            <div style={{fontSize:14,fontWeight:700,color:C.text,marginBottom:10}}>기준별 결과</div>
            {allCrit.map(c=>{
              const m=last.marks[c.id];
              const col=m==="○"?C.green:m==="△"?C.amber:C.red;
              return(
                <div key={c.id} style={{display:"flex",alignItems:"center",gap:10,
                  padding:"8px 0",borderBottom:`1px solid ${C.border}`}}>
                  <span style={{fontSize:16}}>{c.icon}</span>
                  <span style={{flex:1,fontSize:13,color:C.text}}>{c.label}</span>
                  {c.isReflect&&(
                    <span style={{fontSize:10,color:"#9C6FE4",
                      background:"#9C6FE411",padding:"2px 6px",borderRadius:6}}>성찰</span>
                  )}
                  <span style={{fontSize:20,fontWeight:700,color:col,
                    minWidth:24,textAlign:"center"}}>{m||"—"}</span>
                </div>
              );
            })}
          </Card>
          <PBtn onClick={()=>setScreen("dashboard")} color={C.green}>
            🌳 내 나무 보러 가기
          </PBtn>
        </div>
      </div>
    );
  }
  return null;
}
