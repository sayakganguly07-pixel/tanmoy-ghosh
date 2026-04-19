import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, M as MapPin } from "./index-DbkcNbnY.js";
import { B as Badge } from "./Badge-4_bJje6i.js";
import { a as Card } from "./Card-CuhqOqol.js";
import { P as PageHeader } from "./PageHeader-Bs57ON4d.js";
import { A as AnimatePresence, I as Input } from "./input-BoxdbXUr.js";
import { u as useActor, C as CircleCheck, L as Label, c as createActor } from "./backend-ByjossLv.js";
import { m as motion } from "./proxy-B1KPBfKP.js";
import { C as Clock } from "./clock-DhWhUU8-.js";
import "./index-B2UZN2Ht.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }]
];
const CalendarDays = createLucideIcon("calendar-days", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
];
const X = createLucideIcon("x", __iconNode);
function ParticipationForm({ event, onClose }) {
  const { actor } = useActor(createActor);
  const [form, setForm] = reactExports.useState({ name: "", contact: "" });
  const [errors, setErrors] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  const [loading, setLoading] = reactExports.useState(false);
  const [submitError, setSubmitError] = reactExports.useState(null);
  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.contact.trim()) e.contact = "Contact is required";
    else if (!/^[6-9]\d{9}$/.test(form.contact.replace(/\s/g, "")))
      e.contact = "Enter a valid 10-digit mobile number";
    return e;
  }
  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: void 0 }));
    if (submitError) setSubmitError(null);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setLoading(true);
    setSubmitError(null);
    try {
      if (actor) {
        if (event.category === "cultural") {
          await actor.submitCulturalParticipation(
            form.name.trim(),
            form.contact.trim(),
            event.title
          );
        } else {
          await actor.submitSportsParticipation(
            form.name.trim(),
            form.contact.trim(),
            event.title
          );
        }
      } else {
        await new Promise((r) => setTimeout(r, 800));
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "fixed inset-0 z-50 flex items-end justify-center bg-foreground/40 backdrop-blur-sm",
      "data-ocid": "participation.dialog",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { y: "100%" },
          animate: { y: 0 },
          exit: { y: "100%" },
          transition: { type: "spring", damping: 25, stiffness: 200 },
          className: "bg-card w-full max-w-lg rounded-t-2xl border border-border shadow-xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex justify-center pt-3 pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-1 rounded-full bg-muted" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between px-4 pb-3 border-b border-border", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display font-bold text-base text-foreground", children: "Register / Participate" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5 line-clamp-1", children: event.title })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  onClick: onClose,
                  "data-ocid": "participation.close_button",
                  className: "w-8 h-8 rounded-full bg-muted flex items-center justify-center transition-smooth hover:bg-muted/80",
                  "aria-label": "Close",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 16, className: "text-muted-foreground" })
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: submitted ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0, scale: 0.9 },
                animate: { opacity: 1, scale: 1 },
                className: "flex flex-col items-center gap-3 py-4",
                "data-ocid": "participation.success_state",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { size: 28, className: "text-emerald-600" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-foreground", children: "You're registered!" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body mt-1 max-w-xs", children: [
                      "We've recorded your participation for",
                      " ",
                      /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: event.title }),
                      ". See you there!"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: onClose,
                      "data-ocid": "participation.close_button",
                      className: "bg-primary text-primary-foreground font-display font-bold text-sm px-6 py-2 rounded-lg transition-smooth",
                      children: "Done"
                    }
                  )
                ]
              },
              "success"
            ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.form,
              {
                onSubmit: handleSubmit,
                noValidate: true,
                className: "space-y-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Label,
                      {
                        htmlFor: "part-name",
                        className: "text-xs font-display font-semibold",
                        children: [
                          "Full Name ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "part-name",
                        placeholder: "Your full name",
                        value: form.name,
                        onChange: (e) => handleChange("name", e.target.value),
                        "data-ocid": "participation.name_input",
                        className: errors.name ? "border-destructive" : ""
                      }
                    ),
                    errors.name && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive",
                        "data-ocid": "participation.name_field_error",
                        children: errors.name
                      }
                    )
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Label,
                      {
                        htmlFor: "part-contact",
                        className: "text-xs font-display font-semibold",
                        children: [
                          "Mobile Number ",
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                        ]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Input,
                      {
                        id: "part-contact",
                        placeholder: "10-digit mobile number",
                        type: "tel",
                        value: form.contact,
                        onChange: (e) => handleChange("contact", e.target.value),
                        "data-ocid": "participation.contact_input",
                        className: errors.contact ? "border-destructive" : ""
                      }
                    ),
                    errors.contact && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "p",
                      {
                        className: "text-xs text-destructive",
                        "data-ocid": "participation.contact_field_error",
                        children: errors.contact
                      }
                    )
                  ] }),
                  submitError && /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "p",
                    {
                      className: "text-xs text-destructive text-center",
                      "data-ocid": "participation.error_state",
                      children: submitError
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2 pt-1", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "button",
                        onClick: onClose,
                        "data-ocid": "participation.cancel_button",
                        className: "flex-1 border border-border text-muted-foreground font-display font-semibold text-sm py-2.5 rounded-lg transition-smooth hover:bg-muted",
                        children: "Cancel"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "button",
                      {
                        type: "submit",
                        disabled: loading,
                        "data-ocid": "participation.submit_button",
                        className: "flex-1 bg-accent text-accent-foreground font-display font-bold text-sm py-2.5 rounded-lg transition-smooth hover:bg-accent/90 disabled:opacity-60",
                        children: loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "participation.loading_state", children: "Registering..." }) : "Confirm Registration"
                      }
                    )
                  ] })
                ]
              },
              "form"
            ) }) })
          ]
        }
      )
    }
  );
}
const cultural = [
  {
    id: "c1",
    title: "Durga Puja Community Celebration",
    date: "2026-10-01",
    time: "6:00 PM",
    venue: "Serampore Town Hall",
    description: "Annual Durga Puja celebration with cultural programs, music, and community feast. Open to all residents of Serampore constituency.",
    category: "cultural"
  },
  {
    id: "c2",
    title: "Independence Day Cultural Program",
    date: "2026-08-15",
    time: "9:00 AM",
    venue: "Netaji Subhash Park, Serampore",
    description: "Patriotic performances, flag hoisting, and cultural dances celebrating India's Independence Day with community participation.",
    category: "cultural"
  },
  {
    id: "c3",
    title: "Rabindra Jayanti Utsav",
    date: "2026-05-09",
    time: "4:00 PM",
    venue: "Serampore College Auditorium",
    description: "Musical tribute to Rabindranath Tagore with Rabindra Sangeet, dance performances, and recitations by local artists.",
    category: "cultural"
  },
  {
    id: "c4",
    title: "Winter Cultural Fair",
    date: "2026-12-20",
    time: "5:00 PM",
    venue: "Serampore Riverside Grounds",
    description: "A grand winter fair featuring local artisans, folk music, street food, and interactive cultural exhibitions.",
    category: "cultural"
  },
  {
    id: "c5",
    title: "Kali Puja Community Gathering",
    date: "2026-11-01",
    time: "7:00 PM",
    venue: "Serampore Kali Mandir",
    description: "Communal gathering for Kali Puja with prayers, lamps, and traditional cultural programs for all community members.",
    category: "cultural"
  }
];
const sports = [
  {
    id: "s1",
    title: "Serampore Football Championship",
    date: "2026-09-15",
    time: "7:00 AM",
    venue: "Serampore Maidan",
    description: "Annual inter-ward football tournament. Teams from all wards of Serampore constituency compete for the Tanmoy Ghosh Trophy.",
    category: "sports"
  },
  {
    id: "s2",
    title: "Cricket Premier League 2026",
    date: "2026-07-20",
    time: "8:00 AM",
    venue: "Serampore Stadium Ground",
    description: "Serampore's biggest cricket tournament featuring 16 teams across constituency wards. Open registration for all age groups.",
    category: "sports"
  },
  {
    id: "s3",
    title: "Kabaddi & Wrestling Open",
    date: "2026-08-05",
    time: "9:00 AM",
    venue: "Mahesh Sports Complex",
    description: "Traditional sports meet showcasing kabaddi and kushti (wrestling). Prizes for winners and participants in all categories.",
    category: "sports"
  },
  {
    id: "s4",
    title: "Constituency Running Marathon",
    date: "2026-10-18",
    time: "6:00 AM",
    venue: "Starting: Serampore Station Gate",
    description: "5km and 10km run through the scenic Hooghly riverfront. Open to citizens of all ages. Medals for all finishers.",
    category: "sports"
  },
  {
    id: "s5",
    title: "Youth Badminton Tournament",
    date: "2026-11-10",
    time: "10:00 AM",
    venue: "Serampore Indoor Sports Hall",
    description: "Open badminton tournament for youth aged 12–25. Single and doubles categories. Registration closes 7 days before event.",
    category: "sports"
  }
];
const eventsData = {
  cultural,
  sports
};
const CULTURAL_EVENTS = eventsData.cultural.map((e) => ({
  ...e,
  category: "cultural"
}));
const SPORTS_EVENTS = eventsData.sports.map((e) => ({
  ...e,
  category: "sports"
}));
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}
function EventCard({ event, index, onRegister }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      layout: true,
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: -8 },
      transition: { duration: 0.25, delay: index * 0.07 },
      "data-ocid": `events.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { padding: "none", className: "overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `h-1 w-full ${event.category === "cultural" ? "bg-purple-400" : "bg-primary"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2 mb-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm text-foreground leading-snug flex-1 min-w-0", children: event.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: event.category === "cultural" ? "cultural" : "sports",
                children: event.category === "cultural" ? "Cultural" : "Sports"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 text-xs text-muted-foreground font-body mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { size: 12, className: "shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatDate(event.date) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-border", children: "·" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 12, className: "shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: event.time })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 12, className: "shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: event.venue })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-foreground/75 font-body leading-relaxed mb-3 line-clamp-2", children: event.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onRegister(event),
              "data-ocid": `events.register_button.${index + 1}`,
              className: "w-full bg-accent text-accent-foreground font-display font-bold text-xs py-2.5 rounded-lg transition-smooth hover:bg-accent/90 active:scale-[0.98]",
              children: "Register / Participate"
            }
          )
        ] })
      ] })
    }
  );
}
function Events() {
  const [activeTab, setActiveTab] = reactExports.useState("cultural");
  const [registerEvent, setRegisterEvent] = reactExports.useState(null);
  const events = activeTab === "cultural" ? CULTURAL_EVENTS : SPORTS_EVENTS;
  const tabs = [
    { key: "cultural", label: "Cultural", count: CULTURAL_EVENTS.length },
    { key: "sports", label: "Sports", count: SPORTS_EVENTS.length }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 pb-4", "data-ocid": "events.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Events",
        subtitle: "Community events in Serampore constituency"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "flex rounded-xl bg-muted p-1 gap-1",
        "data-ocid": "events.filter.tab",
        children: tabs.map(({ key, label, count }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            onClick: () => setActiveTab(key),
            "data-ocid": `events.tab.${key}`,
            className: `flex-1 flex items-center justify-center gap-1.5 text-xs font-display font-semibold py-2 rounded-lg transition-smooth ${activeTab === key ? "bg-primary text-primary-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`,
            children: [
              label,
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-[10px] px-1.5 py-0.5 rounded-full font-mono ${activeTab === key ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted-foreground/20 text-muted-foreground"}`,
                  children: count
                }
              )
            ]
          },
          key
        ))
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 space-y-3 pt-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "popLayout", children: events.map((event, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      EventCard,
      {
        event,
        index: i,
        onRegister: setRegisterEvent
      },
      event.id
    )) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: registerEvent && /* @__PURE__ */ jsxRuntimeExports.jsx(
      ParticipationForm,
      {
        event: registerEvent,
        onClose: () => setRegisterEvent(null)
      }
    ) })
  ] });
}
export {
  Events as default
};
