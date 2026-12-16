'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, BookOpen, BrainCircuit, Check, ChevronDown,
  CircleHelp, FileCheck2, FileText, GraduationCap, Layers3, Menu, MousePointer2,
  NotebookPen, ShieldCheck, Sparkles, WandSparkles, X, Zap,
} from 'lucide-react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || '#planes';

const features = [
  { n: '01', icon: BookOpen, title: 'Planificación curricular anual', desc: 'Organiza el recorrido pedagógico del año escolar con una estructura alineada al CNEB.', tag: 'Visión anual' },
  { n: '02', icon: Layers3, title: 'Unidades didácticas', desc: 'Articula competencias, propósitos y situaciones significativas para tu aula.', tag: 'Articulación' },
  { n: '03', icon: NotebookPen, title: 'Sesiones de aprendizaje', desc: 'Convierte tus propósitos pedagógicos en experiencias de aprendizaje claras y secuenciadas.', tag: 'Lista para revisar' },
];

const faqs = [
  ['¿Qué es NEXUS?', 'NEXUS es una plataforma EdTech que utiliza inteligencia artificial para apoyar a los docentes en la elaboración de documentos de planificación curricular.'],
  ['¿Está alineado al CNEB?', 'La plataforma está diseñada tomando como referencia el Currículo Nacional de Educación Básica del MINEDU. El docente siempre debe revisar y contextualizar el documento generado.'],
  ['¿Qué documentos puedo generar?', 'La experiencia actual contempla planificación curricular anual, unidades didácticas y sesiones de aprendizaje para Educación Primaria.'],
  ['¿Puedo editar y descargar los documentos?', 'NEXUS permite revisar y editar el contenido generado. Las opciones de descarga dependen de los formatos habilitados en tu cuenta.'],
  ['¿Hay una opción gratuita?', 'Sí. El pitch de NEXUS contempla un plan gratuito de 20 créditos y un plan Premium de S/ 39.90 al mes.'],
];

function Logo({ compact = false }: { compact?: boolean }) {
  return <a className={`brand ${compact ? 'brand-footer' : ''}`} href="#inicio" aria-label="NEXUS, inicio">
    <Image src="/assets/nexus-logo.png" alt="NEXUS" width={compact ? 142 : 154} height={112} priority className="brand-logo" />
  </a>;
}

function AppPreview() {
  return <div className="preview-wrap" aria-label="Representación visual de la experiencia de planificación NEXUS">
    <div className="preview-orbit orbit-one"/><div className="preview-orbit orbit-two"/>
    <div className="preview-window">
      <div className="window-top"><div className="window-dots"><i/><i/><i/></div><span>ESPACIO DE PLANIFICACIÓN</span><div className="window-avatar">P</div></div>
      <div className="window-body">
        <aside className="window-sidebar"><div className="sidebar-mark"><BrainCircuit size={19}/></div><span className="side-active"/><span/><span/><span/><div className="sidebar-bottom"/></aside>
        <div className="window-main">
          <div className="preview-eyebrow">PLANIFICADOR CURRICULAR</div>
          <div className="preview-heading">Tu próxima unidad,<br/><em>lista para el aula.</em></div>
          <div className="preview-sub">Organiza tus documentos pedagógicos en un solo espacio.</div>
          <div className="doc-card">
            <div className="doc-icon"><FileText size={18}/></div><div className="doc-copy"><b>Unidad de aprendizaje</b><small>4.º grado · Comunicación</small></div><span className="doc-status">Borrador</span>
          </div>
          <div className="doc-card">
            <div className="doc-icon blue"><BookOpen size={18}/></div><div className="doc-copy"><b>Sesión de aprendizaje</b><small>Propósito y secuencia didáctica</small></div><span className="doc-status ready">Lista</span>
          </div>
          <div className="preview-action"><Sparkles size={15}/> Crear nueva planificación <ArrowRight size={14}/></div>
        </div>
      </div>
    </div>
    <div className="floating-note note-top"><span className="note-check"><Check size={13}/></span><span><b>Enfoque pedagógico</b><small>El docente mantiene el control</small></span></div>
    <div className="floating-note note-bottom"><span className="note-spark"><WandSparkles size={16}/></span><span><b>Menos tareas repetitivas</b><small>Más tiempo para enseñar</small></span></div>
    <div className="preview-caption">INTERFAZ ILUSTRATIVA · NEXUS</div>
  </div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const closeMenu = () => setMenuOpen(false);
  const goApp = () => { if (APP_URL !== '#planes') window.location.href = APP_URL; else document.querySelector('#planes')?.scrollIntoView({ behavior: 'smooth' }); };

  return <main>
    <header className="site-header">
      <div className="header-inner"><Logo/>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#inicio" onClick={closeMenu}>Inicio</a><a href="#solucion" onClick={closeMenu}>La solución</a><a href="#como-funciona" onClick={closeMenu}>Cómo funciona</a><a href="#planes" onClick={closeMenu}>Planes</a><a href="#faq" onClick={closeMenu}>Preguntas</a>
        </nav>
        <div className="header-actions"><button className="btn btn-primary btn-header" onClick={goApp}>Abrir NEXUS <ArrowUpRight size={15}/></button><button className="menu-toggle" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
      </div>
    </header>

    <section className="hero section-shell" id="inicio">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"/> TECNOLOGÍA CON PROPÓSITO EDUCATIVO</div>
        <h1>Tu vocación es <span>enseñar.</span><br/>La planificación,<br/>déjala avanzar.</h1>
        <p className="hero-lead">Planifica con inteligencia. Enseña con libertad. NEXUS te ayuda a crear documentos pedagógicos alineados al CNEB para que recuperes tiempo para lo que realmente importa: tus estudiantes.</p>
        <div className="hero-actions"><button className="btn btn-primary btn-large" onClick={goApp}>Comenzar gratis <ArrowRight size={17}/></button><a className="text-link" href="#como-funciona">Conoce cómo funciona <ArrowDown size={15}/></a></div>
        <div className="hero-proof"><span className="proof-icon"><ShieldCheck size={17}/></span><span>Diseñado para docentes peruanos</span><i/> <span>Alineado al CNEB</span></div>
      </div>
      <div className="hero-visual"><AppPreview/></div>
      <div className="hero-bottomline"><span>NEXUS · PLANIFICADOR CURRICULAR CON IA</span><span>01 — 04</span></div>
    </section>

    <section className="manifesto">
      <div className="manifesto-inner"><span className="section-kicker">UNA IDEA QUE NOS MUEVE</span><p>La tecnología no reemplaza al docente.<br/><strong>Le devuelve tiempo para transformar vidas.</strong></p><span className="manifesto-mark">N.</span></div>
    </section>

    <section className="section-shell problem-section" id="solucion">
      <div className="section-heading"><div><span className="section-kicker">EL DESAFÍO DE CADA DÍA</span><h2>Enseñar ya exige mucho.<br/><em>Planificar no debería quitarte el día.</em></h2></div><p>Detrás de cada documento hay horas de trabajo que podrían convertirse en más acompañamiento, creatividad y aprendizaje en el aula.</p></div>
      <div className="problem-grid"><div className="teacher-photo"><Image src="/assets/docente-aula.jpg" alt="Docente trabajando con estudiantes en un aula peruana" fill sizes="(max-width: 760px) 100vw, 48vw"/><div className="photo-label">EL AULA ES DONDE MÁS IMPORTA TU TIEMPO</div></div><div className="problem-points"><div className="problem-point"><span>01</span><div><b>Menos tiempo frente a documentos</b><p>Reduce el trabajo repetitivo que acompaña la planificación pedagógica.</p></div></div><div className="problem-point"><span>02</span><div><b>Más coherencia en tu planificación</b><p>Organiza los componentes curriculares con una estructura clara y revisable.</p></div></div><div className="problem-point"><span>03</span><div><b>El criterio docente sigue al centro</b><p>La IA apoya el proceso; tú decides, contextualizas y validas cada documento.</p></div></div><div className="quote-line">“Más tiempo para enseñar” <span>— La razón de ser de NEXUS</span></div></div></div>
    </section>

    <section className="features-section" id="herramientas"><div className="section-shell"><div className="section-heading light-heading"><div><span className="section-kicker">TU ESPACIO DE PLANIFICACIÓN</span><h2>De la idea al documento.<br/><em>Con claridad pedagógica.</em></h2></div><p>Herramientas para organizar el trabajo curricular sin perder de vista el propósito de cada experiencia de aprendizaje.</p></div>
      <div className="feature-list">{features.map((item) => { const Icon = item.icon; return <article className="feature-row" key={item.n}><span className="feature-number">{item.n}</span><div className="feature-icon"><Icon size={24}/></div><div className="feature-text"><h3>{item.title}</h3><p>{item.desc}</p></div><span className="feature-tag">{item.tag}</span><ArrowUpRight className="feature-arrow" size={20}/></article>; })}</div>
      <div className="feature-footnote"><span><Check size={15}/> Diseñado con referencia al CNEB</span><span>La experiencia actual está implementada para Educación Primaria.</span></div>
    </div></section>

    <section className="how-section section-shell" id="como-funciona"><div className="how-intro"><span className="section-kicker">SENCILLO POR DISEÑO</span><h2>Tu planificación,<br/><em>paso a paso.</em></h2><p>NEXUS acompaña el proceso. Tú mantienes la mirada pedagógica y el control sobre el resultado.</p><button className="btn btn-dark" onClick={goApp}>Explorar NEXUS <ArrowRight size={16}/></button></div>
      <div className="steps"><div className="step"><div className="step-top"><span>01</span><MousePointer2 size={20}/></div><h3>Configura</h3><p>Completa los datos curriculares y las características de tu planificación.</p></div><div className="step"><div className="step-top"><span>02</span><WandSparkles size={20}/></div><h3>Genera</h3><p>La IA construye una primera versión del documento según los datos ingresados.</p></div><div className="step"><div className="step-top"><span>03</span><FileCheck2 size={20}/></div><h3>Revisa y edita</h3><p>Evalúa el contenido, ajusta lo necesario y aporta tu experiencia docente.</p></div><div className="step"><div className="step-top"><span>04</span><ArrowDown size={20}/></div><h3>Descarga</h3><p>Prepara tu documento para llevarlo a tu trabajo pedagógico.</p></div></div>
    </section>

    <section className="principles-section"><div className="section-shell principles-inner"><div><span className="section-kicker">TECNOLOGÍA AL SERVICIO DE LA PEDAGOGÍA</span><h2>No se trata solo de generar.<br/><em>Se trata de hacerlo con sentido.</em></h2></div><div className="principle-cards"><article><BrainCircuit/><h3>Coherencia pedagógica</h3><p>La planificación parte de referentes curriculares y propósitos educativos.</p></article><article><GraduationCap/><h3>Contexto docente</h3><p>Una herramienta pensada para las realidades de la educación peruana.</p></article><article><Zap/><h3>Tiempo que vuelve al aula</h3><p>Automatizar tareas de apoyo para priorizar el acompañamiento al estudiante.</p></article></div></div></section>

    <section className="pricing-section section-shell" id="planes"><div className="pricing-heading"><span className="section-kicker">EMPIEZA A TU RITMO</span><h2>Prueba NEXUS.<br/><em>Descubre lo que puedes lograr.</em></h2><p>Empieza sin costo y amplía tus herramientas cuando las necesites.</p></div><div className="pricing-grid">
      <article className="price-card"><div className="plan-label">PARA CONOCER NEXUS</div><h3>Gratuito</h3><p className="plan-desc">Explora la planificación con IA.</p><div className="price"><strong>S/ 0</strong><span>.00 / mes</span></div><div className="price-rule"/><ul><li><Check/> 20 créditos</li><li><Check/> Generación de planificación, unidades y sesiones</li><li><Check/> Descargas Word/PDF según disponibilidad</li></ul><button className="btn btn-outline" onClick={goApp}>Comenzar gratis <ArrowRight size={16}/></button></article>
      <article className="price-card price-featured"><div className="popular-label">MÁS POSIBILIDADES</div><div className="plan-label">PARA TU TRABAJO DIARIO</div><h3>Premium</h3><p className="plan-desc">Accede a más capacidad y herramientas.</p><div className="price"><strong>S/ 39</strong><span>.90 / mes</span></div><div className="price-rule"/><ul><li><Check/> 600 créditos</li><li><Check/> Generación de planificación, unidades y sesiones</li><li><Check/> Herramientas didácticas: exámenes, pruebas y rúbricas</li><li><Check/> Descargas Word/PDF y soporte prioritario</li></ul><button className="btn btn-primary" onClick={goApp}>Elegir Premium <ArrowRight size={16}/></button></article>
    </div><p className="pricing-note">Precios y beneficios según el modelo comercial presentado por NEXUS. Verifica disponibilidad dentro de la aplicación.</p></section>

    <section className="impact-section"><div className="section-shell impact-inner"><div className="impact-copy"><span className="section-kicker">EL IMPACTO QUE BUSCAMOS</span><h2>Cuando el docente gana tiempo,<br/><em>la educación gana.</em></h2><p>Queremos que más docentes en el Perú puedan enseñar con tranquilidad, orgullo y dignidad, dedicando más tiempo a sus estudiantes.</p><a href="mailto:Nexus.cusco@gmail.com" className="text-link light-link">Conversemos sobre NEXUS <ArrowUpRight size={16}/></a></div><div className="impact-visual"><Image src="/assets/docente-aula.jpg" alt="Comunidad educativa en aula" fill sizes="(max-width: 760px) 100vw, 45vw"/><div className="impact-stamp"><span>PROPÓSITO</span><b>Más tiempo<br/>para enseñar.</b><span>NEXUS · PERÚ</span></div></div></div></section>

    <section className="faq-section section-shell" id="faq"><div className="faq-heading"><span className="section-kicker">RESOLVEMOS TUS DUDAS</span><h2>Preguntas<br/><em>frecuentes.</em></h2><p>¿Quieres conocer mejor la plataforma? Aquí tienes algunas respuestas.</p></div><div className="faq-list">{faqs.map(([q,a],i) => <div className={`faq-item ${openFaq === i ? 'faq-open' : ''}`} key={q}><button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span><ChevronDown size={19}/></button>{openFaq === i && <p>{a}</p>}</div>)}</div></section>

    <section className="final-cta"><div className="section-shell final-cta-inner"><div><span className="section-kicker">TU AULA TE ESPERA</span><h2>Haz espacio para<br/><em>lo que importa.</em></h2></div><div><p>Empieza a planificar con NEXUS y recupera tiempo para enseñar.</p><button className="btn btn-white" onClick={goApp}>Abrir NEXUS <ArrowUpRight size={17}/></button></div></div></section>

    <footer className="footer"><div className="section-shell footer-top"><div className="footer-brand"><Logo compact/><p>Inteligencia que transforma la educación.<br/>Más tiempo para enseñar.</p></div><div className="footer-links"><div><b>Explora</b><a href="#solucion">La solución</a><a href="#como-funciona">Cómo funciona</a><a href="#planes">Planes</a></div><div><b>Contacto</b><a href="mailto:Nexus.cusco@gmail.com">Nexus.cusco@gmail.com</a><a href="#faq">Preguntas frecuentes</a></div></div></div><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} NEXUS. Todos los derechos reservados.</span><span>Hecho con propósito educativo en Perú.</span></div></footer>
  </main>;
}
