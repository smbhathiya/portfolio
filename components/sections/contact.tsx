"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/utils";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { CONTACT_LIMITS } from "@/lib/contact-limits";
import {
  IconBrandLinkedin,
  IconBrandFacebook,
  IconMail,
  IconBrandWhatsapp,
  IconMapPin,
  IconBrandTwitter,
  IconBrandGithub,
  IconSend,
  IconCheck,
  IconAlertCircle,
  IconArrowUpRight,
} from "@tabler/icons-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const contactInfo = [
  {
    icon: IconMail,
    label: "Email",
    value: "info@bhathiya.dev",
    href: "mailto:info@bhathiya.dev",
  },
  {
    icon: IconBrandWhatsapp,
    label: "WhatsApp",
    value: "+94 75 804 1606",
    href: "https://wa.me/94758041606",
  },
  {
    icon: IconMapPin,
    label: "Location",
    value: "Kadawatha, Sri Lanka",
    href: "https://maps.google.com/?q=Kadawatha,+Sri+Lanka",
  },
];

const socials = [
  {
    icon: IconBrandLinkedin,
    href: "https://www.linkedin.com/in/bhathiya-lakshan-91579722a/",
    label: "LinkedIn",
  },
  {
    icon: IconBrandGithub,
    href: "https://github.com/smbhathiya",
    label: "GitHub",
  },
  {
    icon: IconBrandTwitter,
    href: "https://x.com/smbhathiya",
    label: "X",
  },
  {
    icon: IconBrandFacebook,
    href: "https://www.facebook.com/smbhathiya/",
    label: "Facebook",
  },
];

type FormStatus = "idle" | "loading" | "success" | "error";

export function ContactSection({ standalone = false }: { standalone?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      gsap.set(".contact-header", { opacity: 0, y: 20, filter: "blur(10px)" });
      gsap.set(".contact-col", { opacity: 0, y: 22, filter: "blur(10px)" });

      ScrollTrigger.create({
        trigger: ".contact-header",
        start: "top 84%",
        onEnter: () => {
          gsap.to(".contact-header", {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clearProps: "filter",
            duration: 0.8,
            ease: "power3.out",
          });
        },
      });

      ScrollTrigger.create({
        trigger: ".contact-grid",
        start: "top 84%",
        onEnter: () => {
          gsap.to(".contact-col", {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            clearProps: "filter",
            duration: 0.8,
            stagger: 0.1,
            ease: "power3.out",
          });
        },
      });
    },
    { scope: sectionRef },
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "loading") return;

    const formData = new FormData(e.currentTarget);
    const body = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      subject: formData.get("subject") as string,
      message: formData.get("message") as string,
      hp_field: formData.get("hp_field") as string,
    };

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      setStatus("success");
      formRef.current?.reset();
    } catch (err: unknown) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error
          ? err.message
          : "Failed to send. Please try again.",
      );
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={
        standalone
          ? "py-8 md:py-12 relative overflow-x-clip"
          : "py-16 md:py-28 relative overflow-x-clip border-t border-border/60"
      }
    >
      <div className="container px-5 md:px-8 max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="contact-header mb-12 md:mb-16 max-w-xl space-y-3">
          <p className="font-mono text-xs font-medium tracking-widest text-muted-foreground uppercase">
            {standalone ? "Get in Touch" : "05 / Contact"}
          </p>
          {standalone ? (
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
              Let&apos;s Connect
            </h1>
          ) : (
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
              Let&apos;s Connect
            </h2>
          )}
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed">
            Have a project in mind, need technical leadership, or want to
            discuss a role? Reach out directly.
          </p>
        </div>

        <div className="contact-grid grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* ── Info column (5/12) ── */}
          <div className="contact-col lg:col-span-5 space-y-6">
            {/* Direct channels */}
            <div className="space-y-3">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    href.startsWith("mailto:")
                      ? undefined
                      : "noopener noreferrer"
                  }
                  className="group flex items-center gap-4 p-4 rounded-xl border border-border/80 bg-card/80 hover:border-foreground/25 hover:shadow-xs transition-all duration-200"
                >
                  <div className="w-10 h-10 rounded-lg border border-border/70 bg-background/80 flex items-center justify-center text-muted-foreground group-hover:text-foreground group-hover:border-foreground/20 transition-colors shrink-0">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-widest text-muted-foreground">
                      {label}
                    </p>
                    <p className="text-sm font-medium text-foreground truncate mt-0.5">
                      {value}
                    </p>
                  </div>
                  <IconArrowUpRight className="w-4 h-4 text-muted-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all ml-auto shrink-0" />
                </a>
              ))}
            </div>

            {/* Availability card */}
            <div className="flex items-start gap-3.5 p-4 rounded-xl border border-border/80 bg-card/60">
              <span className="relative flex h-2.5 w-2.5 mt-1 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status opacity-70" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-status" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Available for opportunities
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                  Open to custom software engagements, full-time engineering
                  roles, and technical consulting.
                </p>
              </div>
            </div>

            {/* Socials */}
            <div className="pt-2">
              <p className="font-mono text-[10px] font-medium tracking-widest uppercase text-muted-foreground mb-3">
                Elsewhere
              </p>
              <div className="flex gap-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-border/80 bg-card/80 text-muted-foreground hover:text-foreground hover:border-foreground/30 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* ── Form column (7/12) ── */}
          <div className="contact-col lg:col-span-7">
            <div className="rounded-2xl border border-border/80 bg-card/85 shadow-sm overflow-hidden">
              <div className="p-6 md:p-8">
                {status === "success" ? (
                  <div className="flex flex-col items-center justify-center gap-5 py-16 text-center">
                    <motion.div
                      initial={{ scale: 0.7, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 20,
                      }}
                      className="w-14 h-14 rounded-full bg-status/10 border border-status/30 flex items-center justify-center"
                    >
                      <IconCheck className="h-7 w-7 text-status" />
                    </motion.div>
                    <div>
                      <h4 className="font-display text-xl font-bold mb-1.5">
                        Message Sent
                      </h4>
                      <p className="text-sm text-muted-foreground max-w-xs">
                        Thanks for reaching out. I&apos;ll review your message
                        and reply within 24 hours.
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setStatus("idle")}
                      className="rounded-full mt-1"
                    >
                      Send another message
                    </Button>
                  </div>
                ) : (
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="pb-4 border-b border-border/60">
                      <h3 className="font-display text-lg font-semibold tracking-tight">
                        Send a message
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1">
                        Typical response time: under 24 hours.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          required
                          name="name"
                          autoComplete="name"
                          maxLength={CONTACT_LIMITS.name}
                          placeholder="John Doe"
                          className="w-full h-11 px-3.5 rounded-lg bg-background/70 border border-input focus:bg-background focus:border-foreground/40 focus:ring-2 focus:ring-ring/15 outline-none transition-all duration-200 text-base sm:text-sm placeholder:text-muted-foreground"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                        >
                          Email
                        </label>
                        <input
                          id="contact-email"
                          required
                          name="email"
                          type="email"
                          autoComplete="email"
                          maxLength={CONTACT_LIMITS.email}
                          placeholder="john@example.com"
                          className="w-full h-11 px-3.5 rounded-lg bg-background/70 border border-input focus:bg-background focus:border-foreground/40 focus:ring-2 focus:ring-ring/15 outline-none transition-all duration-200 text-base sm:text-sm placeholder:text-muted-foreground"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-subject"
                        className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                      >
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        required
                        name="subject"
                        maxLength={CONTACT_LIMITS.subject}
                        placeholder="Project inquiry or role discussion"
                        className="w-full h-11 px-3.5 rounded-lg bg-background/70 border border-input focus:bg-background focus:border-foreground/40 focus:ring-2 focus:ring-ring/15 outline-none transition-all duration-200 text-base sm:text-sm placeholder:text-muted-foreground"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted-foreground"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        name="message"
                        maxLength={CONTACT_LIMITS.message}
                        placeholder="Tell me about your project, timeline, or goals..."
                        rows={5}
                        className="w-full px-3.5 py-3 rounded-lg bg-background/70 border border-input focus:bg-background focus:border-foreground/40 focus:ring-2 focus:ring-ring/15 outline-none transition-all duration-200 text-base sm:text-sm placeholder:text-muted-foreground resize-none"
                      />
                    </div>

                    {/* Honeypot: hidden from people, often filled in by bots */}
                    <div className="hidden" aria-hidden="true">
                      <input
                        type="text"
                        name="hp_field"
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    {status === "error" && (
                      <div role="alert" className="flex items-center gap-2.5 text-sm text-destructive bg-destructive/8 border border-destructive/20 rounded-lg px-4 py-3">
                        <IconAlertCircle className="h-4 w-4 shrink-0" />
                        <span>{errorMsg}</span>
                      </div>
                    )}

                    <Button
                      type="submit"
                      disabled={status === "loading"}
                      className="w-full h-12 rounded-full text-sm font-medium tracking-wide group cursor-pointer transition-all disabled:opacity-60"
                    >
                      {status === "loading" ? (
                        <span className="flex items-center gap-2">
                          <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          Sending…
                        </span>
                      ) : (
                        <>
                          Send Message
                          <IconSend className="ml-2 h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
