import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "بيّنة Bayyinah — إدارة فواتير الاتصالات بذكاء" },
      { name: "description", content: "تنبيه استباقي، اعتراض سريع يحمي خدمتك، وتصنيف ذكي لحالات التعثر." },
      { property: "og:title", content: "بيّنة Bayyinah" },
      { property: "og:description", content: "إدارة فواتير الاتصالات بذكاء" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const tabs = [
  { id: "alert", label: "تنبيه استباقي", n: "١" },
  { id: "dispute", label: "الاعتراض والحماية", n: "٢" },
  { id: "triage", label: "لوحة المشغّل", n: "٣" },
] as const;
type Tab = (typeof tabs)[number]["id"];

function Index() {
  const [tab, setTab] = useState<Tab>("alert");
  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-4xl px-4 pt-6 pb-16">
          <div className="flex items-center gap-3">
            <div className="grid size-10 place-items-center rounded-xl bg-accent text-xl font-bold text-accent-foreground">ب</div>
            <div>
              <h1 className="text-xl font-bold">بيّنة <span className="font-medium opacity-70">Bayyinah</span></h1>
              <p className="text-sm opacity-70">إدارة فواتير الاتصالات بذكاء</p>
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto -mt-10 max-w-4xl px-4 pb-12">
        <nav role="tablist" className="grid grid-cols-3 gap-1 rounded-2xl bg-card p-1.5 shadow-lg">
          {tabs.map((t) => (
            <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)}
              className={`rounded-xl px-2 py-3 text-xs font-semibold transition sm:text-sm ${tab === t.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted"}`}>
              <span className="ms-1 opacity-60">{t.n}</span> {t.label}
            </button>
          ))}
        </nav>
        <div className="mt-6">
          {tab === "alert" && <AlertTab />}
          {tab === "dispute" && <DisputeTab />}
          {tab === "triage" && <TriageTab />}
        </div>
      </main>
    </div>
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border bg-card p-5 shadow-sm ${className}`}>{children}</section>;
}

function AlertTab() {
  return (
    <div className="space-y-4">
      <Card className="border-warning/40">
        <span className="rounded-full bg-warning/15 px-3 py-1 text-xs font-semibold text-warning">تنبيه قبل صدور الفاتورة</span>
        <h2 className="mt-4 text-lg font-bold">ارتفاع غير معتاد في استهلاك البيانات <span className="text-warning">(+45%)</span></h2>
        <p className="mt-2 text-muted-foreground">السبب: البث المرئي خارج الواي فاي.</p>
        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className="rounded-xl bg-muted p-4">
            <p className="text-xs text-muted-foreground">المعتاد</p>
            <p className="mt-1 text-2xl font-bold text-muted-foreground line-through">195 <span className="text-sm">ريال</span></p>
          </div>
          <div className="rounded-xl bg-primary p-4 text-primary-foreground">
            <p className="text-xs opacity-70">الفاتورة المتوقعة</p>
            <p className="mt-1 text-2xl font-bold">285 <span className="text-sm">ريال</span></p>
          </div>
        </div>
        <div className="mt-5">
          <div className="mb-1 flex justify-between text-xs text-muted-foreground"><span>استهلاك البيانات مقارنة بالمعدل</span><span>145%</span></div>
          <div className="h-2.5 overflow-hidden rounded-full bg-muted"><div className="h-full w-full bg-linear-to-l from-warning to-accent" /></div>
        </div>
      </Card>
      <Card>
        <h3 className="font-semibold">اقتراحات لتجنب الزيادة</h3>
        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
          <li>• فعّل البث بجودة منخفضة على بيانات الجوال</li>
          <li>• اتصل بالواي فاي عند مشاهدة الفيديو</li>
          <li>• أضف باقة بيانات إضافية بسعر أقل من الرسوم المتوقعة</li>
        </ul>
      </Card>
    </div>
  );
}

const items = [
  { name: "الباقة الشهرية", amount: 150 },
  { name: "خدمات القيمة المضافة", amount: 20 },
  { name: "ضريبة ورسوم ثابتة", amount: 25 },
];

function DisputeTab() {
  const [disputed, setDisputed] = useState(false);
  return (
    <Card>
      <h2 className="text-lg font-bold">بنود الفاتورة</h2>
      <ul className="mt-4 divide-y">
        {items.map((i) => (
          <li key={i.name} className="flex justify-between py-3"><span>{i.name}</span><span className="font-semibold">{i.amount} ريال</span></li>
        ))}
        <li className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
          <div className="min-w-0">
            <p className="font-medium text-destructive">رسوم إضافية</p>
            <p className="text-sm font-semibold">90 ريال {disputed && <span className="ms-2 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">معلّق للمراجعة</span>}</p>
          </div>
          <button disabled={disputed} onClick={() => setDisputed(true)}
            className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition ${disputed ? "bg-muted text-muted-foreground" : "bg-destructive text-destructive-foreground hover:opacity-90"}`}>
            {disputed ? "تم الاعتراض" : "اعتراض سريع"}
          </button>
        </li>
      </ul>
      <div className="mt-2 flex justify-between border-t pt-4 text-lg font-bold">
        <span>المستحق الآن</span><span>{disputed ? 195 : 285} ريال</span>
      </div>
      {disputed && (
        <div role="status" className="mt-4 rounded-xl border border-accent/40 bg-success p-4 text-success-foreground">
          <p className="font-semibold">✓ تم تعليق مبلغ 90 ريال للمراجعة، يمكنك سداد 195 ريال الآن ولن يتم فصل خدمتك أثناء المراجعة</p>
        </div>
      )}
      <button className="mt-4 w-full rounded-xl bg-accent py-3 font-semibold text-accent-foreground hover:opacity-90">
        سداد {disputed ? 195 : 285} ريال
      </button>
    </Card>
  );
}

const cases = [
  { tag: "اعتراض مشروع", who: "عميل #48213", reason: "رسوم إضافية غير مبررة مع سجل سداد منتظم", action: "توجيه لمسار المراجعة السريع دون تحصيل", tone: "accent", icon: "⚖" },
  { tag: "ضائقة مالية", who: "عميل #30975", reason: "تأخر سداد لأول مرة بعد 3 سنوات التزام", action: "اقتراح خطة تقسيط مرنة", tone: "warning", icon: "◷" },
  { tag: "اشتباه احتيال", who: "عميل #77102", reason: "شريحة جديدة بمكالمات دولية مكثفة خلال ساعات", action: "إيقاف فوري للخدمة", tone: "destructive", icon: "⚠" },
] as const;
const toneCls = { accent: "bg-accent text-accent-foreground", warning: "bg-warning text-primary-foreground", destructive: "bg-destructive text-destructive-foreground" };

function TriageTab() {
  const [done, setDone] = useState<Record<string, boolean>>({});
  return (
    <div>
      <p className="mb-4 text-sm text-muted-foreground">تصنيف تلقائي لحالات التعثر — لوحة المشغّل</p>
      <div className="grid gap-4 md:grid-cols-3">
        {cases.map((c) => (
          <Card key={c.tag} className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className={`grid size-9 place-items-center rounded-lg ${toneCls[c.tone]}`}>{c.icon}</span>
              <div><h3 className="font-bold">{c.tag}</h3><p className="text-xs text-muted-foreground">{c.who}</p></div>
            </div>
            <p className="mt-3 flex-1 text-sm text-muted-foreground">{c.reason}</p>
            <p className="mt-3 rounded-lg bg-muted p-3 text-sm font-medium">← {c.action}</p>
            <button onClick={() => setDone((d) => ({ ...d, [c.tag]: true }))} disabled={done[c.tag]}
              className={`mt-3 rounded-xl py-2.5 text-sm font-semibold transition hover:opacity-90 disabled:opacity-60 ${toneCls[c.tone]}`}>
              {done[c.tag] ? "✓ تم التنفيذ" : "تنفيذ الإجراء"}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}
