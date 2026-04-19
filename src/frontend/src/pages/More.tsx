import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Link } from "@tanstack/react-router";
import { ChevronRight, Cloud, Heart, MessageSquare } from "lucide-react";
import { motion } from "motion/react";

const MORE_ITEMS = [
  {
    label: "Weather Forecast",
    sublabel: "Hyperlocal weather for Serampore",
    icon: Cloud,
    path: "/weather",
    ocid: "more.weather_link",
    color: "bg-blue-50 text-primary border-primary/20",
  },
  {
    label: "Submit Complaint",
    sublabel: "Raise a community issue or grievance",
    icon: MessageSquare,
    path: "/complaint",
    ocid: "more.complaint_link",
    color: "bg-amber-50 text-amber-700 border-amber-200",
  },
  {
    label: "Healthcare Directory",
    sublabel: "Hospitals, departments & doctors",
    icon: Heart,
    path: "/healthcare",
    ocid: "more.healthcare_link",
    color: "bg-red-50 text-red-700 border-red-200",
  },
];

export default function More() {
  return (
    <div className="space-y-1 pb-4" data-ocid="more.page">
      <PageHeader
        title="More Services"
        subtitle="Additional community services"
      />

      <div className="px-4 space-y-3">
        {MORE_ITEMS.map((item, i) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: i * 0.08 }}
              data-ocid={`more.item.${i + 1}`}
            >
              <Link to={item.path} data-ocid={item.ocid}>
                <Card className="hover:border-primary/30 hover:shadow-md transition-smooth">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border ${item.color}`}
                    >
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display font-semibold text-sm text-foreground">
                        {item.label}
                      </p>
                      <p className="text-xs text-muted-foreground font-body mt-0.5">
                        {item.sublabel}
                      </p>
                    </div>
                    <ChevronRight
                      size={18}
                      className="text-muted-foreground shrink-0"
                    />
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.3 }}
        >
          <Card className="bg-primary/5 border-primary/20">
            <h3 className="font-display font-bold text-xs uppercase tracking-widest text-primary mb-3">
              Constituency at a Glance
            </h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                { value: "6", label: "Works\nCompleted" },
                { value: "22", label: "Wards\nCovered" },
                { value: "120K+", label: "Residents\nServed" },
              ].map(({ value, label }) => (
                <div key={label}>
                  <p className="font-display font-bold text-2xl text-primary">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground font-body mt-0.5 whitespace-pre-line leading-tight">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
