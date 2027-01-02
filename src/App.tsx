import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUpRight, BookOpen, Cat, CheckCircle2, ChevronDown, GraduationCap, Heart, Menu, Sparkles, X } from 'lucide-react';
import { CAT_ASSETS, DEFAULT_SUBMISSION_LINKS, PROJECTS, REFLECTION_DATA, STUDENT_PROFILE } from './data/portfolioData';
import type { ProjectItem } from './types/portfolio';

type Tab = 'home' | 'projects' | 'reflection';
const safeUrl = (value?: string) => { try { const u = new URL(value || ''); return ['http:', 'https:'].includes(u.protocol) ? u.href : '#'; } catch { return '#'; } };

function ProjectCard({ project, onOpen }: { project: ProjectItem; onOpen: () => void }) {
  const link = DEFAULT_SUBMISSION_LINKS[project.id];
  return <article className="project-card">
    <div className="project-top"><span className="number-pill">BÀI {project.number}</span><span className="course-code">{project.code}</span></div>
    <h3>{project.title}</h3><p className="muted">{project.summary}</p>
    <div className="tag-row">{project.toolsUsed.slice(0,4).map(t => <span className="tag" key={t}>{t}</span>)}</div>
    <div className="card-actions"><button className="text-button" onClick={onOpen}>Xem nội dung <ArrowUpRight size={16}/></button>{link && <a className="text-button" href={safeUrl(link)} target="_blank" rel="noreferrer">Tài liệu <ArrowUpRight size={16}/></a>}</div>
  </article>;
}
function ProjectDetail({ project, onClose }: { project: ProjectItem; onClose: () => void }) {
  const link = DEFAULT_SUBMISSION_LINKS[project.id];
  return <div className="modal-backdrop" role="presentation" onClick={onClose}><section className="detail-modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={e=>e.stopPropagation()}>
    <button className="close-button" onClick={onClose} aria-label="Đóng"><X/></button>
    <span className="number-pill">BÀI {project.number} · {project.code}</span><h2>{project.title}</h2><p className="lead">{project.objective}</p><p>{project.summary}</p>
    <h3>Công cụ sử dụng</h3><div className="tag-row">{project.toolsUsed.map(t=><span className="tag" key={t}>{t}</span>)}</div>
    {project.highlights?.length ? <><h3>Điểm nổi bật</h3><div className="highlight-grid">{project.highlights.map(x=><div className="mini-panel" key={x.label}><b>{x.label}</b><span>{x.value}</span></div>)}</div></> : null}
    <h3>Quy trình thực hiện</h3><ol className="steps">{project.processSteps.map((s,i)=><li key={i}><b>{s.step}</b><span>{s.detail}</span></li>)}</ol>
    <h3>Kết quả đạt được</h3><ul className="check-list">{project.outcomes.map((s,i)=><li key={i}><CheckCircle2 size={17}/><span>{s}</span></li>)}</ul>
    {project.contentModules?.map((m,i)=><div className="module-panel" key={i}><span className="eyebrow">{m.moduleName}</span><h3>{m.title}</h3><p>{m.focus}</p><ul>{m.items.map((x,j)=><li key={j}>{x}</li>)}</ul></div>)}
    {project.imageSlots.length>0 && <><h3>Minh chứng hình ảnh</h3><div className="evidence-grid">{project.imageSlots.map(slot=><figure key={slot.id}><img src={slot.sourceFile} alt={slot.title}/><figcaption><b>{slot.figureLabel}: {slot.title}</b>{slot.description && <span>{slot.description}</span>}</figcaption></figure>)}</div></>}
    {project.academicRanking && <><h3>Thứ tự đánh giá nguồn</h3><ul>{project.academicRanking.map((x,i)=><li key={i}>{x}</li>)}</ul></>}
    {project.academicSources && <><h3>Nguồn học thuật đã đối chiếu</h3><div className="table-wrap"><table><thead><tr><th>Nguồn</th><th>Tác giả</th><th>Năm</th><th>Nhận xét</th></tr></thead><tbody>{project.academicSources.map((x,i)=><tr key={i}><td>{x.title}</td><td>{x.authors}</td><td>{x.year}</td><td>{x.note}</td></tr>)}</tbody></table></div></>}
    {link && <a className="primary-button" href={safeUrl(link)} target="_blank" rel="noreferrer">Mở tài liệu minh chứng <ArrowUpRight size={17}/></a>}
  </section></div>;
}
export default function App(){
 const [tab,setTab]=useState<Tab>('home'); const [filter,setFilter]=useState<number| 'all'>('all'); const [selected,setSelected]=useState<ProjectItem|null>(null); const [mobileMenu,setMobileMenu]=useState(false);
 const visible=useMemo(()=>PROJECTS.filter(p=>filter==='all'||p.number===filter),[filter]);
 const navigate=(next:Tab)=>{setTab(next);setMobileMenu(false);window.scrollTo({top:0,behavior:'smooth'});};
 return <div className="site-shell">
  <header className="site-header"><a className="brand" href="#home" onClick={e=>{e.preventDefault();navigate('home')}}><span className="brand-icon"><Cat size={23}/></span><span>LONG<span className="brand-dot">.</span><small>PORTFOLIO VNU1001</small></span></a>
   <button className="mobile-toggle" onClick={()=>setMobileMenu(v=>!v)} aria-label="Mở menu">{mobileMenu?<X/>:<Menu/>}</button>
   <nav className={mobileMenu?'nav open':'nav'}><button className={tab==='home'?'active':''} onClick={()=>navigate('home')}>Trang chủ</button><button className={tab==='projects'?'active':''} onClick={()=>navigate('projects')}>Bài tập</button><button className={tab==='reflection'?'active':''} onClick={()=>navigate('reflection')}>Tổng kết</button><a className="nav-cta" href="mailto:">Kết nối <ArrowUpRight size={15}/></a></nav>
  </header>
  <main>
   {tab==='home' && <>
    <section className="hero section-wrap"><div className="hero-copy"><div className="eyebrow"><Sparkles size={15}/> DIGITAL LEARNING JOURNEY</div><h1>Xin chào, mình là<br/><em>Nguyễn Hoàng Long</em><span className="wave"> ✨</span></h1><p className="hero-lead">Hành trình khám phá công nghệ số và trí tuệ nhân tạo – được lưu giữ qua từng sản phẩm học tập, cùng những người bạn mèo mũm mĩm đáng yêu.</p><div className="hero-actions"><button className="primary-button" onClick={()=>navigate('projects')}>Khám phá 7 bài học <ArrowUpRight size={17}/></button><button className="secondary-button" onClick={()=>navigate('reflection')}>Xem tổng kết</button></div><div className="hero-meta"><span><GraduationCap size={17}/> {STUDENT_PROFILE.university}</span><span><BookOpen size={17}/> {STUDENT_PROFILE.courseShort}</span></div></div>
     <div className="hero-art"><div className="hero-blob"></div><img className="hero-cat" src={CAT_ASSETS.realHero} alt="Mèo dễ thương đồng hành cùng hành trình học tập"/><div className="floating-note note-one"><Heart size={15} fill="currentColor"/> Learn with joy</div><div className="floating-note note-two">🐾 Small steps, big dreams</div><img className="pixel-cat" src={CAT_ASSETS.pixelWave} alt="Mèo pixel vẫy chào"/></div></section>
    <section className="profile-strip section-wrap"><div><span className="eyebrow">ABOUT ME</span><h2>Một chút về mình</h2><p>{STUDENT_PROFILE.portfolioGoal}</p></div><div className="profile-facts"><div><small>CHUYÊN NGÀNH</small><b>{STUDENT_PROFILE.major}</b></div><div><small>CÔNG CỤ AI</small><b>{STUDENT_PROFILE.aiTool}</b></div><div><small>SỞ THÍCH</small><b>{STUDENT_PROFILE.hobbies.join(' · ')}</b></div></div></section>
    <section className="preview-section section-wrap"><div className="section-heading"><div><span className="eyebrow">MY LEARNING ARCHIVE</span><h2>7 chặng học tập</h2></div><button className="text-button" onClick={()=>navigate('projects')}>Xem tất cả <ArrowUpRight size={16}/></button></div><div className="project-grid">{PROJECTS.slice(0,3).map(p=><ProjectCard key={p.id} project={p} onOpen={()=>setSelected(p)}/>)}</div></section>
   </>}
   {tab==='projects' && <section className="section-wrap page-section"><div className="page-intro"><span className="eyebrow">THE LEARNING ARCHIVE</span><h1>Các bài tập <em>VNU1001</em></h1><p>Toàn bộ sản phẩm, quy trình và minh chứng trong hành trình học tập.</p><img className="intro-cat" src={CAT_ASSETS.realStudy} alt="Mèo béo đang học"/></div><div className="filter-row"><button className={filter==='all'?'selected':''} onClick={()=>setFilter('all')}>Tất cả 7 bài</button>{PROJECTS.map(p=><button key={p.id} className={filter===p.number?'selected':''} onClick={()=>setFilter(p.number)}>Bài {p.number}</button>)}</div><div className="project-grid">{visible.map(p=><ProjectCard key={p.id} project={p} onOpen={()=>setSelected(p)}/>)}</div></section>}
   {tab==='reflection' && <section className="section-wrap page-section"><div className="page-intro"><span className="eyebrow">LOOKING BACK, MOVING FORWARD</span><h1>Nhìn lại <em>hành trình</em></h1><p>{REFLECTION_DATA.experience}</p></div><div className="reflection-grid">{REFLECTION_DATA.pillars.map(p=><article className="reflection-card" key={p.number}><span className="reflection-number">{p.number}</span><h3>{p.title}</h3><p>{p.description}</p></article>)}</div><div className="reflection-feature"><img src={CAT_ASSETS.pixelCoding} alt="Mèo pixel làm việc với máy tính"/><div><span className="eyebrow">MY FAVORITE WORK</span><h2>Sản phẩm tâm đắc nhất</h2><p>{REFLECTION_DATA.favoriteWork}</p></div></div><div className="reflection-feature reverse"><img src={CAT_ASSETS.realStudy} alt="Mèo học tập"/><div><span className="eyebrow">CHALLENGES & GROWTH</span><h2>Khó khăn và trưởng thành</h2><p>{REFLECTION_DATA.challenges}</p></div></div></section>}
  </main>
  <footer className="site-footer"><div className="footer-cat">🐈</div><div><b>Nguyễn Hoàng Long</b><p>Portfolio học tập · VNU1001 · Đại học Quốc gia Hà Nội</p></div><span>Made with curiosity & a little cat love <Heart size={14} fill="currentColor"/></span></footer>
  {selected && <ProjectDetail project={selected} onClose={()=>setSelected(null)}/>}
 </div>;
}
