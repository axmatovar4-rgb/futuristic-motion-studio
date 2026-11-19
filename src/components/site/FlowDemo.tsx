import { useEffect, useState } from "react";
import { UserPlus, KeyRound, LayoutDashboard, Users, BookOpen, TrendingUp } from "lucide-react";

const steps = [
  { icon: UserPlus, title: "Ro'yxatdan o'tish", text: "Ism, email va parol kiritiladi" },
  { icon: KeyRound, title: "Akkaunt yaratiladi", text: "Xavfsiz login va rol biriktiriladi" },
  { icon: LayoutDashboard, title: "Shaxsiy kabinet", text: "O'quvchi o'z paneliga kiradi" },
  { icon: Users, title: "Dashboardga qo'shiladi", text: "Admin va ustoz uni ko'radi" },
  { icon: BookOpen, title: "Darsliklar ochiladi", text: "Biriktirilgan materiallar paydo bo'ladi" },
  { icon: TrendingUp, title: "Rivojlanish grafigi", text: "O'zlashtirish jonli kuzatiladi" },
];
const bars = [22, 35, 41, 58, 64, 79, 88];

export function FlowDemo() {
  const [a, setA] = useState(0);
  useEffect(() => { const t = setInterval(() => setA((x) => (x + 1) % steps.length), 2200); return () => clearInterval(t); }, []);
  return (
    <div className="glass reveal grid gap-8 rounded-3xl p-6 md:grid-cols-2 md:p-10">
      <ol className="space-y-3">
        {steps.map((s, i) => (
          <li key={s.title}>
            <button onClick={() => setA(i)} className={`flex w-full items-center gap-4 rounded-xl border p-3 text-left transition-all duration-500 ${i === a ? "border-primary bg-muted shadow-glow" : i < a ? "border-border opacity-80" : "border-transparent opacity-40"}`}>
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${i <= a ? "bg-primary text-primary-foreground" : "bg-muted"}`}><s.icon size={18} /></span>
              <span><span className="block font-medium">{i + 1}. {s.title}</span><span className="text-sm text-muted-foreground">{s.text}</span></span>
            </button>
          </li>
        ))}
      </ol>
      <div className="flex flex-col justify-between rounded-2xl border border-border bg-background/60 p-6">
        <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
          <span>DEMO · namuna ko'rinish</span><span className="text-accent">● LIVE</span>
        </div>
        <div key={a} className="page-enter mt-6">
          <p className="font-display text-xl">{steps[a].title}</p>
          <p className="mt-1 text-sm text-muted-foreground">{steps[a].text}</p>
        </div>
        <div className="mt-8 flex h-40 items-end gap-2">
          {bars.map((b, i) => (
            <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-primary to-secondary transition-all duration-700" style={{ height: `${a >= 5 ? b : Math.max(6, (b * (a + 1)) / 7)}%` }} />
          ))}
        </div>
        <p className="mt-3 font-mono text-xs text-muted-foreground">O'zlashtirish dinamikasi (haftalar)</p>
      </div>
    </div>
  );
}
