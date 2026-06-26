/* global React, ReactDOM */
const { useState: useStateApp, useEffect: useEffectApp } = React;

function App() {
  const [theme, setTheme] = useStateApp(() => {
    return localStorage.getItem('pht-theme') || 'light';
  });

  useEffectApp(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    localStorage.setItem('pht-theme', theme);
  }, [theme]);

  // global scroll reveal observer
  useEffectApp(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    const observe = () => {
      document.querySelectorAll('.reveal:not(.visible)').forEach((el) => io.observe(el));
    };
    observe();
    // re-observe after a tick to catch late-mounted nodes
    const t = setTimeout(observe, 200);
    return () => { io.disconnect(); clearTimeout(t); };
  }, []);

  return (
    <>
      <GlassFilter />
      <CustomCursor />
      <Nav theme={theme} setTheme={setTheme} />
      <Hero />
      <Marquee />
      <Stats />
      <About />
      <Products />
      <HeatTreatment />
      <Quality />
      <Industries />
      <WhyUs />
      <Contact />
      <Footer />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('app'));
root.render(<App />);
