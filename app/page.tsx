'use client';

import Image from 'next/image';
import { useState } from 'react';
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Check,
  ChevronDown, ClipboardList, FileCheck2, Layers3,
  Menu, NotebookPen, ShieldCheck, Sparkles, X, BookMarked,
  PencilRuler, Target,
} from 'lucide-react';

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || '#planes';
const WHATSAPP_NUMBER = '51982830169';
const whatsappHref = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const testimonials = [
  { initials: 'MQ', name: 'Mariela Quispe', role: 'Perfil docente ilustrativo · Cusco', quote: 'A veces termino la jornada y todavía me falta ordenar la planificación. Tener una primera estructura me ayudaría a dedicar ese rato a preparar mejor mis clases.' },
  { initials: 'JH', name: 'José Huamán', role: 'Perfil docente ilustrativo · Ayacucho', quote: 'En el aula no todos avanzan igual. Para mí lo importante es poder revisar la propuesta, cambiar actividades y adecuarlas a mis estudiantes.' },
  { initials: 'RC', name: 'Rosa Cárdenas', role: 'Perfil docente ilustrativo · La Libertad', quote: 'Los documentos tienen que servir para lo que pasa en clase. La herramienta puede apoyar, pero quien conoce a sus estudiantes y decide soy yo.' },
];

const faqs = [
  ['¿Qué es NEXUS?', 'NEXUS es una plataforma educativa que utiliza inteligencia artificial como apoyo para elaborar documentos de planificación curricular.'],
  ['¿Está alineado al CNEB?', 'NEXUS toma como referencia el Currículo Nacional de Educación Básica del MINEDU. El docente debe revisar y contextualizar el documento generado.'],
  ['¿Qué documentos puedo generar actualmente?', 'La generación implementada contempla planificación curricular anual, unidades didácticas y sesiones de aprendizaje para Educación Primaria.'],
  ['¿Puedo editar y descargar los documentos?', 'Puedes revisar y editar el contenido generado. Las opciones de descarga dependen de los formatos habilitados en tu cuenta.'],
  ['¿Cómo puedo contratar NEXUS?', 'Puedes consultar por WhatsApp los planes Docente Digital, Colegios Privados y UGEL Aliadas. Nuestro equipo te orientará sobre la modalidad correspondiente.'],
];

const featureDetails = [
  { id: 'herramienta-planificacion', icon: ClipboardList, number: '01', title: 'Planificación anual', description: 'Organiza los propósitos de aprendizaje, competencias y periodos de trabajo para estructurar el recorrido pedagógico del año escolar.' },
  { id: 'herramienta-unidades', icon: Layers3, number: '02', title: 'Unidades didácticas', description: 'Articula propósitos, competencias, capacidades y situaciones significativas para dar sentido a las experiencias de aprendizaje.' },
  { id: 'herramienta-sesiones', icon: NotebookPen, number: '03', title: 'Sesiones de aprendizaje', description: 'Prepara secuencias didácticas con momentos de inicio, desarrollo y cierre, incorporando el enfoque VAK como apoyo para diversificar experiencias.' },
  { id: 'herramienta-cneb', icon: BookMarked, number: '04', title: 'Alineación al CNEB', description: 'Utiliza los referentes del Currículo Nacional como marco para organizar los componentes pedagógicos de tus documentos.' },
  { id: 'herramienta-contextos', icon: PencilRuler, number: '05', title: 'Contextos rurales y urbanos', description: 'Considera las particularidades del entorno educativo para que la planificación pueda contextualizarse a distintas realidades.' },
  { id: 'herramienta-libros', icon: Target, number: '06', title: 'Libros del Estado peruano', description: 'Toma en cuenta los textos educativos distribuidos por el Estado peruano como referentes para el trabajo pedagógico.' },
];

function Logo({ footer = false }: { footer?: boolean }) {
  return <a className={`brand ${footer ? 'brand-footer' : ''}`} href="#inicio" aria-label="NEXUS, inicio">
    <Image src="/assets/nexus-logo.png" alt="NEXUS" width={footer ? 116 : 126} height={footer ? 76 : 68} className="brand-logo" priority={!footer} />
  </a>;
}

function HeroFeaturePanel() {
  return <div className="hero-feature-panel" id="competencias">
    <div className="hero-feature-list">
      {featureDetails.map((item) => {
        const Icon = item.icon;
        return <a
          className="hero-feature-item"
          key={item.id}
          href={`#${item.id}`}
          aria-label={`Ver información sobre ${item.title}`}
        >
          <span className="hero-feature-icon"><Icon size={25}/></span>
          <span className="hero-feature-copy"><b>{item.title}</b></span>
          <ArrowUpRight className="hero-feature-arrow" size={17}/>
        </a>;
      })}
    </div>
  </div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const closeMenu = () => setMenuOpen(false);
  const goApp = () => {
    if (APP_URL !== '#planes') window.location.href = APP_URL;
    else document.querySelector('#planes')?.scrollIntoView({ behavior: 'smooth' });
  };

  return <main className="nexus-editorial" data-motion="moderate">
    <header className="site-header">
      <div className="header-inner"><Logo/>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#inicio" onClick={closeMenu}>Inicio</a><a href="#que-ofrece" onClick={closeMenu}>Qué ofrece</a><a href="#como-funciona" onClick={closeMenu}>Cómo funciona</a><a href="#planes" onClick={closeMenu}>Planes</a><a href="#testimonios" onClick={closeMenu}>Voces docentes</a><a href="#faq" onClick={closeMenu}>Preguntas</a>
        </nav>
        <div className="header-actions"><button className="btn btn-primary btn-header" onClick={goApp}>Abrir NEXUS <ArrowUpRight size={15}/></button><button className="menu-toggle" aria-label="Abrir menú" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button></div>
      </div>
    </header>

    <section className="nexus-hero" id="inicio">
      <div className="hero-grid-texture"/>
      <div className="nexus-hero-inner">
        <div className="nexus-hero-copy">
          <div className="nexus-overline"><span/> TECNOLOGÍA CON PROPÓSITO PEDAGÓGICO</div>
          <h1>Transformemos<br/>la educación con<br/><em>NEXUS.</em></h1>
          <p><strong>Más tiempo para enseñar.</strong> NEXUS te acompaña a crear planificaciones, unidades y sesiones alineadas al CNEB, con herramientas pensadas para la realidad educativa peruana.</p>
          <div className="nexus-hero-actions"><button className="btn btn-coral" onClick={goApp}>Comenzar gratis <ArrowUpRight size={16}/></button><a className="hero-text-link" href="#que-ofrece">Conoce qué puedes hacer <ArrowDownRight size={16}/></a></div>
          <div className="hero-trustline"><span><ShieldCheck size={15}/> Diseñado para docentes del Perú</span><i/> <span>Enfoque CNEB</span></div>
        </div>
        <HeroFeaturePanel/>
      </div>
      <div className="hero-bottom-meta"><span>NEXUS / MÁS TIEMPO PARA ENSEÑAR</span><span>EDTECH · PERÚ</span></div>
    </section>

    <section className="feature-suite-section" id="que-ofrece">
      <div className="section-shell">
        <div className="feature-suite-heading">
          <span className="section-kicker">HERRAMIENTAS PARA TU PLANIFICACIÓN</span>
          <h2>Una suite diseñada para<br/><em>acompañar tu labor docente.</em></h2>
          <p>Explora las herramientas y recursos que reúnen el trabajo curricular en NEXUS.</p>
        </div>
        <div className="feature-suite-grid">
          {featureDetails.map((item) => {
            const Icon = item.icon;
            return <article className="feature-suite-card" id={item.id} key={item.id}>
              <div className="feature-suite-card-top">
                <span className="feature-suite-number">{item.number}</span>
                <span className="feature-suite-icon"><Icon size={24}/></span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <span className="feature-suite-rule" aria-hidden="true"/>
            </article>;
          })}
        </div>
      </div>
    </section>

    <section className="how-section section-shell" id="como-funciona"><div className="how-intro"><span className="section-kicker">ASÍ DE SIMPLE</span><h2>De tu idea<br/><em>a tu documento.</em></h2><p>NEXUS acompaña el proceso. Tú mantienes la mirada pedagógica y el control sobre el resultado.</p><button className="btn btn-dark" onClick={goApp}>Explorar NEXUS <ArrowRight size={16}/></button></div>
      <div className="steps"><div className="step"><div className="step-top"><span>01</span><MousePointer2Icon/></div><h3>Configura</h3><p>Completa los datos curriculares y las características de tu planificación.</p></div><div className="step"><div className="step-top"><span>02</span><Sparkles size={20}/></div><h3>Genera</h3><p>La IA prepara una primera versión a partir de la información ingresada.</p></div><div className="step"><div className="step-top"><span>03</span><FileCheck2 size={20}/></div><h3>Revisa y edita</h3><p>Evalúa el contenido, realiza ajustes y aporta tu experiencia docente.</p></div><div className="step"><div className="step-top"><span>04</span><ArrowDownRight size={20}/></div><h3>Descarga</h3><p>Prepara el documento para utilizarlo en tu trabajo pedagógico.</p></div></div>
    </section>

    <section className="pricing-section section-shell" id="planes"><div className="pricing-heading"><span className="section-kicker">SOLUCIONES PARA CADA REALIDAD EDUCATIVA</span><h2>Un mismo propósito.<br/><em>Planes para crecer.</em></h2><p>Elige la modalidad que mejor acompaña tu trabajo o institución.</p></div><div className="pricing-grid pricing-three">
      <article className="price-card"><div className="plan-label">B2C · DOCENTES INDEPENDIENTES</div><h3>Docente Digital</h3><p className="plan-desc">Una solución para el docente que quiere organizar mejor su planificación.</p><div className="price"><strong>S/ 49.90</strong><span>/ mes</span></div><p className="price-per-user">Por docente</p><div className="price-rule"/><ul><li><Check/> Acceso individual a NEXUS</li><li><Check/> Planificación curricular con IA</li><li><Check/> Unidades y sesiones de aprendizaje</li><li><Check/> Documentos editables y descargables</li></ul><a className="btn btn-primary" href={whatsappHref('Hola, deseo información para contratar el plan Docente Digital de NEXUS por S/ 49.90 al mes.')} target="_blank" rel="noopener noreferrer">Comenzar ahora <ArrowUpRight size={16}/></a></article>
      <article className="price-card price-featured"><div className="popular-label">PLAN INSTITUCIONAL</div><div className="plan-label">B2B · ENSEÑANZA AUTÓNOMA</div><h3>Colegios Privados</h3><p className="plan-desc">Herramientas de planificación para acompañar el trabajo pedagógico de tu colegio.</p><div className="price"><strong>S/ 39.90</strong><span>/ mes</span></div><p className="price-per-user">Por docente</p><div className="price-rule"/><ul><li><Check/> Tarifa especial por docente</li><li><Check/> Planificación curricular con IA</li><li><Check/> Unidades y sesiones de aprendizaje</li><li><Check/> Acompañamiento para implementación</li></ul><a className="btn btn-primary" href={whatsappHref('Hola, represento a un colegio privado y deseo información sobre el plan institucional NEXUS de S/ 39.90 mensuales por docente.')} target="_blank" rel="noopener noreferrer">Contactar ventas <ArrowUpRight size={16}/></a></article>
      <article className="price-card"><div className="plan-label">B2G · CONVENIO INSTITUCIONAL</div><h3>UGEL Aliadas</h3><p className="plan-desc">Una propuesta de acceso para impulsar la planificación curricular en la comunidad educativa.</p><div className="price"><strong>S/ 29.90</strong><span>/ mes</span></div><p className="price-per-user">Por docente</p><div className="ugel-locations">Urubamba · Anta · Calca</div><div className="price-rule"/><ul><li><Check/> Precio especial por convenio</li><li><Check/> Acceso para docentes de la jurisdicción</li><li><Check/> Planificación curricular con IA</li><li><Check/> Coordinación institucional</li></ul><a className="btn btn-outline" href={whatsappHref('Hola, deseo solicitar información sobre un convenio institucional UGEL con NEXUS, con tarifa de S/ 29.90 mensuales por docente.')} target="_blank" rel="noopener noreferrer">Solicitar convenio <ArrowUpRight size={16}/></a></article>
    </div><p className="pricing-note">Los precios institucionales son por docente al mes. Las condiciones de implementación se coordinan directamente.</p></section>

    <section className="testimonials-section" id="testimonios"><div className="section-shell"><div className="testimonials-heading"><span className="section-kicker">VOCES DEL TRABAJO DOCENTE</span><h2>La planificación se vive<br/><em>en cada realidad del aula.</em></h2><p>Así podrían describir los docentes lo que necesitan de una herramienta de planificación.</p></div><div className="testimonial-grid">{testimonials.map((item) => <article className="testimonial-card" key={item.name}><div className="testimonial-quote-mark" aria-hidden="true">“</div><p>{item.quote}</p><div className="testimonial-author"><span className="testimonial-avatar">{item.initials}</span><span><b>{item.name}</b><small>{item.role}</small></span></div><div className="testimonial-stars" aria-label="Contenido ilustrativo">★★★★★</div></article>)}</div><p className="testimonial-disclaimer">Perfiles y comentarios ficticios utilizados únicamente para mostrar el diseño. No representan opiniones ni valoraciones reales de usuarios de NEXUS.</p></div></section>

    <section className="impact-section"><div className="section-shell impact-inner"><div className="impact-copy"><span className="section-kicker">EL IMPACTO QUE BUSCAMOS</span><h2>Cuando el docente gana tiempo,<br/><em>la educación gana.</em></h2><p>Queremos que más docentes en el Perú puedan enseñar con tranquilidad, orgullo y dignidad, dedicando más tiempo a sus estudiantes.</p><button className="text-link light-link" onClick={goApp}>Conoce NEXUS <ArrowUpRight size={16}/></button></div><div className="impact-visual"><Image src="/assets/docente-aula.jpg" alt="Comunidad educativa en aula" fill sizes="(max-width: 760px) 100vw, 45vw"/><div className="impact-stamp"><span>PROPÓSITO</span><b>Más tiempo<br/>para enseñar.</b><span>NEXUS · PERÚ</span></div></div></div></section>

    <section className="faq-section section-shell" id="faq"><div className="faq-heading"><span className="section-kicker">RESOLVEMOS TUS DUDAS</span><h2>Preguntas<br/><em>frecuentes.</em></h2><p>Conoce más sobre la plataforma y sus herramientas.</p></div><div className="faq-list">{faqs.map(([q,a],i) => <div className={`faq-item ${openFaq === i ? 'faq-open' : ''}`} key={q}><button onClick={() => setOpenFaq(openFaq === i ? null : i)}><span>{q}</span><ChevronDown size={19}/></button>{openFaq === i && <p>{a}</p>}</div>)}</div></section>

    <section className="final-cta"><div className="section-shell final-cta-inner"><div><span className="section-kicker">TU AULA TE ESPERA</span><h2>Haz espacio para<br/><em>lo que importa.</em></h2></div><div><p>Empieza a planificar con NEXUS y recupera tiempo para enseñar.</p><button className="btn btn-white" onClick={goApp}>Abrir NEXUS <ArrowUpRight size={17}/></button></div></div></section>

    <footer className="footer"><div className="section-shell footer-top"><div className="footer-brand"><Logo footer/><p>Inteligencia al servicio de la planificación.<br/>Más tiempo para enseñar.</p></div><div className="footer-links"><div><b>Explora</b><a href="#competencias">Qué ofrece NEXUS</a><a href="#como-funciona">Cómo funciona</a><a href="#planes">Planes</a></div><div><b>Información</b><a href="#testimonios">Voces docentes</a><a href="#faq">Preguntas frecuentes</a><button onClick={goApp}>Abrir la plataforma</button></div></div></div><div className="section-shell footer-bottom"><span>© {new Date().getFullYear()} NEXUS. Todos los derechos reservados.</span><span>Hecho con propósito educativo en Perú.</span></div></footer>
  </main>;
}

function MousePointer2Icon() {
  return <ArrowUpRight size={20}/>;
}
