import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports } from "./index-DbkcNbnY.js";
import { B as Badge } from "./Badge-4_bJje6i.js";
import { a as Card } from "./Card-CuhqOqol.js";
import { P as PageHeader } from "./PageHeader-Bs57ON4d.js";
import { I as Input, A as AnimatePresence } from "./input-BoxdbXUr.js";
import { m as motion } from "./proxy-B1KPBfKP.js";
import { C as Clock } from "./clock-DhWhUU8-.js";
import { P as Phone } from "./phone-Ct6y_t4X.js";
import { C as ChevronRight } from "./chevron-right-DU_d1Tyo.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
];
const Activity = createLucideIcon("activity", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]];
const ChevronDown = createLucideIcon("chevron-down", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M11 2v2", key: "1539x4" }],
  ["path", { d: "M5 2v2", key: "1yf1q8" }],
  ["path", { d: "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1", key: "rb5t3r" }],
  ["path", { d: "M8 15a6 6 0 0 0 12 0v-3", key: "x18d4x" }],
  ["circle", { cx: "20", cy: "10", r: "2", key: "ts1r5v" }]
];
const Stethoscope = createLucideIcon("stethoscope", __iconNode);
const hospitals = [
  {
    id: "h1",
    name: "Serampore Sub-Divisional Hospital",
    address: "Strand Road, Serampore, Hooghly – 712201",
    phone: "033-2762-1234",
    hours: "24 Hours",
    emergency: true,
    departments: [
      {
        id: "h1d1",
        name: "Cardiology",
        doctors: [
          {
            id: "h1d1doc1",
            name: "Dr. Sunil Kumar Banerjee",
            specialty: "Interventional Cardiologist",
            available: "Mon–Fri, 10 AM–2 PM"
          },
          {
            id: "h1d1doc2",
            name: "Dr. Priya Mukherjee",
            specialty: "Clinical Cardiologist",
            available: "Tue–Sat, 11 AM–3 PM"
          }
        ]
      },
      {
        id: "h1d2",
        name: "General Medicine",
        doctors: [
          {
            id: "h1d2doc1",
            name: "Dr. Arun Chatterjee",
            specialty: "General Physician",
            available: "Mon–Sat, 9 AM–1 PM"
          },
          {
            id: "h1d2doc2",
            name: "Dr. Rupa Das",
            specialty: "Internal Medicine",
            available: "Mon–Fri, 2 PM–6 PM"
          }
        ]
      },
      {
        id: "h1d3",
        name: "Paediatrics",
        doctors: [
          {
            id: "h1d3doc1",
            name: "Dr. Mousumi Ghosh",
            specialty: "Paediatrician",
            available: "Mon–Sat, 10 AM–1 PM"
          },
          {
            id: "h1d3doc2",
            name: "Dr. Rajesh Paul",
            specialty: "Neonatologist",
            available: "Tue & Thu, 3 PM–6 PM"
          }
        ]
      },
      {
        id: "h1d4",
        name: "Orthopaedics",
        doctors: [
          {
            id: "h1d4doc1",
            name: "Dr. Santanu Roy",
            specialty: "Orthopaedic Surgeon",
            available: "Mon, Wed, Fri, 11 AM–2 PM"
          }
        ]
      }
    ]
  },
  {
    id: "h2",
    name: "Walsh Hospital (Christian Medical)",
    address: "Carey Road, Serampore, Hooghly – 712201",
    phone: "033-2762-5678",
    hours: "8 AM – 8 PM (OPD), 24×7 Emergency",
    emergency: true,
    departments: [
      {
        id: "h2d1",
        name: "Surgery",
        doctors: [
          {
            id: "h2d1doc1",
            name: "Dr. James Anand",
            specialty: "General Surgeon",
            available: "Mon–Fri, 9 AM–12 PM"
          },
          {
            id: "h2d1doc2",
            name: "Dr. Sonia George",
            specialty: "Laparoscopic Surgeon",
            available: "Mon, Wed, Fri, 2 PM–5 PM"
          }
        ]
      },
      {
        id: "h2d2",
        name: "Gynaecology & Obstetrics",
        doctors: [
          {
            id: "h2d2doc1",
            name: "Dr. Mary Chacko",
            specialty: "Gynaecologist & Obstetrician",
            available: "Mon–Sat, 10 AM–1 PM"
          },
          {
            id: "h2d2doc2",
            name: "Dr. Leena Samuel",
            specialty: "High-Risk Pregnancy",
            available: "Tue & Thu, 2 PM–5 PM"
          }
        ]
      },
      {
        id: "h2d3",
        name: "Ophthalmology",
        doctors: [
          {
            id: "h2d3doc1",
            name: "Dr. Thomas Mathew",
            specialty: "Eye Surgeon",
            available: "Mon–Fri, 9 AM–1 PM"
          }
        ]
      }
    ]
  },
  {
    id: "h3",
    name: "Mahesh Primary Health Centre",
    address: "Mahesh GT Road, Serampore, Hooghly – 712202",
    phone: "033-2680-3456",
    hours: "8 AM – 2 PM (Mon–Sat)",
    emergency: false,
    departments: [
      {
        id: "h3d1",
        name: "General OPD",
        doctors: [
          {
            id: "h3d1doc1",
            name: "Dr. Bimal Sarkar",
            specialty: "General Physician",
            available: "Mon–Sat, 8 AM–12 PM"
          },
          {
            id: "h3d1doc2",
            name: "Dr. Suparna Dey",
            specialty: "Community Health Specialist",
            available: "Tue & Thu, 9 AM–1 PM"
          }
        ]
      },
      {
        id: "h3d2",
        name: "Maternal & Child Health",
        doctors: [
          {
            id: "h3d2doc1",
            name: "Dr. Nilima Roy",
            specialty: "MCH Specialist",
            available: "Mon, Wed, Fri, 9 AM–12 PM"
          }
        ]
      }
    ]
  },
  {
    id: "h4",
    name: "Uttarpara State General Hospital",
    address: "N.S. Avenue, Uttarpara, Hooghly – 712258",
    phone: "033-2663-7890",
    hours: "24 Hours",
    emergency: true,
    departments: [
      {
        id: "h4d1",
        name: "Neurology",
        doctors: [
          {
            id: "h4d1doc1",
            name: "Dr. Amitabha Sen",
            specialty: "Neurologist",
            available: "Mon–Fri, 10 AM–2 PM"
          }
        ]
      },
      {
        id: "h4d2",
        name: "Dermatology",
        doctors: [
          {
            id: "h4d2doc1",
            name: "Dr. Swati Bose",
            specialty: "Dermatologist",
            available: "Mon–Sat, 9 AM–12 PM"
          },
          {
            id: "h4d2doc2",
            name: "Dr. Partha Chakraborty",
            specialty: "Cosmetology",
            available: "Wed & Fri, 3 PM–6 PM"
          }
        ]
      },
      {
        id: "h4d3",
        name: "ENT",
        doctors: [
          {
            id: "h4d3doc1",
            name: "Dr. Kakali Mitra",
            specialty: "ENT Specialist",
            available: "Tue & Thu, 10 AM–1 PM"
          }
        ]
      }
    ]
  }
];
const healthcareData = {
  hospitals
};
const HOSPITALS = healthcareData.hospitals;
function getInitials(name) {
  const parts = name.replace("Dr. ", "").split(" ");
  if (parts.length === 1) return parts[0][0];
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}
function DoctorCard({ doc }) {
  const isAvailable = doc.available.toLowerCase().includes("24") || doc.available.toLowerCase().includes("mon–sat") || doc.available.toLowerCase().includes("mon-sat");
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 bg-background rounded-xl p-3 border border-border", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-bold text-primary-foreground tracking-wide", children: getInitials(doc.name) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-display font-semibold text-foreground leading-tight", children: doc.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "span",
          {
            className: `inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${isAvailable ? "bg-emerald-100 text-emerald-700 border border-emerald-200" : "bg-amber-100 text-amber-700 border border-amber-200"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 9 }),
              isAvailable ? "Available" : "Limited"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground font-body mt-0.5 flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 10, className: "shrink-0 text-primary/60" }),
        doc.specialty
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground font-body mt-0.5 flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10, className: "shrink-0 text-primary/60" }),
        doc.available
      ] })
    ] })
  ] });
}
function DepartmentRow({
  dept,
  deptIndex
}) {
  const [open, setOpen] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-border/60 first:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        onClick: () => setOpen((v) => !v),
        className: "w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-smooth text-left",
        "data-ocid": `healthcare.dept.${dept.id}`,
        "aria-expanded": open,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 12, className: "text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-display font-semibold text-foreground truncate", children: dept.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0 ml-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[10px] font-body text-muted-foreground bg-muted px-2 py-0.5 rounded-full", children: [
              dept.doctors.length,
              " ",
              dept.doctors.length === 1 ? "doctor" : "doctors"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                animate: { rotate: open ? 90 : 0 },
                transition: { duration: 0.2 },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 14, className: "text-muted-foreground" })
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: open && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { height: 0, opacity: 0 },
        animate: { height: "auto", opacity: 1 },
        exit: { height: 0, opacity: 0 },
        transition: { duration: 0.28, ease: [0.4, 0, 0.2, 1] },
        className: "overflow-hidden",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-3 space-y-2", children: dept.doctors.map((doc, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { opacity: 0, x: -8 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: i * 0.06, duration: 0.2 },
            "data-ocid": `healthcare.doctor.item.${deptIndex + 1}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(DoctorCard, { doc })
          },
          doc.id
        )) })
      },
      `dept-${dept.id}`
    ) })
  ] });
}
function HospitalCard({
  hospital,
  index
}) {
  const [expanded, setExpanded] = reactExports.useState(false);
  const totalDoctors = hospital.departments.reduce(
    (acc, d) => acc + d.doctors.length,
    0
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, y: 14 },
      animate: { opacity: 1, y: 0 },
      transition: {
        duration: 0.35,
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1]
      },
      "data-ocid": `healthcare.hospital.item.${index + 1}`,
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { padding: "none", className: "overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 pb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Stethoscope, { size: 18, className: "text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-sm text-foreground leading-snug", children: hospital.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body mt-0.5 leading-relaxed", children: hospital.address })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: hospital.emergency ? "emergency" : "default", children: hospital.emergency ? "🚨 24×7 Emergency" : "OPD Only" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-[10px] text-muted-foreground font-body", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { size: 10, className: "text-primary/60" }),
              hospital.hours
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-3 pt-3 border-t border-border/60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground font-body flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 11, className: "text-primary/60" }),
              hospital.departments.length,
              " departments"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-[11px] text-muted-foreground font-body flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Activity, { size: 11, className: "text-primary/60" }),
              totalDoctors,
              " doctors listed"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "a",
              {
                href: `tel:${hospital.phone}`,
                "data-ocid": `healthcare.call_button.${index + 1}`,
                className: "flex-1 flex items-center justify-center gap-1.5 border border-primary/40 text-primary font-display font-semibold text-xs py-2 rounded-lg transition-smooth hover:bg-primary/5 active:scale-[0.98]",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { size: 12 }),
                  hospital.phone
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setExpanded((v) => !v),
                "data-ocid": `healthcare.view_dept_button.${index + 1}`,
                className: "flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground font-display font-semibold text-xs py-2 rounded-lg transition-smooth hover:bg-primary/90 active:scale-[0.98]",
                children: expanded ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { size: 12 }),
                  "Hide Departments"
                ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { size: 12 }),
                  "View Departments"
                ] })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: expanded && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            initial: { height: 0, opacity: 0 },
            animate: { height: "auto", opacity: 1 },
            exit: { height: 0, opacity: 0 },
            transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
            className: "overflow-hidden border-t border-border",
            children: hospital.departments.map((dept, di) => /* @__PURE__ */ jsxRuntimeExports.jsx(DepartmentRow, { dept, deptIndex: di }, dept.id))
          },
          `hospital-${hospital.id}`
        ) })
      ] })
    }
  );
}
function Healthcare() {
  const [search, setSearch] = reactExports.useState("");
  const filtered = HOSPITALS.filter(
    (h) => !search || h.name.toLowerCase().includes(search.toLowerCase()) || h.address.toLowerCase().includes(search.toLowerCase()) || h.departments.some(
      (d) => d.name.toLowerCase().includes(search.toLowerCase()) || d.doctors.some(
        (doc) => doc.name.toLowerCase().includes(search.toLowerCase()) || doc.specialty.toLowerCase().includes(search.toLowerCase())
      )
    )
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 pb-6", "data-ocid": "healthcare.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      PageHeader,
      {
        title: "Healthcare Directory",
        subtitle: "Hospitals, departments & doctors near Serampore"
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Search,
          {
            size: 16,
            className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            placeholder: "Search hospitals, doctors, specialties…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9 font-body text-sm",
            "data-ocid": "healthcare.search_input"
          }
        )
      ] }),
      !search && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body px-1", children: [
        HOSPITALS.length,
        " hospitals ·",
        " ",
        HOSPITALS.reduce((a, h) => a + h.departments.length, 0),
        " ",
        "departments ·",
        " ",
        HOSPITALS.reduce(
          (a, h) => a + h.departments.reduce((b, d) => b + d.doctors.length, 0),
          0
        ),
        " ",
        "doctors"
      ] }),
      search && filtered.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground font-body px-1", children: [
        filtered.length,
        " result",
        filtered.length !== 1 ? "s" : "",
        ' for "',
        search,
        '"'
      ] }),
      filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 8 },
          animate: { opacity: 1, y: 0 },
          className: "text-center py-14 px-6",
          "data-ocid": "healthcare.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl bg-muted mx-auto flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 24, className: "text-muted-foreground" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground", children: "No results found" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-body text-muted-foreground mt-1.5 leading-relaxed", children: [
              "No hospitals, doctors or specialties match",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
                '"',
                search,
                '"'
              ] }),
              ".",
              /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
              "Try a different keyword."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setSearch(""),
                "data-ocid": "healthcare.clear_search_button",
                className: "mt-4 text-xs text-primary font-display font-semibold underline underline-offset-2",
                children: "Clear search"
              }
            )
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: filtered.map((hospital, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(HospitalCard, { hospital, index: i }, hospital.id)) })
    ] })
  ] });
}
export {
  Healthcare as default
};
