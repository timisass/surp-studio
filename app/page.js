"use client";

import { useEffect } from "react";

const pageMarkup = String.raw`
  <header class="site-header wrap">
    <a class="wordmark" href="#top" aria-label="SURP Studio home">SURP<span>®</span></a>
    <nav class="desktop-nav" aria-label="Main navigation"><a href="#studio">Studio</a><a href="#services">Services</a><a href="#work">Work</a><a href="#journal">Journal</a></nav>
    <a class="header-cta" href="mailto:hello@surp.studio">Let's talk <span>↗</span></a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false"><i></i><i></i></button>
  </header>
  <main id="top">
    <section class="hero wrap">
      <div class="eyebrow"><span class="dot"></span> Independent creative studio · Est. 2020</div>
      <h1>We design brands<br>that <em>refuse</em> to blend in.</h1>
      <div class="hero-bottom"><div class="social-proof"><div class="avatars"><b> S </b><b> U </b><b> R </b></div><span>Strategy-led creativity<br>for ambitious people.</span></div><div class="hero-copy"><p>We build distinctive identities and digital experiences for brands ready to make some noise.</p><div class="hero-actions"><a class="button button-light" href="#work">Explore our work ↗</a><a class="button button-outline" href="mailto:hello@surp.studio">Book a call</a></div></div></div>
      <div class="hero-gallery" aria-label="Selected brand identity projects"><div class="floating-card card-yellow"><small>01 / IDENTITY</small><strong>GOOD<br>ENERGY</strong><span>®</span></div><div class="floating-card card-paper"><div class="flower-mark">✿</div><small>FORM / FUNCTION</small></div><div class="floating-card card-red"><small>BRAND SYSTEM</small><strong>RE:P<br>ASS</strong></div><div class="floating-card card-black"><strong class="chrome">M</strong><small>MOVE DIFFERENT.</small></div><div class="floating-card card-blue"><strong>↗</strong><small>NEW CULTURE</small></div></div>
      <div class="hero-caption"><span>SCROLL TO EXPLORE</span><span>↓</span><span>01 — 09</span></div>
    </section>
    <div class="ticker"><div class="ticker-track"><span>Brand strategy ✳</span><span>Visual identity ✳</span><span>Digital experiences ✳</span><span>Creative direction ✳</span><span>Brand strategy ✳</span><span>Visual identity ✳</span><span>Digital experiences ✳</span><span>Creative direction ✳</span></div></div>
    <section class="intro wrap" id="studio"><div class="section-label">01 / THE STUDIO</div><div class="intro-content"><p class="intro-statement">We turn <span>big ideas</span> into brands people feel, remember, and come back to.</p><p class="muted">SURP is an independent creative studio partnering with ambitious founders and teams to build meaningful brands. We bring clarity to the complex, character to the ordinary, and intention to every detail.</p></div></section>
    <section class="stats wrap"><div><strong>06<span>+</span></strong><small>YEARS OF MAKING</small></div><div><strong>180</strong><small>PROJECTS DELIVERED</small></div><div><strong>32</strong><small>HAPPY CLIENTS</small></div><div><strong>94<span>%</span></strong><small>CLIENT REFERRALS</small></div></section>
    <section class="services wrap" id="services"><div class="section-heading"><div><div class="section-label">02 / WHAT WE DO</div><h2>Four decidedly <em>un</em><br>conventional approaches.</h2></div><p>Good work starts with the right questions. We bring the thinking, craft and curiosity to make your next move matter.</p></div>
      <div class="service-list"><details open><summary><span class="service-no">01</span><span class="service-name">Brand strategy & identity</span><span class="service-desc">Positioning, purpose, naming, visual identity, brand guidelines</span><span class="plus">↗</span></summary><p class="service-detail">Find your point of difference. We shape the strategy and visual language that gives your brand a clear place in the world.</p></details><details><summary><span class="service-no">02</span><span class="service-name">Digital experiences</span><span class="service-desc">Web design, development, e-commerce, digital campaigns</span><span class="plus">↗</span></summary><p class="service-detail">Digital spaces with a point of view: considered, intuitive and built to turn attention into action.</p></details><details><summary><span class="service-no">03</span><span class="service-name">Creative direction</span><span class="service-desc">Art direction, campaigns, content, photography</span><span class="plus">↗</span></summary><p class="service-detail">A consistent creative vision across every touchpoint, from the first concept to the final frame.</p></details><details><summary><span class="service-no">04</span><span class="service-name">Packaging & beyond</span><span class="service-desc">Packaging, print, collateral, brand environments</span><span class="plus">↗</span></summary><p class="service-detail">Bring your brand into the real world with tactile details people want to pick up, keep and share.</p></details></div>
    </section>
    <section class="work wrap" id="work"><div class="section-heading"><div><div class="section-label">03 / SELECTED WORK</div><h2>Work we're <em>proud</em> to<br>sign.</h2></div><a class="button button-outline" href="mailto:hello@surp.studio">Start a project ↗</a></div><div class="work-grid">
      <a class="project project-one" href="#contact"><div class="project-art bottle"><span>brightcore</span><b>VITAMIN<br>ENERGY</b><i></i></div><div class="project-meta"><span>BRIGHTCORE — BRAND IDENTITY</span><span>↗</span></div></a>
      <a class="project project-two" href="#contact"><div class="project-art market"><div class="bag">FRESH<br>MARKET</div><div class="produce">✳</div></div><div class="project-meta"><span>GOOD MARKET — CAMPAIGN</span><span>↗</span></div></a>
      <a class="project project-three" href="#contact"><div class="project-art device"><div class="box">THE<br>FUTURE<br>IS NOW.</div></div><div class="project-meta"><span>FORM — DIGITAL EXPERIENCE</span><span>↗</span></div></a>
      <a class="project project-four" href="#contact"><div class="project-art red-product"><div class="jar">NOIR<span>®</span></div></div><div class="project-meta"><span>NOIR — PACKAGING & IDENTITY</span><span>↗</span></div></a>
    </div></section>
    <section class="process wrap"><div class="section-heading"><div><div class="section-label">04 / HOW WE WORK</div><h2>A thoughtful process for<br><em>bold</em> outcomes.</h2></div><p>Clear thinking. Open collaboration. No unnecessary layers. Just a shared commitment to making something exceptional.</p></div><div class="process-list"><article><span>01</span><div><small>STEP ONE</small><h3>Understand the context</h3><p>We get under the skin of your business, your audience and the opportunity ahead.</p></div><b>↗</b></article><article><span>02</span><div><small>STEP TWO</small><h3>Define the direction</h3><p>We find the sharpest idea and turn it into a clear, confident creative direction.</p></div><b>↗</b></article><article><span>03</span><div><small>STEP THREE</small><h3>Design with intention</h3><p>We bring the idea to life with considered craft, curiosity and a little audacity.</p></div><b>↗</b></article><article><span>04</span><div><small>STEP FOUR</small><h3>Deliver and evolve</h3><p>We launch your new brand into the world, then help it keep moving forward.</p></div><b>↗</b></article></div></section>
    <section class="testimonial"><div class="quote-mark">“</div><blockquote>“Monofom didn't just redesign our brand — they gave us a sharper way to talk about what we do. Qualified leads doubled within a quarter of launch.”</blockquote><div class="quote-author"><span class="author-avatar">M</span><span><b>Michelle R.</b><small>FOUNDER, MONOFOM</small></span></div></section>
    <section class="journal wrap" id="journal"><div class="section-heading"><div><div class="section-label">05 / NOTES FROM THE STUDIO</div><h2>Ideas from the<br><em>studio.</em></h2></div><a class="button button-outline" href="#contact">All journal posts ↗</a></div><div class="journal-grid"><a class="journal-card" href="#contact"><div class="journal-image journal-a"><span>THINK<br>BIG.</span></div><small>INSIGHT · 5 MIN READ</small><h3>Good brands don't happen by accident.</h3><p>A few thoughts on building a brand with meaning, momentum and staying power.</p></a><a class="journal-card" href="#contact"><div class="journal-image journal-b"><span>MAKE<br>IT MATTER.</span></div><small>PROCESS · 4 MIN READ</small><h3>Why your brand needs a point of view.</h3><p>Standing out isn't about being louder. It's about knowing what you stand for.</p></a><a class="journal-card" href="#contact"><div class="journal-image journal-c"><span>LESS,<br>BUT BETTER.</span></div><small>STUDIO LIFE · 3 MIN READ</small><h3>Inside the details that make a difference.</h3><p>From first sketches to final pixels, the little things are never little.</p></a></div></section>
    <section class="contact wrap" id="contact"><div class="section-label">06 / HAVE A GOOD ONE IN MIND?</div><h2>Let's make<br><em>some noise.</em></h2><a class="contact-link" href="mailto:hello@surp.studio">hello@surp.studio <span>↗</span></a></section>
  </main>
  <footer class="footer wrap"><a class="wordmark" href="#top">SURP<span>®</span></a><span>INDEPENDENT BY DESIGN.</span><div><a href="#studio">Instagram ↗</a><a href="#studio">LinkedIn ↗</a><a href="mailto:hello@surp.studio">Email ↗</a></div><small>© 2026 SURP STUDIO. ALL RIGHTS RESERVED.</small></footer>

`;

export default function HomePage() {
  useEffect(() => {
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.desktop-nav');
    const onToggle = () => {
      const open = nav?.classList.toggle('open') ?? false;
      toggle?.setAttribute('aria-expanded', String(open));
      toggle?.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    };
    toggle?.addEventListener('click', onToggle);
    const closeNav = () => {
      nav?.classList.remove('open');
      toggle?.setAttribute('aria-expanded', 'false');
    };
    nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeNav));
    const details = [...document.querySelectorAll('.service-list details')];
    const onDetailToggle = (event) => {
      if (event.currentTarget.open) details.forEach(item => { if (item !== event.currentTarget) item.open = false; });
    };
    details.forEach(item => item.addEventListener('toggle', onDetailToggle));
    const targets = document.querySelectorAll('.intro,.stats,.services,.work,.process,.testimonial,.journal,.contact');
    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      }), { threshold: 0.12 });
      targets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
    } else targets.forEach(el => el.classList.add('is-visible'));
    return () => {
      toggle?.removeEventListener('click', onToggle);
      nav?.querySelectorAll('a').forEach(link => link.removeEventListener('click', closeNav));
      details.forEach(item => item.removeEventListener('toggle', onDetailToggle));
      observer?.disconnect();
    };
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: pageMarkup }} />;
}
