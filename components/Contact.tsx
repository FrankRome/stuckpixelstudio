import { siteConfig, socialLinks } from "@/lib/site";
import { ArrowRight, Mail, Newspaper } from "lucide-react";

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-zinc-950 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="contact-heading"
            className="font-mono text-4xl font-bold tracking-tight text-white sm:text-5xl">
            Press & <span className="text-red-500">Contact</span>
          </h2>
          <div className="mx-auto mt-4 h-1 w-24 rounded-full bg-red-500" />
          <p className="mt-6 text-lg text-zinc-300">
            Get in touch for press inquiries, collaborations, or just to say
            hello
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 lg:grid-cols-2">
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            {/* Get in Touch */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="font-mono text-2xl font-bold text-white">
                Get in <span className="text-red-500">Touch</span>
              </h3>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-red-500/10">
                  <Mail className="size-6 text-red-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-zinc-400">Email us</p>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-mono text-sm md:text-base font-semibold text-white break-all hover:text-red-400 transition-colors sm:text-lg"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Press kit */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="font-mono text-xl font-bold text-white">
                Press Kit
              </h3>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                Logos, key art, screenshots and studio info — everything you
                need to write about us.
              </p>
              <a
                href={siteConfig.pressKit}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-800/50 px-4 py-2.5 font-mono text-sm font-semibold text-white transition-all hover:border-red-500/50 hover:bg-zinc-800"
              >
                <Newspaper className="size-4 text-zinc-400" aria-hidden />
                Download press kit
                <ArrowRight className="size-4 text-zinc-400" aria-hidden />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-8">
            {/* Follow Us */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="font-mono text-2xl font-bold text-white">
                Follow <span className="text-red-500">Us</span>
              </h3>
              <div className="mt-6 space-y-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-zinc-800 bg-zinc-800/50 px-4 py-3 transition-all hover:border-red-500/50 hover:bg-zinc-800"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="size-5 text-zinc-400" />
                        <span className="font-mono text-base font-semibold text-white">
                          {social.name}
                        </span>
                      </div>
                      <ArrowRight className="size-4 text-zinc-400" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* For Business Inquiries */}
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
              <h3 className="font-mono text-xl font-bold text-white">
                For Business Inquiries
              </h3>
              <p className="mt-4 text-sm leading-6 text-zinc-400">
                Interested in collaborations, publishing deals, or featuring our
                games? We&apos;d love to hear from you at our main contact
                email.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
