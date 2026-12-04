import React, { useState } from 'react';
import { PageId } from '../types';
import { BUSINESS_INFO } from '../data/products';
import {
  Projector,
  Monitor,
  Tv,
  Presentation,
  Video,
  Mic,
  Lectern,
  Smartphone,
  Volume2,
  Cable,
  ArrowRight,
  MessageSquare,
  BookOpen
} from 'lucide-react';

interface AvBuyersGuideProps {
  onNavigate: (page: PageId) => void;
  onOpenQuoteModal: (productName?: string) => void;
}

interface GuideTopic {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  targetPage: PageId;
  whatsappLabel: string;
  keywords: string[];
  copy: string;
  icon: React.FC<{ className?: string }>;
}

const GUIDE_TOPICS: GuideTopic[] = [
  {
    id: 'projector',
    number: '01',
    title: 'Multimedia & Laser Projectors',
    subtitle: 'Sonnoc, Casio LampFree & Mitsubishi Electric',
    targetPage: 'multimedia-projectors',
    whatsappLabel: 'Sonnoc / Casio / Mitsubishi Laser Projector Price in Pakistan',
    keywords: [
      'Projector dealer in Islamabad',
      'Projector price in Pakistan',
      'Laser projector price in Pakistan',
      'Sonnoc laser projector price in Pakistan'
    ],
    copy:
      'As an established projector dealer in Islamabad since 1978, Kohinoor Audio Visual supplies Casio LampFree WUXGA, Mitsubishi 8000 Series, and Sonnoc laser projectors for classrooms and auditoriums. Request the latest projector price in Pakistan, laser projector price in Pakistan, or Sonnoc laser projector price in Pakistan with official warranty.',
    icon: Projector
  },
  {
    id: 'interactive-led',
    number: '02',
    title: 'Interactive LED Screens (55"–110")',
    subtitle: 'Ingcreen Distributor & 4K Smart Panels',
    targetPage: 'interactive-led-displays',
    whatsappLabel: 'Ingcreen Interactive LED Screen Prices in Pakistan',
    keywords: [
      'Interactive LED screen prices in Pakistan',
      'Distributor of interactive LED in Pakistan',
      'Ingcreen distributor for Pakistan',
      'Best interactive LED prices in Pakistan'
    ],
    copy:
      'Recognized as an authorized distributor of interactive LED in Pakistan and Ingcreen distributor for Pakistan, we deliver 55" to 110" 4K multi-touch displays for smart campuses and corporate boardrooms. Contact us for official interactive LED screen prices in Pakistan and the best interactive LED prices in Pakistan for institutional tenders.',
    icon: Monitor
  },
  {
    id: 'teleprompter',
    number: '03',
    title: 'Stage & Studio Teleprompters',
    subtitle: 'Full HD TP27–TP100 Floor & Wedge Prompts',
    targetPage: 'teleprompters',
    whatsappLabel: 'Stage Teleprompter Price in Pakistan',
    keywords: ['Teleprompter price in Pakistan'],
    copy:
      'Built for keynote events, universities, and broadcast studios, our TP27 to TP100 Full HD stage monitor teleprompters feature foot pedal speed control, wireless remote operation, and HDMI/SDI inputs. Reach out to request an updated teleprompter price in Pakistan for your auditorium or TV studio.',
    icon: Tv
  },
  {
    id: 'projection-screen',
    number: '04',
    title: 'Projection Screens',
    subtitle: 'Tripod, Wall-Mounted & Motorized RF',
    targetPage: 'projection-screens',
    whatsappLabel: 'Projection Screen Prices in Pakistan',
    keywords: ['Projection screen prices in Pakistan'],
    copy:
      'From 6×6 ft portable tripod stands to 13×10 ft electric motorized screens, our matte white high-gain surfaces pair cleanly with every classroom and auditorium projector. Message our Islamabad desk for current projection screen prices in Pakistan and installation timelines.',
    icon: Presentation
  },
  {
    id: 'video-conference',
    number: '05',
    title: 'Video Conference Systems',
    subtitle: 'Tenveo 10X Zoom HD PTZ Kits',
    targetPage: 'conference-systems',
    whatsappLabel: 'Tenveo Video Conference Price in Pakistan',
    keywords: [
      'Video conference price in Pakistan',
      'Tenveo video conference price in Pakistan',
      'Best video conference in Pakistan'
    ],
    copy:
      'Deploy the best video conference in Pakistan with ready-stock Tenveo TEVO-VA3000 and TEVO-VA3000E all-in-one PTZ camera and speakerphone kits compatible with Zoom and Teams. Ask our engineers for the latest video conference price in Pakistan and Tenveo video conference price in Pakistan.',
    icon: Video
  },
  {
    id: 'audio-conference',
    number: '06',
    title: 'Audio Conference Systems',
    subtitle: 'BETERVA Chairman & Delegate Units',
    targetPage: 'conference-systems',
    whatsappLabel: 'Audio Conference Price in Pakistan',
    keywords: [
      'Audio conference supplier in Pakistan',
      'Audio conference price in Pakistan'
    ],
    copy:
      'As a leading audio conference supplier in Pakistan, we equip ministries, boardrooms, and academic councils with BETERVA BE-2300 Chairman Priority and Delegate gooseneck units. Request a tailored room diagram and audio conference price in Pakistan for up to 120 seats.',
    icon: Mic
  },
  {
    id: 'digital-podium',
    number: '07',
    title: 'Digital Podiums & Rostrums',
    subtitle: 'Black, White & 43" Touch Editions',
    targetPage: 'digital-podiums',
    whatsappLabel: 'Digital Podium Prices in Pakistan',
    keywords: [
      'Digital podium prices in Pakistan',
      'Digital podium dealers in Pakistan'
    ],
    copy:
      'Among the oldest digital podium dealers in Pakistan, Kohinoor AV stocks Black and White 60W digital lecterns with dual gooseneck and wireless microphones alongside 43" interactive rostrums. Get formal institutional digital podium prices in Pakistan on WhatsApp.',
    icon: Lectern
  },
  {
    id: 'digital-standee',
    number: '08',
    title: 'Digital Standees & Totems',
    subtitle: 'Floor-Standing Commercial Displays',
    targetPage: 'interactive-led-displays',
    whatsappLabel: 'Digital Standee Price in Pakistan Islamabad',
    keywords: [
      'Digital standee price in Pakistan',
      'Digital standee dealer in Pakistan Islamabad'
    ],
    copy:
      'Operating as an established digital standee dealer in Pakistan Islamabad, we supply sleek floor-standing 43" and 55" digital signage standees for hotel lobbies, campuses, and corporate events. Inquire today for competitive digital standee price in Pakistan quotes.',
    icon: Smartphone
  },
  {
    id: 'pa-equipment',
    number: '09',
    title: 'PA Equipment & Sound Systems',
    subtitle: 'CMX Amplifiers, Wireless Mics & Speakers',
    targetPage: 'audio-equipment',
    whatsappLabel: 'PA Equipment, Mic, Amplifier & Speaker Prices in Islamabad Pakistan',
    keywords: [
      'Sounds system dealer in Islamabad Pakistan',
      'PA Equipment price in Pakistan',
      'Mic prices in Islamabad',
      'Amplifier prices',
      'Speaker prices'
    ],
    copy:
      'Trusted as a commercial sound system & sounds system dealer in Islamabad Pakistan, we supply CMX PA amplifiers, dual UHF wireless & gooseneck microphones, and portable PA loudspeakers. Contact us for PA equipment price in Pakistan, mic prices in Islamabad, amplifier prices, and speaker prices.',
    icon: Volume2
  },
  {
    id: 'dahua-hdmi',
    number: '10',
    title: 'Dahua (Dauha) 4K HDMI Cables',
    subtitle: 'Pro AV Signal Interconnects & Long Runs',
    targetPage: 'audio-equipment',
    whatsappLabel: 'Dahua (Dauha) HDMI Cable Price in Pakistan',
    keywords: ['Dauha hdmi cable price in Pakistan', 'Dahua HDMI cable price in Pakistan'],
    copy:
      'Ensure lossless 4K video transmission between interactive LEDs, projectors, digital podiums, and laptops with heavy-duty Dahua HDMI cables. Request the latest Dauha HDMI cable price in Pakistan / Dahua HDMI cable quotation for single rooms or bulk campus cabling.',
    icon: Cable
  }
];

export const AvBuyersGuide: React.FC<AvBuyersGuideProps> = ({
  onNavigate,
  onOpenQuoteModal
}) => {
  const [selectedGroup, setSelectedGroup] = useState<string>('all');

  const visibleTopics =
    selectedGroup === 'all'
      ? GUIDE_TOPICS
      : GUIDE_TOPICS.filter((item) => item.id === selectedGroup);

  return (
    <section
      aria-labelledby="av-buyers-guide-heading"
      className="max-w-7xl mx-auto px-4 sm:px-8 space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Equipment &amp; Procurement Guide · Islamabad &amp; Nationwide</span>
          </div>
          <h2
            id="av-buyers-guide-heading"
            className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight"
          >
            Audio Visual Equipment Directory &amp; Solutions in Pakistan
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Explore authentic equipment lines stocked at our Blue Area, Islamabad head office. Select any system category to check availability, warranty documentation, or request official quotations in Pakistan.
          </p>
        </div>

        <button
          onClick={() => onOpenQuoteModal('Complete AV Equipment Quotation (Pakistan)')}
          className="cursor-pointer px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold rounded-xl transition-colors inline-flex items-center gap-1.5 self-start md:self-auto shrink-0 shadow-xs"
        >
          <span>Request Official Price Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Quick Filter Pills for the 10 Product Lines */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setSelectedGroup('all')}
          className={`cursor-pointer px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
            selectedGroup === 'all'
              ? 'bg-emerald-700 text-white shadow-sm'
              : 'bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
          }`}
        >
          All 10 Product Lines
        </button>
        {GUIDE_TOPICS.map((topic) => (
          <button
            key={topic.id}
            onClick={() => setSelectedGroup(topic.id)}
            className={`cursor-pointer px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap shrink-0 ${
              selectedGroup === topic.id
                ? 'bg-emerald-700 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:text-emerald-800'
            }`}
          >
            {topic.number}. {topic.title}
          </button>
        ))}
      </div>

      {/* 10 SEO Content Writing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {visibleTopics.map((topic) => {
          const IconComponent = topic.icon;
          const waHref = `${BUSINESS_INFO.whatsappUrl}?text=${encodeURIComponent(
            `Hello Kohinoor AV, please share the latest ${topic.whatsappLabel} and stock availability.`
          )}`;

          return (
            <article
              key={topic.id}
              className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs hover:border-emerald-400 transition-colors flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider tabular-nums">
                        {topic.number} · {topic.subtitle}
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                        {topic.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {topic.copy}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {topic.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="px-2 py-0.5 rounded-md bg-emerald-50/80 border border-emerald-200/70 text-[10px] font-semibold text-emerald-800"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800"
                >
                  <MessageSquare className="w-3.5 h-3.5 fill-current" />
                  <span>Ask Latest Price in Pakistan</span>
                </a>

                <button
                  onClick={() => onNavigate(topic.targetPage)}
                  className="cursor-pointer inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-emerald-700"
                >
                  <span>Browse Models</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
