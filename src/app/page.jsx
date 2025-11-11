"use client";

import "./Home.scss";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import HeroImg from "@/assets/hero-img.svg";
import zentora from "@/assets/24.png";
import pulseframe from "@/assets/33.png";
import nexvio from "@/assets/34.png";
import cloudova from "@/assets/35.png";
import quantura from "@/assets/43.png";
import Navbar from "@/components/navbar/Navbar";
import Card from "@/components/Card/Card";
import dashboard from "@/assets/redesign-dashbord.png";
import newMember from "@/assets/add-new-member.png";
import progress from "@/assets/project-progress.png";
import MacMockup from "@/assets/mac-mockup.png";
import pricingData from "@/components/Pricing/Pricing.js";
import PricingCard from "@/components/Pricing/Pricing.jsx";
import TestimonialCard from "@/components/TestimonialCard/TestimonialCard.jsx";
import testimonials from "@/components/TestimonialCard/testimonials";
import Footer from "@/components/Footer/Footer";
import {
  usefulLinks,
  companyLinks,
  supportLinks,
} from "@/components/Footer/links";

export default function Home() {
  console.log(testimonials);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Hero section animations
    gsap.fromTo(
      ".home__hero__content__tagline",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.2 }
    );

    gsap.fromTo(
      ".home__hero__content__heading",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.4 }
    );

    gsap.fromTo(
      ".home__hero__content__text",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.6 }
    );

    gsap.fromTo(
      ".home__hero__content__cta",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.8 }
    );

    // Brands section animation
    gsap.fromTo(
      ".home__brands__container",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".home__brands",
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Why us section animations
    gsap.fromTo(
      ".home__whyus__content__heading",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".home__whyus__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".home__whyus__content__text",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: ".home__whyus__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".card",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".home__whyus__cards",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Mockup section animations
    gsap.fromTo(
      ".home__mockup__content__heading",
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".home__mockup__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".home__mockup__content p",
      { opacity: 0, x: -50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: ".home__mockup__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".home__mockup__img",
      { opacity: 0, x: 50 },
      {
        opacity: 1,
        x: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".home__mockup__img",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Pricing section animations
    gsap.fromTo(
      ".home__pricing__content__heading",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".home__pricing__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".home__pricing__content p",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: ".home__pricing__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".pricing-card",
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: ".home__pricing__cards",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Testimonials section animations
    gsap.fromTo(
      ".home__testimonials__top__heading",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".home__testimonials__top",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".home__testimonials__top__text",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: ".home__testimonials__top",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".testimonial-card",
      { opacity: 0, scale: 0.8 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        scrollTrigger: {
          trigger: ".home__testimonials__grid",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Connect section animations
    gsap.fromTo(
      ".home__connect__content h1",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: ".home__connect__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".home__connect__content p",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.2,
        scrollTrigger: {
          trigger: ".home__connect__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".home__connect__content a",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        delay: 0.4,
        scrollTrigger: {
          trigger: ".home__connect__content",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);
  return (
    <main className="home ">
      {/* hero section */}
      <header className="home__header">
        <Navbar />
        <section className="home__hero padding">
          <div className="boxed">
            <div className="home__hero__content">
              <p className="home__hero__content__tagline">
                <span className="tag">New</span>{" "}
                <span>Build for Small Teams</span>
              </p>

              <h1 className="home__hero__content__heading heading-xxl">
                Your Daily Tasks <br /> Organized Effortlessly
              </h1>
              <p className="home__hero__content__text text-l">
                Tasktrox helps you manage daily tasks, assign teammates, and
                track progress — all in <br /> a simple, fast, and visual
                workspace.
              </p>
              <div
                className="home__hero__content__cta"
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                <a
                  href="#"
                  className="home__hero__content__cta__fill button-fill"
                >
                  Get Started
                </a>
                <a
                  href="#"
                  className="home__hero__content__cta__outline button-outline"
                >
                  View Demo
                </a>
              </div>
            </div>
            {/* <Image src={HeroImg} alt="logo-img" className="home__hero__img" /> */}
          </div>
        </section>
      </header>
      {/* brand-section */}
      <section className="home__brands padding">
        <div className="boxed">
          <div className="home__brands__container">
            <Image src={zentora} alt="kuch b nhi" width={48} height={48} />
            <span>Zentora</span>
          </div>
          <div className="home__brands__container">
            <Image src={pulseframe} alt="kuch b nhi" width={48} height={48} />
            <span>Pulseframe</span>
          </div>
          <div className="home__brands__container">
            <Image src={nexvio} alt="kuch b nhi" width={48} height={48} />
            <span>Nexvio</span>
          </div>
          <div className="home__brands__container">
            <Image src={cloudova} alt="kuch b nhi" width={48} height={48} />
            <span>Cloudova</span>
          </div>
          <div className="home__brands__container">
            <Image src={quantura} alt="kuch b nhi" width={48} height={48} />
            <span>Quantura</span>
          </div>
        </div>
      </section>
      {/* why-us section */}
      <section className="home__whyus padding">
        <div className="boxed">
          <div className="home__whyus__content">
            <div className="home__whyus__content__heading heading-l">
              Why Teams Love <br /> Using Tasktrox
            </div>
            <div className="home__whyus__content__text text-l">
              Discover how Tasktrox simplifies team collaboration,
              <br />
              boosts productivity, and helps you stay on top of every <br />{" "}
              task — every day.
            </div>
          </div>
          <div className="home__whyus__cards">
            <Card
              ImgUrl={dashboard}
              heading="Plan with Precision"
              para="Turn ideas into actionable tasks with clear deadlines, priorities, and team ownership."
            />
            <Card
              ImgUrl={newMember}
              heading="Collaborate Without Chaos"
              para="Easily invite teammates, assign tasks, and stay aligned — whether remote or in-office."
            />
            <Card
              ImgUrl={progress}
              heading="Track What Matters"
              para="Stay in control with a real-time view of progress across all task stages."
            />
          </div>
        </div>
      </section>
      {/* macbook-mockup */}
      <section className="home__mockup padding">
        <div className="boxed">
          <div className="home__mockup__content">
            <h1 className="home__mockup__content__heading heading-l">
              Your All-In-One Task <br /> Command Center
            </h1>
            <p className="text-l">
              Experience a real-time view of all your projects, tasks, and{" "}
              <br /> teams — organized visually, designed for speed.
            </p>
          </div>
          <div className="home__mockup__img">
            <Image src={MacMockup} alt="mac-img" width={1228} height={690} />
          </div>
        </div>
      </section>
      {/* pricing section */}
      <section className="home__pricing padding">
        <div className="boxed">
          <div className="home__pricing__content">
            <h1 className="home__pricing__content__heading heading-l">
              Find the Right Plan <br /> for Your Team
            </h1>
            <p className="text-l">
              Choose from flexible plans designed to help teams of all sizes{" "}
              <br /> plan, collaborate, and complete work efficiently.
            </p>
          </div>

          <div className="home__pricing__cards">
            {pricingData.map((card) => (
              <PricingCard
                key={card.id}
                heading={card.heading}
                tagline={card.tagline}
                price={card.price}
                features={card.features}
                isRecommended={card.isRecommended}
                tags={card.tags}
              />
            ))}
          </div>
        </div>
      </section>
      {/* testimonials */}
      <section className="home__testimonials padding">
        <div className="boxed">
          <div className="home__testimonials__top">
            <h1 className="home__testimonials__top__heading heading-l">
              What Our Users Say <br /> About Tasktrox
            </h1>
            <p className="home__testimonials__top__text text-l">
              Teams love how Tasktrox helps them stay organized, <br />{" "}
              collaborate seamlessly, and complete work faster — <br /> without
              the chaos.
            </p>
          </div>
          <div className="home__testimonials__bottom">
            <div className="home__testimonials__grid">
              {testimonials.map((item, i) => (
                <TestimonialCard key={i} {...item} />
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* connect section */}
      <section className="home__connect padding">
        <div className="boxed">
          <div className="home__connect__content">
            <h1 className="heading-xl">
              Start Getting Things Done <br /> Visually and Effortlessly
            </h1>
            <p className="text-l">
              Unlock your team’s potential by organizing tasks with Tasktrox —
              the modern, intuitive to-do app <br /> designed to boost
              productivity and reduce chaos.
            </p>
            <a href="#" className="button-outline">
              Get Started
            </a>
          </div>
        </div>
      </section>
      {/* footer section */}
      <footer className="home__footer padding">
        <div className="boxed">
          <Footer />
        </div>
      </footer>
    </main>
  );
}
