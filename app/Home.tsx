"use client";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";

// Reusable reveal component
type RevealOnScrollProps = {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
};

function RevealOnScroll({
  children,
  delay = 0,
  direction = "up",
}: RevealOnScrollProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const directions = {
    up: { y: 50 },
    down: { y: -50 },
    left: { x: -50 },
    right: { x: 50 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...directions[direction] }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

function Home() {
  const services = [
    {
      title: "Wood Construction",
      description:
        "A true American classic. Traditional pressure-treated or exotic hardwoods. Natural beauty that lasts.",
      badge: "Wood",
    },
    {
      title: "Composite Decking",
      description:
        "Very low-maintenance, eco-friendly, and everlasting. No staining, no sealing, just beautiful modern (or classic!) outdoor spaces.",
      badge: "Comp",
    },
    {
      title: "Deck Restoration and Resurfacing",
      description:
        "Replace worn boards, repair & reinforce sagging or rotting structures, and bring your old deck back to life without full replacement. Composite/wood available.",
      badge: "Deck",
    },
    // {
    //   title: "Stairs, Railings and Finishing Work",
    //   description:
    //     "Rebuild or install stairs and railings that meet code. Lattice, trim, and finishing details that give your deck a complete and clean appearance.",
    //   badge: "Porch",
    // },
    {
      title: "Inspections & Consultation",
      description:
        "We can identify structural issues, safety concerns, and cost-effective solutions before problems get more problematic. Schedule a visit today!",
      badge: "Quality",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 z-10 relative flex flex-col items-center"
        >
          <Image
            src="/BADGE.svg"
            width={210}
            height={210}
            alt="Derbyville Decks Emblem"
            priority
          />
          <h1 className="text-5xl md:text-8xl leading-tight font-serif">
            WE RESTORE DECKS
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-white/90 text-center text-xl md:text-2xl max-w-3xl"
          >
            We restore and fix decks practically and efficiently in a way that
            makes sense for your home and your budget. No over designed luxury
            projects and no unnecessary upgrades. Just solid construction, clean
            finishes, and layouts that actually improve how you use this area of
            your home functionally.
          </motion.p>
        </motion.div>
      </section>

      {/* Stats Section */}
      <RevealOnScroll direction="up">
        <section className="max-w-7xl mx-auto px-6 py-20 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <h2 className="text-4xl font-serif">90+ projects in 2025</h2>
            <Image
              src="/line.svg"
              alt="Divider"
              width={80}
              height={24}
              className="h-6 hidden md:block"
            />
            <p className="text-xl text-white/90 max-w-xl">
              We successfully done 90+ projects in 2025, and we&apos;re just
              getting started.
            </p>
          </div>
        </section>
      </RevealOnScroll>

      {/* Services - 5 Cards */}
      <section
        id="services"
        className="max-w-7xl mx-auto px-6 py-20 space-y-12"
      >
        <RevealOnScroll direction="up">
          <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-serif">
              Our Deck Services
            </h2>
            {/* <p className="text-xl text-white/90 mt-4">
              Custom decks, porches, and outdoor living spaces
            </p> */}
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <RevealOnScroll key={index} direction="up" delay={index * 0.1}>
              <Card className="relative overflow-hidden transition-all hover:scale-[1.02] flex flex-col h-full  backdrop-blur-sm ">
                <CardHeader>
                  <CardTitle className="text-2xl font-serif">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 flex flex-col grow relative">
                  <p className="text-base opacity-90 grow">
                    {service.description}
                  </p>
                  <p className="absolute text-[3rem] -bottom-12 right-2 opacity-10 select-none pointer-events-none z-0">
                    {service.badge}
                  </p>
                </CardContent>
              </Card>
            </RevealOnScroll>
          ))}
        </div>

        <div className="w-full flex justify-center">
          <Button
            asChild
            variant="outline"
            className="relative border-2 text-2xl sm:text-3xl bg-white/5 hover:bg-primary font-bold tracking-wide z-10 mt-auto backdrop-blur-sm w-full md:w-1/2 card-shadow text-primary hover:text-background border-primary py-8 font-serif"
          >
            <a href="mailto:contact@derbyvilledecks.com">TALK TO US TODAY →</a>
          </Button>
        </div>
      </section>

      {/* About Section */}
      <RevealOnScroll direction="up">
        <section id="about" className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl mb-6 font-serif">
                About the Company
              </h2>
              <p className="text-xl text-white/90 mb-4">
                Too often, some of our friends in the industry push upgrades and
                inflate costs by overcomplicating straightforward jobs. We focus
                on what actually makes a deck good: solid structure, smart
                layout, and durable materials that look beautiful forever.
              </p>
              <p className="text-xl text-white/90">
                We specialize in practical work that repairs what can be saved
                and replaces what needs to go to deliver clean and
                professionally done work that will stand the test of time.
              </p>
            </div>
            <Card className=" backdrop-blur-sm ">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">
                  Our Principles
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-lg">
                  <li className="flex flex-col justify-center gap-2">
                    <span className="text-xl font-serif">
                      ✓ Clear, Detailed Estimates.
                    </span>
                    <span className="opacity-80">
                      Every project is clearly scoped so you know exactly what
                      is being done and why. No vague pricing or surprises.
                    </span>
                  </li>
                  <li className="flex flex-col justify-center gap-2">
                    <span className="text-xl font-serif">
                      ✓ Licensed & insured
                    </span>
                    <span className="opacity-80">
                      Fully licensed and insured for your protection and peace
                      of mind.
                    </span>
                  </li>
                  <li className="flex flex-col justify-center gap-2">
                    <span className="text-xl font-serif">
                      ✓ Workmanship You Can Rely On
                    </span>
                    <span className="opacity-80">
                      We stand behind our work forever.{" "}
                      <Link
                        href="/workmanship-warranty"
                        className="border-b-2 border-dotted border-background hover:border-white/90"
                      >
                        (What does this mean?)
                      </Link>
                    </span>
                  </li>
                  <li className="flex flex-col justify-center gap-2">
                    <span className="text-xl font-serif">
                      ✓ Flexible Payment Options
                    </span>
                    <span className="opacity-80">
                      0% financing available, pay-in-4 options, and all standard
                      payment methods accepted.
                    </span>
                  </li>
                  <li className="flex flex-col justify-center gap-2">
                    <span className="text-xl font-serif">
                      ✓ Quality Where It Matters
                    </span>
                    <span className="opacity-80">
                      We use durable materials and skilled labor where it
                      counts, without pushing unnecessary upgrades.
                    </span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </RevealOnScroll>

      {/* Projects Gallery Section */}
      <RevealOnScroll direction="up">
        <section id="projects" className="max-w-7xl mx-auto px-6 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl mb-4 font-serif">
              Our Recent Projects
            </h2>
            <p className="text-xl text-white/90">
              Take a look at some of our recent work
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i, index) => (
              <RevealOnScroll key={i} direction="up" delay={index * 0.05}>
                <Card className="group relative aspect-square overflow-hidden backdrop-blur-sm transition-colors">
                  <Image
                    src={`/deck (${i}).webp`}
                    alt={`Derbyville Decks project ${i}`}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 767px) 50vw, 25vw"
                    className="object-cover"
                  />
                </Card>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      </RevealOnScroll>

      {/* Quote Section */}
      <RevealOnScroll direction="up">
        <section id="get-a-quote" className="max-w-7xl mx-auto px-6 py-20">
          <Card className="text-center p-8 md:p-12 ">
            <CardHeader>
              <CardTitle className="text-4xl md:text-5xl font-serif">
                Get a Quote
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-xl opacity-80 max-w-2xl mx-auto">
                Ready to transform your backyard? Get a free quote today and
                discover why homeowners trust Derbyville Decks for quality,
                craftsmanship, and exceptional service.
              </p>
              <Button
                asChild
                className="bg-background text-primary hover:bg-background/90 text-xl"
              >
                <a href="mailto:contact@derbyvilledecks.com?subject=Deck%20Quote%20Request">
                  Get Quote
                </a>
              </Button>
            </CardContent>
          </Card>
        </section>
      </RevealOnScroll>
    </>
  );
}

export default Home;
