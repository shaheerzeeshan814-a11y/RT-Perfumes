import { Metadata } from "next";
import { MapPin, Mail } from "lucide-react";
import { contactWhatsAppUrl, storyWhatsAppUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { PageWrapper } from "@/components/layout/PageWrapper";

export const metadata: Metadata = {
  title: "Contact — RT Perfumes",
  description: "Get in touch with RT Perfumes. Order via WhatsApp +92 314 3004002. Luxury fragrances from Pakistan.",
};

export default function ContactPage() {
  return (
    <PageWrapper>
      <section className="py-24 lg:py-40 border-b border-white/5">
        <div className="max-w-[900px] mx-auto px-6 lg:px-12">
          <span className="label mb-6 block">RT PERFUMES · CONTACT</span>
          <h1 className="font-display font-semibold italic tracking-tight leading-[1.05] text-champagne text-5xl lg:text-7xl leading-none mb-12">
            Get in Touch
          </h1>
          <p className="text-base md:text-lg text-champagne/60 font-body leading-relaxed mb-16 max-w-[560px]">
            RT Perfumes does not process online payments. To order or enquire,
            message us directly on WhatsApp. We respond to every message
            personally.
          </p>

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div className="space-y-10">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-rose-gold/40 flex items-center justify-center shrink-0">
                  <WhatsAppIcon size={20} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-champagne text-lg mb-2">WhatsApp</h3>
                  <a
                    href={contactWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-ivory hover:text-rose-gold transition-colors text-sm font-body"
                  >
                    +92 314 3004002
                  </a>
                  <p className="mt-2 text-xs text-champagne/50 leading-relaxed">
                    Ordering, enquiries and assistance. Pakistani Rupees (PKR).
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-rose-gold/40 flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-champagne text-lg mb-2">Location</h3>
                  <p className="text-sm text-champagne/60 font-body leading-relaxed">
                    Karachi, Pakistan<br />
                    Private atelier by appointment
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded border border-rose-gold/40 flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-champagne text-lg mb-2">Email</h3>
                  <a
                    href="mailto:hello@rtperfumes.com"
                    className="text-ivory hover:text-rose-gold transition-colors text-sm font-body"
                  >
                    hello@rtperfumes.com
                  </a>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded border border-white/10 bg-charcoal/30 p-10 lg:p-14">
                <h3 className="font-display font-semibold text-champagne text-lg lg:text-xl mb-6 leading-tight">
                  Ready to discover your signature?
                </h3>
                <p className="text-sm text-champagne/60 font-body leading-relaxed mb-8">
                  Share the fragrance you are interested in and we will confirm
                  availability and pricing in PKR.
                </p>
                <Button
                  href={contactWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="rose"
                  className="w-full lg:w-auto whitespace-nowrap"
                >
                  Message on WhatsApp
                </Button>
              </div>

              <div className="border-t border-white/5 pt-8 flex items-center justify-between">
                <span className="text-xs font-body uppercase tracking-widest text-champagne/50">
                  RT Perfumes
                </span>
                <a href={storyWhatsAppUrl()} target="_blank" rel="noopener noreferrer" className="text-xs font-body uppercase tracking-widest text-rose-gold hover:text-champagne transition-colors">
                  Brand Story
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  );
}
