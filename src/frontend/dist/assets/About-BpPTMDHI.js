import { c as createLucideIcon, a as clsx, j as jsxRuntimeExports, b as cn, r as reactExports, M as MapPin } from "./index-DbkcNbnY.js";
import { S as Slot, P as Primitive } from "./index-B2UZN2Ht.js";
import { C as CardSection, a as Card } from "./Card-CuhqOqol.js";
import { m as motion } from "./proxy-B1KPBfKP.js";
import { H as Heart } from "./heart-Bqpwd-iH.js";
import { P as Phone } from "./phone-Ct6y_t4X.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M12 7v14", key: "1akyts" }],
  [
    "path",
    {
      d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
      key: "ruj8y"
    }
  ]
];
const BookOpen = createLucideIcon("book-open", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", key: "1b4qmf" }],
  ["path", { d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", key: "i71pzd" }],
  ["path", { d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", key: "10jefs" }],
  ["path", { d: "M10 6h4", key: "1itunk" }],
  ["path", { d: "M10 10h4", key: "tcdvrf" }],
  ["path", { d: "M10 14h4", key: "kelpxr" }],
  ["path", { d: "M10 18h4", key: "1ulq68" }]
];
const Building2 = createLucideIcon("building-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7", key: "132q7q" }],
  ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2", key: "izxlao" }]
];
const Mail = createLucideIcon("mail", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
const falsyToString = (value) => typeof value === "boolean" ? `${value}` : value === 0 ? "0" : value;
const cx = clsx;
const cva = (base, config) => (props) => {
  var _config_compoundVariants;
  if ((config === null || config === void 0 ? void 0 : config.variants) == null) return cx(base, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
  const { variants, defaultVariants } = config;
  const getVariantClassNames = Object.keys(variants).map((variant) => {
    const variantProp = props === null || props === void 0 ? void 0 : props[variant];
    const defaultVariantProp = defaultVariants === null || defaultVariants === void 0 ? void 0 : defaultVariants[variant];
    if (variantProp === null) return null;
    const variantKey = falsyToString(variantProp) || falsyToString(defaultVariantProp);
    return variants[variant][variantKey];
  });
  const propsWithoutUndefined = props && Object.entries(props).reduce((acc, param) => {
    let [key, value] = param;
    if (value === void 0) {
      return acc;
    }
    acc[key] = value;
    return acc;
  }, {});
  const getCompoundVariantClassNames = config === null || config === void 0 ? void 0 : (_config_compoundVariants = config.compoundVariants) === null || _config_compoundVariants === void 0 ? void 0 : _config_compoundVariants.reduce((acc, param) => {
    let { class: cvClass, className: cvClassName, ...compoundVariantOptions } = param;
    return Object.entries(compoundVariantOptions).every((param2) => {
      let [key, value] = param2;
      return Array.isArray(value) ? value.includes({
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key]) : {
        ...defaultVariants,
        ...propsWithoutUndefined
      }[key] === value;
    }) ? [
      ...acc,
      cvClass,
      cvClassName
    ] : acc;
  }, []);
  return cx(base, getVariantClassNames, getCompoundVariantClassNames, props === null || props === void 0 ? void 0 : props.class, props === null || props === void 0 ? void 0 : props.className);
};
const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
        secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
        destructive: "border-transparent bg-destructive text-destructive-foreground [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({
  className,
  variant,
  asChild = false,
  ...props
}) {
  const Comp = asChild ? Slot : "span";
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Comp,
    {
      "data-slot": "badge",
      className: cn(badgeVariants({ variant }), className),
      ...props
    }
  );
}
var NAME = "Separator";
var DEFAULT_ORIENTATION = "horizontal";
var ORIENTATIONS = ["horizontal", "vertical"];
var Separator$1 = reactExports.forwardRef((props, forwardedRef) => {
  const { decorative, orientation: orientationProp = DEFAULT_ORIENTATION, ...domProps } = props;
  const orientation = isValidOrientation(orientationProp) ? orientationProp : DEFAULT_ORIENTATION;
  const ariaOrientation = orientation === "vertical" ? orientation : void 0;
  const semanticProps = decorative ? { role: "none" } : { "aria-orientation": ariaOrientation, role: "separator" };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Primitive.div,
    {
      "data-orientation": orientation,
      ...semanticProps,
      ...domProps,
      ref: forwardedRef
    }
  );
});
Separator$1.displayName = NAME;
function isValidOrientation(orientation) {
  return ORIENTATIONS.includes(orientation);
}
var Root = Separator$1;
function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Root,
    {
      "data-slot": "separator",
      decorative,
      orientation,
      className: cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        className
      ),
      ...props
    }
  );
}
const visionPillars = [
  {
    id: "vp1",
    icon: Building2,
    title: "Infrastructure",
    desc: "Modern roads, bridges, and drainage that connect every corner of Serampore."
  },
  {
    id: "vp2",
    icon: Heart,
    title: "Healthcare",
    desc: "Accessible, quality medical care and free health camps for all residents."
  },
  {
    id: "vp3",
    icon: BookOpen,
    title: "Education",
    desc: "Scholarships, digital classrooms, and skill centres for the youth."
  },
  {
    id: "vp4",
    icon: Users,
    title: "Community",
    desc: "Inclusive cultural spaces and sports facilities for Serampore's heritage."
  }
];
const achievements = [
  {
    id: "a1",
    year: "2024",
    text: "Inaugurated 12 km of newly laid roads across Ward 1–8"
  },
  {
    id: "a2",
    year: "2023",
    text: "Launched free health-card scheme for 50,000+ families"
  },
  {
    id: "a3",
    year: "2022",
    text: "Completed Hooghly riverfront beautification project"
  },
  {
    id: "a4",
    year: "2021",
    text: "Distributed 10,000 tablets to government school students"
  },
  {
    id: "a5",
    year: "2020",
    text: "Set up 5 COVID relief centres during the pandemic"
  },
  { id: "a6", year: "2019", text: "Elected MLA from Serampore constituency" }
];
const galleryItems = [
  {
    id: "gi1",
    src: "/assets/generated/gallery-infrastructure.dim_400x280.jpg",
    alt: "Road Infrastructure Work",
    caption: "Road Development"
  },
  {
    id: "gi2",
    src: "/assets/generated/gallery-healthcare.dim_400x280.jpg",
    alt: "Community Health Camp",
    caption: "Health Camps"
  },
  {
    id: "gi3",
    src: "/assets/generated/gallery-sports.dim_400x280.jpg",
    alt: "Youth Sports Event",
    caption: "Sports Initiatives"
  },
  {
    id: "gi4",
    src: "/assets/generated/gallery-culture.dim_400x280.jpg",
    alt: "Cultural Festival",
    caption: "Cultural Events"
  },
  {
    id: "gi5",
    src: "/assets/generated/gallery-education.dim_400x280.jpg",
    alt: "Education Initiative",
    caption: "Education Drive"
  },
  {
    id: "gi6",
    src: "/assets/generated/gallery-riverfront.dim_400x280.jpg",
    alt: "Riverfront Development",
    caption: "Riverfront Project"
  }
];
function About() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "about.page", className: "pb-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "h-44 overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/serampore-community.dim_800x400.jpg",
            alt: "Serampore Constituency",
            className: "w-full h-full object-cover"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-primary/55" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          className: "relative -mt-14 px-4",
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-2xl border border-border shadow-md p-4 flex gap-4 items-end", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 -mt-10 rounded-xl overflow-hidden border-4 border-card shadow-md w-24 h-28", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: "/assets/tanmoy-profile.jpg",
                alt: "Tanmoy Ghosh",
                className: "w-full h-full object-cover",
                onError: (e) => {
                  e.target.src = "/assets/images/placeholder.svg";
                }
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0 flex-1 pb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground leading-tight", children: "Tanmoy Ghosh" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "MLA, Serampore Constituency" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1.5 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3 h-3 mr-1" }),
                  "Serampore"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-xs bg-accent text-accent-foreground border-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-3 h-3 mr-1" }),
                  "Since 2019"
                ] })
              ] })
            ] })
          ] })
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 mt-5 space-y-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.1 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardSection, { label: "Biography", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-relaxed", children: "Tanmoy Ghosh is a dedicated community leader and elected Member of the Legislative Assembly from the Serampore constituency of Hooghly district, West Bengal. Born and raised in the heart of Serampore, he has spent over two decades working tirelessly to uplift the lives of the people he represents." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "A postgraduate in Political Science from Rabindra Bharati University, Tanmoy entered grassroots politics in his early twenties. His deep-rooted connections to the local community, combined with an unwavering commitment to transparent governance, earned him the trust and mandate of the Serampore electorate in the 2019 state assembly elections." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: "Known for his hands-on approach, Tanmoy regularly participates in ward-level meetings, public grievance redressal sessions, and community welfare programmes. His administration has overseen significant improvements in local infrastructure, public health services, youth empowerment, and cultural preservation." })
          ] }) })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.2 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardSection, { label: "Vision for Serampore", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-primary rounded-xl p-4 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground font-display text-base font-semibold leading-snug italic", children: '"A Serampore where every family has access to clean roads, quality healthcare, good schools, and the opportunity to live with dignity and pride."' }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-primary-foreground/60 text-xs mt-2 font-body", children: "— Tanmoy Ghosh, MLA" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "grid grid-cols-2 gap-3",
                "data-ocid": "about.vision_pillars",
                children: visionPillars.map((pillar, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.div,
                  {
                    initial: { opacity: 0, scale: 0.96 },
                    animate: { opacity: 1, scale: 1 },
                    transition: { duration: 0.3, delay: 0.25 + idx * 0.06 },
                    children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "flex flex-col gap-2 h-full", padding: "sm", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(pillar.icon, { className: "w-4 h-4 text-primary" }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-sm text-foreground", children: pillar.title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground leading-relaxed", children: pillar.desc })
                    ] })
                  },
                  pillar.id
                ))
              }
            )
          ] })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.3 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardSection, { label: "Key Milestones", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "divide-y divide-border", children: achievements.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "li",
            {
              "data-ocid": `about.achievement.item.${idx + 1}`,
              className: "flex gap-3 items-start px-4 py-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-xs text-primary bg-primary/10 rounded-md px-2 py-1 shrink-0 mt-0.5 tabular-nums", children: item.year }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground leading-snug", children: item.text })
              ]
            },
            item.id
          )) }) }) })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.35 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardSection, { label: "Gallery", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-2", "data-ocid": "about.gallery", children: galleryItems.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `about.gallery.item.${idx + 1}`,
              className: "relative rounded-xl overflow-hidden aspect-video bg-muted",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "img",
                  {
                    src: item.src,
                    alt: item.alt,
                    className: "w-full h-full object-cover transition-smooth hover:scale-105",
                    onError: (e) => {
                      e.target.src = "/assets/images/placeholder.svg";
                    }
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/70 to-transparent px-2 py-1.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-xs font-display font-medium truncate", children: item.caption }) })
              ]
            },
            item.id
          )) }) })
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4, delay: 0.4 },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardSection, { label: "Contact & Connect", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { padding: "none", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "divide-y divide-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                "data-ocid": "about.contact.phone",
                className: "flex items-center gap-3 px-4 py-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Phone" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: "tel:+919800000000",
                        className: "text-sm font-medium text-foreground hover:text-primary transition-colors",
                        children: "+91 98000 00000"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                "data-ocid": "about.contact.email",
                className: "flex items-center gap-3 px-4 py-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Email" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "a",
                      {
                        href: "mailto:tanmoy@serampore.in",
                        className: "text-sm font-medium text-foreground hover:text-primary transition-colors truncate block",
                        children: "tanmoy@serampore.in"
                      }
                    )
                  ] })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                "data-ocid": "about.contact.office",
                className: "flex items-center gap-3 px-4 py-3",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Constituency Office" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground leading-snug", children: "MLA Office, Serampore, Hooghly — 712201" })
                  ] })
                ]
              }
            )
          ] }) }) })
        }
      )
    ] })
  ] });
}
export {
  About as default
};
