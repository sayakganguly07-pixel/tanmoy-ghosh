import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import type { DevelopmentWork } from "@/types";
import { MapPin } from "lucide-react";
import { motion } from "motion/react";

const WORKS: DevelopmentWork[] = [
  {
    id: "w1",
    title: "Riverfront Road Widening — Strand Road",
    location: "Strand Road, Serampore",
    status: "Ongoing",
    progress: 65,
    description:
      "Widening and resurfacing of the Hooghly riverfront road to improve traffic flow and pedestrian safety along the historic Strand Road corridor.",
    image: "/assets/generated/water-supply.dim_600x400.jpg",
  },
  {
    id: "w2",
    title: "Mahesh High School Renovation",
    location: "Mahesh, Serampore",
    status: "Completed",
    description:
      "Complete renovation of classrooms, laboratories, and sports facilities. New computer lab, smart classrooms, and an expanded library were installed.",
    image: "/assets/generated/community-center.dim_600x400.jpg",
  },
  {
    id: "w3",
    title: "Serampore SDH Expansion",
    location: "Sub-Divisional Hospital, Serampore",
    status: "Completed",
    description:
      "Expansion of emergency ward capacity, new diagnostic equipment, and improved outpatient facilities serving over 50,000 constituency residents.",
    image: "/assets/generated/water-supply.dim_600x400.jpg",
  },
  {
    id: "w4",
    title: "Drainage & Sewage Network Upgrade",
    location: "Wards 12–16, Serampore Municipality",
    status: "Ongoing",
    progress: 40,
    description:
      "Comprehensive drainage network overhaul to prevent annual monsoon flooding and improve sanitation across low-lying municipal wards.",
    image: "/assets/generated/community-center.dim_600x400.jpg",
  },
  {
    id: "w5",
    title: "Hooghly Riverfront Beautification Park",
    location: "Hooghly Ghats, Serampore",
    status: "Ongoing",
    progress: 30,
    description:
      "Development of a landscaped public park along the Hooghly riverfront with seating, walking paths, fountains, and solar-powered evening lighting.",
    image: "/assets/generated/water-supply.dim_600x400.jpg",
  },
  {
    id: "w6",
    title: "LED Street Light Drive — All 22 Wards",
    location: "All Wards, Serampore",
    status: "Completed",
    description:
      "Installation of 450 new LED street lights across 22 wards, significantly improving night safety and reducing electricity consumption by 40%.",
    image: "/assets/generated/community-center.dim_600x400.jpg",
  },
  {
    id: "w7",
    title: "Piped Water Supply Augmentation",
    location: "North Serampore & Rishra",
    status: "Ongoing",
    progress: 55,
    description:
      "Laying of 12 km of new underground water supply pipelines to provide 24×7 potable water access to approximately 8,000 households in underserved areas.",
    image: "/assets/generated/water-supply.dim_600x400.jpg",
  },
  {
    id: "w8",
    title: "Netaji Community Centre — Phase I",
    location: "Bhadrakali, Serampore",
    status: "Completed",
    description:
      "Construction of a multi-purpose community centre with a 500-seat auditorium, reading room, skill development hub, and indoor sports facilities.",
    image: "/assets/generated/community-center.dim_600x400.jpg",
  },
];

const STATS = [
  {
    label: "Completed",
    value: WORKS.filter((w) => w.status === "Completed").length,
  },
  {
    label: "Ongoing",
    value: WORKS.filter((w) => w.status === "Ongoing").length,
  },
  { label: "Total Projects", value: WORKS.length },
];

export default function Works() {
  return (
    <div className="pb-6" data-ocid="works.page">
      <PageHeader
        title="Development Works"
        subtitle="Infrastructure & community projects in Serampore constituency"
      />

      {/* Stats strip */}
      <div className="px-4 mb-5">
        <div className="grid grid-cols-3 gap-2">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="bg-card border border-border rounded-xl p-3 text-center"
            >
              <div className="text-2xl font-display font-bold text-primary leading-none mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project grid */}
      <div className="px-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {WORKS.map((work, i) => (
            <motion.div
              key={work.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              data-ocid={`works.item.${i + 1}`}
            >
              <Card
                padding="none"
                className="h-full flex flex-col overflow-hidden"
              >
                {/* Image */}
                <div className="w-full h-36 bg-muted overflow-hidden shrink-0">
                  <img
                    src={work.image}
                    alt={work.title}
                    className="w-full h-full object-cover transition-smooth hover:scale-105"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "/assets/images/placeholder.svg";
                    }}
                  />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-3 gap-2">
                  {/* Title row */}
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display font-semibold text-sm text-foreground leading-snug line-clamp-2 flex-1">
                      {work.title}
                    </h3>
                    <Badge
                      variant={
                        work.status === "Completed" ? "completed" : "ongoing"
                      }
                      className="shrink-0 mt-0.5"
                    >
                      {work.status}
                    </Badge>
                  </div>

                  {/* Location tag */}
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin size={11} className="text-primary shrink-0" />
                    <span className="truncate">{work.location}</span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-foreground/80 leading-relaxed line-clamp-3 flex-1">
                    {work.description}
                  </p>

                  {/* Progress bar */}
                  {work.status === "Ongoing" && work.progress !== undefined && (
                    <div className="mt-auto pt-1">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-muted-foreground">
                          Progress
                        </span>
                        <span className="text-xs font-bold text-accent-foreground">
                          {work.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <motion.div
                          className="h-full bg-accent rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${work.progress}%` }}
                          transition={{
                            duration: 0.8,
                            delay: i * 0.06 + 0.3,
                            ease: "easeOut",
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
