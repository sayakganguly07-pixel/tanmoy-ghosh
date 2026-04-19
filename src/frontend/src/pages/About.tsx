import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Award,
  BookOpen,
  Building2,
  Heart,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { Card, CardSection } from "../components/Card";

const visionPillars = [
  {
    id: "vp1",
    icon: Building2,
    title: "Infrastructure",
    desc: "Modern roads, bridges, and drainage that connect every corner of Serampore.",
  },
  {
    id: "vp2",
    icon: Heart,
    title: "Healthcare",
    desc: "Accessible, quality medical care and free health camps for all residents.",
  },
  {
    id: "vp3",
    icon: BookOpen,
    title: "Education",
    desc: "Scholarships, digital classrooms, and skill centres for the youth.",
  },
  {
    id: "vp4",
    icon: Users,
    title: "Community",
    desc: "Inclusive cultural spaces and sports facilities for Serampore's heritage.",
  },
];

const achievements = [
  {
    id: "a1",
    year: "2024",
    text: "Inaugurated 12 km of newly laid roads across Ward 1–8",
  },
  {
    id: "a2",
    year: "2023",
    text: "Launched free health-card scheme for 50,000+ families",
  },
  {
    id: "a3",
    year: "2022",
    text: "Completed Hooghly riverfront beautification project",
  },
  {
    id: "a4",
    year: "2021",
    text: "Distributed 10,000 tablets to government school students",
  },
  {
    id: "a5",
    year: "2020",
    text: "Set up 5 COVID relief centres during the pandemic",
  },
  { id: "a6", year: "2019", text: "Elected MLA from Serampore constituency" },
];

const galleryItems = [
  {
    id: "gi1",
    src: "/assets/generated/gallery-infrastructure.dim_400x280.jpg",
    alt: "Road Infrastructure Work",
    caption: "Road Development",
  },
  {
    id: "gi2",
    src: "/assets/generated/gallery-healthcare.dim_400x280.jpg",
    alt: "Community Health Camp",
    caption: "Health Camps",
  },
  {
    id: "gi3",
    src: "/assets/generated/gallery-sports.dim_400x280.jpg",
    alt: "Youth Sports Event",
    caption: "Sports Initiatives",
  },
  {
    id: "gi4",
    src: "/assets/generated/gallery-culture.dim_400x280.jpg",
    alt: "Cultural Festival",
    caption: "Cultural Events",
  },
  {
    id: "gi5",
    src: "/assets/generated/gallery-education.dim_400x280.jpg",
    alt: "Education Initiative",
    caption: "Education Drive",
  },
  {
    id: "gi6",
    src: "/assets/generated/gallery-riverfront.dim_400x280.jpg",
    alt: "Riverfront Development",
    caption: "Riverfront Project",
  },
];

export default function About() {
  return (
    <div data-ocid="about.page" className="pb-6">
      {/* Hero / Profile Banner */}
      <div className="relative">
        <div className="h-44 overflow-hidden">
          <img
            src="/assets/generated/serampore-community.dim_800x400.jpg"
            alt="Serampore Constituency"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary/55" />
        </div>

        {/* Floating profile card */}
        <motion.div
          className="relative -mt-14 px-4"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="bg-card rounded-2xl border border-border shadow-md p-4 flex gap-4 items-end">
            <div className="shrink-0 -mt-10 rounded-xl overflow-hidden border-4 border-card shadow-md w-24 h-28">
              <img
                src="/assets/tanmoy-profile.jpg"
                alt="Tanmoy Ghosh"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "/assets/images/placeholder.svg";
                }}
              />
            </div>
            <div className="min-w-0 flex-1 pb-1">
              <h1 className="font-display font-bold text-xl text-foreground leading-tight">
                Tanmoy Ghosh
              </h1>
              <p className="text-sm text-muted-foreground mt-0.5">
                MLA, Serampore Constituency
              </p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <Badge variant="secondary" className="text-xs">
                  <MapPin className="w-3 h-3 mr-1" />
                  Serampore
                </Badge>
                <Badge className="text-xs bg-accent text-accent-foreground border-0">
                  <Award className="w-3 h-3 mr-1" />
                  Since 2019
                </Badge>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Content sections */}
      <div className="px-4 mt-5 space-y-5">
        {/* Biography */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <CardSection label="Biography">
            <Card>
              <p className="text-sm text-foreground leading-relaxed">
                Tanmoy Ghosh is a dedicated community leader and elected Member
                of the Legislative Assembly from the Serampore constituency of
                Hooghly district, West Bengal. Born and raised in the heart of
                Serampore, he has spent over two decades working tirelessly to
                uplift the lives of the people he represents.
              </p>
              <Separator className="my-3" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                A postgraduate in Political Science from Rabindra Bharati
                University, Tanmoy entered grassroots politics in his early
                twenties. His deep-rooted connections to the local community,
                combined with an unwavering commitment to transparent
                governance, earned him the trust and mandate of the Serampore
                electorate in the 2019 state assembly elections.
              </p>
              <Separator className="my-3" />
              <p className="text-sm text-muted-foreground leading-relaxed">
                Known for his hands-on approach, Tanmoy regularly participates
                in ward-level meetings, public grievance redressal sessions, and
                community welfare programmes. His administration has overseen
                significant improvements in local infrastructure, public health
                services, youth empowerment, and cultural preservation.
              </p>
            </Card>
          </CardSection>
        </motion.div>

        {/* Vision Statement */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
        >
          <CardSection label="Vision for Serampore">
            <div className="bg-primary rounded-xl p-4 mb-3">
              <p className="text-primary-foreground font-display text-base font-semibold leading-snug italic">
                "A Serampore where every family has access to clean roads,
                quality healthcare, good schools, and the opportunity to live
                with dignity and pride."
              </p>
              <p className="text-primary-foreground/60 text-xs mt-2 font-body">
                — Tanmoy Ghosh, MLA
              </p>
            </div>

            <div
              className="grid grid-cols-2 gap-3"
              data-ocid="about.vision_pillars"
            >
              {visionPillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.25 + idx * 0.06 }}
                >
                  <Card className="flex flex-col gap-2 h-full" padding="sm">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <pillar.icon className="w-4 h-4 text-primary" />
                    </div>
                    <p className="font-display font-semibold text-sm text-foreground">
                      {pillar.title}
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {pillar.desc}
                    </p>
                  </Card>
                </motion.div>
              ))}
            </div>
          </CardSection>
        </motion.div>

        {/* Key Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
        >
          <CardSection label="Key Milestones">
            <Card padding="none">
              <ul className="divide-y divide-border">
                {achievements.map((item, idx) => (
                  <li
                    key={item.id}
                    data-ocid={`about.achievement.item.${idx + 1}`}
                    className="flex gap-3 items-start px-4 py-3"
                  >
                    <span className="font-display font-bold text-xs text-primary bg-primary/10 rounded-md px-2 py-1 shrink-0 mt-0.5 tabular-nums">
                      {item.year}
                    </span>
                    <p className="text-sm text-foreground leading-snug">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
            </Card>
          </CardSection>
        </motion.div>

        {/* Photo Gallery */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35 }}
        >
          <CardSection label="Gallery">
            <div className="grid grid-cols-2 gap-2" data-ocid="about.gallery">
              {galleryItems.map((item, idx) => (
                <div
                  key={item.id}
                  data-ocid={`about.gallery.item.${idx + 1}`}
                  className="relative rounded-xl overflow-hidden aspect-video bg-muted"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-smooth hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-1.5">
                    <p className="text-white text-xs font-display font-medium truncate">
                      {item.caption}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardSection>
        </motion.div>

        {/* Contact & Connect */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.4 }}
        >
          <CardSection label="Contact & Connect">
            <Card padding="none">
              <ul className="divide-y divide-border">
                <li
                  data-ocid="about.contact.phone"
                  className="flex items-center gap-3 px-4 py-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <a
                      href="tel:+919800000000"
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                    >
                      +91 98000 00000
                    </a>
                  </div>
                </li>
                <li
                  data-ocid="about.contact.email"
                  className="flex items-center gap-3 px-4 py-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Email</p>
                    <a
                      href="mailto:tanmoy@serampore.in"
                      className="text-sm font-medium text-foreground hover:text-primary transition-colors truncate block"
                    >
                      tanmoy@serampore.in
                    </a>
                  </div>
                </li>
                <li
                  data-ocid="about.contact.office"
                  className="flex items-center gap-3 px-4 py-3"
                >
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      Constituency Office
                    </p>
                    <p className="text-sm font-medium text-foreground leading-snug">
                      MLA Office, Serampore, Hooghly — 712201
                    </p>
                  </div>
                </li>
              </ul>
            </Card>
          </CardSection>
        </motion.div>
      </div>
    </div>
  );
}
