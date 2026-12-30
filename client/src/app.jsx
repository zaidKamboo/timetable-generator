import { useEffect, useRef } from "react";
import { BrowserRouter } from "react-router-dom";
import { useSelector } from "react-redux";
import Lenis from "@studio-freight/lenis";

import AllRoutes from "./pages";
import { makeSelectDarkMode } from "./store/selectors";

const App = () => {
  const isDarkMode = useSelector(makeSelectDarkMode);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    const lenis = new Lenis({
      duration: 3.2,
      easing: (t) => 1 - Math.pow(1 - t, 4), 
      direction: "vertical",
      smooth: true,
      smoothTouch: true,
      gestureDirection: "vertical",
      lerp: 0.05, 
      infinite: false, 
    });

    lenisRef.current = lenis;
    const onLenisScroll = () => {
      const scrollPos = window.scrollY || document.documentElement.scrollTop;
    };

    const animate = (time) => {
      lenis.raf(time);
      requestAnimationFrame(animate);
    };
    
    requestAnimationFrame(animate);
    lenis.on("scroll", onLenisScroll);

    return () => {
      lenis.destroy();
      lenis.off("scroll", onLenisScroll);
    };
  }, [isDarkMode]);

  return (
    <BrowserRouter>
      <AllRoutes />
    </BrowserRouter>
  );
};

export default App;
