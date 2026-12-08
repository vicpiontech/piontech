import "react-toastify/dist/ReactToastify.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'swiper/css';
import 'swiper/css/pagination';
import '../styles/animate.css'
import '../styles/fontawesome.css';
import '../styles/themify-icons.css';
import '../styles/animate.css';
import '../styles/sass/style.scss';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Head from "next/head";
import { useEffect } from "react";
import { useRouter } from "next/router";

// Scroll reveal, once per element. Elements stay visible by default: the
// .reveal class is only added when IntersectionObserver exists and motion is
// not reduced, so content never hides if JS fails or is disabled.
const REVEAL_SELECTOR = ".heading_block, .service_block_2, .service_card, .service_portfolio_card, .portfolio_block, .iconbox_block, .client_logo_item";

function useScrollReveal() {
  const router = useRouter();
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      el.classList.add("reveal");
      observer.observe(el);
    });
    return () => observer.disconnect();
  }, [router.asPath]);
}

function MyApp({ Component, pageProps }) {
  useScrollReveal();
  return (
    <div>
      <Head>
        <title>Piontech - IT Solutions & Business Next Js Template</title>
      </Head>
      <Component {...pageProps} />
    </div>

  )
}

export default MyApp
