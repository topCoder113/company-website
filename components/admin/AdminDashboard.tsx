"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type CSSProperties,
  type FormEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from "react";
import { supabase, supabaseUrl } from "@/lib/supabase";

type PdfDocument = {
  setFontSize: (size: number) => void;
  text: (text: string, x: number, y: number) => void;
  save: (filename: string) => void;
};
type SpreadsheetWorksheet = Record<string, unknown>;
type SpreadsheetWorkbook = {
  SheetNames: string[];
  Sheets: Record<string, SpreadsheetWorksheet>;
};

declare global {
  interface Window {
    jspdf?: { jsPDF: new () => PdfDocument };
    XLSX?: {
      utils: {
        book_new: () => SpreadsheetWorkbook;
        json_to_sheet: (rows: Record<string, string | number | null>[]) => SpreadsheetWorksheet;
        book_append_sheet: (
          workbook: SpreadsheetWorkbook,
          worksheet: SpreadsheetWorksheet,
          name: string,
        ) => void;
      };
      writeFile: (workbook: SpreadsheetWorkbook, filename: string) => void;
    };
  }
}

type Section =
  | "dashboard"
  | "products"
  | "case-studies"
  | "team"
  | "industries"
  | "inquiries"
  | "reports"
  | "content"
  | "settings";
type Role = "developer" | "super_admin" | "staff";
type Profile = { id: string; full_name: string; email: string; role: Role };
type Product = {
  id: number;
  name: string;
  category: string;
  description: string | null;
  photo_url: string | null;
  status: string;
  created_at: string;
};
type Inquiry = {
  id: number;
  name: string;
  email: string;
  facility: string | null;
  category: string | null;
  message: string | null;
  status: string;
  created_at: string;
};
type TeamMember = {
  id: number;
  name: string;
  title: string;
  display_order: number;
  photo_url: string | null;
};
type CaseStudy = {
  id: number;
  title: string;
  facility: string;
  summary: string | null;
  published: boolean;
  photo_url: string | null;
  created_at: string;
};
type Industry = {
  id: number;
  title: string;
  description: string | null;
  display_order: number;
  published: boolean;
  photo_url: string | null;
};
type HeroContent = {
  eyebrow: string;
  heading: string;
  subtext: string;
  accent_words: number;
};
type CompanySettings = {
  company_name: string;
  support_phone: string;
  support_email: string;
  facebook_url: string;
  twitter_url: string;
  linkedin_url: string;
  whatsapp_number: string;
};
type SiteContent = Record<string, unknown> & {
  hero?: HeroContent;
  about_mission?: { heading: string; body: string };
  about_story?: { heading: string; paragraph1: string; paragraph2: string };
  footer?: { blurb: string; address: string; phone: string };
  site_images?: Record<string, string | null>;
};
type EditableRecord = TeamMember | CaseStudy | Industry;
type RecordDraft = {
  name?: string;
  title?: string;
  facility?: string;
  summary?: string;
  description?: string;
  display_order?: number | string;
  published?: boolean;
  photo_url?: string | null;
};

const categories = [
  ["diagnostic", "Diagnostic"],
  ["laboratory", "Laboratory"],
  ["hospital_furniture", "Hospital Furniture"],
  ["surgical_sterilization", "Surgical & Sterilization Equipment"],
  ["biomedical_accessories", "Biomedical Accessories"],
  ["imaging", "Imaging Equipment"],
  ["dental", "Dental"],
  ["orthopaedic_rehabilitation", "Orthopaedic & Rehabilitation"],
  ["consumables", "Consumables"],
  ["miscellaneous", "Miscellaneous"],
] as const;
const categoryLabels = Object.fromEntries(categories) as Record<string, string>;
categoryLabels.surgical = "Surgical & ICU";
const roleLabels: Record<Role, string> = {
  developer: "Developer",
  super_admin: "Super Admin",
  staff: "Staff",
};
const sections: { id: Section; title: string; group: string }[] = [
  { id: "dashboard", title: "Dashboard", group: "Overview" },
  { id: "products", title: "Products", group: "Content" },
  { id: "case-studies", title: "Case Studies", group: "Content" },
  { id: "team", title: "Team", group: "Content" },
  { id: "industries", title: "Industries", group: "Content" },
  { id: "inquiries", title: "Inquiries", group: "Content" },
  { id: "reports", title: "Reports & Analytics", group: "Content" },
  { id: "content", title: "Site Content", group: "Content" },
  { id: "settings", title: "Settings", group: "System" },
];
const emptyCompany: CompanySettings = {
  company_name: "Nebro Company",
  support_phone: "+255 746 448 226",
  support_email: "info@nebro.co.tz",
  facebook_url: "",
  twitter_url: "",
  linkedin_url: "",
  whatsapp_number: "+255 746 448 226",
};
const heroPages = [
  ["hero", "Homepage"],
  ["about_hero", "About"],
  ["industries_hero", "Industries"],
  ["products_hero", "Products"],
  ["case_studies_hero", "Case Studies"],
  ["resources_hero", "Resources"],
  ["contact_hero", "Contact"],
] as const;
const siteImageSlots = [
  ["hero_photo_1", "Hero photo 1"],
  ["hero_photo_2", "Hero photo 2"],
  ["hero_photo_3", "Hero photo 3"],
  ["about_mission_photo", "About — Mission photo"],
  ["commitment_photo", "Home — Commitment photo"],
  ["spec_diagnostic_1", "Stethoscope photo"],
  ["spec_diagnostic_2", "Oximeter photo"],
  ["spec_diagnostic_3", "BP Monitor photo"],
  ["spec_diagnostic_4", "Thermometer photo"],
  ["spec_laboratory_1", "Laboratory photo 1"],
  ["spec_laboratory_2", "Laboratory photo 2"],
  ["spec_laboratory_3", "Laboratory photo 3"],
  ["spec_laboratory_4", "Laboratory photo 4"],
  ["spec_surgical_1", "Surgical photo 1"],
  ["spec_surgical_2", "Surgical photo 2"],
  ["spec_surgical_3", "Surgical photo 3"],
  ["spec_surgical_4", "Surgical photo 4"],
  ["trusted_tools", "Diagnostic Tools photo"],
  ["trusted_analyzers", "Laboratory Analyzers photo"],
  ["trusted_icu", "ICU Systems photo"],
] as const;

function messageOf(error: unknown) {
  return error instanceof Error ? error.message : String(error);
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();
}

function normalizeCategory(category: string) {
  return category === "surgical" ? "surgical_sterilization" : category;
}

function Input({
  label,
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block">
      <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>
        {label}
      </span>
      <input
        {...props}
        className={`mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2 ${className}`}
        style={{ "--tw-ring-color": "var(--lime)", ...props.style } as CSSProperties}
      />
    </label>
  );
}

function Textarea({
  label,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block">
      <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>
        {label}
      </span>
      <textarea
        {...props}
        className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white focus:outline-none focus:ring-2"
        style={{ "--tw-ring-color": "var(--lime)", ...props.style } as CSSProperties}
      />
    </label>
  );
}

function Modal({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return (
    <div
      className="modal-overlay is-open"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section className="modal-panel" role="dialog" aria-modal="true" aria-label={title}>
        <div className="p-6 border-b hairline flex items-center justify-between">
          <h2 className="font-display font-semibold text-lg" style={{ color: "var(--navy)" }}>
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close" className="w-8 h-8 rounded-full hover:bg-black/5">
            ✕
          </button>
        </div>
        {children}
      </section>
    </div>
  );
}

function ImageField({
  value,
  onChange,
  label = "Photo",
  previewOnly = false,
}: {
  value: string | null;
  onChange: (file: File | null) => void;
  label?: string;
  previewOnly?: boolean;
}) {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => {
    if (!file) {
      setPreview(value);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file, value]);

  return (
    <div>
      <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>
        {label}
      </span>
      <label className="upload-dropzone mt-2 flex min-h-32 flex-col items-center justify-center gap-2 relative overflow-hidden">
        {preview && (
          <Image
            src={preview}
            alt=""
            fill
            sizes="100vw"
            unoptimized
            className="rounded-xl object-cover"
          />
        )}
        {!preview && (
          <>
            <span aria-hidden="true" className="text-2xl" style={{ color: "var(--grey)" }}>⇧</span>
            <span className="text-xs" style={{ color: "var(--grey)" }}>
              {previewOnly ? "Click to upload or replace" : "Click to upload a photo"}
            </span>
          </>
        )}
        {preview && (
          <span className="absolute bottom-2 left-2 rounded bg-white/90 px-2 py-1 text-xs">
            {file?.name ?? "Uploaded — click to replace"}
          </span>
        )}
        <input
          type="file"
          accept="image/*"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          onChange={(event) => {
            const selected = event.target.files?.[0] ?? null;
            setFile(selected);
            onChange(selected);
          }}
        />
      </label>
      {value && !previewOnly && (
        <button
          type="button"
          className="mt-2 font-mono text-xs underline"
          style={{ color: "#B91C1C" }}
          onClick={() => {
            setFile(null);
            setPreview(null);
            onChange(null);
          }}
        >
          Remove photo
        </button>
      )}
    </div>
  );
}

function EmptyRow({ columns, children }: { columns: number; children: string }) {
  return (
    <tr>
      <td colSpan={columns} className="text-center text-sm py-8" style={{ color: "var(--grey)" }}>
        {children}
      </td>
    </tr>
  );
}

export default function AdminDashboard() {
  const router = useRouter();
  const [section, setSection] = useState<Section>("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userId, setUserId] = useState("");
  const [profile, setProfile] = useState<Profile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>([]);
  const [industries, setIndustries] = useState<Industry[]>([]);
  const [productFilter, setProductFilter] = useState("all");
  const [modal, setModal] = useState<"product" | "team" | "case-study" | "industry" | "invite" | "reply" | null>(null);
  const [editing, setEditing] = useState<EditableRecord | null>(null);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [heroKey, setHeroKey] = useState("hero");
  const [siteContent, setSiteContent] = useState<SiteContent>({});
  const [heroForm, setHeroForm] = useState<HeroContent>({
    eyebrow: "",
    heading: "",
    subtext: "",
    accent_words: 3,
  });
  const [mission, setMission] = useState({ heading: "", body: "" });
  const [story, setStory] = useState({ heading: "", paragraph1: "", paragraph2: "" });
  const [footer, setFooter] = useState({ blurb: "", address: "", phone: "" });
  const [contentStatus, setContentStatus] = useState("");
  const [imageStatus, setImageStatus] = useState("");
  const [company, setCompany] = useState<CompanySettings>(emptyCompany);
  const [notification, setNotification] = useState({
    email_enabled: true,
    new_inquiry_frequency: "immediately",
    stale_reminder_days: 1,
  });
  const [notificationStatus, setNotificationStatus] = useState("");
  const [reportRange, setReportRange] = useState(30);
  const [reportFrom, setReportFrom] = useState("");
  const [reportTo, setReportTo] = useState("");
  const [customRange, setCustomRange] = useState<{ from: string; to: string } | null>(null);
  const [reportDate, setReportDate] = useState<Date | null>(null);
  const [productDraft, setProductDraft] = useState({ name: "", category: "diagnostic", description: "" });
  const [productImage, setProductImage] = useState<File | null>(null);
  const [recordDraft, setRecordDraft] = useState<RecordDraft>({});
  const [recordImage, setRecordImage] = useState<File | null>(null);
  const [inviteDraft, setInviteDraft] = useState({ full_name: "", email: "", role: "staff" as Role });
  const [replyText, setReplyText] = useState("");
  const canManageRoles = profile ? ["developer", "super_admin"].includes(profile.role) : false;

  const announce = useCallback((text: string) => {
    setNotice(text);
    window.setTimeout(() => setNotice(""), 4000);
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const results = await Promise.all([
        supabase.from("products").select("*").order("created_at", { ascending: false }),
        supabase.from("inquiries").select("*").order("created_at", { ascending: false }),
        supabase.from("profiles").select("*").order("created_at", { ascending: true }),
        supabase.from("team_members").select("*").order("display_order", { ascending: true }),
        supabase.from("case_studies").select("*").order("created_at", { ascending: false }),
        supabase.from("industries").select("*").order("display_order", { ascending: true }),
      ]);
      const failedLoad = results.find((result) => result.error);
      if (failedLoad?.error) setError(`Some dashboard data could not be loaded: ${failedLoad.error.message}`);
      setProducts((results[0].data ?? []) as Product[]);
      setInquiries((results[1].data ?? []) as Inquiry[]);
      setProfiles((results[2].data ?? []) as Profile[]);
      setTeam((results[3].data ?? []) as TeamMember[]);
      setCaseStudies((results[4].data ?? []) as CaseStudy[]);
      setIndustries((results[5].data ?? []) as Industry[]);
    } catch (loadError) {
      setError(`Could not load dashboard data: ${messageOf(loadError)}`);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void supabase.auth
      .getSession()
      .then(async ({ data: { session } }) => {
        if (!active) return;
        if (!session) {
          router.replace("/login");
          setAuthReady(true);
          return;
        }
        setUserId(session.user.id);
        const { data, error: profileError } = await supabase
          .from("profiles")
          .select("*")
          .eq("id", session.user.id)
          .single();
        if (!active) return;
        if (profileError || !data) {
          setError(profileError?.message || "Your account profile could not be loaded.");
        } else {
          setProfile(data as Profile);
          await loadData();
        }
        setAuthReady(true);
      })
      .catch((authError: unknown) => {
        if (!active) return;
        setError(`Could not verify your session: ${messageOf(authError)}`);
        setAuthReady(true);
      });
    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session && active) router.replace("/login");
    });
    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, [loadData, router]);

  useEffect(() => {
    if (!profile) return;
    let active = true;
    async function loadContent() {
      const [
        { data: rows, error: contentError },
        { data: companyRow, error: companyError },
        { data: prefs, error: preferencesError },
      ] = await Promise.all([
        supabase.from("site_content").select("key, value"),
        supabase.from("company_settings").select("*").eq("id", 1).maybeSingle(),
        supabase.from("notification_preferences").select("*").eq("user_id", userId).maybeSingle(),
      ]);
      if (!active) return;
      const failures: string[] = [];
      if (contentError) failures.push(contentError.message);
      if (companyError) failures.push(companyError.message);
      if (preferencesError) failures.push(preferencesError.message);
      if (failures.length) setError(`Some dashboard settings could not be loaded: ${failures.join("; ")}`);
      const content = Object.fromEntries(
        (rows ?? []).map((row: { key: string; value: unknown }) => [row.key, row.value]),
      ) as SiteContent;
      setSiteContent(content);
      setCompany({
        company_name: companyRow?.company_name ?? emptyCompany.company_name,
        support_phone: companyRow?.support_phone ?? emptyCompany.support_phone,
        support_email: companyRow?.support_email ?? emptyCompany.support_email,
        facebook_url: companyRow?.facebook_url ?? "",
        twitter_url: companyRow?.twitter_url ?? "",
        linkedin_url: companyRow?.linkedin_url ?? "",
        whatsapp_number: companyRow?.whatsapp_number ?? emptyCompany.whatsapp_number,
      });
      if (prefs) {
        setNotification({
          email_enabled: prefs.email_enabled,
          new_inquiry_frequency: prefs.new_inquiry_frequency,
          stale_reminder_days: prefs.stale_reminder_days,
        });
      }
      const hero: Partial<HeroContent> = content.hero ?? {};
      setHeroForm({
        eyebrow: hero.eyebrow ?? "",
        heading: hero.heading ?? "",
        subtext: hero.subtext ?? "",
        accent_words: hero.accent_words ?? 3,
      });
      setMission(content.about_mission ?? { heading: "", body: "" });
      setStory(content.about_story ?? { heading: "", paragraph1: "", paragraph2: "" });
      setFooter(content.footer ?? { blurb: "", address: "", phone: "" });
    }
    void loadContent().catch((contentError: unknown) => {
      if (active) setError(`Could not load dashboard settings: ${messageOf(contentError)}`);
    });
    return () => {
      active = false;
    };
  }, [profile, userId]);

  useEffect(() => {
    const content = siteContent[heroKey];
    const value: Partial<HeroContent> =
      content && typeof content === "object" && !Array.isArray(content)
        ? (content as Partial<HeroContent>)
        : {};
    setHeroForm({
      eyebrow: value.eyebrow ?? "",
      heading: value.heading ?? "",
      subtext: value.subtext ?? "",
      accent_words: value.accent_words ?? 3,
    });
  }, [heroKey, siteContent]);

  useEffect(() => {
    setReportDate(new Date());
  }, []);

  const title = sections.find((item) => item.id === section)?.title ?? "Dashboard";
  const categoryCounts = useMemo(
    () =>
      products.reduce<Record<string, number>>((counts, product) => {
        const category = normalizeCategory(product.category);
        counts[category] = (counts[category] ?? 0) + 1;
        return counts;
      }, {}),
    [products],
  );
  const filteredProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          (productFilter === "all" || normalizeCategory(product.category) === productFilter) &&
          `${product.name} ${product.category} ${product.description ?? ""}`
            .toLowerCase()
            .includes(search.toLowerCase()),
      ),
    [products, productFilter, search],
  );
  const filteredInquiries = useMemo(
    () =>
      inquiries.filter((inquiry) =>
        `${inquiry.name} ${inquiry.email} ${inquiry.facility ?? ""} ${inquiry.category ?? ""}`
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
    [inquiries, search],
  );
  const days = reportRange;
  const chartData = useMemo(() => {
    if (!reportDate) return { labels: [], counts: [] };
    const start = customRange
      ? new Date(`${customRange.from}T00:00:00`)
      : new Date(reportDate);
    const end = customRange
      ? new Date(`${customRange.to}T23:59:59.999`)
      : new Date(reportDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) {
      return { labels: [], counts: [] };
    }
    if (!customRange) start.setDate(start.getDate() - days + 1);
    start.setHours(0, 0, 0, 0);
    end.setHours(0, 0, 0, 0);
    const labels: string[] = [];
    const counts: number[] = [];
    const keys: string[] = [];
    for (let cursor = new Date(start); cursor <= end; cursor.setDate(cursor.getDate() + 1)) {
      const d = new Date(cursor);
      labels.push(d.toLocaleDateString(undefined, { month: "short", day: "numeric" }));
      keys.push(`${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`);
      counts.push(0);
    }
    inquiries.forEach((inquiry) => {
      const date = new Date(inquiry.created_at);
      const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      const index = keys.indexOf(key);
      if (index >= 0) counts[index] += 1;
    });
    return { labels, counts };
  }, [customRange, days, inquiries, reportDate]);
  const inquiriesByCategory = useMemo(() => {
    if (!reportDate) return {};
    const counts: Record<string, number> = {};
    const start = customRange
      ? new Date(`${customRange.from}T00:00:00`)
      : new Date(reportDate);
    const end = customRange
      ? new Date(`${customRange.to}T23:59:59.999`)
      : new Date(reportDate);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) {
      return counts;
    }
    if (!customRange) start.setDate(start.getDate() - days + 1);
    inquiries.forEach((inquiry) => {
      const date = new Date(inquiry.created_at);
      if (date >= start && date <= end) {
        const key = categoryLabels[inquiry.category ?? ""] ?? inquiry.category ?? "Uncategorized";
        counts[key] = (counts[key] ?? 0) + 1;
      }
    });
    return counts;
  }, [customRange, days, inquiries, reportDate]);

  async function uploadImage(bucket: string, file: File, prefix: string, upsert = false) {
    const extension = file.name.split(".").pop() || "jpg";
    const path = `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2)}.${extension}`;
    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, file, { upsert });
    if (uploadError) throw uploadError;
    return supabase.storage.from(bucket).getPublicUrl(path).data.publicUrl;
  }

  function openRecord(kind: "team" | "case-study" | "industry", record?: EditableRecord) {
    setEditing(record ?? null);
    setRecordImage(null);
    setRecordDraft(
      record
        ? { ...record }
        : kind === "team"
          ? { name: "", title: "", display_order: 0, photo_url: null }
          : kind === "case-study"
            ? { title: "", facility: "", summary: "", published: false, photo_url: null }
            : { title: "", description: "", display_order: 0, published: true, photo_url: null },
    );
    setModal(kind);
  }

  async function saveProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      let photo_url: string | null = null;
      if (productImage) photo_url = await uploadImage("product-photos", productImage, "product");
      const { data, error: saveError } = await supabase
        .from("products")
        .insert({
          ...productDraft,
          name: productDraft.name.trim(),
          description: productDraft.description.trim(),
          photo_url,
          status: "draft",
          created_by: userId,
        })
        .select()
        .single();
      if (saveError) throw saveError;
      setProducts((current) => [data as Product, ...current]);
      setModal(null);
      setProductDraft({ name: "", category: "diagnostic", description: "" });
      setProductImage(null);
      announce("Product added.");
    } catch (saveError) {
      announce(`Could not add product: ${messageOf(saveError)}`);
    }
  }

  async function saveRecord(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (modal !== "team" && modal !== "case-study" && modal !== "industry") return;
    const table = modal === "team" ? "team_members" : modal === "case-study" ? "case_studies" : "industries";
    const bucket = "site-images";
    let photo_url = recordDraft.photo_url ?? null;
    try {
      if (recordImage) photo_url = await uploadImage(bucket, recordImage, modal);
      const payload =
        modal === "team"
          ? {
              name: (recordDraft.name ?? "").trim(),
              title: (recordDraft.title ?? "").trim(),
              display_order: Number(recordDraft.display_order) || 0,
              photo_url,
            }
          : modal === "case-study"
            ? {
                title: (recordDraft.title ?? "").trim(),
                facility: (recordDraft.facility ?? "").trim(),
                summary: recordDraft.summary?.trim() ?? "",
                published: Boolean(recordDraft.published),
                photo_url,
              }
            : {
                title: (recordDraft.title ?? "").trim(),
                description: recordDraft.description?.trim() ?? "",
                display_order: Number(recordDraft.display_order) || 0,
                published: Boolean(recordDraft.published),
                photo_url,
              };
      const query = editing
        ? await supabase.from(table).update(payload).eq("id", editing.id).select().single()
        : await supabase.from(table).insert({ ...payload, created_by: userId }).select().single();
      if (query.error) throw query.error;
      if (modal === "team") {
        const data = query.data as TeamMember;
        setTeam((current) =>
          (editing ? current.map((item) => (item.id === editing.id ? data : item)) : [...current, data]).sort(
            (a, b) => a.display_order - b.display_order,
          ),
        );
      } else if (modal === "case-study") {
        const data = query.data as CaseStudy;
        setCaseStudies((current) =>
          editing ? current.map((item) => (item.id === editing.id ? data : item)) : [data, ...current],
        );
      } else {
        const data = query.data as Industry;
        setIndustries((current) =>
          (editing ? current.map((item) => (item.id === editing.id ? data : item)) : [...current, data]).sort(
            (a, b) => a.display_order - b.display_order,
          ),
        );
      }
      setModal(null);
      announce(editing ? "Changes saved." : "Item added.");
    } catch (saveError) {
      announce(`Could not save: ${messageOf(saveError)}`);
    }
  }

  async function deleteRecord(table: string, id: number, kind: string) {
    if (!window.confirm(`Delete this ${kind}?`)) return;
    const { error: deleteError } = await supabase.from(table).delete().eq("id", id);
    if (deleteError) {
      announce(`Could not delete: ${deleteError.message}`);
      return;
    }
    if (table === "products") setProducts((current) => current.filter((item) => item.id !== id));
    if (table === "team_members") setTeam((current) => current.filter((item) => item.id !== id));
    if (table === "case_studies") setCaseStudies((current) => current.filter((item) => item.id !== id));
    if (table === "industries") setIndustries((current) => current.filter((item) => item.id !== id));
    announce(`${kind[0].toUpperCase()}${kind.slice(1)} deleted.`);
  }

  async function toggleProduct(product: Product) {
    const status = product.status === "published" ? "draft" : "published";
    const { error: updateError } = await supabase.from("products").update({ status }).eq("id", product.id);
    if (updateError) return announce(`Could not update product: ${updateError.message}`);
    setProducts((current) => current.map((item) => (item.id === product.id ? { ...item, status } : item)));
  }

  async function toggleInquiry(inquiry: Inquiry) {
    const status = inquiry.status === "new" ? "responded" : "new";
    const { error: updateError } = await supabase
      .from("inquiries")
      .update({ status, responded_at: status === "responded" ? new Date().toISOString() : null })
      .eq("id", inquiry.id);
    if (updateError) return announce(`Could not update inquiry: ${updateError.message}`);
    setInquiries((current) => current.map((item) => (item.id === inquiry.id ? { ...item, status } : item)));
  }

  async function togglePublished(kind: "case-study" | "industry", item: CaseStudy | Industry) {
    const table = kind === "case-study" ? "case_studies" : "industries";
    const { error: updateError } = await supabase
      .from(table)
      .update({ published: !item.published })
      .eq("id", item.id);
    if (updateError) return announce(`Could not update: ${updateError.message}`);
    if (kind === "case-study") {
      setCaseStudies((current) =>
        current.map((record) => (record.id === item.id ? { ...record, published: !item.published } : record)),
      );
    } else {
      setIndustries((current) =>
        current.map((record) => (record.id === item.id ? { ...record, published: !item.published } : record)),
      );
    }
  }

  async function submitContent(key: string, value: unknown, status = true) {
    const { error: saveError } = await supabase
      .from("site_content")
      .upsert({ key, value, updated_by: userId });
    if (saveError) {
      if (status) setContentStatus(`Could not save: ${saveError.message}`);
      else announce(`Could not save: ${saveError.message}`);
      return false;
    }
    setSiteContent((current) => ({ ...current, [key]: value }));
    if (status) {
      setContentStatus("Published ✓ — live now");
      window.setTimeout(() => setContentStatus(""), 3000);
    } else announce("Published ✓ — live now");
    return true;
  }

  async function uploadSiteImage(key: string, file: File) {
    setImageStatus("Uploading...");
    try {
      const url = await uploadImage("site-images", file, key, true);
      const images = { ...(siteContent.site_images ?? {}), [key]: url };
      const saved = await submitContent("site_images", images, false);
      setImageStatus(saved ? "Published ✓ — live on the site now" : "Image uploaded but could not publish.");
    } catch (uploadError) {
      setImageStatus(`Upload failed: ${messageOf(uploadError)}`);
    }
  }

  async function saveCompany(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { error: saveError } = await supabase.from("company_settings").update(company).eq("id", 1);
    announce(saveError ? `Could not save settings: ${saveError.message}` : "Company details saved.");
  }

  async function saveNotification(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { error: saveError } = await supabase
      .from("notification_preferences")
      .upsert({ user_id: userId, ...notification });
    setNotificationStatus(saveError ? `Could not save: ${saveError.message}` : "Saved ✓");
    window.setTimeout(() => setNotificationStatus(""), 3000);
  }

  async function updateRole(person: Profile, role: Role) {
    const { error: updateError } = await supabase.from("profiles").update({ role }).eq("id", person.id);
    if (updateError) return announce(`Could not update role: ${updateError.message}`);
    setProfiles((current) => current.map((item) => (item.id === person.id ? { ...item, role } : item)));
  }

  async function removeProfile(person: Profile) {
    if (!window.confirm(`Remove ${person.full_name}'s profile? This does not delete their sign-in account.`)) return;
    const { error: deleteError } = await supabase.from("profiles").delete().eq("id", person.id);
    if (deleteError) return announce(`Could not remove profile: ${deleteError.message}`);
    setProfiles((current) => current.filter((item) => item.id !== person.id));
  }

  async function inviteUser(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return router.replace("/login");
    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/invite-user`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({
          email: inviteDraft.email.trim(),
          full_name: inviteDraft.full_name.trim(),
          role: inviteDraft.role,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Invite could not be sent.");
      const { data, error: profilesError } = await supabase
        .from("profiles")
        .select("*")
        .order("created_at", { ascending: true });
      if (profilesError) throw profilesError;
      setProfiles((data ?? []) as Profile[]);
      setModal(null);
      setInviteDraft({ full_name: "", email: "", role: "staff" });
      announce("Invitation sent.");
    } catch (inviteError) {
      announce(`Could not invite user: ${messageOf(inviteError)}`);
    }
  }

  async function sendReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedInquiry) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return router.replace("/login");
    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/send-reply`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ inquiryId: selectedInquiry.id, message: replyText.trim() }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Reply could not be sent.");
      setInquiries((current) =>
        current.map((item) => (item.id === selectedInquiry.id ? { ...item, status: "responded" } : item)),
      );
      setModal(null);
      setReplyText("");
      announce("Reply sent.");
    } catch (replyError) {
      announce(`Could not send reply: ${messageOf(replyError)}`);
    }
  }

  function exportExcel() {
    const xlsx = window.XLSX;
    if (!xlsx) {
      announce("Excel export is unavailable because the spreadsheet library did not load.");
      return;
    }

    const workbook = xlsx.utils.book_new();
    const productSheet = xlsx.utils.json_to_sheet(
      products.map((product) => ({
        Name: product.name,
        Category:
          categoryLabels[normalizeCategory(product.category)] ??
          product.category ??
          "Uncategorized",
        Status: product.status,
      })),
    );
    xlsx.utils.book_append_sheet(workbook, productSheet, "Products");

    const inquirySheet = xlsx.utils.json_to_sheet(
      inquiries.map((inquiry) => ({
        Name: inquiry.name,
        Email: inquiry.email,
        Facility: inquiry.facility,
        Category: categoryLabels[inquiry.category ?? ""] ?? inquiry.category ?? "Uncategorized",
        Message: inquiry.message,
        Status: inquiry.status,
        Date: inquiry.created_at,
      })),
    );
    xlsx.utils.book_append_sheet(workbook, inquirySheet, "Inquiries");

    if (Object.keys(categoryCounts).length) {
      const summarySheet = xlsx.utils.json_to_sheet(
        Object.entries(categoryCounts)
          .sort(([first], [second]) => first.localeCompare(second))
          .map(([category, count]) => ({
            Category: categoryLabels[category] ?? category,
            "Product Count": count,
          })),
      );
      xlsx.utils.book_append_sheet(workbook, summarySheet, "Category Summary");
    }
    xlsx.writeFile(workbook, "nebro-report.xlsx");
  }

  function exportPdf() {
    const PdfConstructor = window.jspdf?.jsPDF;
    if (!PdfConstructor) {
      announce("PDF export is unavailable because the PDF library did not load.");
      return;
    }

    const document = new PdfConstructor();
    document.setFontSize(16);
    document.text("Nebro Company — Reports Summary", 14, 18);
    document.setFontSize(10);
    document.text(`Generated: ${new Date().toLocaleString()}`, 14, 25);
    document.setFontSize(12);
    document.text("Products by Category", 14, 38);

    let y = 45;
    for (const [category, label] of categories) {
      document.setFontSize(10);
      document.text(`${label}: ${categoryCounts[category] ?? 0}`, 14, y);
      y += 6;
    }
    y += 6;
    document.setFontSize(12);
    document.text("Recent Inquiries", 14, y);
    y += 7;
    inquiries.slice(0, 25).forEach((inquiry) => {
      document.setFontSize(9);
      const category = categoryLabels[inquiry.category ?? ""] ?? inquiry.category ?? "N/A";
      document.text(
        `${inquiry.name} — ${inquiry.facility || "N/A"} — ${category} — ${inquiry.status}`,
        14,
        y,
      );
      y += 6;
    });
    document.save("nebro-report.pdf");
  }

  async function signOut() {
    await supabase.auth.signOut();
    router.replace("/login");
  }

  if (!authReady) {
    return <div className="min-h-screen flex items-center justify-center">Checking your session…</div>;
  }
  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6">
        <div className="admin-card p-8 max-w-lg">
          <h1 className="font-display text-xl font-semibold" style={{ color: "var(--navy)" }}>
            Admin access unavailable
          </h1>
          <p className="mt-3 text-sm" style={{ color: "var(--grey)" }}>
            {error || "Your profile could not be loaded."}
          </p>
          <button className="mt-5 font-mono text-xs underline" onClick={() => void signOut()}>
            Sign out
          </button>
        </div>
      </div>
    );
  }

  function navigate(to: Section) {
    setSection(to);
    setMobileOpen(false);
  }

  return (
    <div className="admin-shell flex">
      <aside className="admin-sidebar w-64 shrink-0 hidden lg:flex flex-col fixed inset-y-0 left-0 z-40">
        <div className="h-20 flex items-center gap-2 px-6 border-b border-white/10">
          <Image src="/logo.png" alt="Nebro Company" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
          <span className="font-display font-semibold text-lg text-white">Nebro Company</span>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full ml-auto" style={{ background: "var(--lime)", color: "var(--navy)" }}>
            Admin
          </span>
        </div>
        <AdminNav
          section={section}
          onNavigate={navigate}
          unreadCount={inquiries.filter((inquiry) => inquiry.status === "new").length}
        />
        <div className="p-4 border-t border-white/10">
          <Link href="/" className="admin-nav-link">↗ <span>View live site</span></Link>
        </div>
      </aside>

      <div className="flex-1 lg:ml-64 min-w-0">
        <header className="sticky top-0 z-30 bg-white border-b hairline">
          <div className="h-20 px-5 sm:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button
                className="lg:hidden w-10 h-10 rounded-full border hairline"
                aria-label="Toggle menu"
                onClick={() => setMobileOpen(true)}
              >
                ☰
              </button>
              <div>
                <h1 className="font-display font-semibold text-xl md:text-2xl tracking-tight" style={{ color: "var(--navy)" }}>
                  {title}
                </h1>
                <p className="text-xs mt-0.5 hidden sm:block" style={{ color: "var(--grey)" }}>
                  Welcome back — here&apos;s what&apos;s happening today.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                type="search"
                placeholder="Search…"
                aria-label="Search dashboard"
                className="hidden md:block px-4 py-2.5 rounded-full border hairline bg-transparent text-sm"
              />
              <span
                title={`${profile.full_name} (${roleLabels[profile.role] ?? profile.role})`}
                className="w-10 h-10 rounded-full flex items-center justify-center font-mono text-xs font-semibold"
                style={{ background: "var(--navy)", color: "var(--lime)" }}
              >
                {initials(profile.full_name)}
              </span>
              <button onClick={() => void signOut()} className="font-mono text-xs underline" style={{ color: "var(--navy)" }}>
                Sign out
              </button>
            </div>
          </div>
        </header>

        {mobileOpen && (
          <div className="lg:hidden fixed inset-0 z-50">
            <button className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />
            <aside className="absolute inset-y-0 left-0 w-72 admin-sidebar flex flex-col">
              <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
                <span className="font-display font-semibold text-lg text-white">Nebro Company</span>
                <button onClick={() => setMobileOpen(false)} className="text-white" aria-label="Close navigation">✕</button>
              </div>
              <AdminNav
                section={section}
                onNavigate={navigate}
                unreadCount={inquiries.filter((inquiry) => inquiry.status === "new").length}
              />
              <div className="p-4 border-t border-white/10"><Link href="/" className="admin-nav-link">View live site</Link></div>
            </aside>
          </div>
        )}

        <main className="p-5 sm:p-8 max-w-7xl">
          {error && <p role="alert" className="admin-card p-4 mb-5 text-sm text-red-700">{error}</p>}
          {notice && <p role="status" className="fixed right-5 top-24 z-50 rounded-xl px-4 py-3 shadow-lg bg-white border hairline text-sm">{notice}</p>}
          {loading ? (
            <p className="py-12 text-sm" style={{ color: "var(--grey)" }}>Loading dashboard data…</p>
          ) : (
            <>
              {section === "dashboard" && (
                <DashboardPanel
                  products={products}
                  inquiries={inquiries}
                  caseStudies={caseStudies}
                  counts={categoryCounts}
                  onViewInquiries={() => navigate("inquiries")}
                />
              )}
              {section === "products" && (
                <ProductsPanel
                  products={filteredProducts}
                  filter={productFilter}
                  setFilter={setProductFilter}
                  onAdd={() => {
                    setProductDraft({ name: "", category: "diagnostic", description: "" });
                    setProductImage(null);
                    setModal("product");
                  }}
                  onToggle={toggleProduct}
                  onDelete={(product) => void deleteRecord("products", product.id, "product")}
                  canDelete={canManageRoles}
                />
              )}
              {section === "case-studies" && (
                <CaseStudiesPanel
                  records={caseStudies}
                  onAdd={() => openRecord("case-study")}
                  onEdit={(record) => openRecord("case-study", record)}
                  onDelete={(record) => void deleteRecord("case_studies", record.id, "case study")}
                  onToggle={(record) => void togglePublished("case-study", record)}
                />
              )}
              {section === "team" && (
                <TeamPanel
                  records={team}
                  onAdd={() => openRecord("team")}
                  onEdit={(record) => openRecord("team", record)}
                  onDelete={(record) => void deleteRecord("team_members", record.id, "team member")}
                />
              )}
              {section === "industries" && (
                <IndustriesPanel
                  records={industries}
                  onAdd={() => openRecord("industry")}
                  onEdit={(record) => openRecord("industry", record)}
                  onDelete={(record) => void deleteRecord("industries", record.id, "industry")}
                  onToggle={(record) => void togglePublished("industry", record)}
                />
              )}
              {section === "inquiries" && (
                <InquiriesPanel
                  records={filteredInquiries}
                  onToggle={(record) => void toggleInquiry(record)}
                  onReply={(record) => {
                    setSelectedInquiry(record);
                    setReplyText("");
                    setModal("reply");
                  }}
                />
              )}
              {section === "reports" && (
                <ReportsPanel
                  products={products}
                  inquiries={inquiries}
                  categoryCounts={categoryCounts}
                  range={reportRange}
                  setRange={(value) => {
                    setReportRange(value);
                    setCustomRange(null);
                  }}
                  from={reportFrom}
                  to={reportTo}
                  setFrom={setReportFrom}
                  setTo={setReportTo}
                  applyCustom={() => {
                    if (!reportFrom || !reportTo) return;
                    const start = new Date(`${reportFrom}T00:00:00`);
                    const end = new Date(`${reportTo}T00:00:00`);
                    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || start > end) {
                      announce("Choose a valid report date range.");
                      return;
                    }
                    setCustomRange({ from: reportFrom, to: reportTo });
                  }}
                  customRange={customRange !== null}
                  chartData={chartData}
                  inquiriesByCategory={inquiriesByCategory}
                  onPdf={exportPdf}
                  onExcel={exportExcel}
                />
              )}
              {section === "content" && (
                <ContentPanel
                  heroKey={heroKey}
                  setHeroKey={setHeroKey}
                  hero={heroForm}
                  setHero={setHeroForm}
                  mission={mission}
                  setMission={setMission}
                  story={story}
                  setStory={setStory}
                  footer={footer}
                  setFooter={setFooter}
                  siteImages={siteContent.site_images ?? {}}
                  onSaveHero={(event) => {
                    event.preventDefault();
                    void submitContent(heroKey, heroForm);
                  }}
                  onSaveMission={(event) => {
                    event.preventDefault();
                    void submitContent("about_mission", mission, false);
                  }}
                  onSaveStory={(event) => {
                    event.preventDefault();
                    void submitContent("about_story", story, false);
                  }}
                  onSaveFooter={(event) => {
                    event.preventDefault();
                    void submitContent("footer", footer, false);
                  }}
                  onUploadImage={(key, file) => void uploadSiteImage(key, file)}
                  contentStatus={contentStatus}
                  imageStatus={imageStatus}
                />
              )}
              {section === "settings" && (
                <SettingsPanel
                  company={company}
                  setCompany={setCompany}
                  onSaveCompany={saveCompany}
                  notification={notification}
                  setNotification={setNotification}
                  onSaveNotification={saveNotification}
                  notificationStatus={notificationStatus}
                  profiles={profiles}
                  canManageRoles={canManageRoles}
                  currentUserId={userId}
                  onInvite={() => {
                    setInviteDraft({ full_name: "", email: "", role: "staff" });
                    setModal("invite");
                  }}
                  onRoleChange={updateRole}
                  onRemoveProfile={(person) => void removeProfile(person)}
                />
              )}
            </>
          )}
        </main>
      </div>

      {modal === "product" && (
        <Modal title="Add Product" onClose={() => setModal(null)}>
          <form className="p-6 grid gap-4" onSubmit={saveProduct}>
            <ImageField label="Product photo" value={null} onChange={setProductImage} />
            <Input label="Product name" required value={productDraft.name} onChange={(event) => setProductDraft({ ...productDraft, name: event.target.value })} />
            <label className="block">
              <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Category</span>
              <select value={productDraft.category} onChange={(event) => setProductDraft({ ...productDraft, category: event.target.value })} className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white">
                {categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
              </select>
            </label>
            <Textarea label="Short description" rows={3} value={productDraft.description} onChange={(event) => setProductDraft({ ...productDraft, description: event.target.value })} />
            <ModalActions submit="Add Product" onCancel={() => setModal(null)} />
          </form>
        </Modal>
      )}
      {(modal === "team" || modal === "case-study" || modal === "industry") && (
        <Modal title={`${editing ? "Edit" : "Add"} ${modal === "team" ? "Team Member" : modal === "case-study" ? "Case Study" : "Industry"}`} onClose={() => setModal(null)}>
          <form className="p-6 grid gap-4" onSubmit={saveRecord}>
            <ImageField
              value={recordDraft.photo_url ?? null}
              onChange={(file) => {
                setRecordImage(file);
                if (!file) setRecordDraft((draft) => ({ ...draft, photo_url: null }));
              }}
            />
            {modal === "team" ? (
              <>
                <Input label="Full name" required value={recordDraft.name ?? ""} onChange={(event) => setRecordDraft({ ...recordDraft, name: event.target.value })} />
                <Input label="Title" required value={recordDraft.title ?? ""} onChange={(event) => setRecordDraft({ ...recordDraft, title: event.target.value })} />
                <Input label="Display order" type="number" min="0" value={recordDraft.display_order ?? 0} onChange={(event) => setRecordDraft({ ...recordDraft, display_order: event.target.value })} />
              </>
            ) : modal === "case-study" ? (
              <>
                <Input label="Title" required value={recordDraft.title ?? ""} onChange={(event) => setRecordDraft({ ...recordDraft, title: event.target.value })} />
                <Input label="Facility" required value={recordDraft.facility ?? ""} onChange={(event) => setRecordDraft({ ...recordDraft, facility: event.target.value })} />
                <Textarea label="Summary" rows={3} value={recordDraft.summary ?? ""} onChange={(event) => setRecordDraft({ ...recordDraft, summary: event.target.value })} />
                <Checkbox label="Published (visible on the live site)" checked={Boolean(recordDraft.published)} onChange={(checked) => setRecordDraft({ ...recordDraft, published: checked })} />
              </>
            ) : (
              <>
                <Input label="Title" required value={recordDraft.title ?? ""} onChange={(event) => setRecordDraft({ ...recordDraft, title: event.target.value })} />
                <Textarea label="Description" rows={3} value={recordDraft.description ?? ""} onChange={(event) => setRecordDraft({ ...recordDraft, description: event.target.value })} />
                <Input label="Display order" type="number" min="0" value={recordDraft.display_order ?? 0} onChange={(event) => setRecordDraft({ ...recordDraft, display_order: event.target.value })} />
                <Checkbox label="Published (visible on the live site)" checked={Boolean(recordDraft.published)} onChange={(checked) => setRecordDraft({ ...recordDraft, published: checked })} />
              </>
            )}
            <ModalActions submit={editing ? "Save Changes" : `Add ${modal === "team" ? "Team Member" : modal === "case-study" ? "Case Study" : "Industry"}`} onCancel={() => setModal(null)} />
          </form>
        </Modal>
      )}
      {modal === "invite" && (
        <Modal title="Invite User" onClose={() => setModal(null)}>
          <form className="p-6 grid gap-4" onSubmit={inviteUser}>
            <Input label="Full name" required value={inviteDraft.full_name} onChange={(event) => setInviteDraft({ ...inviteDraft, full_name: event.target.value })} />
            <Input label="Email" required type="email" value={inviteDraft.email} onChange={(event) => setInviteDraft({ ...inviteDraft, email: event.target.value })} />
            <label className="block">
              <span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Role</span>
              <select value={inviteDraft.role} onChange={(event) => setInviteDraft({ ...inviteDraft, role: event.target.value as Role })} className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white">
                {(["staff", "super_admin", "developer"] as Role[]).map((role) => <option key={role} value={role}>{roleLabels[role]}</option>)}
              </select>
            </label>
            <ModalActions submit="Send Invite" onCancel={() => setModal(null)} />
            <p className="text-xs" style={{ color: "var(--grey)" }}>Invitations are sent through the Supabase invite-user Edge Function.</p>
          </form>
        </Modal>
      )}
      {modal === "reply" && selectedInquiry && (
        <Modal title="Reply to Inquiry" onClose={() => setModal(null)}>
          <form className="p-6 grid gap-4" onSubmit={sendReply}>
            <p className="text-xs" style={{ color: "var(--grey)" }}>To: {selectedInquiry.name} &lt;{selectedInquiry.email}&gt;</p>
            <div className="rounded-xl p-4 text-sm" style={{ background: "var(--paper)", color: "var(--grey)" }}>
              <span className="font-mono text-[11px] uppercase tracking-widest block mb-1" style={{ color: "var(--lime-deep)" }}>Original message</span>
              {selectedInquiry.message || "(no message provided)"}
            </div>
            <Textarea label="Your reply" required rows={5} value={replyText} onChange={(event) => setReplyText(event.target.value)} />
            <ModalActions submit="Send Reply" onCancel={() => setModal(null)} />
          </form>
        </Modal>
      )}
    </div>
  );
}

function AdminNav({
  section,
  onNavigate,
  unreadCount,
}: {
  section: Section;
  onNavigate: (to: Section) => void;
  unreadCount: number;
}) {
  return (
    <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
      {sections.map((item, index) => (
        <div key={item.id}>
          {(index === 0 || sections[index - 1].group !== item.group) && (
            <p className={`font-mono text-[10px] uppercase tracking-widest text-white/40 px-3 mb-2 ${index ? "mt-5" : "mt-2"}`}>
              {item.group}
            </p>
          )}
          <button
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`admin-nav-link w-full text-left ${section === item.id ? "is-active" : ""}`}
          >
            {item.title}
            {item.id === "inquiries" && unreadCount > 0 && (
              <span className="ml-auto font-mono text-[10px] px-1.5 py-0.5 rounded-full" style={{ background: "var(--lime)", color: "var(--navy)" }}>
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      ))}
    </nav>
  );
}

function ModalActions({ submit, onCancel }: { submit: string; onCancel: () => void }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <button type="submit" className="font-mono text-xs font-medium px-6 py-3 rounded-full text-white" style={{ background: "var(--navy)" }}>{submit}</button>
      <button type="button" onClick={onCancel} className="font-mono text-xs font-medium px-6 py-3 rounded-full border hairline">Cancel</button>
    </div>
  );
}

function Checkbox({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="accent-[var(--navy)]" />
      {label}
    </label>
  );
}

function DashboardPanel({
  products,
  inquiries,
  caseStudies,
  counts,
  onViewInquiries,
}: {
  products: Product[];
  inquiries: Inquiry[];
  caseStudies: CaseStudy[];
  counts: Record<string, number>;
  onViewInquiries: () => void;
}) {
  const categoriesCount = Object.keys(counts).length;
  const fresh = inquiries.filter((inquiry) => inquiry.status === "new").length;
  const sortedCategories = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const max = Math.max(1, ...Object.values(counts));
  return (
    <section>
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <Stat label="Total Products" value={products.length} note={`Across ${categoriesCount} categories`} />
        <Stat label="New Inquiries" value={fresh} note="Awaiting response" />
        <Stat label="Case Studies" value={caseStudies.filter((study) => study.published).length} note="Published" />
        <Stat label="Avg. Response Time" value="38h" note="Under the 48h target" />
      </div>
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5 mt-5">
        <div className="admin-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-lg" style={{ color: "var(--navy)" }}>Recent Inquiries</h2>
            <button onClick={onViewInquiries} className="font-mono text-xs" style={{ color: "var(--lime-deep)" }}>View all →</button>
          </div>
          <div className="overflow-x-auto">
            <table className="admin-table min-w-[520px]">
              <thead><tr><th>Name</th><th>Facility</th><th>Category</th><th>Status</th></tr></thead>
              <tbody>
                {inquiries.slice(0, 4).map((inquiry) => (
                  <tr key={inquiry.id}>
                    <td>{inquiry.name}</td><td>{inquiry.facility || "—"}</td><td>{inquiry.category || "—"}</td>
                    <td><Status value={inquiry.status === "new" ? "New" : "Responded"} active={inquiry.status === "new"} /></td>
                  </tr>
                ))}
                {!inquiries.length && <EmptyRow columns={4}>No inquiries yet.</EmptyRow>}
              </tbody>
            </table>
          </div>
        </div>
        <div className="admin-card p-6">
          <h2 className="font-display font-semibold text-lg mb-5" style={{ color: "var(--navy)" }}>Products by Category</h2>
          <div className="space-y-4">
            {sortedCategories.map(([category, count]) => (
              <div key={category}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span style={{ color: "var(--navy)" }}>{categoryLabels[category] ?? category}</span><span>{count}</span>
                </div>
                <div className="h-2 rounded-full bg-[var(--paper)] overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${(count / max) * 100}%`, background: "var(--lime)" }} />
                </div>
              </div>
            ))}
            {!sortedCategories.length && <p className="text-sm" style={{ color: "var(--grey)" }}>No products available</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value, note }: { label: string; value: ReactNode; note: string }) {
  return (
    <div className="admin-card p-6">
      <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: "var(--grey)" }}>{label}</p>
      <p className="font-display font-semibold text-3xl mt-2" style={{ color: "var(--navy)" }}>{value}</p>
      <p className="text-xs mt-2" style={{ color: "var(--lime-deep)" }}>{note}</p>
    </div>
  );
}

function Status({ value, active }: { value: string; active: boolean }) {
  return (
    <span className="inline-flex items-center">
      <span className="status-dot" style={{ background: active ? "var(--lime-deep)" : "#D1D5DB" }} />
      <span className="ml-2 text-xs" style={{ color: "var(--grey)" }}>{value}</span>
    </span>
  );
}

function ProductsPanel({
  products,
  filter,
  setFilter,
  onAdd,
  onToggle,
  onDelete,
  canDelete,
}: {
  products: Product[];
  filter: string;
  setFilter: (filter: string) => void;
  onAdd: () => void;
  onToggle: (product: Product) => void;
  onDelete: (product: Product) => void;
  canDelete: boolean;
}) {
  return (
    <section>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div className="flex items-center gap-2 flex-wrap">
          {["all", ...categories.map(([key]) => key)].map((category) => (
            <button key={category} className="admin-filter-btn font-mono text-xs px-4 py-2 rounded-full border hairline" aria-pressed={filter === category} onClick={() => setFilter(category)}>
              {category === "all" ? "All" : categoryLabels[category]}
            </button>
          ))}
        </div>
        <button onClick={onAdd} className="font-mono text-xs font-medium px-5 py-2.5 rounded-full text-white" style={{ background: "var(--navy)" }}>＋ Add Product</button>
      </div>
      <div className="admin-card overflow-x-auto">
        <table className="admin-table min-w-[640px]">
          <thead><tr><th>Product</th><th>Category</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td className="font-medium" style={{ color: "var(--navy)" }}>
                  <div className="flex items-center gap-3">{product.photo_url ? <Image src={product.photo_url} alt="" width={40} height={40} unoptimized className="admin-thumb" /> : <span className="admin-thumb" />}<span>{product.name}</span></div>
                </td>
                <td style={{ color: "var(--grey)" }}>
                  {categoryLabels[normalizeCategory(product.category)] ?? product.category}
                </td>
                <td><Status value={product.status === "published" ? "Published" : "Draft"} active={product.status === "published"} /></td>
                <td className="text-right">
                  <button className="font-mono text-xs underline mr-3" style={{ color: "var(--navy)" }} onClick={() => onToggle(product)}>{product.status === "published" ? "Unpublish" : "Publish"}</button>
                  {canDelete && <button className="font-mono text-xs underline" style={{ color: "#B91C1C" }} onClick={() => onDelete(product)}>Delete</button>}
                </td>
              </tr>
            ))}
            {!products.length && <EmptyRow columns={4}>No products in this category yet.</EmptyRow>}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function TeamPanel({
  records,
  onAdd,
  onEdit,
  onDelete,
}: {
  records: TeamMember[];
  onAdd: () => void;
  onEdit: (record: TeamMember) => void;
  onDelete: (record: TeamMember) => void;
}) {
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm" style={{ color: "var(--grey)" }}>Shown on the About page, in this order.</p>
        <button onClick={onAdd} className="font-mono text-xs px-5 py-2.5 rounded-full text-white" style={{ background: "var(--navy)" }}>＋ Add Team Member</button>
      </div>
      <div className="admin-card overflow-x-auto"><table className="admin-table min-w-[560px]">
        <thead><tr><th>Photo</th><th>Name</th><th>Title</th><th>Order</th><th className="text-right">Actions</th></tr></thead>
        <tbody>{records.map((record) => <tr key={record.id}>
          <td>{record.photo_url ? <Image src={record.photo_url} alt="" width={40} height={40} unoptimized className="admin-thumb" /> : <span className="admin-thumb" />}</td>
          <td>{record.name}</td><td>{record.title}</td><td>{record.display_order}</td>
          <td className="text-right"><button onClick={() => onEdit(record)} className="underline text-xs mr-3">Edit</button><button onClick={() => onDelete(record)} className="underline text-xs text-red-700">Delete</button></td>
        </tr>)}{!records.length && <EmptyRow columns={5}>No team members yet.</EmptyRow>}</tbody>
      </table></div>
    </section>
  );
}

function CaseStudiesPanel({
  records,
  onAdd,
  onEdit,
  onDelete,
  onToggle,
}: {
  records: CaseStudy[];
  onAdd: () => void;
  onEdit: (record: CaseStudy) => void;
  onDelete: (record: CaseStudy) => void;
  onToggle: (record: CaseStudy) => void;
}) {
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm" style={{ color: "var(--grey)" }}>Newest published case study appears first on the public page.</p>
        <button onClick={onAdd} className="font-mono text-xs px-5 py-2.5 rounded-full text-white" style={{ background: "var(--navy)" }}>＋ Add Case Study</button>
      </div>
      <div className="admin-card overflow-x-auto"><table className="admin-table min-w-[620px]">
        <thead><tr><th>Photo</th><th>Title</th><th>Facility</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
        <tbody>{records.map((record) => <tr key={record.id}>
          <td>{record.photo_url ? <Image src={record.photo_url} alt="" width={40} height={40} unoptimized className="admin-thumb" /> : <span className="admin-thumb" />}</td>
          <td>{record.title}</td><td>{record.facility}</td>
          <td><button onClick={() => onToggle(record)}><Status value={record.published ? "Published" : "Draft"} active={record.published} /></button></td>
          <td className="text-right"><button onClick={() => onEdit(record)} className="underline text-xs mr-3">Edit</button><button onClick={() => onDelete(record)} className="underline text-xs text-red-700">Delete</button></td>
        </tr>)}{!records.length && <EmptyRow columns={5}>No case studies yet.</EmptyRow>}</tbody>
      </table></div>
    </section>
  );
}

function IndustriesPanel({
  records,
  onAdd,
  onEdit,
  onDelete,
  onToggle,
}: {
  records: Industry[];
  onAdd: () => void;
  onEdit: (record: Industry) => void;
  onDelete: (record: Industry) => void;
  onToggle: (record: Industry) => void;
}) {
  return (
    <section>
      <div className="flex items-center justify-between mb-5">
        <p className="text-sm" style={{ color: "var(--grey)" }}>Shown on the Industries page, in this order.</p>
        <button onClick={onAdd} className="font-mono text-xs px-5 py-2.5 rounded-full text-white" style={{ background: "var(--navy)" }}>＋ Add Industry</button>
      </div>
      <div className="admin-card overflow-x-auto"><table className="admin-table min-w-[620px]">
        <thead><tr><th>Photo</th><th>Title</th><th>Status</th><th>Order</th><th className="text-right">Actions</th></tr></thead>
        <tbody>{records.map((record) => <tr key={record.id}>
          <td>{record.photo_url ? <Image src={record.photo_url} alt="" width={40} height={40} unoptimized className="admin-thumb" /> : <span className="admin-thumb" />}</td>
          <td>{record.title}</td><td><button onClick={() => onToggle(record)}><Status value={record.published ? "Published" : "Draft"} active={record.published} /></button></td>
          <td>{record.display_order}</td>
          <td className="text-right"><button onClick={() => onEdit(record)} className="underline text-xs mr-3">Edit</button><button onClick={() => onDelete(record)} className="underline text-xs text-red-700">Delete</button></td>
        </tr>)}{!records.length && <EmptyRow columns={5}>No industries yet.</EmptyRow>}</tbody>
      </table></div>
    </section>
  );
}

function InquiriesPanel({
  records,
  onToggle,
  onReply,
}: {
  records: Inquiry[];
  onToggle: (record: Inquiry) => void;
  onReply: (record: Inquiry) => void;
}) {
  return (
    <section className="admin-card overflow-x-auto"><table className="admin-table min-w-[780px]">
      <thead><tr><th>Name</th><th>Facility</th><th>Category</th><th>Message</th><th>Status</th><th className="text-right">Actions</th></tr></thead>
      <tbody>{records.map((record) => <tr key={record.id}>
        <td>{record.name}<span className="block text-xs" style={{ color: "var(--grey)" }}>{record.email}</span></td>
        <td>{record.facility || "—"}</td><td>{record.category || "—"}</td>
        <td className="max-w-xs truncate">{record.message || ""}</td>
        <td><button onClick={() => onToggle(record)}><Status value={record.status === "new" ? "New" : "Responded"} active={record.status === "new"} /></button></td>
        <td className="text-right"><button onClick={() => onReply(record)} className="font-mono text-xs underline" style={{ color: "var(--navy)" }}>Reply</button></td>
      </tr>)}{!records.length && <EmptyRow columns={6}>No inquiries yet.</EmptyRow>}</tbody>
    </table></section>
  );
}

function ReportsPanel(props: {
  products: Product[];
  inquiries: Inquiry[];
  categoryCounts: Record<string, number>;
  range: number;
  setRange: (value: number) => void;
  from: string;
  to: string;
  setFrom: (value: string) => void;
  setTo: (value: string) => void;
  applyCustom: () => void;
  customRange: boolean;
  chartData: { labels: string[]; counts: number[] };
  inquiriesByCategory: Record<string, number>;
  onPdf: () => void;
  onExcel: () => void;
}) {
  const points = props.chartData.counts;
  const maxCount = Math.max(1, ...points);
  const linePoints = points
    .map((count, index) => `${(index / Math.max(1, points.length - 1)) * 100},${100 - (count / maxCount) * 90}`)
    .join(" ");
  const pieEntries = Object.entries(props.categoryCounts);
  const pieTotal = pieEntries.reduce((total, [, value]) => total + value, 0) || 1;
  const palette = ["#A3C239", "#1D304E", "#4FBFA3", "#EF4444", "#F59E0B", "#06B6D4", "#EC4899", "#14B8A6", "#F97316", "#6B7280"];
  let offset = 0;
  const gradients = pieEntries.map(([, count], index) => {
    const start = offset;
    offset += (count / pieTotal) * 100;
    return `${palette[index % palette.length]} ${start}% ${offset}%`;
  });
  return (
    <section>
      <div className="admin-card p-5 mb-5 flex flex-wrap items-center gap-3 justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {[7, 30, 90].map((value) => <button key={value} className="admin-filter-btn font-mono text-xs px-4 py-2 rounded-full border hairline" aria-pressed={!props.customRange && props.range === value} onClick={() => props.setRange(value)}>Last {value} days</button>)}
          <div className="flex items-center gap-2 ml-1">
            <input type="date" value={props.from} onChange={(event) => props.setFrom(event.target.value)} className="font-mono text-xs px-3 py-2 rounded-full border hairline bg-white" />
            <span className="text-xs" style={{ color: "var(--grey)" }}>to</span>
            <input type="date" value={props.to} onChange={(event) => props.setTo(event.target.value)} className="font-mono text-xs px-3 py-2 rounded-full border hairline bg-white" />
            <button onClick={props.applyCustom} className="font-mono text-xs px-4 py-2 rounded-full border hairline">Apply</button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={props.onPdf} className="font-mono text-xs px-4 py-2.5 rounded-full border hairline">Export PDF</button>
          <button onClick={props.onExcel} className="font-mono text-xs px-4 py-2.5 rounded-full text-white" style={{ background: "var(--navy)" }}>Export Excel</button>
        </div>
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="admin-card p-6">
          <ChartHeading title="Inquiries Over Time" subtitle="New inquiries received per day in the selected range" />
          <svg viewBox="0 0 100 100" className="w-full h-56" preserveAspectRatio="none" role="img" aria-label="Inquiries over time chart">
            <polyline points={linePoints} fill="none" stroke="var(--navy)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="flex justify-between text-[10px]" style={{ color: "var(--grey)" }}><span>{props.chartData.labels[0]}</span><span>{props.chartData.labels.at(-1)}</span></div>
        </div>
        <div className="admin-card p-6">
          <ChartHeading title="Products by Category" subtitle="Distribution of catalog items" />
          <div className="flex justify-center py-3"><div className="h-48 w-48 rounded-full" style={{ background: gradients.length ? `conic-gradient(${gradients.join(",")})` : "var(--paper)" }} /></div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {pieEntries.map(([key, value], index) => <span key={key}><i className="inline-block w-2 h-2 rounded-full mr-1" style={{ background: palette[index % palette.length] }} />{categoryLabels[key] ?? key}: {value}</span>)}
          </div>
        </div>
        <div className="admin-card p-6 lg:col-span-2">
          <ChartHeading title="Inquiries by Category" subtitle="Which specializations generate the most interest" />
          <div className="space-y-3">
            {Object.entries(props.inquiriesByCategory).map(([key, count]) => {
              const max = Math.max(1, ...Object.values(props.inquiriesByCategory));
              return <div key={key} className="grid grid-cols-[9rem_1fr_2rem] items-center gap-3 text-xs">
                <span>{key}</span><div className="h-3 rounded-full bg-[var(--paper)]"><div className="h-3 rounded-full" style={{ width: `${(count / max) * 100}%`, background: "var(--lime)" }} /></div><span>{count}</span>
              </div>;
            })}
            {!Object.keys(props.inquiriesByCategory).length && <p className="text-sm" style={{ color: "var(--grey)" }}>No inquiries in this date range.</p>}
          </div>
        </div>
      </div>
      <p className="text-xs mt-4" style={{ color: "var(--grey)" }}>Download a PDF report or an Excel workbook with product, inquiry, and category summary sheets.</p>
    </section>
  );
}

function ChartHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return <><h3 className="font-display font-semibold text-base mb-1" style={{ color: "var(--navy)" }}>{title}</h3><p className="text-xs mb-4" style={{ color: "var(--grey)" }}>{subtitle}</p></>;
}

function ContentPanel(props: {
  heroKey: string;
  setHeroKey: (value: string) => void;
  hero: HeroContent;
  setHero: (value: HeroContent) => void;
  mission: { heading: string; body: string };
  setMission: (value: { heading: string; body: string }) => void;
  story: { heading: string; paragraph1: string; paragraph2: string };
  setStory: (value: { heading: string; paragraph1: string; paragraph2: string }) => void;
  footer: { blurb: string; address: string; phone: string };
  setFooter: (value: { blurb: string; address: string; phone: string }) => void;
  siteImages: Record<string, string | null>;
  onSaveHero: (event: FormEvent<HTMLFormElement>) => void;
  onSaveMission: (event: FormEvent<HTMLFormElement>) => void;
  onSaveStory: (event: FormEvent<HTMLFormElement>) => void;
  onSaveFooter: (event: FormEvent<HTMLFormElement>) => void;
  onUploadImage: (key: string, file: File) => void;
  contentStatus: string;
  imageStatus: string;
}) {
  return (
    <section className="space-y-5">
      <div className="admin-card p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3 mb-2"><h2 className="font-display font-semibold text-lg" style={{ color: "var(--navy)" }}>Page Hero</h2><span className="text-xs" style={{ color: "var(--grey)" }}>{props.contentStatus}</span></div>
        <p className="text-xs mb-5" style={{ color: "var(--grey)" }}>Every page&apos;s hero — badge, headline, and subtext — is editable from here. Pick a page, edit, publish.</p>
        <label className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>Page</label>
        <select value={props.heroKey} onChange={(event) => props.setHeroKey(event.target.value)} className="mt-2 w-full sm:w-64 px-4 py-3 rounded-xl border hairline bg-white mb-5">
          {heroPages.map(([key, label]) => <option value={key} key={key}>{label}</option>)}
        </select>
        <form className="grid gap-5" onSubmit={props.onSaveHero}>
          <Input label="Eyebrow badge text" value={props.hero.eyebrow} onChange={(event) => props.setHero({ ...props.hero, eyebrow: event.target.value })} />
          <Input label="Headline" value={props.hero.heading} onChange={(event) => props.setHero({ ...props.hero, heading: event.target.value })} />
          <label className="text-xs flex items-center gap-2" style={{ color: "var(--grey)" }}>Highlight last <input type="number" min="0" max="8" value={props.hero.accent_words} className="w-16 px-2 py-1 rounded-lg border hairline" onChange={(event) => props.setHero({ ...props.hero, accent_words: Number(event.target.value) })} /> words in the brand gradient</label>
          <Textarea label="Subtext" rows={2} value={props.hero.subtext} onChange={(event) => props.setHero({ ...props.hero, subtext: event.target.value })} />
          <PublishButton>Publish Hero Changes</PublishButton>
        </form>
      </div>
      <div className="admin-card p-6 sm:p-8">
        <h2 className="font-display font-semibold text-lg mb-4" style={{ color: "var(--navy)" }}>About Page — Mission &amp; Vision</h2>
        <form className="grid gap-5" onSubmit={props.onSaveMission}>
          <Input label="Heading" value={props.mission.heading} onChange={(event) => props.setMission({ ...props.mission, heading: event.target.value })} />
          <Textarea label="Body text" rows={3} value={props.mission.body} onChange={(event) => props.setMission({ ...props.mission, body: event.target.value })} />
          <PublishButton>Publish</PublishButton>
        </form>
      </div>
      <div className="admin-card p-6 sm:p-8">
        <h2 className="font-display font-semibold text-lg mb-4" style={{ color: "var(--navy)" }}>About Page — Our Story</h2>
        <form className="grid gap-5" onSubmit={props.onSaveStory}>
          <Input label="Heading" value={props.story.heading} onChange={(event) => props.setStory({ ...props.story, heading: event.target.value })} />
          <Textarea label="Paragraph 1" rows={3} value={props.story.paragraph1} onChange={(event) => props.setStory({ ...props.story, paragraph1: event.target.value })} />
          <Textarea label="Paragraph 2" rows={3} value={props.story.paragraph2} onChange={(event) => props.setStory({ ...props.story, paragraph2: event.target.value })} />
          <PublishButton>Publish</PublishButton>
        </form>
      </div>
      <div className="admin-card p-6 sm:p-8">
        <h2 className="font-display font-semibold text-lg mb-2" style={{ color: "var(--navy)" }}>Footer</h2>
        <p className="text-xs mb-5" style={{ color: "var(--grey)" }}>Applies to the footer on every page.</p>
        <form className="grid gap-5" onSubmit={props.onSaveFooter}>
          <Textarea label="About blurb" rows={2} value={props.footer.blurb} onChange={(event) => props.setFooter({ ...props.footer, blurb: event.target.value })} />
          <div className="grid sm:grid-cols-2 gap-5">
            <Input label="Address" value={props.footer.address} onChange={(event) => props.setFooter({ ...props.footer, address: event.target.value })} />
            <Input label="Phone" value={props.footer.phone} onChange={(event) => props.setFooter({ ...props.footer, phone: event.target.value })} />
          </div>
          <PublishButton>Publish Footer Changes</PublishButton>
        </form>
      </div>
      <div className="admin-card p-6 sm:p-8">
        <h2 className="font-display font-semibold text-lg mb-2" style={{ color: "var(--navy)" }}>Site Images</h2>
        <p className="text-xs mb-6" style={{ color: "var(--grey)" }}>Upload a real photo for any of these spots and it replaces the icon placeholder on the live site immediately.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {siteImageSlots.map(([key, label]) => (
            <ImageField
              key={key}
              label={label}
              value={props.siteImages[key] ?? null}
              previewOnly
              onChange={(file) => {
                if (file) props.onUploadImage(key, file);
              }}
            />
          ))}
        </div>
        <p className="text-xs mt-4" style={{ color: "var(--grey)" }}>{props.imageStatus}</p>
      </div>
      <div className="admin-card p-6 sm:p-8">
        <h2 className="font-display font-semibold text-lg mb-2" style={{ color: "var(--navy)" }}>Everything else on the page (cards, stats, FAQs...)</h2>
        <p className="text-sm" style={{ color: "var(--grey)" }}>Hero (every page), Footer, About&apos;s Mission/Story, and all key site photos are live-editable. Repeating card grids and FAQs are not database-driven yet.</p>
      </div>
    </section>
  );
}

function PublishButton({ children }: { children: ReactNode }) {
  return <button type="submit" className="justify-self-start font-mono text-xs font-medium px-6 py-3 rounded-full text-white" style={{ background: "var(--navy)" }}>{children}</button>;
}

function SettingsPanel(props: {
  company: CompanySettings;
  setCompany: (value: CompanySettings) => void;
  onSaveCompany: (event: FormEvent<HTMLFormElement>) => void;
  notification: { email_enabled: boolean; new_inquiry_frequency: string; stale_reminder_days: number };
  setNotification: (value: { email_enabled: boolean; new_inquiry_frequency: string; stale_reminder_days: number }) => void;
  onSaveNotification: (event: FormEvent<HTMLFormElement>) => void;
  notificationStatus: string;
  profiles: Profile[];
  canManageRoles: boolean;
  currentUserId: string;
  onInvite: () => void;
  onRoleChange: (person: Profile, role: Role) => void;
  onRemoveProfile: (person: Profile) => void;
}) {
  function updateCompany(key: keyof CompanySettings, value: string) {
    props.setCompany({ ...props.company, [key]: value });
  }
  return (
    <section className="space-y-5">
      <form onSubmit={props.onSaveCompany} className="admin-card p-6 sm:p-8 max-w-2xl">
        <h2 className="font-display font-semibold text-lg mb-6" style={{ color: "var(--navy)" }}>Company Details</h2>
        <div className="grid sm:grid-cols-2 gap-5">
          <Input label="Company name" value={props.company.company_name} onChange={(event) => updateCompany("company_name", event.target.value)} />
          <Input label="Support phone" value={props.company.support_phone ?? ""} onChange={(event) => updateCompany("support_phone", event.target.value)} />
          <Input label="Support email" type="email" className="sm:col-span-2" value={props.company.support_email ?? ""} onChange={(event) => updateCompany("support_email", event.target.value)} />
        </div>
        <PublishButton>Save Changes</PublishButton>
      </form>
      <form onSubmit={props.onSaveCompany} className="admin-card p-6 sm:p-8 max-w-2xl">
        <h2 className="font-display font-semibold text-lg mb-6" style={{ color: "var(--navy)" }}>Social Media Links</h2>
        <div className="grid gap-5">
          <Input label="Facebook" type="url" placeholder="https://facebook.com/nebro" value={props.company.facebook_url ?? ""} onChange={(event) => updateCompany("facebook_url", event.target.value)} />
          <Input label="X (Twitter)" type="url" placeholder="https://x.com/nebro" value={props.company.twitter_url ?? ""} onChange={(event) => updateCompany("twitter_url", event.target.value)} />
          <Input label="LinkedIn" type="url" placeholder="https://linkedin.com/company/nebro" value={props.company.linkedin_url ?? ""} onChange={(event) => updateCompany("linkedin_url", event.target.value)} />
          <Input label="WhatsApp number" value={props.company.whatsapp_number ?? ""} onChange={(event) => updateCompany("whatsapp_number", event.target.value)} />
        </div>
        <PublishButton>Save Links</PublishButton>
      </form>
      <div className="admin-card p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div><h2 className="font-display font-semibold text-lg" style={{ color: "var(--navy)" }}>Roles &amp; Permissions</h2><p className="text-xs mt-1" style={{ color: "var(--grey)" }}>Developer and Super Admin have full access. Staff access can be limited per section.</p></div>
          {props.canManageRoles && <button onClick={props.onInvite} className="font-mono text-xs px-5 py-2.5 rounded-full text-white" style={{ background: "var(--navy)" }}>＋ Invite User</button>}
        </div>
        <div className="overflow-x-auto"><table className="admin-table min-w-[560px]">
          <thead><tr><th>Name</th><th>Email</th><th>Role</th><th className="text-right">Actions</th></tr></thead>
          <tbody>{props.profiles.map((person) => <tr key={person.id}>
            <td>{person.full_name}</td><td>{person.email}</td>
            <td><select value={person.role} disabled={!props.canManageRoles} onChange={(event) => props.onRoleChange(person, event.target.value as Role)} className="font-mono text-xs px-3 py-1.5 rounded-full border hairline bg-white disabled:opacity-60">
              {(["developer", "super_admin", "staff"] as Role[]).map((role) => <option key={role} value={role}>{roleLabels[role]}</option>)}
            </select></td>
            <td className="text-right">{props.canManageRoles && person.id !== props.currentUserId && <button onClick={() => props.onRemoveProfile(person)} className="font-mono text-xs underline text-red-700">Remove</button>}</td>
          </tr>)}{!props.profiles.length && <EmptyRow columns={4}>No profiles found.</EmptyRow>}</tbody>
        </table></div>
        <p className="text-xs mt-4" style={{ color: "var(--grey)" }}>Role changes and profile removal are enforced by Supabase row-level security. Removing a profile does not delete its Supabase Auth account.</p>
      </div>
      <form onSubmit={props.onSaveNotification} className="admin-card p-6 sm:p-8 max-w-2xl">
        <h2 className="font-display font-semibold text-lg mb-2" style={{ color: "var(--navy)" }}>Notification Preferences</h2>
        <p className="text-xs mb-6" style={{ color: "var(--grey)" }}>Controls the alerts you personally receive — each admin/staff account sets their own.</p>
        <div className="space-y-5">
          <Checkbox label="Email me about inquiries" checked={props.notification.email_enabled} onChange={(checked) => props.setNotification({ ...props.notification, email_enabled: checked })} />
          <label className="block"><span className="font-mono text-xs uppercase tracking-widest" style={{ color: "var(--grey)" }}>New inquiry alerts</span>
            <select value={props.notification.new_inquiry_frequency} onChange={(event) => props.setNotification({ ...props.notification, new_inquiry_frequency: event.target.value })} className="mt-2 w-full px-4 py-3 rounded-xl border hairline bg-white">
              <option value="immediately">Immediately</option><option value="hourly">Hourly digest</option><option value="daily">Once daily</option>
            </select>
          </label>
          <Input label="Remind me about unanswered inquiries after (days)" type="number" min="1" max="14" value={props.notification.stale_reminder_days} onChange={(event) => props.setNotification({ ...props.notification, stale_reminder_days: Number(event.target.value) })} />
          <div className="flex items-center gap-3"><PublishButton>Save Preferences</PublishButton><span className="text-xs" style={{ color: "var(--grey)" }}>{props.notificationStatus}</span></div>
        </div>
        <p className="text-xs mt-4" style={{ color: "var(--grey)" }}>Requires inquiry-alerts to be deployed and scheduled (pg_cron) to actually fire.</p>
      </form>
    </section>
  );
}
