import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";


import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Prizes from "./components/Prizes";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Rules from "./Pages/Rules";
import ThemesPage from "./Pages/ThemesPage";

import AdminDashboard from "./Pages/admin/AdminDashboard";
import AdminLogin from "./Pages/admin/AdminLogin";
import NotifyMe from "./Pages/register/NotifyMe";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import TimeLine from "./components/TimeLine";
import RegistrationProcess from "./components/RegistrationProcess";
import { ToastProvider } from "./components/ui/toast";
// import { Toaster } from "react-hot-toast";

import AdminLayout from "./layouts/AdminLayout";
import UserLayout from "./layouts/UserLayout";

import RegistrationForm from "./Pages/register/RegistrationForm";

const MotionLink = motion.create(Link);

const Home = () => {
  const [scrolled, setScrolled] = useState(false);
  const [registrationPopupOpen, setRegistrationPopupOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 300);
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setRegistrationPopupOpen(true);
    }, 6000);

    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    if (!registrationPopupOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setRegistrationPopupOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [registrationPopupOpen]);

  return (
    <>
      <Hero>
        {!scrolled && (
          <motion.button
            type="button"
            onClick={() => setRegistrationPopupOpen(true)}
            className="bg-orange-500 text-black px-6 py-2 rounded-lg font-semibold"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            Register Now
          </motion.button>
          // <MotionLink //after 1th april, change this to registrationcommingsoon to motion.a tag and add href to google form
          //   // href="https://forms.gle/xn3oDurBSVtuEyz6A"
          //   // target="_blank"
          //   // rel="noopener noreferrer"
          //   to="/notifyme"
          //   whileHover={{ scale: 1.05 }}
          //   whileTap={{ scale: 0.95 }}
          //   className="bg-orange-500 text-black px-6 py-3 rounded-lg font-bold hover:bg-orange-600 transition-all duration-300 cursor-pointer"
          // >
          //   Register Now
          // </MotionLink>
        )}
      </Hero>
      <TimeLine />
      <RegistrationProcess />
      <Prizes />
      <Footer />
      {registrationPopupOpen && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
          role="presentation"
          onClick={() => setRegistrationPopupOpen(false)}
        >
          <motion.section
            role="dialog"
            aria-modal="true"
            aria-labelledby="registration-fee-title"
            aria-describedby="registration-fee-description"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            className="relative w-full max-w-md rounded-2xl border border-orange-500/50 bg-zinc-950 p-7 text-center text-white shadow-[0_0_50px_rgba(249,115,22,0.2)]"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close registration fee popup"
              onClick={() => setRegistrationPopupOpen(false)}
              className="absolute right-4 top-4 rounded-full p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              <span aria-hidden="true" className="text-xl leading-none">×</span>
            </button>
            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-orange-400">
              Techxcellence 2026
            </p>
            <h2 id="registration-fee-title" className="text-2xl font-bold">
              Registration is Open!
            </h2>
            <p className="my-5 text-5xl font-extrabold text-orange-400">
              ₹600
              <span className="ml-2 text-base font-medium text-gray-300">per team</span>
            </p>
            <p id="registration-fee-description" className="mb-6 text-sm leading-relaxed text-gray-300">
              Complete your team registration before the deadline.
            </p>
            <p className="mb-6 rounded-xl border border-orange-500/30 bg-orange-500/10 px-4 py-3 font-bold text-orange-300">
              Last date to register: October 26th, 2026
            </p>
            <a
              href="https://forms.gle/xn3oDurBSVtuEyz6A"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg bg-orange-500 px-6 py-3 font-semibold text-black transition hover:bg-orange-400"
            >
              Register Now
            </a>
            <button
              type="button"
              onClick={() => setRegistrationPopupOpen(false)}
              className="mt-3 block w-full py-2 text-sm text-gray-400 transition hover:text-white"
            >
              Maybe later
            </button>
          </motion.section>
        </div>,
        document.body
      )}
    </>
  );
};

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider >
        <div className="relative min-h-screen bg-black overflow-hidden">

          <ScrollToTop />
          {/* <Header /> */}
          {/* <Toaster position="top-right-4" reverseOrder={false} /> */}

          <main className="relative z-10">
            <Routes>
              {/* <Route path="/" element={<Home />} /> */}
              {/* USER ROUTES */}
              <Route element={<UserLayout />}>
                <Route path="/" element={<Home />} />
              </Route>
              <Route path="/about" element={<About />} />
              <Route path="/themes" element={<ThemesPage />} />
              <Route path="/rules" element={<Rules />} />
              <Route path="/contact" element={<Contact />} />
              
              {/* Admin — hidden routes, not in navbar */}
              {/* <Route path="/admin" element={<AdminLogin />} />
              <Route path="/admin/dashboard" element={<AdminDashboard />} /> */}
              {/* ADMIN ROUTES */}
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<AdminLogin />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
              </Route>
              <Route path="/notifyme" element={<NotifyMe />} />
              <Route path="/register" element={<RegistrationForm />} />
            </Routes>
          </main>

        </div>
      </ToastProvider>
    </BrowserRouter>
  );
}