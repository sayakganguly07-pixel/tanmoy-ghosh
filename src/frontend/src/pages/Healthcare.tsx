import { Badge } from "@/components/Badge";
import { Card } from "@/components/Card";
import { PageHeader } from "@/components/PageHeader";
import { Input } from "@/components/ui/input";
import healthcareData from "@/data/healthcare.json";
import type { Department, Doctor, Hospital } from "@/types";
import {
  Activity,
  ChevronDown,
  ChevronRight,
  Clock,
  Phone,
  Search,
  Stethoscope,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

const HOSPITALS: Hospital[] = healthcareData.hospitals as Hospital[];

// Derive initials from doctor name (first letter of first + last word)
function getInitials(name: string): string {
  const parts = name.replace("Dr. ", "").split(" ");
  if (parts.length === 1) return parts[0][0];
  return `${parts[0][0]}${parts[parts.length - 1][0]}`;
}

function DoctorCard({ doc }: { doc: Doctor }) {
  // Determine availability status heuristic: if schedule says "24" or "Mon–Sat" treat as broadly available
  const isAvailable =
    doc.available.toLowerCase().includes("24") ||
    doc.available.toLowerCase().includes("mon–sat") ||
    doc.available.toLowerCase().includes("mon-sat");

  return (
    <div className="flex items-start gap-3 bg-background rounded-xl p-3 border border-border">
      {/* Avatar */}
      <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0 shadow-sm">
        <span className="text-xs font-display font-bold text-primary-foreground tracking-wide">
          {getInitials(doc.name)}
        </span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <p className="text-xs font-display font-semibold text-foreground leading-tight">
            {doc.name}
          </p>
          <span
            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${
              isAvailable
                ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                : "bg-amber-100 text-amber-700 border border-amber-200"
            }`}
          >
            <Activity size={9} />
            {isAvailable ? "Available" : "Limited"}
          </span>
        </div>
        <p className="text-[11px] text-muted-foreground font-body mt-0.5 flex items-center gap-1">
          <Stethoscope size={10} className="shrink-0 text-primary/60" />
          {doc.specialty}
        </p>
        <p className="text-[11px] text-muted-foreground font-body mt-0.5 flex items-center gap-1">
          <Clock size={10} className="shrink-0 text-primary/60" />
          {doc.available}
        </p>
      </div>
    </div>
  );
}

function DepartmentRow({
  dept,
  deptIndex,
}: { dept: Department; deptIndex: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-t border-border/60 first:border-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-smooth text-left"
        data-ocid={`healthcare.dept.${dept.id}`}
        aria-expanded={open}
      >
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-6 h-6 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
            <Stethoscope size={12} className="text-primary" />
          </div>
          <span className="text-xs font-display font-semibold text-foreground truncate">
            {dept.name}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span className="text-[10px] font-body text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
            {dept.doctors.length}{" "}
            {dept.doctors.length === 1 ? "doctor" : "doctors"}
          </span>
          <motion.div
            animate={{ rotate: open ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight size={14} className="text-muted-foreground" />
          </motion.div>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key={`dept-${dept.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-3 space-y-2">
              {dept.doctors.map((doc, i) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.2 }}
                  data-ocid={`healthcare.doctor.item.${deptIndex + 1}`}
                >
                  <DoctorCard doc={doc} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function HospitalCard({
  hospital,
  index,
}: { hospital: Hospital; index: number }) {
  const [expanded, setExpanded] = useState(false);

  const totalDoctors = hospital.departments.reduce(
    (acc, d) => acc + d.doctors.length,
    0,
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.35,
        delay: index * 0.08,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-ocid={`healthcare.hospital.item.${index + 1}`}
    >
      <Card padding="none" className="overflow-hidden">
        {/* Hospital header */}
        <div className="p-4 pb-3">
          <div className="flex items-start gap-3">
            {/* Icon block */}
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Stethoscope size={18} className="text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-sm text-foreground leading-snug">
                {hospital.name}
              </h3>
              <p className="text-xs text-muted-foreground font-body mt-0.5 leading-relaxed">
                {hospital.address}
              </p>
            </div>
          </div>

          {/* Tags row */}
          <div className="flex items-center gap-2 mt-3 flex-wrap">
            <Badge variant={hospital.emergency ? "emergency" : "default"}>
              {hospital.emergency ? "🚨 24×7 Emergency" : "OPD Only"}
            </Badge>
            <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground font-body">
              <Clock size={10} className="text-primary/60" />
              {hospital.hours}
            </span>
          </div>

          {/* Stats row */}
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-border/60">
            <span className="text-[11px] text-muted-foreground font-body flex items-center gap-1">
              <ChevronDown size={11} className="text-primary/60" />
              {hospital.departments.length} departments
            </span>
            <span className="text-[11px] text-muted-foreground font-body flex items-center gap-1">
              <Activity size={11} className="text-primary/60" />
              {totalDoctors} doctors listed
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 mt-3">
            <a
              href={`tel:${hospital.phone}`}
              data-ocid={`healthcare.call_button.${index + 1}`}
              className="flex-1 flex items-center justify-center gap-1.5 border border-primary/40 text-primary font-display font-semibold text-xs py-2 rounded-lg transition-smooth hover:bg-primary/5 active:scale-[0.98]"
            >
              <Phone size={12} />
              {hospital.phone}
            </a>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              data-ocid={`healthcare.view_dept_button.${index + 1}`}
              className="flex-1 flex items-center justify-center gap-1.5 bg-primary text-primary-foreground font-display font-semibold text-xs py-2 rounded-lg transition-smooth hover:bg-primary/90 active:scale-[0.98]"
            >
              {expanded ? (
                <>
                  <ChevronDown size={12} />
                  Hide Departments
                </>
              ) : (
                <>
                  <ChevronRight size={12} />
                  View Departments
                </>
              )}
            </button>
          </div>
        </div>

        {/* Expandable departments */}
        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key={`hospital-${hospital.id}`}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="overflow-hidden border-t border-border"
            >
              {hospital.departments.map((dept, di) => (
                <DepartmentRow key={dept.id} dept={dept} deptIndex={di} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </Card>
    </motion.div>
  );
}

export default function Healthcare() {
  const [search, setSearch] = useState("");

  const filtered = HOSPITALS.filter(
    (h) =>
      !search ||
      h.name.toLowerCase().includes(search.toLowerCase()) ||
      h.address.toLowerCase().includes(search.toLowerCase()) ||
      h.departments.some(
        (d) =>
          d.name.toLowerCase().includes(search.toLowerCase()) ||
          d.doctors.some(
            (doc) =>
              doc.name.toLowerCase().includes(search.toLowerCase()) ||
              doc.specialty.toLowerCase().includes(search.toLowerCase()),
          ),
      ),
  );

  return (
    <div className="space-y-1 pb-6" data-ocid="healthcare.page">
      <PageHeader
        title="Healthcare Directory"
        subtitle="Hospitals, departments & doctors near Serampore"
      />

      <div className="px-4 space-y-3">
        {/* Search bar */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
          />
          <Input
            placeholder="Search hospitals, doctors, specialties…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 font-body text-sm"
            data-ocid="healthcare.search_input"
          />
        </div>

        {/* Summary chip */}
        {!search && (
          <p className="text-xs text-muted-foreground font-body px-1">
            {HOSPITALS.length} hospitals ·{" "}
            {HOSPITALS.reduce((a, h) => a + h.departments.length, 0)}{" "}
            departments ·{" "}
            {HOSPITALS.reduce(
              (a, h) =>
                a + h.departments.reduce((b, d) => b + d.doctors.length, 0),
              0,
            )}{" "}
            doctors
          </p>
        )}

        {/* Results count when searching */}
        {search && filtered.length > 0 && (
          <p className="text-xs text-muted-foreground font-body px-1">
            {filtered.length} result{filtered.length !== 1 ? "s" : ""} for "
            {search}"
          </p>
        )}

        {/* Empty state */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-14 px-6"
            data-ocid="healthcare.empty_state"
          >
            <div className="w-14 h-14 rounded-2xl bg-muted mx-auto flex items-center justify-center mb-4">
              <Search size={24} className="text-muted-foreground" />
            </div>
            <p className="font-display font-semibold text-foreground">
              No results found
            </p>
            <p className="text-sm font-body text-muted-foreground mt-1.5 leading-relaxed">
              No hospitals, doctors or specialties match{" "}
              <span className="font-semibold">"{search}"</span>.
              <br />
              Try a different keyword.
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              data-ocid="healthcare.clear_search_button"
              className="mt-4 text-xs text-primary font-display font-semibold underline underline-offset-2"
            >
              Clear search
            </button>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {filtered.map((hospital, i) => (
              <HospitalCard key={hospital.id} hospital={hospital} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
