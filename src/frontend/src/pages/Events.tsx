import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { ParticipationForm } from "@/components/ParticipationForm";
import eventsData from "@/data/events.json";
import type { Event, EventCategory } from "@/types";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const CULTURAL_EVENTS: Event[] = eventsData.cultural.map((e) => ({
  ...e,
  category: "cultural" as EventCategory,
}));

const SPORTS_EVENTS: Event[] = eventsData.sports.map((e) => ({
  ...e,
  category: "sports" as EventCategory,
}));

function formatDate(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

interface EventCardProps {
  event: Event;
  index: number;
  onRegister: (event: Event) => void;
}

function EventCard({ event, index, onRegister }: EventCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, delay: index * 0.07 }}
      data-ocid={`events.item.${index + 1}`}
    >
      <Card padding="none" className="overflow-hidden">
        {/* Color accent strip */}
        <div
          className={`h-1 w-full ${event.category === "cultural" ? "bg-purple-400" : "bg-primary"}`}
        />
        <div className="p-4">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-display font-semibold text-sm text-foreground leading-snug flex-1 min-w-0">
              {event.title}
            </h3>
            <Badge
              variant={event.category === "cultural" ? "cultural" : "sports"}
            >
              {event.category === "cultural" ? "Cultural" : "Sports"}
            </Badge>
          </div>

          <div className="space-y-1 text-xs text-muted-foreground font-body mb-3">
            <div className="flex items-center gap-1.5">
              <CalendarDays size={12} className="shrink-0" />
              <span>{formatDate(event.date)}</span>
              <span className="text-border">·</span>
              <Clock size={12} className="shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={12} className="shrink-0" />
              <span className="truncate">{event.venue}</span>
            </div>
          </div>

          <p className="text-xs text-foreground/75 font-body leading-relaxed mb-3 line-clamp-2">
            {event.description}
          </p>

          <button
            type="button"
            onClick={() => onRegister(event)}
            data-ocid={`events.register_button.${index + 1}`}
            className="w-full bg-accent text-accent-foreground font-display font-bold text-xs py-2.5 rounded-lg transition-smooth hover:bg-accent/90 active:scale-[0.98]"
          >
            Register / Participate
          </button>
        </div>
      </Card>
    </motion.div>
  );
}

export default function Events() {
  const [activeTab, setActiveTab] = useState<EventCategory>("cultural");
  const [registerEvent, setRegisterEvent] = useState<Event | null>(null);

  const events = activeTab === "cultural" ? CULTURAL_EVENTS : SPORTS_EVENTS;

  const tabs: { key: EventCategory; label: string; count: number }[] = [
    { key: "cultural", label: "Cultural", count: CULTURAL_EVENTS.length },
    { key: "sports", label: "Sports", count: SPORTS_EVENTS.length },
  ];

  return (
    <div className="space-y-1 pb-4" data-ocid="events.page">
      <PageHeader
        title="Events"
        subtitle="Community events in Serampore constituency"
      />

      {/* Tabs */}
      <div className="px-4">
        <div
          className="flex rounded-xl bg-muted p-1 gap-1"
          data-ocid="events.filter.tab"
        >
          {tabs.map(({ key, label, count }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              data-ocid={`events.tab.${key}`}
              className={`flex-1 flex items-center justify-center gap-1.5 text-xs font-display font-semibold py-2 rounded-lg transition-smooth ${
                activeTab === key
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-mono ${
                  activeTab === key
                    ? "bg-primary-foreground/20 text-primary-foreground"
                    : "bg-muted-foreground/20 text-muted-foreground"
                }`}
              >
                {count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Event cards */}
      <div className="px-4 space-y-3 pt-1">
        <AnimatePresence mode="popLayout">
          {events.map((event, i) => (
            <EventCard
              key={event.id}
              event={event}
              index={i}
              onRegister={setRegisterEvent}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Participation modal */}
      <AnimatePresence>
        {registerEvent && (
          <ParticipationForm
            event={registerEvent}
            onClose={() => setRegisterEvent(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
