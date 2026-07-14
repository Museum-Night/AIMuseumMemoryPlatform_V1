import React, { useState } from "react";

type ScreenId =
  | "f-lib"
  | "f-new"
  | "s1"
  | "s1-empty"
  | "s1-done"
  | "s2"
  | "s2-order"
  | "s2-noverify"
  | "s3"
  | "s3-select"
  | "s3-canvas"
  | "s3-loading"
  | "f-export"
  | "f-settings";

const SIDEBAR_NAV = [
  { id: "s1" as ScreenId, label: "Import" },
  { id: "s2" as ScreenId, label: "Review & Organize" },
  { id: "s3" as ScreenId, label: "Memory Canvas" },
  { id: "f-settings" as ScreenId, label: "Settings" },
];

function Sidebar({ screen, go }: { screen: ScreenId; go: (id: ScreenId) => void }) {
  const activeNav = (id: ScreenId) => {
    if (id === "s1") return ["s1", "s1-empty", "s1-done"].includes(screen);
    if (id === "s2") return ["s2", "s2-order", "s2-noverify"].includes(screen);
    if (id === "s3") return ["s3", "s3-select", "s3-canvas", "s3-loading", "f-export"].includes(screen);
    return screen === id;
  };
  return (
    <div className="mm-side">
      <div className="mm-side-lbl">ACTIVE VISIT</div>
      <div className="mm-side-vname">香港故宫博物館<br />紫禁城看世界<br /><span style={{fontWeight:400,color:"var(--mm-text-3)"}}>2024-06-12</span></div>
      {SIDEBAR_NAV.map((n) => (
        <div
          key={n.id}
          className={`mm-nav${activeNav(n.id) ? " active" : ""}`}
          onClick={() => go(n.id)}
        >
          {n.label}
        </div>
      ))}
    </div>
  );
}

function TopBar({
  crumbs,
  actions,
}: {
  crumbs: React.ReactNode;
  actions?: React.ReactNode;
}) {
  return (
    <div className="mm-topbar">
      <div className="mm-crumb">{crumbs}</div>
      <div className="mm-top-acts">{actions}</div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Visit Library
// ─────────────────────────────────────────────
function VisitLibrary({ go }: { go: (id: ScreenId) => void }) {
  const [filter, setFilter] = useState("全部");
  const filters = ["全部", "进行中", "已完成", "已导出"];
  return (
    <div className="mm-lib-frame">
      <div className="mm-lib-head">
        <div>
          <div className="mm-lib-app">MUSEUM MEMORY · AI 观展笔记</div>
          <div className="mm-lib-h1">参观库</div>
          <div className="mm-lib-sub">你的每一次参观都保存在这里 · 共 4 次参观</div>
        </div>
        <button className="mm-lib-new" onClick={() => go("f-new")}>+ 新建参观</button>
      </div>
      <div className="mm-lib-body">
        <div className="mm-lib-filter">
          {filters.map((f) => (
            <div
              key={f}
              className={`mm-lf${filter === f ? " active" : ""}`}
              onClick={() => setFilter(f)}
            >{f}</div>
          ))}
          <div className="mm-lsearch">🔍 搜索博物馆 / 展品…</div>
        </div>
        <div className="mm-vgrid">
          <div className="mm-vg" onClick={() => go("s3")}>
            <div className="mm-vg-cover"><div className="mm-vg-cnt">12 张</div></div>
            <div className="mm-vg-body">
              <div className="mm-vg-t">British Museum</div>
              <div className="mm-vg-d">大英博物馆 · 伦敦 · 2026-07-09</div>
              <div className="mm-vg-s">
                <span className="mm-badge done">笔记已完成</span>
                <span className="mm-vg-prog">4 个主题 · 已收藏 3 件</span>
              </div>
            </div>
          </div>
          <div className="mm-vg" onClick={() => go("s2")}>
            <div className="mm-vg-cover"><div className="mm-vg-cnt">8 张</div></div>
            <div className="mm-vg-body">
              <div className="mm-vg-t">Victoria &amp; Albert Museum</div>
              <div className="mm-vg-d">维多利亚与阿尔伯特博物馆 · 伦敦 · 2024-03-08</div>
              <div className="mm-vg-s">
                <span className="mm-badge draft">整理中</span>
                <span className="mm-vg-prog">2 张待核实</span>
              </div>
            </div>
          </div>
          <div className="mm-vg" onClick={() => go("s1")}>
            <div className="mm-vg-cover"><div className="mm-vg-cnt">15 张</div></div>
            <div className="mm-vg-body">
              <div className="mm-vg-t">Tate Modern</div>
              <div className="mm-vg-d">泰特现代美术馆 · 伦敦 · 2023-11-20</div>
              <div className="mm-vg-s">
                <span className="mm-badge exp">已导出 PDF</span>
                <span className="mm-vg-prog">识别中 9 / 15</span>
              </div>
            </div>
          </div>
          <div className="mm-vg" onClick={() => go("s3")}>
            <div className="mm-vg-cover"><div className="mm-vg-cnt">6 张</div></div>
            <div className="mm-vg-body">
              <div className="mm-vg-t">National Gallery</div>
              <div className="mm-vg-d">英国国家美术馆 · 伦敦 · 2023-09-02</div>
              <div className="mm-vg-s">
                <span className="mm-badge done">笔记已完成</span>
                <span className="mm-vg-prog">3 个主题 · 已收藏 2 件</span>
              </div>
            </div>
          </div>
          <div className="mm-vg newcard" onClick={() => go("f-new")}>
            <div className="mm-vg-plus">+</div>
            <div>新建参观</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// New Visit Modal (overlaid on library)
// ─────────────────────────────────────────────
function NewVisitModal({ go }: { go: (id: ScreenId) => void }) {
  return (
    <div className="mm-lib-frame" style={{ position: "relative" }}>
      <div className="mm-lib-head">
        <div>
          <div className="mm-lib-app">MUSEUM MEMORY · AI 观展笔记</div>
          <div className="mm-lib-h1">参观库</div>
          <div className="mm-lib-sub">你的每一次参观都保存在这里 · 共 4 次参观</div>
        </div>
        <button className="mm-lib-new">+ 新建参观</button>
      </div>
      <div className="mm-lib-body" style={{ opacity: 0.35, pointerEvents: "none" }}>
        <div className="mm-vgrid">
          {["British Museum", "Victoria & Albert Museum", "Tate Modern"].map((n) => (
            <div key={n} className="mm-vg">
              <div className="mm-vg-cover" />
              <div className="mm-vg-body"><div className="mm-vg-t">{n}</div></div>
            </div>
          ))}
        </div>
      </div>
      <div className="mm-overlay">
        <div className="mm-modal">
          <div className="mm-modal-h">
            <div className="mm-modal-t">新建参观</div>
            <div className="mm-modal-x" onClick={() => go("f-lib")}>✕</div>
          </div>
          <div className="mm-modal-b">
            <div className="mm-field">
              <label>展览 / 博物馆名称</label>
              <div className="mm-field-inp"><span style={{ color: "var(--mm-text)" }}>香港故宫博物馆</span></div>
            </div>
            <div className="mm-field-row">
              <div className="mm-field">
                <label>地点</label>
                <div className="mm-field-inp"><span style={{ color: "var(--mm-text)" }}>香港</span></div>
              </div>
              <div className="mm-field">
                <label>参观日期</label>
                <div className="mm-field-inp">
                  <span>2026-07-09</span>
                  <span style={{ color: "var(--mm-text-3)" }}>📅</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mm-modal-f">
            <span className="mm-modal-lnote">创建后进入「① 导入」</span>
            <button className="mm-btn-sec" onClick={() => go("f-lib")}>取消</button>
            <button className="mm-btn-pri" onClick={() => go("s1-empty")}>创建 →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Import Screen (recognizing)
// ─────────────────────────────────────────────
const IMPORT_PHOTOS = [
  { fn: "IMG_0412.JPG", tm: "Rosetta Stone · 10:34", done: true },
  { fn: "IMG_0424.JPG", tm: "Younger Memnon · 10:55", done: true },
  { fn: "IMG_0431.JPG", tm: "Lion Hunt · 11:10", done: true },
  { fn: "IMG_0447.JPG", tm: "Std. of Ur · 11:28", done: true },
  { fn: "IMG_0452.JPG", tm: "Oxus · 11:40", done: true },
  { fn: "IMG_0478.JPG", tm: "模糊 · 13:22", done: false, excluded: true, stg: "已排除" },
  { fn: "IMG_0483.JPG", tm: "识别中 · 13:34", done: false, stg: "△" },
  { fn: "IMG_0490.JPG", tm: "排队中 · 13:55", done: false, stg: "?" },
  { fn: "IMG_0501.JPG", tm: "排队中 · 15:44", done: false, stg: "?" },
  { fn: "IMG_0512.JPG", tm: "排队中 · 15:50", done: false, stg: "?" },
  { fn: "IMG_0518.JPG", tm: "排队中 · 16:02", done: false, stg: "?" },
  { fn: "IMG_0525.JPG", tm: "排队中 · 16:20", done: false, stg: "?" },
];

const PICKER_PHOTOS = [
  "青花缠枝莲纹大罐", "青花云龙纹碗", "掐丝珐琅云鹤纹熏炉",
  "铜鎏金弥勒菩萨像", "汝窑天青釉洗", "玉雕山子摆件",
  "外销瓷人物纹盘", "珐琅彩西洋人物纹瓶", "龙泉窑青釉刻花瓶",
  "元青花缠枝牡丹纹罐", "IMG_0412.JPG", "IMG_0478.JPG",
];

function PhotoPickerModal({ onImport, onClose }: { onImport: () => void; onClose: () => void }) {
  const [sel, setSel] = useState<number[]>([]);
  const toggle = (i: number) => setSel((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);
  const allSel = sel.length === PICKER_PHOTOS.length;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 900, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 14, width: 480, maxHeight: "80vh", display: "flex", flexDirection: "column", boxShadow: "0 8px 40px rgba(0,0,0,.2)" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ padding: "16px 18px 12px", borderBottom: "1px solid var(--mm-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontWeight: 700, fontSize: 14 }}>选择照片</div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button
              onClick={() => setSel(allSel ? [] : PICKER_PHOTOS.map((_, i) => i))}
              style={{ fontSize: 10.5, padding: "3px 10px", borderRadius: 5, cursor: "pointer", border: "1px solid var(--mm-border)", background: allSel ? "var(--mm-accent)" : "#fff", color: allSel ? "#fff" : "var(--mm-text-2)", fontFamily: "inherit", fontWeight: 600 }}
            >{allSel ? "✓ 全选" : "全选"}</button>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "var(--mm-text-3)" }}>✕</button>
          </div>
        </div>
        <div style={{ overflowY: "auto", padding: 14, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 8 }}>
          {PICKER_PHOTOS.map((nm, i) => {
            const on = sel.includes(i);
            return (
              <div key={i} onClick={() => toggle(i)} style={{ cursor: "pointer", borderRadius: 8, overflow: "hidden", border: `2px solid ${on ? "var(--mm-accent)" : "var(--mm-border)"}`, position: "relative" }}>
                <div style={{ aspectRatio: "1/1", background: i % 2 === 0 ? "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 6px,#F6F5F0 6px,#F6F5F0 12px)" : "repeating-linear-gradient(135deg,#E8E5DC,#E8E5DC 6px,#F0EEE8 6px,#F0EEE8 12px)" }} />
                {on && <div style={{ position: "absolute", top: 4, left: 4, width: 16, height: 16, borderRadius: "50%", background: "var(--mm-accent)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 700 }}>✓</div>}
                <div style={{ padding: "4px 6px", fontSize: 9, color: "var(--mm-text-3)", lineHeight: 1.3, background: "#fff" }}>{nm}</div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: "12px 18px", borderTop: "1px solid var(--mm-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "var(--mm-text-3)" }}>已选 {sel.length} 张</span>
          <button
            className="mm-cta"
            style={{ fontSize: 12, padding: "7px 18px", opacity: sel.length === 0 ? 0.45 : 1, pointerEvents: sel.length === 0 ? "none" : "auto" }}
            onClick={() => { onImport(); }}
          >导入 →</button>
        </div>
      </div>
    </div>
  );
}

function ImportScreen({ go, variant }: { go: (id: ScreenId) => void; variant: "normal" | "empty" | "done" }) {
  const [showPicker, setShowPicker] = useState(false);
  const [selAll, setSelAll] = useState(true);

  if (variant === "empty") {
    return (
      <div className="mm-main">
        <div className="mm-eyebrow">STEP 1 · 导入</div>
        <div className="mm-h1">导入照片</div>
        <div className="mm-visitcard">
          <div><div className="mm-visitcard-k">展览 / 博物馆</div><b>香港故宫博物馆</b> ✎</div>
          <div><div className="mm-visitcard-k">参观日期</div><b>2026-07-09</b> ✎</div>
          <div><div className="mm-visitcard-k">已导入</div><b>0 张</b></div>
        </div>
        <div className="mm-dropzone">
          <div className="mm-dz-icon">⤓</div>
          <div className="mm-dz-t">把参观时拍的照片拖到这里</div>
          <div className="mm-dz-s">支持 JPG / PNG / HEIC · 可从相册或文件夹批量导入<br />导入后 AI 会自动识别每件展品与展签文字</div>
          <button className="mm-dz-btn" onClick={() => setShowPicker(true)}>选择照片</button>
          <div className="mm-dz-hint">还没有照片？也可以先建立空的参观，稍后再补。</div>
        </div>
        <div className="mm-bottombar">
          <div className="mm-progress-wrap">
            <div className="mm-pbar"><i className="mm-pbar-fill" style={{ width: "0%" }} /></div>
            <div className="mm-ptxt">尚未导入照片</div>
          </div>
          <button className="mm-cta disabled" style={{ opacity: 0.4, pointerEvents: "none" }}>整理与分类 →</button>
        </div>
        {showPicker && <PhotoPickerModal onImport={() => { setShowPicker(false); go("s1"); }} onClose={() => setShowPicker(false)} />}
      </div>
    );
  }

  const basePhotos = variant === "done"
    ? [
        { fn: "青花缠枝莲纹大罐", tm: "展厅 2 · 10:34", done: true },
        { fn: "青花云龙纹碗", tm: "展厅 2 · 10:55", done: true },
        { fn: "掐丝珐琅云鹤纹熏炉", tm: "展厅 4 · 11:10", done: true },
        { fn: "铜鎏金弥勒菩萨像", tm: "展厅 5 · 11:28", done: true },
        { fn: "汝窑天青釉洗", tm: "展厅 1 · 11:40", done: true },
        { fn: "IMG_0478.JPG", tm: "模糊 · 13:22", done: false, excluded: true, stg: "已排除" },
        { fn: "玉雕山子摆件", tm: "展厅 3 · 13:34", done: true },
        { fn: "外销瓷人物纹盘", tm: "展厅 6 · 13:55", done: true },
        { fn: "珐琅彩西洋人物纹瓶", tm: "展厅 6 · 15:44", done: true },
        { fn: "龙泉窑青釉刻花瓶", tm: "展厅 1 · 15:50", done: true },
        { fn: "元青花缠枝牡丹纹罐", tm: "展厅 2 · 16:02", done: true },
        { fn: "IMG_0525.JPG", tm: "排队中 · 16:20", done: false, stg: "?" },
      ]
    : IMPORT_PHOTOS;

  const [checked, setChecked] = React.useState<boolean[]>(() =>
    basePhotos.map((p) => !(p as any).excluded)
  );

  const toggleCheck = (i: number) => {
    const next = checked.map((v, idx) => idx === i ? !v : v);
    setChecked(next);
    setSelAll(next.every(Boolean));
  };

  const handleSelAll = () => {
    const next = !selAll;
    setSelAll(next);
    setChecked(basePhotos.map(() => next));
  };

  const checkedCount = checked.filter(Boolean).length;

  return (
    <div className="mm-main">
      <div className="mm-eyebrow">STEP 1 · 导入</div>
      <div className="mm-h1">导入照片</div>
      <div className="mm-visitcard">
        <div><div className="mm-visitcard-k">展览 / 博物馆</div><b>香港故宫博物馆</b> ✎</div>
        <div><div className="mm-visitcard-k">参观日期</div><b>2026-07-09</b> ✎</div>
        <div><div className="mm-visitcard-k">已导入</div><b>{basePhotos.length} 张</b></div>
        {variant === "done" && <div><div className="mm-visitcard-k">识别结果</div><b className="mm-st-done">已选 {checkedCount} 张</b></div>}
      </div>
      <div className="mm-s1-tools">
        <div className="mm-cnt">
          {variant === "done" ? `已选 ${checkedCount} / ${basePhotos.length} 张 · 取消勾选可排除` : "取消勾选可排除不需要的照片"}
        </div>
        <button
          onClick={handleSelAll}
          style={{
            fontSize: 10.5, padding: "3px 10px", borderRadius: 5, cursor: "pointer",
            background: selAll ? "var(--mm-accent)" : "#fff", color: selAll ? "#fff" : "var(--mm-text-2)",
            border: `1px solid ${selAll ? "var(--mm-accent)" : "var(--mm-border)"}`,
            fontFamily: "inherit", fontWeight: 600,
          }}
        >{selAll ? "✓ 全选" : "全选"}</button>
      </div>

      <div className="mm-igrid">
        {basePhotos.map((p, i) => (
          <div
            key={i}
            className={`mm-icard${(p as any).excluded ? " excluded" : ""}${!checked[i] ? " excluded" : ""}`}
            onClick={() => toggleCheck(i)}
            style={{ cursor: "pointer" }}
          >
            <div className={`mm-icard-cb`} style={{
              background: checked[i] ? "var(--mm-text)" : "#fff",
              borderColor: checked[i] ? "var(--mm-text)" : "var(--mm-text-3)",
              color: checked[i] ? "#fff" : "transparent",
            }}>✓</div>
            <div className="mm-icard-im" />
            <div className="mm-icard-meta">
              <div className="mm-icard-fn">{p.fn}</div>
              <div className="mm-icard-tm">{p.tm}</div>
            </div>
            <span className={`mm-icard-stg${p.done ? " done" : ""}`}>{p.done ? "✓" : (p as any).stg || "?"}</span>
          </div>
        ))}
      </div>

      <div className="mm-bottombar">
        <div className="mm-progress-wrap">
          <div className="mm-pbar">
            <i className="mm-pbar-fill" style={{ width: variant === "done" ? "100%" : "42%" }} />
          </div>
          <div className={`mm-ptxt${variant === "done" ? " mm-st-done" : ""}`}>
            {variant === "done"
              ? "✓ 全部 12 张识别完成（11 已识别，1 已排除）"
              : "识别中 5 / 12 — 可先进入下一步，已识别的照片会陆续出现"}
          </div>
        </div>
        {variant === "done"
          ? <button className="mm-cta" onClick={() => go("s2")}>整理与分类 →</button>
          : <button className="mm-cta" style={{ opacity: 0.4, pointerEvents: "none", background: "var(--mm-text-3)", cursor: "not-allowed" }}>整理与分类（识别中…）</button>
        }
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Continue My Museum Conversation import block
// ─────────────────────────────────────────────
function MuseumConversationImport() {
  const [expanded, setExpanded] = useState(false);
  const [mode, setMode] = useState<"paste" | "upload" | "voice" | null>(null);
  const [pasted, setPasted] = useState("");
  const [processed, setProcessed] = useState(false);

  if (!expanded) {
    return (
      <div
        onClick={() => setExpanded(true)}
        style={{
          margin: "12px 0 0", border: "1.5px dashed var(--mm-accent)", borderRadius: 10,
          padding: "13px 16px", cursor: "pointer", background: "var(--mm-accent-bg)",
          display: "flex", alignItems: "center", gap: 12,
        }}
      >
        <div style={{
          width: 36, height: 36, borderRadius: 8, background: "var(--mm-accent)",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, flexShrink: 0,
        }}>💬</div>
        <div>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "var(--mm-text)" }}>
            Continue My Museum Conversation
          </div>
          <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginTop: 2 }}>
            在展馆和 AI 聊过的内容，可以导入这里 — 提取你关心的展品与思考
          </div>
        </div>
        <div style={{ marginLeft: "auto", fontSize: 11, color: "var(--mm-accent)", fontWeight: 600, flexShrink: 0 }}>
          导入 →
        </div>
      </div>
    );
  }

  return (
    <div style={{
      margin: "12px 0 0", border: "1.5px solid var(--mm-accent)", borderRadius: 10,
      background: "#fff", overflow: "hidden",
    }}>
      <div style={{
        background: "var(--mm-accent-bg)", padding: "11px 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid var(--mm-accent)",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 14 }}>💬</span>
          <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--mm-text)" }}>Continue My Museum Conversation</span>
        </div>
        <button onClick={() => setExpanded(false)} style={{ fontSize: 12, color: "var(--mm-text-3)", background: "none", border: "none", cursor: "pointer" }}>✕</button>
      </div>

      <div style={{ padding: "14px 16px" }}>
        {!processed ? (
          <>
            <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginBottom: 12 }}>
              导入你在参观时与 AI 的对话 — AI 会提取展品、你的兴趣点和值得保存的时刻
            </div>

            {/* Mode selector */}
            <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
              {[
                { id: "upload" as const, icon: "📁", label: "上传文件" },
                { id: "paste" as const, icon: "📋", label: "粘贴文字" },
                { id: "voice" as const, icon: "🎤", label: "语音转文字" },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  style={{
                    flex: 1, padding: "9px 8px", borderRadius: 8, cursor: "pointer",
                    border: `1.5px solid ${mode === m.id ? "var(--mm-accent)" : "var(--mm-border)"}`,
                    background: mode === m.id ? "var(--mm-accent-bg)" : "#fff",
                    fontFamily: "inherit", display: "flex", flexDirection: "column", alignItems: "center", gap: 4,
                  }}
                >
                  <span style={{ fontSize: 18 }}>{m.icon}</span>
                  <span style={{ fontSize: 10, color: mode === m.id ? "var(--mm-accent)" : "var(--mm-text-2)", fontWeight: mode === m.id ? 700 : 400 }}>{m.label}</span>
                </button>
              ))}
            </div>

            {mode === "paste" && (
              <textarea
                value={pasted}
                onChange={(e) => setPasted(e.target.value)}
                placeholder={"粘贴你与 ChatGPT / Claude 的对话记录…\n\n例：\n我：这个瓶子上的龙纹是什么意思？\nAI：龙在明代是皇权象征…"}
                style={{
                  width: "100%", height: 110, border: "1px solid var(--mm-border)", borderRadius: 8,
                  padding: "9px 11px", fontSize: 11, fontFamily: "inherit", resize: "none",
                  color: "var(--mm-text-2)", background: "#FFFDF8", boxSizing: "border-box", marginBottom: 10,
                }}
              />
            )}
            {mode === "upload" && (
              <div style={{
                border: "1.5px dashed var(--mm-border)", borderRadius: 8, padding: "20px", textAlign: "center",
                fontSize: 11.5, color: "var(--mm-text-3)", marginBottom: 10, cursor: "pointer",
              }}>
                📁 拖拽文件到此处 · 或点击选择<br />
                <span style={{ fontSize: 10 }}>支持 .txt · .md · ChatGPT export JSON</span>
              </div>
            )}
            {mode === "voice" && (
              <div style={{
                border: "1.5px solid var(--mm-border)", borderRadius: 8, padding: "16px", textAlign: "center",
                marginBottom: 10, background: "var(--mm-surface-2)",
              }}>
                <div style={{ fontSize: 24, marginBottom: 6 }}>🎤</div>
                <div style={{ fontSize: 11.5, color: "var(--mm-text-2)", marginBottom: 4 }}>点击开始录音</div>
                <div style={{ fontSize: 10, color: "var(--mm-text-3)" }}>或上传语音文件，AI 将转录并提取关键内容</div>
              </div>
            )}

            {(mode === "paste" && pasted.trim()) || mode === "upload" || mode === "voice" ? (
              <button
                onClick={() => setProcessed(true)}
                style={{
                  width: "100%", padding: "9px", borderRadius: 8, cursor: "pointer", border: "none",
                  background: "var(--mm-accent)", color: "#fff", fontWeight: 700, fontSize: 12, fontFamily: "inherit",
                }}
              >✦ AI 分析对话内容</button>
            ) : null}
          </>
        ) : (
          <>
            <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginBottom: 12 }}>
              AI 从你的对话中提取了以下内容：
            </div>
            {[
              { icon: "🏺", label: "你关心的展品", items: ["龙纹瓷瓶（明代）", "珐琅彩西洋人物纹瓶", "青花大罐"] },
              { icon: "💡", label: "你的兴趣点", items: ["龙纹的政治意涵", "中西融合风格", "釉下彩工艺"] },
              { icon: "✦", label: "值得保存的时刻", items: ["你问：蓝色和白色怎么在瓷器上出现的？", "你问：为什么清代开始用西洋纹样？"] },
            ].map((section) => (
              <div key={section.label} style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, color: "var(--mm-text)", marginBottom: 6, display: "flex", alignItems: "center", gap: 5 }}>
                  <span>{section.icon}</span> {section.label}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                  {section.items.map((it) => (
                    <span key={it} style={{
                      fontSize: 10.5, padding: "3px 9px", borderRadius: 5,
                      background: "var(--mm-surface-2)", border: "1px solid var(--mm-border)",
                      color: "var(--mm-text-2)",
                    }}>{it} +</span>
                  ))}
                </div>
              </div>
            ))}
            <button style={{
              width: "100%", padding: "9px", borderRadius: 8, cursor: "pointer", border: "none",
              background: "var(--mm-accent)", color: "#fff", fontWeight: 700, fontSize: 12, fontFamily: "inherit", marginTop: 4,
            }}>将这些内容加入笔记生成 →</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Artifact data for Inspector Panel
// ─────────────────────────────────────────────
type ArtifactData = {
  name: string; heart: boolean; hall: string; time: string;
  museum: string; exhibition: string; dynasty: string; country: string; material: string;
  confidence: string; confLabel: string;
  ocr: string; background: string; technique: string;
  relatedThemes: string[]; relatedArtifacts: string[];
  aiSource: string; uncertainty: string;
};

const ARTIFACT_DB: Record<string, ArtifactData> = {
  "青花缠枝莲纹大罐": {
    name: "青花缠枝莲纹大罐", heart: true, hall: "展厅 2", time: "11:20",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "明代 · 永乐年间 1403–1424", country: "中国", material: "瓷器 · 钴料釉下彩",
    confidence: "97%", confLabel: "CONFIRMED",
    ocr: "青花缠枝莲纹大罐\n明代 · 永乐\n景德鎮御窑",
    background: "永乐年间景德镇御窑所制，以钴料在白釉下手绘缠枝莲纹，高温烧成后呈现深蓝色彩。莲纹在佛教与宫廷语境中均象征纯洁与权力。",
    technique: "釉下青花工艺：先以钴料在素胎上绘图，施釉后入窑以1300°C高温烧制，蓝色在釉面下固定成形。",
    relatedThemes: ["青花工艺", "皇家礼器", "波斯纹样影响"],
    relatedArtifacts: ["青花云龙纹碗", "元青花缠枝牡丹纹罐"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "部分莲纹细节的具体象征含义在学界仍有讨论。",
  },
  "青花云龙纹碗": {
    name: "青花云龙纹碗", heart: false, hall: "展厅 2", time: "11:35",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "明代 · 宣德年间 1426–1435", country: "中国", material: "瓷器 · 钴料釉下彩",
    confidence: "93%", confLabel: "CONFIRMED",
    ocr: "青花云龙纹碗\n明代 · 宣德\n景德鎮御窑",
    background: "宣德御窑精品，碗外壁绘云龙纹，龙为五爪，属皇家专用纹样。云纹衬托龙体飞腾之势，构图饱满有力。",
    technique: "釉下青花，钴料浓淡分层渲染，龙鳞细节以细笔勾勒，工艺精细度极高。",
    relatedThemes: ["龙纹", "皇权象征", "宣德精瓷"],
    relatedArtifacts: ["青花缠枝莲纹大罐", "宣德青花鱼藻纹盘"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "龙纹爪数在某些器物上存在记录误差，需逐件核实。",
  },
  "掐丝珐琅云鹤纹熏炉": {
    name: "掐丝珐琅云鹤纹熏炉", heart: true, hall: "展厅 4", time: "11:45",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "明代 · 景泰年间 15世纪", country: "中国", material: "铜胎掐丝珐琅",
    confidence: "91%", confLabel: "CONFIRMED",
    ocr: "掐丝珐琅云鹤纹熏炉\n明代 · 景泰\n铜胎",
    background: "景泰蓝（掐丝珐琅）工艺于元代经丝绸之路传入中国，明代景泰年间达到鼎盛。熏炉以铜为胎，掐丝填彩，云鹤纹象征长寿与升仙。",
    technique: "铜胎掐丝珐琅：先以铜丝在铜胎上掐出纹样轮廓，再填入矿物釉料，反复烧制五至七次，最后打磨镀金。",
    relatedThemes: ["掐丝珐琅", "道教意涵", "宫廷工艺"],
    relatedArtifacts: ["铜鎏金弥勒菩萨像"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "部分器物原为宫殿陈设，具体使用场合尚待考证。",
  },
  "铜鎏金弥勒菩萨像": {
    name: "铜鎏金弥勒菩萨像", heart: false, hall: "展厅 5", time: "12:10",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "明代 · 永乐至宣德", country: "中国 / 西藏风格", material: "铜鎏金",
    confidence: "88%", confLabel: "CONFIRMED",
    ocr: "铜鎏金弥勒菩萨像\n明代\n藏传佛教风格",
    background: "明代宫廷奉行藏传佛教，永乐、宣德两朝与西藏高僧交往密切，大量制作藏式金铜佛像作为礼品与供奉之用。",
    technique: "失蜡法铸铜，表面以火镀金（鎏金）技术，手部与面部细节由工匠逐一錾刻完成。",
    relatedThemes: ["藏传佛教", "宫廷信仰", "皇家礼品"],
    relatedArtifacts: ["掐丝珐琅云鹤纹熏炉"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "部分明代铜像的确切铸造年代仍有争议。",
  },
  "汝窑天青釉洗": {
    name: "汝窑天青釉洗", heart: false, hall: "展厅 1", time: "10:15",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "宋代 · 北宋 1086–1125", country: "中国", material: "瓷器 · 汝窑天青釉",
    confidence: "45%", confLabel: "UNCERTAIN",
    ocr: "天青釉洗\n宋代\n汝窑",
    background: "汝窑专为北宋宫廷烧制，传世品不足百件，极为珍稀。天青色如雨后晴空，釉面有细密开片，被历代收藏家视为瓷器极品。",
    technique: "以玛瑙入釉，釉色呈天青，烧制温度极严格。满釉支烧，器底留有细小芝麻钉痕迹。",
    relatedThemes: ["宋代美学", "单色釉", "皇家御用"],
    relatedArtifacts: ["龙泉窑青釉刻花瓶"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "置信度较低（45%）——图像质量影响识别准确度，建议人工确认。",
  },
  "玉雕山子摆件": {
    name: "玉雕山子摆件", heart: false, hall: "展厅 3", time: "14:55",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "清代 · 乾隆年间 18世纪", country: "中国", material: "和田玉",
    confidence: "95%", confLabel: "CONFIRMED",
    ocr: "和田玉山子\n清代 · 乾隆\n宫廷陈设",
    background: "乾隆皇帝对玉器有极深的文化情结，清代玉雕工艺在其在位期间（1736–1796）达到顶峰。山子题材取材自文人山水意境，常作书房陈设。",
    technique: "和田玉整料雕琢，分层次表现山石、树木、人物，工序繁复，由宫廷造办处玉作坊完成。",
    relatedThemes: ["文人美学", "玉文化", "清代宫廷"],
    relatedArtifacts: ["铜鎏金弥勒菩萨像"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "部分山子摆件的具体题材寓意在不同研究中有不同解读。",
  },
  "外销瓷人物纹盘": {
    name: "外销瓷人物纹盘", heart: false, hall: "展厅 6", time: "14:30",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "清代 · 18世纪", country: "中国 / 出口欧洲", material: "瓷器 · 粉彩",
    confidence: "85%", confLabel: "CONFIRMED",
    ocr: "粉彩人物纹盘\n清代 · 外销瓷\n景德鎮",
    background: "18世纪景德镇大量生产专供欧洲市场的外销瓷，按照欧洲商人提供的版画或图样绘制图案，形成独特的「中西合璧」风格。",
    technique: "粉彩工艺：在已烧成的白瓷上以低温釉料彩绘，入窑二次烧制。外销瓷图案多参照欧洲版画转译。",
    relatedThemes: ["外销瓷", "中西交流", "丝绸之路贸易"],
    relatedArtifacts: ["珐琅彩西洋人物纹瓶"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "部分外销瓷盘的图案来源版画目前尚未一一核实。",
  },
  "珐琅彩西洋人物纹瓶": {
    name: "珐琅彩西洋人物纹瓶", heart: true, hall: "展厅 6", time: "14:05",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "清代 · 乾隆年间 1736–1796", country: "中国", material: "瓷器 · 珐琅彩",
    confidence: "89%", confLabel: "CONFIRMED",
    ocr: "珐琅彩西洋人物纹瓶\n清代 · 乾隆\n宫廷御制",
    background: "乾隆朝珐琅彩瓷器由宫廷造办处在景德镇素胎上精工彩绘，专供皇帝赏玩。此瓶以洛可可风格人物为主纹，展现清宫对西洋艺术的好奇与吸收。",
    technique: "珐琅彩（又称瓷胎画珐琅）：以进口珐琅料在白瓷上绘饰，色彩浓艳细腻，经低温二次烧制而成。",
    relatedThemes: ["中西融合", "清宫洛可可", "宫廷珍玩"],
    relatedArtifacts: ["外销瓷人物纹盘", "掐丝珐琅云鹤纹熏炉"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "瓶上西洋人物的具体原始版画来源尚在考证中。",
  },
  "龙泉窑青釉刻花瓶": {
    name: "龙泉窑青釉刻花瓶", heart: false, hall: "展厅 1", time: "10:34",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "宋代至元代 · 12–14世纪", country: "中国", material: "瓷器 · 龙泉青釉",
    confidence: "90%", confLabel: "CONFIRMED",
    ocr: "龙泉窑青釉刻花瓶\n宋元时期\n浙江龙泉",
    background: "龙泉窑是宋元时期中国最重要的青瓷产地，产品大量出口至东南亚、中东和非洲东岸，是海上丝绸之路的重要商品。",
    technique: "先以刻刀在素胎上刻出花纹，再施厚青釉，高温烧制后釉色呈翠绿或粉青，刻纹在釉层下若隐若现。",
    relatedThemes: ["海上丝路", "宋代青瓷", "出口贸易"],
    relatedArtifacts: ["汝窑天青釉洗", "元青花缠枝牡丹纹罐"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "部分龙泉瓷的具体窑口（大窑 / 溪口）需要进一步检测鉴定。",
  },
  "元青花缠枝牡丹纹罐": {
    name: "元青花缠枝牡丹纹罐", heart: false, hall: "展厅 2", time: "10:52",
    museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "元代 · 14世纪", country: "中国", material: "瓷器 · 钴料釉下彩",
    confidence: "92%", confLabel: "CONFIRMED",
    ocr: "元青花缠枝牡丹纹罐\n元代\n景德鎮",
    background: "元代景德镇率先大规模生产青花瓷，钴料由波斯进口（苏麻离青），其深蓝发紫的发色成为元青花的标志性特征，与明代国产钴料的清透蓝有所不同。",
    technique: "元青花胎体厚重，纹样层次丰富，常见缠枝牡丹、云龙纹等，构图繁密，呈现蒙元时代的装饰审美。",
    relatedThemes: ["波斯钴料", "元代贸易", "青花起源"],
    relatedArtifacts: ["青花缠枝莲纹大罐", "龙泉窑青釉刻花瓶"],
    aiSource: "香港故宮博物館图录 · AI 解读",
    uncertainty: "元青花的确切烧造年代和钴料产地在部分器物上仍有讨论。",
  },
};

const DEFAULT_ARTIFACT_DATA: ArtifactData = {
  name: "（未选择展品）", heart: false, hall: "—", time: "—",
  museum: "香港故宮博物館", exhibition: "紫禁城看世界", dynasty: "—", country: "—", material: "—",
  confidence: "—", confLabel: "—", ocr: "—",
  background: "点击左侧展品卡片查看详情。",
  technique: "—", relatedThemes: [], relatedArtifacts: [], aiSource: "—", uncertainty: "—",
};

// ─────────────────────────────────────────────
// Inspector Panel (shared by S2 variants)
// ─────────────────────────────────────────────
function InspectorPanel({ name }: { name: string }) {
  const data = ARTIFACT_DB[name] ?? DEFAULT_ARTIFACT_DATA;
  const isUncertain = data.confidence !== "—" && parseInt(data.confidence) < 70;

  return (
    <div className="mm-insp">
      {/* ① Large image */}
      <div style={{
        width: "100%", aspectRatio: "4/3",
        background: "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 8px,#F6F5F0 8px,#F6F5F0 16px)",
        borderRadius: 0, borderBottom: "1px solid var(--mm-border)", position: "relative", flexShrink: 0,
      }}>
        <div style={{
          position: "absolute", top: 8, right: 8,
          background: "rgba(255,255,255,.92)", borderRadius: 5, padding: "3px 8px",
          fontSize: 10, color: "var(--mm-text-3)",
        }}>拍摄于 2026-07-09 {data.time}</div>
        <div style={{
          position: "absolute", bottom: 8, left: 8,
          background: "rgba(255,255,255,.92)", borderRadius: 5, padding: "3px 8px",
          fontSize: 10, color: data.heart ? "#C0392B" : "var(--mm-text-3)",
        }}>{data.heart ? "♥ 已收藏" : "♡ 收藏"}</div>
        <div style={{
          position: "absolute", bottom: 8, right: 8,
          background: "rgba(255,255,255,.92)", borderRadius: 5, padding: "3px 8px",
          fontSize: 9, fontWeight: 600,
          color: data.confidence === "98%" ? "var(--mm-accent)" : "var(--mm-warn)",
        }}>{data.confLabel}</div>
      </div>

      <div style={{ overflowY: "auto", flex: 1 }}>
        {/* ② Basic information */}
        <div className="mm-insp-sec">
          <div className="mm-insp-sh">
            <span>基本信息</span>
          </div>
          <div className="mm-insp-obj">{data.name}</div>
          {[
            { k: "博物馆", v: data.museum },
            { k: "展览", v: data.exhibition },
            { k: "朝代 / 时期", v: data.dynasty },
            { k: "来源地", v: data.country },
            { k: "材质", v: data.material },
          ].map((row) => (
            <div key={row.k} style={{ display: "flex", gap: 6, fontSize: 11, marginBottom: 4, lineHeight: 1.4 }}>
              <span style={{ color: "var(--mm-text-3)", minWidth: 70, flexShrink: 0 }}>{row.k}</span>
              <span style={{ color: "var(--mm-text)" }}>{row.v}</span>
            </div>
          ))}
        </div>

        {/* Museum label OCR */}
        <div className="mm-insp-sec">
          <div className="mm-insp-sh">
            <span>展签文字 (OCR)</span>
            <span className="mm-chip ml">Museum label</span>
          </div>
          <div className="mm-ibox ocr">{data.ocr.split("\n").map((l, i) => <React.Fragment key={i}>{l}{i < 2 && <br />}</React.Fragment>)}</div>
        </div>

        {/* ③ Cultural interpretation */}
        <div className="mm-insp-sec">
          <div className="mm-insp-sh">
            <span>文化解读</span>
            <span className="mm-chip as">AI summary</span>
          </div>
          <div style={{ fontSize: 11.5, color: "var(--mm-text-2)", lineHeight: 1.6, marginBottom: 8 }}>{data.background}</div>
          <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginBottom: 4, fontWeight: 600 }}>制作技法</div>
          <div style={{ fontSize: 11, color: "var(--mm-text-2)", lineHeight: 1.5, marginBottom: 8 }}>{data.technique}</div>
          <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginBottom: 4, fontWeight: 600 }}>相关主题</div>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 8 }}>
            {data.relatedThemes.map((t) => (
              <span key={t} style={{
                fontSize: 10, padding: "2px 8px", borderRadius: 4,
                background: "var(--mm-accent-bg)", color: "var(--mm-accent)", fontWeight: 600,
              }}>{t}</span>
            ))}
          </div>
          <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginBottom: 4, fontWeight: 600 }}>相关展品</div>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
            {data.relatedArtifacts.map((a) => (
              <span key={a} style={{
                fontSize: 10, padding: "2px 8px", borderRadius: 4, cursor: "pointer",
                background: "var(--mm-surface-2)", color: "var(--mm-text-2)",
                border: "1px solid var(--mm-border)",
              }}>{a} →</span>
            ))}
          </div>
        </div>

        {/* ④ AI transparency */}
        <div className="mm-insp-sec">
          <div className="mm-insp-sh">
            <span>AI 透明度</span>
            <span className="mm-chip ai">AI inference</span>
          </div>
          <div style={{ display: "flex", gap: 6, fontSize: 11, marginBottom: 5, lineHeight: 1.4 }}>
            <span style={{ color: "var(--mm-text-3)", minWidth: 55, flexShrink: 0 }}>信息来源</span>
            <span style={{ color: "var(--mm-text-2)" }}>{data.aiSource}</span>
          </div>
          <div style={{ display: "flex", gap: 6, fontSize: 11, marginBottom: 5, lineHeight: 1.4 }}>
            <span style={{ color: "var(--mm-text-3)", minWidth: 55, flexShrink: 0 }}>置信度</span>
            <span style={{ fontWeight: 700, color: data.confidence === "98%" ? "var(--mm-accent)" : "var(--mm-warn)" }}>{data.confidence}</span>
          </div>
          <div className="mm-ibox aiseg" style={{ fontSize: 11, lineHeight: 1.5 }}>
            <span style={{ fontWeight: 600, color: "var(--mm-warn)" }}>⚠ 不确定性：</span> {data.uncertainty}
          </div>
        </div>

        {/* ⑤ Personal memory */}
        <div className="mm-insp-sec mm-refl">
          <div className="mm-insp-sh">
            <span>我的记忆</span>
            <span className="mm-chip mm">My memory</span>
          </div>
          <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginBottom: 6 }}>为什么拍下它？最先注意到的是什么？</div>
          <textarea placeholder="写下你当时的感受…" />
          <button className="mm-savebtn">保存反思</button>
        </div>

        <div className="mm-acts">
          <button className="mm-act-1">✓ Accept</button>
          <button className="mm-act-2">✎ Edit</button>
          <button className="mm-act-2">✕ Ignore</button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Select All helper for S2 bottom bar
// ─────────────────────────────────────────────
function S2SelectAllButton() {
  const [all, setAll] = useState(false);
  return (
    <button
      onClick={() => setAll(!all)}
      style={{
        fontSize: 12, padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontFamily: "inherit",
        fontWeight: 600, border: "1.5px solid var(--mm-border)",
        background: all ? "var(--mm-text)" : "#fff",
        color: all ? "#fff" : "var(--mm-text-2)",
        display: "flex", alignItems: "center", gap: 6,
      }}
    >
      <span style={{ fontSize: 11 }}>{all ? "✓" : "☐"}</span>
      全选素材
    </button>
  );
}

// ─────────────────────────────────────────────
// Verify Modal – shared by both organize screens
// ─────────────────────────────────────────────
const VERIFY_ITEMS = [
  { nm: "汝窑天青釉洗", cf: "45% 匹配度", time: "10:15" },
  { nm: "未识别器物残片", cf: "38% 匹配度", time: "14:20" },
];

function VerifyModal({ onClose, hint }: { onClose: () => void; hint: string }) {
  const [items, setItems] = React.useState(VERIFY_ITEMS.map((v) => ({ ...v, confirmed: false })));
  const confirm = (i: number) => setItems((prev) => prev.map((it, idx) => idx === i ? { ...it, confirmed: true } : it));
  const pending = items.filter((it) => !it.confirmed);
  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,.45)", zIndex: 900,
      display: "flex", alignItems: "center", justifyContent: "center",
    }} onClick={onClose}>
      <div style={{
        background: "#fff", borderRadius: 14, width: 420, maxHeight: "80vh",
        overflow: "hidden", display: "flex", flexDirection: "column",
        boxShadow: "0 8px 40px rgba(0,0,0,.18)",
      }} onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div style={{ padding: "18px 20px 14px", borderBottom: "1px solid var(--mm-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14 }}>需核实照片 <span style={{ fontSize: 12, color: "var(--mm-text-3)", fontWeight: 400 }}>({pending.length})</span></div>
            <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginTop: 3 }}>{hint}</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "var(--mm-text-3)", lineHeight: 1 }}>✕</button>
        </div>
        {/* Body */}
        <div style={{ overflowY: "auto", padding: "14px 20px", display: "flex", flexDirection: "column", gap: 12 }}>
          {pending.length === 0 ? (
            <div style={{ textAlign: "center", padding: "32px 0", color: "var(--mm-text-3)" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>✓</div>
              <div style={{ fontWeight: 600, fontSize: 13 }}>全部照片已确认</div>
            </div>
          ) : items.map((v, i) => v.confirmed ? null : (
            <div key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", borderRadius: 10, border: "1px dashed var(--mm-warn-border)", padding: 12, background: "#FFFDF9" }}>
              <div style={{ width: 64, height: 64, borderRadius: 8, background: "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 5px,#F6F5F0 5px,#F6F5F0 10px)", flexShrink: 0 }} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 12, marginBottom: 2 }}>{v.nm} <span style={{ color: "var(--mm-warn)", fontWeight: 900 }}>?</span></div>
                <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginBottom: 8 }}>{v.cf} · 拍摄于 {v.time}</div>
                <div style={{ display: "flex", gap: 6 }}>
                  <button className="mm-vb pri" onClick={() => confirm(i)}>确认</button>
                  <button className="mm-vb sec">换一个</button>
                  <button className="mm-vb sec">手动搜索</button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Footer */}
        <div style={{ padding: "12px 20px", borderTop: "1px solid var(--mm-border)", display: "flex", justifyContent: "flex-end" }}>
          <button className="mm-cta" onClick={onClose} style={{ fontSize: 12, padding: "7px 18px" }}>完成</button>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Organize Screen – by theme
// ─────────────────────────────────────────────
const ORGANIZE_DIMS = ["AI Story", "Dynasty / Period", "Country / Region", "Exhibition Hall"];

function OrganizeByTheme({ go, noVerify }: { go: (id: ScreenId) => void; noVerify?: boolean }) {
  const [dim, setDim] = useState("AI Story");
  const [selected, setSelected] = useState("青花缠枝莲纹大罐");
  const [verifyOpen, setVerifyOpen] = useState(false);
  return (
    <>
      <div className="mm-s2-main">
        <div className="mm-eyebrow">STEP 2 · Review &amp; Organize · 整理与分类</div>
        <div className="mm-dimbar">
          <span className="mm-dimbar-lbl">分组:</span>
          {ORGANIZE_DIMS.map((d) => (
            <div
              key={d}
              className={`mm-dim${dim === d ? " active" : ""}`}
              onClick={() => {
                setDim(d);
                if (d === "Dynasty / Period") go("s2-order");
              }}
            >{d}</div>
          ))}
          <div
            className={`mm-verifypill${noVerify ? " clear" : ""}`}
            onClick={() => !noVerify && setVerifyOpen(true)}
            style={{ cursor: noVerify ? "default" : "pointer" }}
          >
            {noVerify ? "✓ 全部已确认" : "⚠ 2 张照片待确认"}
          </div>
        </div>
        <div className="mm-cols" style={{ overflow: "hidden" }}>
          <div className="mm-col-left" style={{ flex: 1 }}>
            {[
              { title: "Blue & White Ceramics", count: noVerify ? 2 : 1, items: noVerify
                ? [{ nm: "青花缠枝莲纹大罐", cf: "97% · 展厅 2", sel: true, heart: true }, { nm: "青花云龙纹碗", cf: "93% · 展厅 2" }]
                : [{ nm: "青花缠枝莲纹大罐", cf: "97% · 展厅 2", sel: true, heart: true }] },
              { title: "Imperial Ritual Objects", count: 3, items: [
                { nm: "掐丝珐琅云鹤纹熏炉", cf: "91% · 展厅 4", heart: true },
                { nm: "铜鎏金弥勒菩萨像", cf: "88% · 展厅 5" },
                { nm: noVerify ? "玉雕山子摆件" : "汝窑天青釉洗", cf: noVerify ? "95% · 展厅 3" : "72% · 展厅 1" },
              ]},
              { title: "Cross-Cultural Exchange", count: 2, items: [
                { nm: "外销瓷人物纹盘", cf: "85% · 展厅 6" },
                { nm: "珐琅彩西洋人物纹瓶", cf: "89% · 展厅 6" },
              ]},
            ].map((g) => (
              <div key={g.title} className="mm-ggroup">
                <div className="mm-ghead">
                  <div className="mm-gtitle">{g.title}</div>
                  <div className="mm-gcount">({g.count})</div>
                </div>
                <div className="mm-grid">
                  {g.items.map((it, i) => (
                    <div key={i} className={`mm-pc${selected === it.nm ? " sel" : ""}`} onClick={() => setSelected(it.nm)}>
                      <div className="mm-pc-check">✓</div>
                      <div className="mm-pc-img" />
                      <div className={`mm-pc-heart${(it as any).heart ? " on" : ""}`}>{(it as any).heart ? "♥" : "♡"}</div>
                      <div className="mm-pc-meta">
                        <div className="mm-pc-nm">{it.nm}</div>
                        <div className="mm-pc-cf">{it.cf}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mm-s2-bottom">
          <span className="mm-s2-hint">
            {noVerify ? "全部已确认 · 将按「主题」分组生成草稿" : "将按「主题」分组生成 Memory Canvas 草稿"}
          </span>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <S2SelectAllButton />
            <button className="mm-cta" onClick={() => go("s3-select")}>生成 Memory Canvas →</button>
          </div>
        </div>
      </div>
      <InspectorPanel name={selected} />
      {verifyOpen && <VerifyModal onClose={() => setVerifyOpen(false)} hint="置信度较低，AI 不确定识别是否正确，请你确认" />}
    </>
  );
}

// ─────────────────────────────────────────────
// Organize by Order
// ─────────────────────────────────────────────
function OrganizeByOrder({ go }: { go: (id: ScreenId) => void }) {
  const [dim, setDim] = useState("Dynasty / Period");
  const [selected, setSelected] = useState("汝窑天青釉洗");
  const [verifyOpen, setVerifyOpen] = useState(false);
  return (
    <>
      <div className="mm-s2-main">
        <div className="mm-eyebrow">STEP 2 · Review &amp; Organize · 整理与分类</div>
        <div className="mm-dimbar">
          <span className="mm-dimbar-lbl">分组:</span>
          {ORGANIZE_DIMS.map((d) => (
            <div
              key={d}
              className={`mm-dim${d === dim ? " active" : ""}`}
              onClick={() => { setDim(d); if (d === "AI Story") go("s2"); if (d === "Dynasty / Period") setDim(d); }}
            >{d}</div>
          ))}
          <div
            className="mm-verifypill"
            onClick={() => setVerifyOpen(true)}
            style={{ cursor: "pointer" }}
          >⚠ 2 张照片待确认</div>
        </div>
        <div className="mm-cols">
          <div className="mm-col-left">
            {[
              { title: "宋元时期 · 10–14 世纪", count: 3, items: [
                { nm: "汝窑天青釉洗", cf: "10:15 · 展厅 1", sel: true, heart: true },
                { nm: "龙泉窑青釉刻花瓶", cf: "10:34 · 展厅 1" },
                { nm: "元青花缠枝牡丹纹罐", cf: "10:52 · 展厅 2" },
              ]},
              { title: "明代 · 15–17 世纪", count: 3, items: [
                { nm: "青花缠枝莲纹大罐", cf: "11:20 · 展厅 2", heart: true },
                { nm: "掐丝珐琅云鹤纹熏炉", cf: "11:45 · 展厅 4", heart: true },
                { nm: "铜鎏金弥勒菩萨像", cf: "12:10 · 展厅 5" },
              ]},
              { title: "清代 · 18–19 世纪", count: 3, items: [
                { nm: "珐琅彩西洋人物纹瓶", cf: "14:05 · 展厅 6", heart: true },
                { nm: "外销瓷人物纹盘", cf: "14:30 · 展厅 6" },
                { nm: "玉雕山子摆件", cf: "14:55 · 展厅 3" },
              ]},
            ].map((g) => (
              <div key={g.title} className="mm-ggroup">
                <div className="mm-ghead">
                  <div className="mm-gtitle">{g.title}</div>
                  <div className="mm-gcount">({g.count})</div>
                </div>
                <div className="mm-grid">
                  {g.items.map((it, i) => (
                    <div key={i} className={`mm-pc${selected === it.nm ? " sel" : ""}`} onClick={() => setSelected(it.nm)}>
                      <div className="mm-pc-check">✓</div>
                      <div className="mm-pc-img" />
                      <div className={`mm-pc-heart${(it as any).heart ? " on" : ""}`}>{(it as any).heart ? "♥" : "♡"}</div>
                      <div className="mm-pc-meta">
                        <div className="mm-pc-nm">{it.nm}</div>
                        <div className="mm-pc-cf">{it.cf}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mm-s2-bottom">
          <span className="mm-s2-hint">将按「拍摄顺序」分节生成 Memory Canvas 草稿</span>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <S2SelectAllButton />
            <button className="mm-cta" onClick={() => go("s3-select")}>生成 Memory Canvas →</button>
          </div>
        </div>
      </div>
      <InspectorPanel name={selected} />
      {verifyOpen && <VerifyModal onClose={() => setVerifyOpen(false)} hint="与分组维度无关，始终单独列出待确认照片" />}
    </>
  );
}

// ─────────────────────────────────────────────
// Chat Panel (loading state only)
// ─────────────────────────────────────────────
function ChatPanel({ disabled }: { disabled?: boolean }) {
  return (
    <div className="mm-chat">
      <div className="mm-chat-h">AI Assistant</div>
      <div className="mm-chat-b">
        <div className="mm-gennote" style={{ margin: "auto 0" }}>
          <div className="mm-genspin" />
          <div className="mm-gensub" style={{ textAlign: "center", lineHeight: 1.6 }}>
            {disabled ? <>笔记生成后，<br />AI 助手会在这里启动</> : "正在准备…"}
          </div>
        </div>
      </div>
      <div className="mm-chat-in">
        <div className="mm-chat-box" style={{ color: "var(--mm-text-3)" }}>生成完成后可对话…</div>
        <div className="mm-chat-send" style={{ opacity: 0.4 }}>→</div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Voice input button (inline in text areas)
// ─────────────────────────────────────────────
function VoiceButton() {
  const [recording, setRecording] = useState(false);
  return (
    <button
      onClick={() => setRecording(!recording)}
      title="语音输入"
      style={{
        position: "absolute", right: 8, bottom: 8, width: 26, height: 26,
        borderRadius: "50%", border: "none", cursor: "pointer",
        background: recording ? "#E74C3C" : "var(--mm-surface-2)",
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 13, lineHeight: 1, transition: "all .15s",
        boxShadow: recording ? "0 0 0 3px rgba(231,76,60,.2)" : "0 1px 3px rgba(0,0,0,.1)",
        transform: "none",
      }}
    >{recording ? "⏹" : "🎙"}</button>
  );
}

// ─────────────────────────────────────────────
// AI Action Row (reusable — never auto-writes)
// ─────────────────────────────────────────────
function AIActionRow({ addLabel = "+ Add to Canvas", onWhy }: { addLabel?: string; onWhy?: boolean }) {
  return (
    <div style={{ display: "flex", gap: 5, marginTop: 10, flexWrap: "wrap" }}>
      <button style={{
        fontSize: 10.5, padding: "5px 10px", borderRadius: 6, cursor: "pointer",
        background: "var(--mm-accent)", color: "#fff", border: "none", fontWeight: 600, fontFamily: "inherit",
      }}>{addLabel}</button>
      <button style={{
        fontSize: 10.5, padding: "5px 10px", borderRadius: 6, cursor: "pointer",
        background: "#fff", color: "var(--mm-text-2)", border: "1px solid var(--mm-border)", fontFamily: "inherit",
      }}>Ignore</button>
      {onWhy && (
        <button style={{
          fontSize: 10.5, padding: "5px 10px", borderRadius: 6, cursor: "pointer",
          background: "#fff", color: "var(--mm-text-3)", border: "1px solid var(--mm-border)", fontFamily: "inherit",
        }}>Why? ↗</button>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// AI Panel: Tab 1 — Reflection
// ─────────────────────────────────────────────
// AI Panel: Tab 1 — Reflect & Questions (merged)
// ─────────────────────────────────────────────
const ALL_AI_PROMPTS = [
  { q: "你拍了许多青花瓷器。最先吸引你的是：颜色、纹样，还是历史意义？", artifact: "青花缠枝莲纹大罐", depth: "个人感受" },
  { q: "掐丝珐琅的工艺极为繁复，你站在它面前时，脑海中浮现了什么？", artifact: "掐丝珐琅云鹤纹熏炉", depth: "工艺体验" },
  { q: "你在三个博物馆都拍了青花瓷。你对这种风格的理解，有没有随着参观而改变？", artifact: "跨馆规律", depth: "个人成长" },
  { q: "龙纹同时出现在宫廷瓷器和外销瓷中。在你眼里，这两种龙纹有什么不同？", artifact: "青花云龙纹碗", depth: "文化符号" },
  { q: "如果只能把今天看到的一件展品带回家，你会选哪件，为什么？", artifact: "个人收藏", depth: "个人意义" },
];

function ReflectionTab() {
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState<Record<number, boolean>>({});
  const [dismissed, setDismissed] = useState<number[]>([]);

  const setAnswer = (i: number, v: string) => setAnswers((prev) => ({ ...prev, [i]: v }));
  const submit = (i: number) => setSubmitted((prev) => ({ ...prev, [i]: true }));
  const dismiss = (i: number) => setDismissed((prev) => [...prev, i]);

  const visible = ALL_AI_PROMPTS.filter((_, i) => !dismissed.includes(i));

  return (
    <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{
        fontSize: 10, color: "var(--mm-text-3)", lineHeight: 1.5,
        background: "var(--mm-surface-2)", borderRadius: 6, padding: "6px 10px",
      }}>
        AI 只提问，你来决定是否把回答拖入笔记。
      </div>

      {visible.map((item, idx) => {
        const i = ALL_AI_PROMPTS.indexOf(item);
        const ans = answers[i] || "";
        const done = submitted[i];
        return (
          <DraggableAICard key={i} type="question" text={`AI 提问: "${item.q}"\n我的回答: ${ans}`}>
            <div style={{ border: "1px solid var(--mm-border)", borderRadius: 10, padding: "11px 12px", background: "#fff" }}>
              {/* Header row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: 14, height: 14, borderRadius: "50%", background: "var(--mm-accent)",
                    color: "#fff", fontSize: 7, fontWeight: 700,
                  }}>AI</span>
                  <span style={{ fontSize: 9, color: "var(--mm-text-3)" }}>{item.artifact}</span>
                </div>
                <span style={{
                  fontSize: 9, padding: "2px 6px", borderRadius: 4, fontWeight: 600,
                  background: "#F0EEFF", color: "#5A4FA0",
                }}>{item.depth}</span>
              </div>

              {/* Question */}
              <div style={{
                fontSize: 11.5, lineHeight: 1.65, color: "var(--mm-text)", marginBottom: 8,
                background: "var(--mm-surface-2)", borderRadius: 7, padding: "8px 10px",
              }}>
                {item.q}
              </div>

              {/* Answer */}
              {!done ? (
                <>
                  <div style={{ position: "relative" }}>
                    <textarea
                      value={ans}
                      onChange={(e) => setAnswer(i, e.target.value)}
                      placeholder="写下你的想法…（不会自动写入画布）"
                      style={{
                        width: "100%", border: "1px solid var(--mm-border)", borderRadius: 7,
                        padding: "7px 9px 30px 9px", fontSize: 11, fontFamily: "inherit",
                        color: "var(--mm-text-2)", resize: "none", height: 60,
                        background: "#FFFDF8", boxSizing: "border-box",
                      }}
                    />
                    <VoiceButton />
                  </div>
                  <div style={{ display: "flex", gap: 5, marginTop: 6 }}>
                    {ans.trim() && (
                      <button
                        onClick={() => submit(i)}
                        style={{
                          fontSize: 10, padding: "4px 9px", borderRadius: 5, cursor: "pointer",
                          background: "var(--mm-accent)", color: "#fff", border: "none", fontWeight: 600, fontFamily: "inherit",
                        }}
                      >确认 →</button>
                    )}
                    <button
                      onClick={() => dismiss(i)}
                      style={{
                        fontSize: 10, padding: "4px 9px", borderRadius: 5, cursor: "pointer",
                        background: "#fff", color: "var(--mm-text-3)", border: "1px solid var(--mm-border)", fontFamily: "inherit",
                      }}
                    >跳过</button>
                  </div>
                </>
              ) : (
                <>
                  <div style={{
                    background: "#F0F9F6", border: "1px solid var(--mm-accent)", borderRadius: 7,
                    padding: "8px 10px", fontSize: 11, lineHeight: 1.6, color: "var(--mm-text)", marginBottom: 6,
                  }}>
                    <div style={{ fontSize: 9, color: "var(--mm-accent)", marginBottom: 3, fontWeight: 600 }}>我的回答</div>
                    {ans}
                  </div>
                  <AIActionRow addLabel="+ 拖入笔记" />
                </>
              )}
            </div>
          </DraggableAICard>
        );
      })}

      {visible.length === 0 && (
        <div style={{ textAlign: "center", padding: "20px 0", fontSize: 12, color: "var(--mm-text-3)" }}>
          全部问题已完成。<br />
          <button style={{
            marginTop: 8, fontSize: 11, color: "var(--mm-accent)", background: "none",
            border: "none", cursor: "pointer", fontFamily: "inherit",
          }} onClick={() => setDismissed([])}>← 重新开始</button>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// AI Panel: Tab 2 — Cultural Connections
// ─────────────────────────────────────────────
function ConnectionsTab() {
  const [expanded, setExpanded] = useState<number | null>(null);

  const connections = [
    {
      museum: "British Museum",
      city: "London",
      date: "2023-09-15",
      artifact: "Chinese Blue & White Porcelain Plate",
      period: "Ming Dynasty · c. 1450",
      reason: "Both artifacts show the global circulation and influence of Chinese blue-and-white ceramic techniques.",
      tags: ["Shared technique", "Similar motif"],
    },
    {
      museum: "Louvre Museum",
      city: "Paris",
      date: "2022-11-03",
      artifact: "Islamic Blue & White Ceramic Bowl",
      period: "Mamluk period · 14th c.",
      reason: "Both reveal how blue-and-white ceramic aesthetics travelled across cultures via the Silk Road.",
      tags: ["Historical relationship", "User interest pattern"],
    },
  ];

  const tagColor: Record<string, string> = {
    "Shared technique": "#EAE7DC",
    "Similar motif": "#E1F5EE",
    "Historical relationship": "#FDF3E7",
    "User interest pattern": "#F0EEFF",
  };
  const tagText: Record<string, string> = {
    "Shared technique": "#6B6350",
    "Similar motif": "#0F6E56",
    "Historical relationship": "#9A6B2F",
    "User interest pattern": "#5A4FA0",
  };

  return (
    <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: 0 }}>
      {/* Header callout */}
      <div style={{
        background: "linear-gradient(135deg, #FBFEFD 0%, #F0F9F6 100%)",
        border: "1px solid var(--mm-accent)", borderRadius: 10, padding: "12px 13px", marginBottom: 16,
      }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: "var(--mm-accent)", marginBottom: 4, display: "flex", alignItems: "center", gap: 6 }}>
          <span>🔗</span> AI Cultural Connection Found
        </div>
        <div style={{ fontSize: 11, color: "var(--mm-text)", lineHeight: 1.5, fontWeight: 600 }}>
          Your Blue-and-White Journey
        </div>
        <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginTop: 2 }}>
          AI discovered connections across {connections.length + 1} museums in your visit history
        </div>
      </div>

      {/* Visual connection chain */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "stretch" }}>

        {/* Current artifact node */}
        <div style={{
          border: "2px solid var(--mm-accent)", borderRadius: 10, padding: "11px 12px",
          background: "#FBFEFD", position: "relative",
        }}>
          <div style={{ fontSize: 9, fontWeight: 700, color: "var(--mm-accent)", letterSpacing: ".06em", marginBottom: 6 }}>CURRENT VISIT</div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <div style={{
              width: 44, height: 44, borderRadius: 6, flexShrink: 0,
              background: "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 5px,#F6F5F0 5px,#F6F5F0 10px)",
              border: "1px solid var(--mm-border)",
            }} />
            <div>
              <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginBottom: 1 }}>香港故宮博物館</div>
              <div style={{ fontSize: 11.5, fontWeight: 700, lineHeight: 1.3 }}>永乐青花龙纹瓷瓶</div>
              <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>
                {["明代", "景德鎮御窯", "青花"].map((tag) => (
                  <span key={tag} style={{
                    fontSize: 9, padding: "1px 6px", borderRadius: 4,
                    background: "var(--mm-accent-bg)", color: "var(--mm-accent)", fontWeight: 600,
                  }}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Connection nodes */}
        {connections.map((c, i) => (
          <React.Fragment key={i}>
            {/* Connector */}
            <div style={{ display: "flex", alignItems: "center", flexDirection: "column", padding: "3px 0", gap: 0 }}>
              <div style={{ width: 1.5, height: 10, background: "var(--mm-border)" }} />
              <div style={{
                fontSize: 9.5, color: "var(--mm-text-3)", background: "#fff",
                border: "1px solid var(--mm-border)", borderRadius: 10,
                padding: "2px 8px", whiteSpace: "nowrap",
              }}>
                {c.tags[0]}
              </div>
              <div style={{ width: 1.5, height: 10, background: "var(--mm-border)" }} />
              <div style={{ fontSize: 10, color: "var(--mm-text-3)", lineHeight: 1 }}>↓</div>
            </div>

            {/* Connection card */}
            <div style={{
              border: "1px solid var(--mm-border)", borderRadius: 10, padding: "11px 12px",
              background: "#fff", cursor: "pointer",
            }} onClick={() => setExpanded(expanded === i ? null : i)}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 6, flexShrink: 0,
                  background: "repeating-linear-gradient(45deg,#F0EDE5,#F0EDE5 5px,#FAF9F5 5px,#FAF9F5 10px)",
                  border: "1px solid var(--mm-border)",
                }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginBottom: 1 }}>
                    {c.museum} · {c.city}
                    <span style={{ marginLeft: 5, fontSize: 9, color: "var(--mm-text-3)" }}>📅 {c.date}</span>
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.3 }}>{c.artifact}</div>
                  <div style={{ fontSize: 9.5, color: "var(--mm-text-3)", marginTop: 1 }}>{c.period}</div>
                </div>
                <div style={{ fontSize: 11, color: "var(--mm-text-3)", flexShrink: 0 }}>
                  {expanded === i ? "▲" : "▼"}
                </div>
              </div>

              {/* Tags */}
              <div style={{ display: "flex", gap: 4, marginTop: 8, flexWrap: "wrap" }}>
                {c.tags.map((tag) => (
                  <span key={tag} style={{
                    fontSize: 9, padding: "2px 7px", borderRadius: 4,
                    background: tagColor[tag] || "var(--mm-surface-2)",
                    color: tagText[tag] || "var(--mm-text-2)",
                    fontWeight: 600,
                  }}>{tag}</span>
                ))}
              </div>

              {/* Expanded reason */}
              {expanded === i && (
                <div style={{
                  marginTop: 10, padding: "9px 10px", borderRadius: 7,
                  background: "var(--mm-surface-2)", fontSize: 11, color: "var(--mm-text-2)", lineHeight: 1.6,
                }}>
                  <div style={{ fontSize: 9, color: "var(--mm-text-3)", marginBottom: 4, fontWeight: 600 }}>WHY AI CONNECTED THESE</div>
                  {c.reason}
                </div>
              )}

              {/* Actions */}
              {expanded === i && (
                <div style={{ marginTop: 8, display: "flex", gap: 5, flexWrap: "wrap" }}>
                  <button style={{
                    fontSize: 10, padding: "4px 9px", borderRadius: 5, cursor: "pointer",
                    background: "var(--mm-accent)", color: "#fff", border: "none", fontWeight: 600, fontFamily: "inherit",
                  }}>+ Add to Canvas</button>
                  <button style={{
                    fontSize: 10, padding: "4px 9px", borderRadius: 5, cursor: "pointer",
                    background: "#fff", color: "var(--mm-text-2)", border: "1px solid var(--mm-border)", fontFamily: "inherit",
                  }}>View Artifact</button>
                  <button style={{
                    fontSize: 10, padding: "4px 9px", borderRadius: 5, cursor: "pointer",
                    background: "#fff", color: "var(--mm-text-3)", border: "1px solid var(--mm-border)", fontFamily: "inherit",
                  }}>Why? ↗</button>
                </div>
              )}
            </div>
          </React.Fragment>
        ))}

        {/* Connector after last */}
        <div style={{ display: "flex", alignItems: "center", flexDirection: "column", padding: "3px 0" }}>
          <div style={{ width: 1.5, height: 14, background: "var(--mm-border)" }} />
        </div>

        {/* Theme synthesis card — draggable */}
        <DraggableAICard
          type="connection"
          text={"How blue-and-white ceramic technology travelled across cultures — from Chinese kilns, through the Islamic world, to European markets."}
        >
          <div style={{
            border: "1px dashed var(--mm-accent)", borderRadius: 10, padding: "12px 13px",
            background: "linear-gradient(135deg,#FBFEFD,#F0F9F6)",
          }}>
            <div style={{ fontSize: 9.5, color: "var(--mm-accent)", fontWeight: 700, marginBottom: 5, letterSpacing: ".04em" }}>AI THEME SYNTHESIS</div>
            <div style={{ fontSize: 11.5, color: "var(--mm-text)", lineHeight: 1.6, fontStyle: "italic" }}>
              "How blue-and-white ceramic technology travelled across cultures — from Chinese kilns, through the Islamic world, to European markets."
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <AIActionRow addLabel="+ Add this connection to my canvas" onWhy />
          </div>
        </DraggableAICard>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// AI Assistant Panel (2 tabs: Reflect & Questions merged, Cultural Connections)
// ─────────────────────────────────────────────
type AIPanelTab = "reflection" | "connections";
const AIDragContext = React.createContext<((b: DroppedBlock) => void) | null>(null);

function DraggableAICard({ type, text, children }: { type: DroppedBlock["type"]; text: string; children: React.ReactNode }) {
  const [dragging, setDragging] = useState(false);
  return (
    <div
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData("ai-block", JSON.stringify({ type, text }));
        setDragging(true);
      }}
      onDragEnd={() => setDragging(false)}
      style={{
        opacity: dragging ? 0.5 : 1,
        cursor: "grab",
        transition: "opacity .15s",
      }}
    >
      {/* Drag handle hint */}
      <div style={{ fontSize: 9, color: "var(--mm-text-3)", marginBottom: 3, display: "flex", alignItems: "center", gap: 4 }}>
        <span style={{ letterSpacing: 1 }}>⠿</span> 拖入笔记
      </div>
      {children}
    </div>
  );
}

function AIAssistantPanel({ onDragBlock }: { onDragBlock?: (b: DroppedBlock) => void }) {
  const [tab, setTab] = useState<AIPanelTab>("reflection");

  const tabs: { id: AIPanelTab; label: string; badge?: string }[] = [
    { id: "reflection", label: "Reflect & Ask", badge: "5" },
    { id: "connections", label: "Cultural Connections", badge: "2" },
  ];

  return (
    <div style={{
      width: 330, borderLeft: "1px solid var(--mm-border)", display: "flex",
      flexDirection: "column", background: "#fff", flexShrink: 0,
    }}>
      {/* Header */}
      <div style={{
        padding: "12px 16px 0", borderBottom: "1px solid var(--mm-border)", flexShrink: 0,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 10 }}>
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 18, height: 18, borderRadius: "50%", background: "var(--mm-accent)",
            color: "#fff", fontSize: 9, fontWeight: 700,
          }}>AI</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: "var(--mm-text)" }}>AI Assistant</span>
          <span style={{ fontSize: 10, color: "var(--mm-text-3)", marginLeft: "auto" }}>
            Never auto-writes ·{" "}
            <span style={{ color: "var(--mm-accent)", fontWeight: 600 }}>you decide</span>
          </span>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 0 }}>
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                fontSize: 11, padding: "7px 11px", border: "none", background: "none",
                cursor: "pointer", fontFamily: "inherit",
                color: tab === t.id ? "var(--mm-text)" : "var(--mm-text-3)",
                fontWeight: tab === t.id ? 700 : 400,
                borderBottom: tab === t.id ? "2.5px solid var(--mm-text)" : "2.5px solid transparent",
                display: "flex", alignItems: "center", gap: 4, whiteSpace: "nowrap",
              }}
            >
              {t.label}
              {t.badge && (
                <span style={{
                  fontSize: 9, padding: "1px 5px", borderRadius: 8,
                  background: tab === t.id ? "var(--mm-accent)" : "var(--mm-surface-2)",
                  color: tab === t.id ? "#fff" : "var(--mm-text-3)",
                  fontWeight: 700,
                }}>{t.badge}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <AIDragContext.Provider value={onDragBlock || null}>
        <div style={{ flex: 1, overflowY: "auto" }}>
          {tab === "reflection" && <ReflectionTab />}
          {tab === "connections" && <ConnectionsTab />}
        </div>
      </AIDragContext.Provider>
    </div>
  );
}

// ─────────────────────────────────────────────
// Photo Gallery Mosaic (per note section)
// ─────────────────────────────────────────────
type PhotoItem = { cap: string; wide?: boolean };

const NOTE_PICKER_PHOTOS = [
  "青花缠枝莲纹大罐", "青花云龙纹碗", "掐丝珐琅云鹤纹熏炉",
  "铜鎏金弥勒菩萨像", "汝窑天青釉洗", "玉雕山子摆件",
  "外销瓷人物纹盘", "珐琅彩西洋人物纹瓶", "龙泉窑青釉刻花瓶",
  "元青花缠枝牡丹纹罐",
];

function NotePhotoPickerModal({ onClose }: { onClose: () => void }) {
  const [sel, setSel] = useState<number[]>([]);
  const toggle = (i: number) => setSel((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);
  const allSel = sel.length === NOTE_PICKER_PHOTOS.length;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.5)", zIndex: 900, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "#fff", borderRadius: 14, width: 440, maxHeight: "76vh", display: "flex", flexDirection: "column", boxShadow: "0 8px 40px rgba(0,0,0,.2)" }} onClick={(e) => e.stopPropagation()}>
        <div style={{ padding: "14px 16px 11px", borderBottom: "1px solid var(--mm-border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ fontWeight: 700, fontSize: 13 }}>选择照片添加到图集</div>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button
              onClick={() => setSel(allSel ? [] : NOTE_PICKER_PHOTOS.map((_, i) => i))}
              style={{ fontSize: 10.5, padding: "3px 10px", borderRadius: 5, cursor: "pointer", border: "1px solid var(--mm-border)", background: allSel ? "var(--mm-accent)" : "#fff", color: allSel ? "#fff" : "var(--mm-text-2)", fontFamily: "inherit", fontWeight: 600 }}
            >{allSel ? "✓ 全选" : "全选"}</button>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "var(--mm-text-3)" }}>✕</button>
          </div>
        </div>
        <div style={{ overflowY: "auto", padding: 12, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 7 }}>
          {NOTE_PICKER_PHOTOS.map((nm, i) => {
            const on = sel.includes(i);
            return (
              <div key={i} onClick={() => toggle(i)} style={{ cursor: "pointer", borderRadius: 8, overflow: "hidden", border: `2px solid ${on ? "var(--mm-accent)" : "var(--mm-border)"}`, position: "relative" }}>
                <div style={{ aspectRatio: "1/1", background: i % 2 === 0 ? "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 6px,#F6F5F0 6px,#F6F5F0 12px)" : "repeating-linear-gradient(135deg,#E8E5DC,#E8E5DC 6px,#F0EEE8 6px,#F0EEE8 12px)" }} />
                {on && <div style={{ position: "absolute", top: 4, left: 4, width: 16, height: 16, borderRadius: "50%", background: "var(--mm-accent)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 9, fontWeight: 700 }}>✓</div>}
                <div style={{ padding: "4px 5px", fontSize: 8.5, color: "var(--mm-text-3)", lineHeight: 1.3, background: "#fff" }}>{nm}</div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: "10px 16px", borderTop: "1px solid var(--mm-border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "var(--mm-text-3)" }}>已选 {sel.length} 张</span>
          <button
            className="mm-cta"
            style={{ fontSize: 12, padding: "6px 16px", opacity: sel.length === 0 ? 0.45 : 1, pointerEvents: sel.length === 0 ? "none" : "auto" }}
            onClick={onClose}
          >添加到图集 →</button>
        </div>
      </div>
    </div>
  );
}

function PhotoGalleryAddMenu() {
  const [open, setOpen] = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <button
        onClick={() => setOpen(!open)}
        title="添加内容"
        style={{
          width: 28, height: 28, borderRadius: "50%", border: "1.5px dashed var(--mm-border)",
          background: "#fff", cursor: "pointer", fontSize: 16, lineHeight: 1,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "var(--mm-text-3)", flexShrink: 0, transition: "all .15s",
        }}
      >+</button>
      {open && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 49 }} onClick={() => setOpen(false)} />
          <div style={{
            position: "absolute", top: 34, left: 0, zIndex: 50,
            background: "#fff", border: "1px solid var(--mm-border)", borderRadius: 10,
            boxShadow: "0 4px 18px rgba(0,0,0,.12)", minWidth: 150, overflow: "hidden",
          }}>
            {[
              { icon: "🖼", label: "添加图片", action: () => { setOpen(false); setShowPicker(true); } },
              { icon: "✏️", label: "添加文字", action: () => setOpen(false) },
              { icon: "✦", label: "AI 解读", action: () => setOpen(false) },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                style={{
                  display: "flex", alignItems: "center", gap: 8, width: "100%",
                  padding: "9px 14px", border: "none", background: "none",
                  cursor: "pointer", fontSize: 12, fontFamily: "inherit",
                  color: "var(--mm-text)", textAlign: "left",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "var(--mm-surface-2)")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
              >
                <span style={{ fontSize: 14 }}>{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </>
      )}
      {showPicker && <NotePhotoPickerModal onClose={() => setShowPicker(false)} />}
    </div>
  );
}

function PhotoGallery({ photos }: { photos: PhotoItem[] }) {
  const [expanded, setExpanded] = useState(false);
  const visible = expanded ? photos : photos.slice(0, 4);
  const hidden = photos.length - 4;

  // Simple mosaic: first photo wide if odd count, rest in a 3-col grid
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 5 }}>
        {visible.map((p, i) => {
          const isFeature = i === 0 && photos.length >= 3;
          return (
            <div
              key={i}
              style={{
                gridColumn: isFeature ? "1 / 3" : "auto",
                gridRow: isFeature ? "1 / 3" : "auto",
                position: "relative", borderRadius: 6, overflow: "hidden",
                aspectRatio: isFeature ? "4/3" : "1/1",
                background: i % 2 === 0
                  ? "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 6px,#F6F5F0 6px,#F6F5F0 12px)"
                  : "repeating-linear-gradient(135deg,#E8E5DC,#E8E5DC 6px,#F0EEE8 6px,#F0EEE8 12px)",
                cursor: "pointer",
              }}
            >
              {/* last visible card with overflow count */}
              {!expanded && i === 3 && hidden > 0 && (
                <div
                  onClick={() => setExpanded(true)}
                  style={{
                    position: "absolute", inset: 0, background: "rgba(0,0,0,.45)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: "#fff", fontSize: 20, fontWeight: 700,
                  }}
                >+{hidden}</div>
              )}
              <div style={{
                position: "absolute", bottom: 0, left: 0, right: 0,
                background: "linear-gradient(transparent, rgba(0,0,0,.5))",
                padding: "10px 7px 5px",
              }}>
                <div style={{ fontSize: 9.5, color: "rgba(255,255,255,.88)", lineHeight: 1.3 }}>{p.cap}</div>
              </div>
            </div>
          );
        })}
      </div>
      {expanded && (
        <button
          onClick={() => setExpanded(false)}
          style={{
            marginTop: 5, fontSize: 10.5, color: "var(--mm-text-3)", background: "none",
            border: "none", cursor: "pointer", fontFamily: "inherit",
          }}
        >收起 ▲</button>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Dropped AI block inside note
// ─────────────────────────────────────────────
type DroppedBlock = { type: "connection" | "question" | "reflection"; text: string };

function DroppedAIBlock({ block, onRemove }: { block: DroppedBlock; onRemove: () => void }) {
  const colors: Record<DroppedBlock["type"], { bg: string; border: string; label: string; labelColor: string }> = {
    connection: { bg: "#F0F9F6", border: "var(--mm-accent)", label: "AI 文化关联", labelColor: "var(--mm-accent)" },
    question: { bg: "#F0EEFF", border: "#8A7BD4", label: "AI 提问", labelColor: "#5A4FA0" },
    reflection: { bg: "#FFFDF8", border: "var(--mm-border)", label: "我的反思", labelColor: "var(--mm-text-3)" },
  };
  const c = colors[block.type];
  return (
    <div style={{
      border: `1.5px solid ${c.border}`, borderRadius: 8, padding: "10px 12px",
      background: c.bg, marginBottom: 10, position: "relative",
    }}>
      <div style={{ fontSize: 9.5, fontWeight: 700, color: c.labelColor, marginBottom: 5 }}>{c.label} · 已拖入画布</div>
      <div style={{ fontSize: 12, color: "var(--mm-text)", lineHeight: 1.6 }}>{block.text}</div>
      <button
        onClick={onRemove}
        style={{
          position: "absolute", top: 6, right: 8, fontSize: 11, color: "var(--mm-text-3)",
          background: "none", border: "none", cursor: "pointer",
        }}
      >✕</button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Note Drop Zone
// ─────────────────────────────────────────────
function NoteDropZone({ onDrop }: { onDrop: (block: DroppedBlock) => void }) {
  const [over, setOver] = useState(false);
  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        const raw = e.dataTransfer.getData("ai-block");
        if (raw) {
          try { onDrop(JSON.parse(raw)); } catch {}
        }
      }}
      style={{
        border: `1.5px dashed ${over ? "var(--mm-accent)" : "var(--mm-border)"}`,
        borderRadius: 8, padding: "10px 14px", marginBottom: 10,
        background: over ? "var(--mm-accent-bg)" : "transparent",
        fontSize: 11, color: over ? "var(--mm-accent)" : "var(--mm-text-3)",
        textAlign: "center", transition: "all .15s", cursor: "default",
      }}
    >
      {over ? "松开即可放入笔记 ↓" : "⠿ 将 AI 关联卡或提问拖放到此处"}
    </div>
  );
}

// ─────────────────────────────────────────────
// Floating text toolbar
// ─────────────────────────────────────────────
function FloatingToolbar({ visible, onAskAI }: { visible: boolean; onAskAI: () => void }) {
  if (!visible) return null;
  return (
    <div style={{
      position: "absolute", top: -38, left: "50%", transform: "translateX(-50%)",
      background: "#1A1A1A", borderRadius: 8, padding: "5px 8px",
      display: "flex", gap: 2, alignItems: "center", zIndex: 20,
      boxShadow: "0 4px 16px rgba(0,0,0,.2)", whiteSpace: "nowrap",
    }}>
      {["B", "I", "U", "—", "🖍", "—"].map((btn, i) =>
        btn === "—" ? (
          <div key={i} style={{ width: 1, height: 14, background: "rgba(255,255,255,.2)", margin: "0 2px" }} />
        ) : (
          <button key={i} style={{
            fontSize: btn === "🖍" ? 12 : 11, fontWeight: btn === "B" ? 700 : btn === "I" ? 400 : 400,
            fontStyle: btn === "I" ? "italic" : "normal",
            textDecoration: btn === "U" ? "underline" : "none",
            color: "#fff", background: "none", border: "none", cursor: "pointer",
            padding: "2px 5px", borderRadius: 4,
          }}>{btn}</button>
        )
      )}
      <div style={{ width: 1, height: 14, background: "rgba(255,255,255,.2)", margin: "0 2px" }} />
      <button
        onClick={onAskAI}
        style={{
          fontSize: 10, color: "#7FD4BB", background: "rgba(127,212,187,.12)", border: "none",
          cursor: "pointer", padding: "2px 7px", borderRadius: 4, fontWeight: 600, fontFamily: "inherit",
        }}
      >Ask AI ✦</button>
      <button style={{
        fontSize: 10, color: "#BBA7FF", background: "rgba(187,167,255,.12)", border: "none",
        cursor: "pointer", padding: "2px 7px", borderRadius: 4, fontWeight: 600, fontFamily: "inherit",
      }}>Connect 🔗</button>
    </div>
  );
}

// ─────────────────────────────────────────────
// Editable text block (with floating toolbar)
// ─────────────────────────────────────────────
function EditableBlock({ tag, children, aiChip }: { tag: "mine" | "aigen"; children: React.ReactNode; aiChip?: boolean }) {
  const [showToolbar, setShowToolbar] = useState(false);
  const [aiExpanded, setAiExpanded] = useState(false);
  return (
    <div
      className={`mm-block ${tag}`}
      style={{ position: "relative", cursor: "text" }}
      onMouseUp={() => {
        const sel = window.getSelection();
        if (sel && sel.toString().length > 0) setShowToolbar(true);
        else setShowToolbar(false);
      }}
      onMouseLeave={() => setShowToolbar(false)}
    >
      <FloatingToolbar visible={showToolbar} onAskAI={() => { setShowToolbar(false); setAiExpanded(true); }} />
      <span className={`mm-block-tag mm-chip ${tag === "mine" ? "mm" : "ai"}`}>
        {tag === "mine" ? "我的文字" : "AI 解读 · 可删"}
      </span>
      <span className="mm-block-ops">✎ · ⠿ · ✕</span>
      {children}
      {aiExpanded && (
        <div style={{
          marginTop: 10, padding: "8px 10px", borderRadius: 6,
          background: "rgba(15,110,86,.07)", border: "1px solid var(--mm-accent)",
          fontSize: 11, color: "var(--mm-text-2)", lineHeight: 1.6,
        }}>
          <div style={{ fontSize: 9.5, color: "var(--mm-accent)", fontWeight: 700, marginBottom: 4 }}>✦ AI · 跨馆关联</div>
          你在大英博物馆也拍过蓝色陶瓷——两次体验的感受有什么不同？
          <div style={{ marginTop: 6, display: "flex", gap: 5 }}>
            <button style={{
              fontSize: 10, padding: "3px 8px", borderRadius: 5, cursor: "pointer",
              background: "var(--mm-accent)", color: "#fff", border: "none", fontFamily: "inherit", fontWeight: 600,
            }}>加入笔记</button>
            <button onClick={() => setAiExpanded(false)} style={{
              fontSize: 10, padding: "3px 8px", borderRadius: 5, cursor: "pointer",
              background: "#fff", color: "var(--mm-text-3)", border: "1px solid var(--mm-border)", fontFamily: "inherit",
            }}>关闭</button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─────────────────────────────────────────────
// Scrapbook mode layout
// ─────────────────────────────────────────────
function ScrapbookView({ addBlock, droppedBlocks, removeBlock }: {
  addBlock: (b: DroppedBlock) => void;
  droppedBlocks: DroppedBlock[];
  removeBlock: (i: number) => void;
}) {
  const cards = [
    { type: "photo", w: 2, h: 2, content: "青花缠枝莲纹大罐", sub: "展厅 2 · ♥" },
    { type: "text", w: 1, h: 1, content: "蓝白之间的对比，有一种既克制又张扬的美感。", sub: "我的文字" },
    { type: "photo", w: 1, h: 1, content: "掐丝珐琅云鹤纹熏炉", sub: "展厅 4" },
    { type: "ai", w: 2, h: 1, content: "AI 关联：青花纹样受波斯影响，后经丝路向西传播，成为明代外销瓷主要风格。", sub: "AI 洞察" },
    { type: "photo", w: 1, h: 1, content: "珐琅彩西洋人物纹瓶", sub: "展厅 6" },
    { type: "photo", w: 1, h: 1, content: "外销瓷人物纹盘", sub: "展厅 6" },
    { type: "text", w: 2, h: 1, content: "瓶身上的西洋人物穿着洛可可服饰——但器型是纯粹的中国式。", sub: "我的文字" },
    { type: "connection", w: 1, h: 2, content: "文化关联\n香港故宫 ↔ 大英博物馆\n共同主题：青花瓷的全球旅行", sub: "AI 关联" },
  ];

  const typeStyle = {
    photo: { bg: "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 5px,#F6F5F0 5px,#F6F5F0 10px)", color: "#fff", labelBg: "rgba(0,0,0,.4)" },
    text: { bg: "#FFFDF8", color: "var(--mm-text)", labelBg: "transparent" },
    ai: { bg: "var(--mm-accent-bg)", color: "var(--mm-text)", labelBg: "transparent" },
    connection: { bg: "linear-gradient(135deg,#F0F9F6,#E1F5EE)", color: "var(--mm-text)", labelBg: "transparent" },
  };

  return (
    <div style={{ padding: "20px", flex: 1, overflowY: "auto" }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12, maxWidth: 820, margin: "0 auto" }}>
        {cards.map((c, i) => {
          const ts = typeStyle[c.type as keyof typeof typeStyle] || typeStyle.text;
          const isPhoto = c.type === "photo";
          return (
            <div
              key={i}
              style={{
                gridColumn: `span ${c.w}`, gridRow: `span ${c.h}`,
                background: ts.bg, borderRadius: 10,
                border: c.type === "ai" ? "1px solid var(--mm-accent)" : c.type === "connection" ? "1.5px solid var(--mm-accent)" : "1px solid var(--mm-border)",
                padding: isPhoto ? 0 : "12px 13px", overflow: "hidden", position: "relative",
                minHeight: c.h === 2 ? 180 : 88,
                boxShadow: "0 2px 8px rgba(0,0,0,.05)",
              }}
            >
              {isPhoto && (
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "14px 10px 8px", background: "linear-gradient(transparent, rgba(0,0,0,.55))" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#fff" }}>{c.content}</div>
                  <div style={{ fontSize: 9.5, color: "rgba(255,255,255,.7)" }}>{c.sub}</div>
                </div>
              )}
              {!isPhoto && (
                <>
                  <div style={{ fontSize: 9, fontWeight: 700, color: c.type === "ai" || c.type === "connection" ? "var(--mm-accent)" : "var(--mm-text-3)", marginBottom: 6, letterSpacing: ".04em" }}>
                    {c.sub.toUpperCase()}
                  </div>
                  <div style={{ fontSize: 12, color: ts.color, lineHeight: 1.55, whiteSpace: "pre-line" }}>{c.content}</div>
                </>
              )}
              <div style={{ position: "absolute", top: 6, right: 6, fontSize: 9, color: isPhoto ? "rgba(255,255,255,.6)" : "var(--mm-text-3)", cursor: "grab" }}>⠿</div>
            </div>
          );
        })}

        {/* Drop zone */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const raw = e.dataTransfer.getData("ai-block");
            if (raw) { try { addBlock(JSON.parse(raw)); } catch {} }
          }}
          style={{
            gridColumn: "span 2", border: "1.5px dashed var(--mm-border)", borderRadius: 10,
            minHeight: 88, display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 11, color: "var(--mm-text-3)", cursor: "default",
          }}
        >⠿ 拖入 AI 卡片</div>

        {droppedBlocks.map((b, i) => (
          <div key={i} style={{
            gridColumn: "span 2", border: "1.5px solid var(--mm-accent)", borderRadius: 10,
            padding: "12px 13px", background: "var(--mm-accent-bg)", position: "relative",
          }}>
            <div style={{ fontSize: 9, fontWeight: 700, color: "var(--mm-accent)", marginBottom: 5 }}>AI 已加入</div>
            <div style={{ fontSize: 11.5, color: "var(--mm-text)", lineHeight: 1.5 }}>{b.text}</div>
            <button onClick={() => removeBlock(i)} style={{ position: "absolute", top: 6, right: 8, fontSize: 11, color: "var(--mm-text-3)", background: "none", border: "none", cursor: "pointer" }}>✕</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Knowledge mode (mind-map tree)
// ─────────────────────────────────────────────
function KnowledgeView() {
  const tree = {
    root: "My Journey Through\nForbidden City Ceramics",
    branches: [
      {
        label: "青花瓷 Blue & White",
        color: "#1E6FBD",
        children: [
          { label: "龙纹 · Dragon Motif", sub: "权力象征" },
          { label: "钴料工艺", sub: "景德鎮御窯" },
          { label: "波斯纹样影响", sub: "丝绸之路" },
        ],
      },
      {
        label: "明代 Ming Dynasty",
        color: "var(--mm-accent)",
        children: [
          { label: "永乐 · 宣德 时期", sub: "15世纪" },
          { label: "皇家御用瓷", sub: "宫廷美学" },
          { label: "外销瓷", sub: "全球贸易" },
        ],
      },
      {
        label: "跨文化交流 Global Exchange",
        color: "#9B59B6",
        children: [
          { label: "大英博物馆关联", sub: "你的上一次参观", isAI: true },
          { label: "卢浮宫陶器", sub: "伊斯兰蓝白瓷", isAI: true },
          { label: "洛可可风格融合", sub: "珐琅彩西洋纹" },
        ],
      },
    ],
  };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "24px 20px", background: "#FAFAF8" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        {/* Root node */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{
            display: "inline-block", background: "#fff", border: "2px solid var(--mm-text)",
            borderRadius: 12, padding: "12px 24px", fontSize: 13, fontWeight: 800, lineHeight: 1.4,
            whiteSpace: "pre-line", boxShadow: "0 2px 12px rgba(0,0,0,.08)",
          }}>{tree.root}</div>
        </div>

        {/* Branch grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
          {tree.branches.map((branch) => (
            <div key={branch.label}>
              {/* Branch header */}
              <div style={{
                background: "#fff", border: `2px solid ${branch.color}`, borderRadius: 10,
                padding: "10px 12px", textAlign: "center", fontSize: 12, fontWeight: 700,
                color: branch.color, marginBottom: 12,
              }}>{branch.label}</div>

              {/* Connector line */}
              <div style={{ width: 2, height: 10, background: branch.color, margin: "0 auto", marginBottom: 0 }} />

              {/* Children */}
              <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
                {branch.children.map((child, ci) => (
                  <React.Fragment key={ci}>
                    <div style={{ width: 2, height: 8, background: "var(--mm-border)", margin: "0 auto" }} />
                    <div style={{
                      background: (child as any).isAI ? "var(--mm-accent-bg)" : "#fff",
                      border: `1px solid ${(child as any).isAI ? "var(--mm-accent)" : "var(--mm-border)"}`,
                      borderRadius: 8, padding: "8px 10px",
                    }}>
                      <div style={{ fontSize: 11, fontWeight: 600, color: "var(--mm-text)", lineHeight: 1.3 }}>{child.label}</div>
                      <div style={{ fontSize: 9.5, color: (child as any).isAI ? "var(--mm-accent)" : "var(--mm-text-3)", marginTop: 2 }}>
                        {(child as any).isAI ? "🔗 AI 关联 · " : ""}{child.sub}
                      </div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Personal notes row */}
        <div style={{ marginTop: 28, padding: "14px 16px", background: "#fff", borderRadius: 10, border: "1px solid var(--mm-border)" }}>
          <div style={{ fontSize: 10, color: "var(--mm-text-3)", fontWeight: 700, marginBottom: 8 }}>✎ 我的联想与笔记</div>
          <div style={{ fontSize: 12, color: "var(--mm-text-2)", lineHeight: 1.65 }}>
            蓝白之间的对比，有一种既克制又张扬的美感——站在它面前，想到的是「权力」如何用颜色来说话。瓶身上的西洋人物穿着洛可可服饰，但器型是纯粹的中国式。
          </div>
          <div className="mm-addtext" style={{ marginTop: 8 }}>+ 添加联想…</div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Memory Note View
// ─────────────────────────────────────────────
// ─────────────────────────────────────────────
// Shared Materials Sidebar (note view + canvas view)
// ─────────────────────────────────────────────
const SIDEBAR_PHOTOS = [
  { title: "青花缠枝莲纹大罐", room: "展厅 2", heart: true, used: true },
  { title: "青花云龙纹碗", room: "展厅 2", heart: false, used: true },
  { title: "永乐青花龙纹瓷瓶", room: "展厅 2", heart: true, used: true },
  { title: "掐丝珐琅云鹤纹熏炉", room: "展厅 4", heart: true, used: true },
  { title: "珐琅彩西洋人物纹瓶", room: "展厅 6", heart: false, used: true },
  { title: "外销瓷人物纹盘", room: "展厅 6", heart: false, used: false },
  { title: "铜鎏金弥勒菩萨像", room: "展厅 5", heart: false, used: false },
  { title: "玉雕山子摆件", room: "展厅 3", heart: false, used: false },
  { title: "汝窑天青釉洗", room: "展厅 1", heart: false, used: false },
];

function MaterialsSidebar({ go }: { go: (id: ScreenId) => void }) {
  const [filter, setFilter] = useState<"all" | "used" | "unused">("all");
  const visible = SIDEBAR_PHOTOS.filter((p) =>
    filter === "all" ? true : filter === "used" ? p.used : !p.used
  );
  const usedCount = SIDEBAR_PHOTOS.filter((p) => p.used).length;

  return (
    <div style={{
      width: 156, borderRight: "1px solid var(--mm-border)", flexShrink: 0,
      display: "flex", flexDirection: "column", background: "#FAFAF8", overflowY: "auto",
    }}>
      {/* Header */}
      <div style={{ padding: "12px 10px 8px", borderBottom: "1px solid var(--mm-border)" }}>
        <div style={{ fontSize: 9.5, letterSpacing: ".06em", color: "var(--mm-text-3)", marginBottom: 4, fontWeight: 600 }}>
          素材栏
        </div>
        <div style={{ fontSize: 10, color: "var(--mm-text-2)", lineHeight: 1.3 }}>
          {usedCount} / {SIDEBAR_PHOTOS.length} 张已使用
        </div>
        {/* Filter pills */}
        <div style={{ display: "flex", gap: 3, marginTop: 8 }}>
          {(["all", "used", "unused"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                flex: 1, fontSize: 9, padding: "3px 0", borderRadius: 4, border: "none", cursor: "pointer",
                fontFamily: "inherit", fontWeight: filter === f ? 700 : 400,
                background: filter === f ? "var(--mm-text)" : "var(--mm-surface-2)",
                color: filter === f ? "#fff" : "var(--mm-text-3)",
              }}
            >{f === "all" ? "全部" : f === "used" ? "已用" : "未用"}</button>
          ))}
        </div>
      </div>

      {/* Photo list */}
      <div style={{ padding: "8px 8px", display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
        {visible.map((p, i) => (
          <div
            key={i}
            draggable
            style={{ cursor: "grab", opacity: p.used ? 1 : 0.7 }}
          >
            <div style={{
              width: "100%", aspectRatio: "4/3", borderRadius: 6, marginBottom: 4, position: "relative",
              background: i % 2 === 0
                ? "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 5px,#F6F5F0 5px,#F6F5F0 10px)"
                : "repeating-linear-gradient(135deg,#E8E5DC,#E8E5DC 5px,#F0EEE8 5px,#F0EEE8 10px)",
              border: p.used ? "1.5px solid var(--mm-accent)" : "1px solid var(--mm-border)",
            }}>
              {/* Used badge */}
              {p.used && (
                <div style={{
                  position: "absolute", top: 4, left: 4,
                  background: "var(--mm-accent)", borderRadius: 3, width: 6, height: 6,
                }} />
              )}
              {/* Heart */}
              {p.heart && (
                <div style={{
                  position: "absolute", top: 3, right: 5,
                  fontSize: 10, color: "#C0392B",
                }}>♥</div>
              )}
              {/* Drag handle */}
              <div style={{
                position: "absolute", bottom: 3, right: 4, fontSize: 9,
                color: "rgba(0,0,0,.3)", letterSpacing: 0,
              }}>⠿</div>
            </div>
            <div style={{ fontSize: 9.5, fontWeight: p.used ? 600 : 400, color: p.used ? "var(--mm-text)" : "var(--mm-text-3)", lineHeight: 1.3 }}>
              {p.title}
            </div>
            <div style={{ fontSize: 9, color: "var(--mm-text-3)", marginTop: 1 }}>{p.room}</div>
          </div>
        ))}

        {/* Add more */}
        <div style={{
          border: "1.5px dashed var(--mm-border)", borderRadius: 6,
          padding: "10px 0", textAlign: "center", fontSize: 10, color: "var(--mm-text-3)",
          cursor: "pointer",
        }}>+ 添加照片</div>
      </div>
    </div>
  );
}

type NoteViewMode = "story" | "scrapbook" | "knowledge";

function MemoryNoteView({ go }: { go: (id: ScreenId) => void }) {
  const [noteMode, setNoteMode] = useState<NoteViewMode>("story");
  const [droppedBlocks, setDroppedBlocks] = useState<DroppedBlock[]>([]);
  const addBlock = (b: DroppedBlock) => setDroppedBlocks((prev) => [...prev, b]);
  const removeBlock = (i: number) => setDroppedBlocks((prev) => prev.filter((_, idx) => idx !== i));

  const section1Photos: PhotoItem[] = [
    { cap: "青花缠枝莲纹大罐 · 展厅 2" },
    { cap: "青花云龙纹碗 · 展厅 2" },
    { cap: "永乐青花龙纹瓷瓶 · 展厅 2" },
    { cap: "青花莲纹执壶 · 展厅 2" },
    { cap: "青花缠枝纹梅瓶 · 展厅 3" },
    { cap: "宣德青花鱼藻纹盘 · 展厅 3" },
  ];
  const section2Photos: PhotoItem[] = [
    { cap: "珐琅彩西洋人物纹瓶 · 展厅 6" },
    { cap: "外销瓷人物纹盘 · 展厅 6" },
    { cap: "掐丝珐琅云鹤纹熏炉 · 展厅 4" },
  ];

  const viewModes: { id: NoteViewMode; icon: string; label: string }[] = [
    { id: "story", icon: "📖", label: "Story" },
    { id: "scrapbook", icon: "🗂", label: "Scrapbook" },
    { id: "knowledge", icon: "🕸", label: "Knowledge" },
  ];

  return (
    <>
      <div className="mm-s3-main">
        <div className="mm-s3-tool">
          <button
            onClick={() => go("s2")}
            className="mm-s3-icon-btn"
            title="退出画布"
          >←</button>
          <div style={{ width: 1, height: 16, background: "var(--mm-border)", margin: "0 2px" }} />
          <div className="mm-s3-title">紫禁城看世界 · 我的陶瓷之旅 <span style={{ color: "var(--mm-text-3)", fontSize: 12 }}>✎</span></div>
          <div className="mm-s3-tabs">
            <button className="mm-s3-tab active" title="笔记视图" onClick={() => go("s3")}>📝</button>
            <button className="mm-s3-tab" title="画布视图" onClick={() => go("s3-canvas")}>🎨</button>
          </div>

          {/* 3 view mode switcher */}
          <div style={{ display: "flex", gap: 2, background: "var(--mm-surface-2)", borderRadius: 7, padding: 3 }}>
            {viewModes.map((m) => (
              <button
                key={m.id}
                onClick={() => setNoteMode(m.id)}
                title={m.label}
                style={{
                  width: 30, height: 24, borderRadius: 5, cursor: "pointer", border: "none",
                  background: noteMode === m.id ? "#fff" : "transparent",
                  color: noteMode === m.id ? "var(--mm-text)" : "var(--mm-text-3)",
                  fontFamily: "inherit", fontSize: 13, padding: 0,
                  boxShadow: noteMode === m.id ? "0 1px 3px rgba(0,0,0,.08)" : "none",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}
              >
                {m.icon}
              </button>
            ))}
          </div>

          <div style={{ marginLeft: "auto", display: "flex", gap: 6 }}>
            <button className="mm-s3-icon-btn" title="重新生成" onClick={() => go("s3-loading")}>↺</button>
            <button className="mm-s3-icon-btn" title="Save Draft">💾</button>
            <button className="mm-btn-dark" onClick={() => go("f-export")}>Export ▾</button>
          </div>
        </div>

        {/* Content row: left materials sidebar + main content */}
        <div style={{ display: "flex", flex: 1, minWidth: 0, overflow: "hidden" }}>
          <MaterialsSidebar go={go} />

          {/* Story mode */}
          {noteMode === "story" && (
            <div className="mm-doc-wrap">
              <div className="mm-doc">
                <div className="mm-doc-dd">2024.06.12 · 香港故宫博物館 · 紫禁城看世界</div>
                <h2>My Journey Through Forbidden City Ceramics</h2>
                <p className="mm-doc-lead">
                  从一件青花大罐出发，走过珐琅彩、汝窑、外销瓷——发现「禁城」其实从未与世界隔绝。
                  <span style={{ color: "var(--mm-text-3)", fontSize: 11 }}> ✎</span>
                </p>

                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <h3 style={{ margin: 0, flex: 1 }}>Blue and White: The Language of Power</h3>
                  <PhotoGalleryAddMenu />
                </div>
                <PhotoGallery photos={section1Photos} />
                <EditableBlock tag="mine">
                  蓝白之间的对比，有一种既克制又张扬的美感——站在它面前，想到的是「权力」如何用颜色来说话。
                </EditableBlock>
                <EditableBlock tag="aigen">
                  青花瓷以钴料在白釉下绘饰，经高温烧成。其图案系统（莲纹、云龙纹）受波斯纹样影响，后经丝绸之路向西传播，成为明代外销瓷的主要风格。
                </EditableBlock>

                <NoteDropZone onDrop={addBlock} />
                {droppedBlocks.map((b, i) => (
                  <DroppedAIBlock key={i} block={b} onRemove={() => removeBlock(i)} />
                ))}

                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <h3 style={{ margin: 0, flex: 1 }}>Cross-Cultural Exchange: When Empires Look Outward</h3>
                  <PhotoGalleryAddMenu />
                </div>
                <PhotoGallery photos={section2Photos} />
                <EditableBlock tag="mine">
                  瓶身上的西洋人物穿着十八世纪的洛可可服饰——但器型是纯粹的中国式。这种「混搭」让我觉得好奇又亲切。
                </EditableBlock>
                <NoteDropZone onDrop={addBlock} />

                <div className="mm-addtext">+ 添加文字或感想…</div>
                <div className="mm-addimg">🖼 添加图片 — 从本次参观的照片中选择，或上传</div>
              </div>
            </div>
          )}

          {/* Scrapbook mode */}
          {noteMode === "scrapbook" && (
            <ScrapbookView addBlock={addBlock} droppedBlocks={droppedBlocks} removeBlock={removeBlock} />
          )}

          {/* Knowledge mode */}
          {noteMode === "knowledge" && <KnowledgeView />}
        </div>
      </div>
      <AIAssistantPanel onDragBlock={(b) => addBlock(b)} />
    </>
  );
}

// ─────────────────────────────────────────────
// Material Select Modal
// ─────────────────────────────────────────────
function MaterialSelectModal({ go }: { go: (id: ScreenId) => void }) {
  const [aiLevel, setAiLevel] = useState<"guide" | "balanced" | "personal">("balanced");
  const [template, setTemplate] = useState<"knowledge" | "story">("story");
  const [selAll, setSelAll] = useState(true);
  const [contentOpts, setContentOpts] = useState([true, true, false]);
  const toggleContentOpt = (i: number) => setContentOpts((prev) => prev.map((v, idx) => idx === i ? !v : v));
  const [groups, setGroups] = useState([
    { title: "Blue & White Ceramics", items: [
      { nm: "青花缠枝莲纹大罐", on: true },
      { nm: "青花云龙纹碗", on: true },
    ]},
    { title: "Imperial Ritual Objects", items: [
      { nm: "掐丝珐琅云鹤纹熏炉", on: true },
      { nm: "铜鎏金弥勒菩萨像", on: true },
      { nm: "玉雕山子摆件", on: true },
    ]},
    { title: "Cross-Cultural Exchange", items: [
      { nm: "外销瓷人物纹盘", on: true },
      { nm: "珐琅彩西洋人物纹瓶", on: true },
      { nm: "汝窑天青釉洗", on: false },
    ]},
  ]);

  const totalPhotos = groups.flatMap((g) => g.items).length;
  const selectedPhotos = groups.flatMap((g) => g.items).filter((it) => it.on).length;

  const toggleAll = () => {
    const next = !selAll;
    setSelAll(next);
    setGroups(groups.map((g) => ({ ...g, items: g.items.map((it) => ({ ...it, on: next })) })));
  };

  const toggleItem = (gi: number, ii: number) => {
    const updated = groups.map((g, gi2) => gi2 !== gi ? g : {
      ...g, items: g.items.map((it, ii2) => ii2 !== ii ? it : { ...it, on: !it.on }),
    });
    setGroups(updated);
    setSelAll(updated.flatMap((g) => g.items).every((it) => it.on));
  };

  const toggleGroup = (gi: number) => {
    const allOn = groups[gi].items.every((it) => it.on);
    const updated = groups.map((g, i) => i !== gi ? g : {
      ...g, items: g.items.map((it) => ({ ...it, on: !allOn })),
    });
    setGroups(updated);
    setSelAll(updated.flatMap((g) => g.items).every((it) => it.on));
  };

  const aiLevels: { id: "guide" | "balanced" | "personal"; icon: string; label: string; tagline: string; behaviors: string[] }[] = [
    {
      id: "guide",
      icon: "🔭",
      label: "Explorer",
      tagline: "Help me discover",
      behaviors: ["自动补充展品背景", "推荐相关展品", "建立历史联系", "生成文化解读"],
    },
    {
      id: "balanced",
      icon: "🤝",
      label: "Companion",
      tagline: "Help me reflect",
      behaviors: ["提供背景资料", "提出开放性问题", "发现跨馆关联"],
    },
    {
      id: "personal",
      icon: "📔",
      label: "Personal Diary",
      tagline: "Help me remember",
      behaviors: ["少解释，多聆听", "问：为什么拍下它？", "问：当时注意到什么？"],
    },
  ];

  return (
    <div style={{ display: "flex", flex: 1, position: "relative", overflow: "hidden" }}>
      <div className="mm-s3-main" style={{ opacity: 0.4, pointerEvents: "none" }}>
        <div className="mm-s3-tool">
          <span className="mm-s3-eb">STEP 3</span>
          <div className="mm-s3-title">紫禁城看世界 · 我的陶瓷之旅</div>
          <div className="mm-s3-tabs">
            <button className="mm-s3-tab active" title="笔记视图">📝</button>
            <button className="mm-s3-tab" title="画布视图">🎨</button>
          </div>
        </div>
        <div className="mm-doc-wrap">
          <div className="mm-doc">
            <div className="mm-doc-dd">2026.07.09 · British Museum</div>
            <h2>准备生成…</h2>
          </div>
        </div>
      </div>

      <div className="mm-overlay">
        <div className="mm-modal wide" style={{ maxHeight: "88vh", display: "flex", flexDirection: "column" }}>
          <div className="mm-modal-h">
            <div className="mm-modal-t">生成 Memory Canvas</div>
            <div className="mm-modal-x" onClick={() => go("s2")}>✕</div>
          </div>

          <div className="mm-modal-b" style={{ overflowY: "auto", flex: 1 }}>
            {/* Material summary counts */}
            <div style={{
              display: "flex", gap: 10, marginBottom: 18, flexWrap: "wrap",
            }}>
              {[
                { n: "12", label: "张照片", active: true },
                { n: "7", label: "件展品", active: true },
                { n: "5", label: "条 AI 洞察", active: true },
                { n: "3", label: "条反思", active: true },
              ].map((c) => (
                <div key={c.label} style={{
                  flex: 1, minWidth: 70, background: c.active ? "var(--mm-accent-bg)" : "var(--mm-surface-2)",
                  border: `1px solid ${c.active ? "var(--mm-accent)" : "var(--mm-border)"}`,
                  borderRadius: 9, padding: "10px 12px", textAlign: "center",
                }}>
                  <div style={{ fontSize: 20, fontWeight: 800, color: c.active ? "var(--mm-accent)" : "var(--mm-text-3)" }}>{c.n}</div>
                  <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginTop: 2 }}>{c.label}</div>
                </div>
              ))}
            </div>

            {/* AI Collaboration Style */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--mm-text)", marginBottom: 4 }}>
                How would you like AI to assist you?
              </div>
              <div style={{ fontSize: 10.5, color: "var(--mm-text-3)", marginBottom: 10 }}>
                影响 AI 的提问方式、关联发现和笔记生成深度
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                {aiLevels.map((lv) => {
                  const active = aiLevel === lv.id;
                  return (
                    <div
                      key={lv.id}
                      onClick={() => setAiLevel(lv.id)}
                      style={{
                        flex: 1, border: `2px solid ${active ? "var(--mm-accent)" : "var(--mm-border)"}`,
                        borderRadius: 10, padding: "12px 11px", cursor: "pointer",
                        background: active ? "var(--mm-accent-bg)" : "#FAFAF8",
                        transition: "all .15s", position: "relative",
                      }}
                    >
                      {lv.id === "balanced" && (
                        <div style={{
                          position: "absolute", top: -8, left: "50%", transform: "translateX(-50%)",
                          fontSize: 8, fontWeight: 700, background: "var(--mm-accent)", color: "#fff",
                          borderRadius: 4, padding: "1px 6px", whiteSpace: "nowrap",
                        }}>推荐</div>
                      )}
                      {/* Radio indicator */}
                      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                        <div style={{
                          width: 14, height: 14, borderRadius: "50%", flexShrink: 0,
                          border: `2px solid ${active ? "var(--mm-accent)" : "var(--mm-border)"}`,
                          background: active ? "var(--mm-accent)" : "#fff",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          {active && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#fff" }} />}
                        </div>
                        <span style={{ fontSize: 13 }}>{lv.icon}</span>
                        <span style={{ fontSize: 12, fontWeight: 700, color: "var(--mm-text)" }}>{lv.label}</span>
                      </div>
                      <div style={{
                        fontSize: 11, color: active ? "var(--mm-accent)" : "var(--mm-text-3)",
                        fontStyle: "italic", marginBottom: 8, fontWeight: active ? 600 : 400,
                      }}>"{lv.tagline}"</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        {lv.behaviors.map((b) => (
                          <div key={b} style={{ fontSize: 9.5, color: "var(--mm-text-2)", display: "flex", gap: 4 }}>
                            <span style={{ color: active ? "var(--mm-accent)" : "var(--mm-text-3)", flexShrink: 0 }}>✓</span>
                            {b}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Template picker */}
            <div style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--mm-text)", marginBottom: 4 }}>
                Choose your memory style
              </div>
              <div style={{ fontSize: 10.5, color: "var(--mm-text-3)", marginBottom: 10 }}>
                决定笔记的叙事结构
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                {[
                  {
                    id: "knowledge" as const,
                    icon: "📚",
                    label: "Knowledge Journal",
                    sub: "学习和整理文化信息",
                    structure: ["展品", "历史背景", "制作技法", "相关展品", "我的笔记"],
                    for: "适合：学生、研究者",
                  },
                  {
                    id: "story" as const,
                    icon: "📖",
                    label: "Personal Story",
                    sub: "创造有意义的参观记忆",
                    structure: ["我的参观故事", "最吸引我的", "难忘的展品", "意外发现", "我的感受"],
                    for: "适合：普通参观者",
                  },
                ].map((t) => {
                  const active = template === t.id;
                  return (
                    <div
                      key={t.id}
                      onClick={() => setTemplate(t.id)}
                      style={{
                        flex: 1, border: `2px solid ${active ? "var(--mm-accent)" : "var(--mm-border)"}`,
                        borderRadius: 10, padding: "14px 14px", cursor: "pointer",
                        background: active ? "var(--mm-accent-bg)" : "#FAFAF8",
                        transition: "all .15s",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 6 }}>
                        <div style={{
                          width: 14, height: 14, borderRadius: "50%", flexShrink: 0,
                          border: `2px solid ${active ? "var(--mm-accent)" : "var(--mm-border)"}`,
                          background: active ? "var(--mm-accent)" : "#fff",
                          display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                          {active && <div style={{ width: 5, height: 5, borderRadius: "50%", background: "#fff" }} />}
                        </div>
                        <span style={{ fontSize: 16 }}>{t.icon}</span>
                        <span style={{ fontSize: 12.5, fontWeight: 700, color: "var(--mm-text)" }}>{t.label}</span>
                      </div>
                      <div style={{ fontSize: 10.5, color: "var(--mm-text-3)", marginBottom: 10 }}>{t.sub}</div>
                      <div style={{ borderLeft: `2px solid ${active ? "var(--mm-accent)" : "var(--mm-border)"}`, paddingLeft: 10 }}>
                        {t.structure.map((s, si) => (
                          <div key={s} style={{ fontSize: 10, color: active ? "var(--mm-text)" : "var(--mm-text-3)", marginBottom: 3, display: "flex", alignItems: "center", gap: 5 }}>
                            {si < t.structure.length - 1
                              ? <span style={{ width: 4, height: 4, borderRadius: "50%", background: active ? "var(--mm-accent)" : "var(--mm-border)", flexShrink: 0 }} />
                              : <span style={{ width: 4, height: 4, flexShrink: 0 }} />
                            }
                            {s}
                            {si < t.structure.length - 1 && (
                              <span style={{ fontSize: 8, color: "var(--mm-border)", marginLeft: "auto" }}>↓</span>
                            )}
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: 8, fontSize: 9.5, color: "var(--mm-text-3)", fontStyle: "italic" }}>{t.for}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Continue My Museum Conversation */}
            <div style={{ marginBottom: 18 }}>
              <MuseumConversationImport />
            </div>

            {/* Content options */}
            <div style={{ border: "1px solid var(--mm-border)", borderRadius: 9, padding: "4px 14px" }}>
              {[
                { label: "写入我的反思笔记", chip: <span className="mm-chip mm">My memory</span>, sub: "已保存的 3 条反思会作为「我的文字」放入对应段落" },
                { label: "生成 AI 说明文字", chip: <span className="mm-chip as">AI summary</span>, sub: "为每个主题生成一段客观说明，可单独删除" },
                { label: "包含 AI 推断内容", chip: <span className="mm-chip ai">AI inference</span>, sub: "加入 AI 的联想与推测（会以虚线标注，未经馆方核实）" },
              ].map((opt, i) => (
                <div key={i} className="mm-optrow" onClick={() => toggleContentOpt(i)} style={{ cursor: "pointer" }}>
                  <div>
                    <div className="mm-ot">{opt.label} {opt.chip}</div>
                    <div className="mm-os">{opt.sub}</div>
                  </div>
                  <div className={`mm-tg${contentOpts[i] ? " on" : ""}`} />
                </div>
              ))}
            </div>
          </div>

          <div className="mm-modal-f">
            <span className="mm-modal-lnote">7 件展品 · 3 条反思将写入</span>
            <button className="mm-btn-sec" onClick={() => go("s2")}>返回整理</button>
            <button className="mm-btn-pri" onClick={() => go("s3-loading")}>开始生成 →</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Memory Canvas Loading
// ─────────────────────────────────────────────
function MemoryLoading({ go }: { go: (id: ScreenId) => void }) {
  return (
    <>
      <div className="mm-s3-main">
        <div className="mm-s3-tool">
          <span className="mm-s3-eb">STEP 3</span>
          <div className="mm-s3-title" style={{ color: "var(--mm-text-3)" }}>正在生成 Memory Canvas…</div>
          <div className="mm-s3-tabs">
            <button className="mm-s3-tab active" title="笔记视图">📝</button>
            <button className="mm-s3-tab" title="画布视图">🎨</button>
          </div>
          <div className="mm-s3-tpl">按「主题」分节 · 5 张照片 · 2 条反思</div>
        </div>
        <div className="mm-doc-wrap">
          <div className="mm-doc">
            <div className="mm-skel mm-genline" style={{ width: "40%", height: 9 }} />
            <div className="mm-skel" style={{ width: "70%", height: 22, margin: "8px 0 16px" }} />
            <div className="mm-gennote">
              <div className="mm-genspin" />
              <div className="mm-gentxt">AI 正在整理你的观展笔记…</div>
              <div className="mm-gensub">正在为「战士与权力象征」编写说明文字（2 / 4）</div>
              <button className="mm-btn-pri" onClick={() => go("s3")} style={{ marginTop: 8, fontSize: 12 }}>
                跳过等待，立即查看
              </button>
            </div>
            <div className="mm-skel" style={{ width: "35%", height: 15, margin: "6px 0 12px" }} />
            <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
              <div className="mm-skel" style={{ flex: 1, height: 96 }} />
              <div className="mm-skel" style={{ flex: 1, height: 96 }} />
            </div>
            <div className="mm-skel mm-genline" />
            <div className="mm-skel mm-genline" style={{ width: "92%" }} />
            <div className="mm-skel mm-genline" style={{ width: "78%" }} />
            <div className="mm-skel" style={{ width: "30%", height: 15, margin: "22px 0 12px" }} />
            <div className="mm-skel mm-genline" />
            <div className="mm-skel mm-genline" style={{ width: "88%" }} />
            <div className="mm-skel mm-genline" style={{ width: "64%" }} />
          </div>
        </div>
      </div>
      <ChatPanel disabled />
    </>
  );
}

// ─────────────────────────────────────────────
// Canvas helper components
// ─────────────────────────────────────────────
function CanvasPhotoCard({ title, room, heart }: { title: string; room: string; heart: boolean }) {
  return (
    <div style={{
      width: 168, background: "#fff", border: "1px solid var(--mm-border)", borderRadius: 10,
      padding: 10, boxShadow: "0 1px 4px rgba(0,0,0,.07)", flexShrink: 0,
    }}>
      <div style={{
        width: "100%", aspectRatio: "4/3", borderRadius: 6, marginBottom: 8,
        background: "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 6px,#F6F5F0 6px,#F6F5F0 12px)",
      }} />
      <div style={{ fontSize: 11.5, fontWeight: 700, lineHeight: 1.3 }}>{title}</div>
      <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginTop: 2 }}>{room}</div>
      <div style={{ marginTop: 8, fontSize: 13, color: heart ? "#C0392B" : "var(--mm-text-3)" }}>
        {heart ? "♥" : "♡"}
      </div>
    </div>
  );
}

function CanvasArrow({ color = "var(--mm-text-3)" }: { color?: string }) {
  const isDashed = color === "var(--mm-text-3)";
  return (
    <div style={{
      width: 32, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center",
    }}>
      <div style={{ position: "relative", width: "100%", display: "flex", alignItems: "center" }}>
        <div style={{
          flex: 1, height: 0,
          borderTop: `1.5px ${isDashed ? "dashed" : "solid"} ${color}`,
        }} />
        <span style={{ fontSize: 9, color, lineHeight: 1, marginLeft: 1 }}>▶</span>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Canvas Board View
// ─────────────────────────────────────────────
function CanvasBoardView({ go }: { go: (id: ScreenId) => void }) {
  const [panelTab, setPanelTab] = useState<"卡片" | "便签" | "连线" | "反思">("卡片");

  const photoCards = [
    { title: "青花缠枝莲纹大罐", room: "展厅 2", heart: true },
    { title: "掐丝珐琅云鹤纹熏炉", room: "展厅 4", heart: true },
    { title: "珐琅彩西洋人物纹瓶", room: "展厅 6", heart: true },
  ];
  const stickyNotes = [
    "蓝白之间的对比，既克制又张扬——权力用颜色说话。",
    "莲纹、云龙纹，图案语言是否有其自身的政治意涵？",
    "掐丝工艺的精细程度让我觉得，这是「时间」本身被制成了器物。",
    "瓶身上的西洋人物穿洛可可服饰，但器型纯粹中国——这种混搭让我很好奇。",
  ];

  return (
    <div style={{ display: "flex", flex: 1, minWidth: 0, overflow: "hidden" }}>
      {/* Left photo mini-sidebar */}
      <div style={{
        width: 160, borderRight: "1px solid var(--mm-border)", flexShrink: 0,
        display: "flex", flexDirection: "column", padding: "14px 10px", gap: 4,
        background: "#fff", overflowY: "auto",
      }}>
        <div style={{ fontSize: 10, letterSpacing: ".05em", color: "var(--mm-text-3)", marginBottom: 3 }}>ACTIVE VISIT</div>
        <div style={{ fontSize: 11.5, fontWeight: 700, color: "var(--mm-text)", marginBottom: 10, lineHeight: 1.4 }}>
          香港故宫博物館<br />紫禁城看世界<br /><span style={{ fontSize: 10, fontWeight: 400, color: "var(--mm-text-3)" }}>2024-06-12</span>
        </div>
        <div
          onClick={() => go("s2")}
          style={{ fontSize: 12, color: "var(--mm-accent)", cursor: "pointer", marginBottom: 4, display: "flex", alignItems: "center", gap: 4 }}
        >← 返回整理</div>
        <div style={{ fontSize: 11, color: "var(--mm-text-3)", marginBottom: 10 }}>✓ 保存（自动保存时）</div>
        <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginBottom: 8 }}>本次照片 · 5 张</div>
        {photoCards.map((p, i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <div style={{
              width: "100%", aspectRatio: "4/3", borderRadius: 6, marginBottom: 4,
              background: "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 5px,#F6F5F0 5px,#F6F5F0 10px)",
              border: "1px solid var(--mm-border)",
            }} />
            <div style={{ fontSize: 10, color: "var(--mm-text-2)" }}>{p.title} · {p.room.replace("Room ", "R")}</div>
          </div>
        ))}
      </div>

      {/* Canvas main area */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, overflow: "hidden" }}>
        {/* Canvas toolbar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 2, padding: "8px 14px",
          borderBottom: "1px solid var(--mm-border)", background: "#fff", flexShrink: 0,
          flexWrap: "wrap",
        }}>
          {/* Exit + View tabs */}
          <button
            onClick={() => go("s2")}
            style={{
              fontSize: 12, color: "var(--mm-text-2)", border: "1px solid var(--mm-border)",
              borderRadius: 6, padding: "5px 10px", background: "#fff", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 4, flexShrink: 0, marginRight: 8,
            }}
          >← 退出</button>
          <div className="mm-s3-tabs" style={{ marginRight: 12 }}>
            <button className="mm-s3-tab" title="笔记视图" onClick={() => go("s3")}>📝</button>
            <button className="mm-s3-tab active" title="画布视图">🎨</button>
          </div>
          <div style={{ width: 1, height: 20, background: "var(--mm-border)", margin: "0 8px" }} />
          {/* Tool buttons */}
          {[
            { icon: "←", label: "撤销" },
            { icon: "→", label: "重做" },
          ].map((t) => (
            <button key={t.label} title={t.label} style={{
              fontSize: 11, padding: "4px 9px", borderRadius: 5, border: "1px solid var(--mm-border)",
              background: "#fff", color: "var(--mm-text-2)", cursor: "pointer",
            }}>{t.icon} {t.label}</button>
          ))}
          <div style={{ width: 1, height: 20, background: "var(--mm-border)", margin: "0 6px" }} />
          {[
            { icon: "⊞", label: "卡片" },
            { icon: "☰", label: "便签" },
            { icon: "↗", label: "连线" },
            { icon: "T", label: "文本" },
            { icon: "⊟", label: "图片" },
          ].map((t) => (
            <button key={t.label} title={t.label} style={{
              fontSize: 11, padding: "4px 9px", borderRadius: 5, border: "1px solid var(--mm-border)",
              background: "#fff", color: "var(--mm-text-2)", cursor: "pointer", display: "flex", alignItems: "center", gap: 4,
            }}><span style={{ fontSize: 12 }}>{t.icon}</span>{t.label}</button>
          ))}
          <button style={{
            fontSize: 11, padding: "4px 10px", borderRadius: 5,
            border: "1.5px solid var(--mm-accent)", color: "var(--mm-accent)",
            background: "#FBFEFD", cursor: "pointer", fontWeight: 600, display: "flex", alignItems: "center", gap: 4,
          }}>+ AI 提问</button>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 11, color: "var(--mm-text-3)" }}>白板式反思空间 · 层层递进的链路</span>
            <div style={{ width: 1, height: 16, background: "var(--mm-border)" }} />
            <span style={{ fontSize: 11, color: "var(--mm-text-2)", display: "flex", alignItems: "center", gap: 4 }}>
              <button style={{ fontSize: 10, padding: "3px 7px", border: "1px solid var(--mm-border)", borderRadius: 4, background: "#fff", cursor: "pointer" }}>−</button>
              100%
              <button style={{ fontSize: 10, padding: "3px 7px", border: "1px solid var(--mm-border)", borderRadius: 4, background: "#fff", cursor: "pointer" }}>+</button>
            </span>
            <button className="mm-btn-dark" onClick={() => go("f-export")} style={{ fontSize: 11, padding: "5px 12px" }}>Export ▾</button>
          </div>
        </div>

        {/* Canvas board */}
        <div className="mm-board" style={{ flex: 1, overflowX: "auto", overflowY: "auto" }}>
          <div style={{ padding: "30px 28px", minWidth: 980 }}>

            {/* Top row: cards with inline arrow connectors */}
            <div style={{ display: "flex", alignItems: "stretch", marginBottom: 20 }}>

              {/* Photo card 1 */}
              <CanvasPhotoCard title={photoCards[0].title} room={photoCards[0].room} heart={photoCards[0].heart} />
              <CanvasArrow />

              {/* AI 提问 card */}
              <div style={{
                width: 168, background: "#FBFEFD", border: "1.5px dashed var(--mm-accent)", borderRadius: 10,
                padding: 10, flexShrink: 0, display: "flex", flexDirection: "column",
              }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--mm-accent)", marginBottom: 8, display: "flex", alignItems: "center", gap: 4 }}>
                  <span>+</span> AI 提问
                </div>
                <div style={{ fontSize: 11.5, color: "var(--mm-text)", lineHeight: 1.55, flex: 1 }}>
                  你拍了许多青花瓷器——最先吸引你的是什么？
                </div>
              </div>
              <CanvasArrow />

              {/* Photo card 2 */}
              <CanvasPhotoCard title={photoCards[1].title} room={photoCards[1].room} heart={photoCards[1].heart} />
              <CanvasArrow />

              {/* Photo card 3 */}
              <CanvasPhotoCard title={photoCards[2].title} room={photoCards[2].room} heart={photoCards[2].heart} />
              <CanvasArrow color="var(--mm-accent)" />

              {/* AI 回答 card */}
              <div style={{
                width: 168, background: "rgba(15,110,86,.08)", border: "1.5px solid var(--mm-accent)", borderRadius: 10,
                padding: 10, flexShrink: 0, display: "flex", flexDirection: "column",
              }}>
                <div style={{ fontSize: 10, fontWeight: 700, color: "var(--mm-accent)", marginBottom: 8 }}>AI 迴问</div>
                <div style={{ fontSize: 11.5, color: "var(--mm-text)", lineHeight: 1.55, flex: 1 }}>
                  你收藏的这些展品共同指向：跨越时间的沟通方式，与器物作为「权力语言」的表达。
                </div>
              </div>
            </div>

            {/* Bottom row: sticky notes aligned under each card */}
            <div style={{ display: "flex", alignItems: "flex-start" }}>
              {stickyNotes.map((note, i) => (
                <React.Fragment key={i}>
                  <div style={{
                    width: 168, background: "#FFFDF8", border: "1px solid #EFE4CE", borderRadius: 9,
                    padding: "10px 11px", fontSize: 11.5, lineHeight: 1.6, color: "var(--mm-text)",
                    flexShrink: 0, minHeight: 88,
                  }}>
                    {note}
                    <div style={{ marginTop: 8 }}>
                      <span className="mm-chip mm">My memory</span>
                    </div>
                  </div>
                  {/* Spacer to match arrow width between top-row cards */}
                  {i < stickyNotes.length - 1 && <div style={{ width: 32, flexShrink: 0 }} />}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="mm-board-hint">拖拽卡片重新排布 · 双击空白添加便签</div>
        </div>
      </div>

      {/* Right panel: 画布元素 */}
      <div style={{
        width: 200, borderLeft: "1px solid var(--mm-border)", flexShrink: 0,
        display: "flex", flexDirection: "column", background: "#fff", overflowY: "auto",
      }}>
        <div style={{ padding: "13px 14px 8px", fontSize: 12.5, fontWeight: 700, borderBottom: "1px solid var(--mm-border)" }}>
          画布元素
        </div>
        {/* Tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, padding: "8px 10px", borderBottom: "1px solid var(--mm-border)" }}>
          {(["卡片", "便签", "连线", "反思"] as const).map((tab) => {
            const counts: Record<string, number> = { 卡片: 5, 便签: 4, 连线: 4, 反思: 0 };
            return (
              <button
                key={tab}
                onClick={() => setPanelTab(tab)}
                style={{
                  fontSize: 10.5, padding: "3px 8px", borderRadius: 5,
                  border: "1px solid var(--mm-border)",
                  background: panelTab === tab ? "var(--mm-text)" : "#fff",
                  color: panelTab === tab ? "#fff" : "var(--mm-text-2)",
                  cursor: "pointer",
                }}
              >{tab}({counts[tab]})</button>
            );
          })}
        </div>
        {/* Card list */}
        <div style={{ flex: 1, padding: "10px 12px", display: "flex", flexDirection: "column", gap: 6 }}>
          {panelTab === "卡片" && (
            <>
              <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginBottom: 4 }}>全部卡片</div>
              {[
                { title: "青花缠枝莲纹大罐", sub: "展厅 2" },
                { title: "掐丝珐琅云鹤纹熏炉", sub: "展厅 4" },
                { title: "珐琅彩西洋人物纹瓶", sub: "展厅 6" },
              ].map((c, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "6px 8px",
                  border: "1px solid var(--mm-border)", borderRadius: 6, cursor: "pointer",
                }}>
                  <div style={{
                    width: 30, height: 22, borderRadius: 4, flexShrink: 0,
                    background: "repeating-linear-gradient(45deg,#EDEBE3,#EDEBE3 4px,#F6F5F0 4px,#F6F5F0 8px)",
                  }} />
                  <div>
                    <div style={{ fontSize: 10.5, fontWeight: 600 }}>{c.title}</div>
                    <div style={{ fontSize: 9.5, color: "var(--mm-text-3)" }}>{c.sub}</div>
                  </div>
                </div>
              ))}
              <div style={{ marginTop: 8, fontSize: 10, color: "var(--mm-text-3)" }}>AI 提问</div>
              {[
                { label: "青花吸引你的是？", icon: "+" },
                { label: "器物的权力语言", icon: "+" },
              ].map((a, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 8, padding: "6px 8px",
                  border: "1.5px dashed var(--mm-accent)", borderRadius: 6, cursor: "pointer",
                  background: "#FBFEFD",
                }}>
                  <span style={{ fontSize: 14, color: "var(--mm-accent)", fontWeight: 700 }}>{a.icon}</span>
                  <div>
                    <div style={{ fontSize: 10, fontWeight: 600, color: "var(--mm-accent)" }}>AI 提问</div>
                    <div style={{ fontSize: 9.5, color: "var(--mm-text-2)" }}>{a.label}</div>
                  </div>
                </div>
              ))}
            </>
          )}
          {panelTab === "便签" && (
            <>
              <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginBottom: 4 }}>全部便签</div>
              {stickyNotes.map((n, i) => (
                <div key={i} style={{
                  padding: "6px 8px", border: "1px solid #EFE4CE", borderRadius: 6,
                  background: "#FFFDF8", fontSize: 10, color: "var(--mm-text-2)", lineHeight: 1.4, cursor: "pointer",
                }}>
                  {n.slice(0, 40)}…
                </div>
              ))}
            </>
          )}
          {panelTab === "连线" && (
            <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginTop: 8 }}>4 条连接线</div>
          )}
          {panelTab === "反思" && (
            <div style={{ fontSize: 10, color: "var(--mm-text-3)", marginTop: 8 }}>暂无反思内容</div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Export Modal
// ─────────────────────────────────────────────
function ExportModal({ go }: { go: (id: ScreenId) => void }) {
  const [fmt, setFmt] = useState<"pdf" | "img">("pdf");
  return (
    <div style={{ display: "flex", flex: 1, position: "relative", overflow: "hidden" }}>
      <div className="mm-s3-main" style={{ opacity: 0.4, pointerEvents: "none" }}>
        <div className="mm-s3-tool">
          <span className="mm-s3-eb">STEP 3</span>
          <div className="mm-s3-title">紫禁城看世界 · 我的陶瓷之旅</div>
          <div className="mm-s3-tabs">
            <button className="mm-s3-tab active" title="笔记视图">📝</button>
            <button className="mm-s3-tab" title="画布视图">🎨</button>
          </div>
        </div>
        <div className="mm-doc-wrap">
          <div className="mm-doc">
            <div className="mm-doc-dd">2026.07.09 · British Museum</div>
            <h2>从一块石碑开始的下午</h2>
          </div>
        </div>
      </div>
      <div className="mm-overlay">
        <div className="mm-modal">
          <div className="mm-modal-h">
            <div className="mm-modal-t">导出笔记</div>
            <div className="mm-modal-x" onClick={() => go("s3")}>✕</div>
          </div>
          <div className="mm-modal-b">
            <label style={{ display: "block", fontSize: 11, color: "var(--mm-text-3)", marginBottom: 8 }}>导出格式</label>
            <div className="mm-radiocards">
              <div className={`mm-rcard${fmt === "pdf" ? " on" : ""}`} onClick={() => setFmt("pdf")}>
                <div className="mm-rcard-r" />
                <div className="mm-rcard-ic" />
                <div className="mm-rcard-t">PDF 文档</div>
                <div className="mm-rcard-s">A4 分页 · 适合打印与存档</div>
              </div>
              <div className={`mm-rcard${fmt === "img" ? " on" : ""}`} onClick={() => setFmt("img")}>
                <div className="mm-rcard-r" />
                <div className="mm-rcard-ic" />
                <div className="mm-rcard-t">长图</div>
                <div className="mm-rcard-s">单张竖版 · 适合手机分享</div>
              </div>
            </div>
            <label style={{ display: "block", fontSize: 11, color: "var(--mm-text-3)", margin: "16px 0 4px" }}>包含内容</label>
            <div style={{ border: "1px solid var(--mm-border)", borderRadius: 9, padding: "4px 14px" }}>
              {[
                { label: "照片", chip: null, sub: "本次参观已选的 5 张展品照片", on: true },
                { label: "我的反思笔记", chip: <span className="mm-chip mm">My memory</span>, sub: "你手写与保存的文字", on: true },
                { label: "AI 说明文字", chip: <span className="mm-chip as">AI summary</span>, sub: "客观展品说明", on: true },
                { label: "AI 推断内容", chip: <span className="mm-chip ai">AI inference</span>, sub: "联想与推测（虚线标注）", on: false },
                { label: "展签原文 OCR", chip: <span className="mm-chip ml">Museum label</span>, sub: "馆方标签识别文字", on: false },
              ].map((opt, i) => (
                <div key={i} className="mm-optrow">
                  <div>
                    <div className="mm-ot">{opt.label} {opt.chip}</div>
                    <div className="mm-os">{opt.sub}</div>
                  </div>
                  <div className={`mm-tg${opt.on ? " on" : ""}`} />
                </div>
              ))}
            </div>
          </div>
          <div className="mm-modal-f">
            <span className="mm-modal-lnote">预计 3 页 · 含 5 张照片</span>
            <button className="mm-btn-sec" onClick={() => go("s3")}>取消</button>
            <button className="mm-btn-pri" onClick={() => go("s3")}>导出 {fmt === "pdf" ? "PDF" : "长图"}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────
// Settings
// ─────────────────────────────────────────────
function SettingsScreen() {
  return (
    <div className="mm-set-main">
      <div className="mm-eyebrow" style={{ marginBottom: 14 }}>SETTINGS · 设置</div>
      {[
        {
          title: "AI 与识别",
          sub: "控制照片导入后 AI 如何识别与分组",
          rows: [
            { rt: "识别置信度阈值", rs: "低于此值的照片会进入「需核实」列表", sel: ["50%（较多需核实）", "60%（推荐）", "75%（较少需核实）"], selDef: 1 },
            { rt: "默认分组维度", rs: "进入整理页时的初始分组方式", sel: ["按主题", "按拍摄顺序", "按朝代", "按展厅"], selDef: 0 },
            { rt: <>生成 AI 推断内容 <span className="mm-chip ai">AI inference</span></>, rs: "默认是否加入未经馆方核实的推测", tg: false },
          ],
        },
        {
          title: "来源标签显示",
          sub: "控制笔记与导出中各来源标签是否展示（语义规范固定，不可改）",
          rows: [
            { rt: <><span className="mm-chip ml">Museum label</span> 展签原文</>, tg: true },
            { rt: <><span className="mm-chip as">AI summary</span> AI 说明</>, tg: true },
            { rt: <><span className="mm-chip ai">AI inference</span> AI 推断</>, tg: true },
            { rt: <><span className="mm-chip mm">My memory</span> 我的反思</>, tg: true },
            { rt: <><span className="mm-chip conf">Confirmed</span> 已确认状态</>, tg: true },
          ],
        },
        {
          title: "存储与隐私",
          sub: "照片与笔记的存放方式",
          rows: [
            { rt: "照片存储位置", rs: "云端同步可跨设备访问", sel: ["仅本地", "云端同步"], selDef: 0 },
            { rt: "导出时嵌入原图", rs: "关闭则导出文件更小（使用压缩图）", tg: true },
          ],
        },
        {
          title: "导出默认",
          sub: "Export 弹窗打开时的初始选项",
          rows: [
            { rt: "默认格式", sel: ["PDF 文档", "长图"], selDef: 0 },
            { rt: "默认包含 AI 说明", tg: true },
            { rt: "默认包含个人笔记", tg: true },
          ],
        },
      ].map((sec) => (
        <div key={sec.title} className="mm-set-sec">
          <div className="mm-set-st">{sec.title}</div>
          <div className="mm-set-ss">{sec.sub}</div>
          <div className="mm-set-card">
            {sec.rows.map((row, i) => (
              <div key={i} className="mm-set-row">
                <div className="mm-set-rl">
                  <div className="mm-set-rt">{row.rt}</div>
                  {(row as any).rs && <div className="mm-set-rs">{(row as any).rs}</div>}
                </div>
                {(row as any).sel ? (
                  <select className="mm-set-sel" defaultValue={(row as any).selDef}>
                    {(row as any).sel.map((o: string, j: number) => (
                      <option key={j} value={j}>{o}</option>
                    ))}
                  </select>
                ) : (
                  <div className={`mm-tg${(row as any).tg ? " on" : ""}`} />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────
// Top-level switcher row (dev helper)
// ─────────────────────────────────────────────
const SWITCH_BUTTONS: { id: ScreenId; label: string }[] = [
  { id: "f-lib", label: "参观库" },
  { id: "s1-empty", label: "① 空态" },
  { id: "s1", label: "① 导入中" },
  { id: "s1-done", label: "① 全部完成" },
  { id: "s2", label: "② 按主题" },
  { id: "s2-order", label: "② 按顺序" },
  { id: "s2-noverify", label: "② 无需核实" },
  { id: "s3-select", label: "③ 素材选择" },
  { id: "s3-loading", label: "③ 生成中" },
  { id: "s3", label: "③ 笔记" },
  { id: "s3-canvas", label: "③ 画布" },
  { id: "f-export", label: "导出" },
  { id: "f-settings", label: "设置" },
];

// ─────────────────────────────────────────────
// Render helpers for topbar per screen
// ─────────────────────────────────────────────
function renderTopBar(screen: ScreenId, go: (id: ScreenId) => void) {
  const libLink = <span onClick={() => go("f-lib")}>参观库</span>;
  if (screen === "f-lib") return null;
  if (screen === "f-new") return null;
  if (["s1", "s1-empty", "s1-done"].includes(screen)) return (
    <TopBar
      crumbs={<>{libLink} &gt; <b>British Museum · 新建参观</b></>}
      actions={<div className="mm-btn-ghost">Save Draft</div>}
    />
  );
  if (["s2", "s2-order", "s2-noverify"].includes(screen)) return (
    <TopBar
      crumbs={<>{libLink} &gt; British Museum &gt; <b>整理与分类</b></>}
      actions={<><div className="mm-btn-ghost">Save Draft</div><div className="mm-btn-dark" onClick={() => go("f-export")}>Export ▾</div></>}
    />
  );
  if (screen === "s3-select") return (
    <TopBar
      crumbs={<>{libLink} &gt; British Museum &gt; <b>生成 Memory Canvas</b></>}
      actions={<div className="mm-btn-ghost">Save Draft</div>}
    />
  );
  if (screen === "s3-loading") return (
    <TopBar
      crumbs={<>{libLink} &gt; British Museum &gt; <b>Memory Canvas</b></>}
      actions={<div className="mm-btn-ghost">取消</div>}
    />
  );
  if (screen === "s3") return (
    <TopBar crumbs={<>{libLink} &gt; British Museum &gt; <b>Memory Canvas</b></>} />
  );
  if (screen === "s3-canvas") return (
    <TopBar crumbs={<>{libLink} &gt; British Museum &gt; <b>Memory Canvas</b></>} />
  );
  if (screen === "f-export") return (
    <TopBar crumbs={<>{libLink} &gt; British Museum &gt; <b>Memory Canvas</b></>} />
  );
  if (screen === "f-settings") return (
    <TopBar
      crumbs={<>{libLink} &gt; <b>设置</b></>}
      actions={<div className="mm-btn-ghost">完成</div>}
    />
  );
  return null;
}

// ─────────────────────────────────────────────
// Main App
// ─────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<ScreenId>("s1");
  const go = (id: ScreenId) => setScreen(id);

  const isLib = screen === "f-lib" || screen === "f-new";
  const noSidebar = ["s3", "s3-canvas", "s3-loading", "s3-select", "f-export"].includes(screen);
  const showSidebar = !isLib && !noSidebar;
  const topBar = renderTopBar(screen, go);

  const renderContent = () => {
    switch (screen) {
      case "f-lib":   return <VisitLibrary go={go} />;
      case "f-new":   return <NewVisitModal go={go} />;
      case "s1":      return <ImportScreen go={go} variant="normal" />;
      case "s1-empty":return <ImportScreen go={go} variant="empty" />;
      case "s1-done": return <ImportScreen go={go} variant="done" />;
      case "s2":      return <OrganizeByTheme go={go} />;
      case "s2-order":return <OrganizeByOrder go={go} />;
      case "s2-noverify": return <OrganizeByTheme go={go} noVerify />;
      case "s3":      return <MemoryNoteView go={go} />;
      case "s3-select": return <MaterialSelectModal go={go} />;
      case "s3-loading": return <MemoryLoading go={go} />;
      case "s3-canvas": return <CanvasBoardView go={go} />;
      case "f-export": return <ExportModal go={go} />;
      case "f-settings": return <SettingsScreen />;
    }
  };

  return (
    <div className="mm-app">
      {/* Screen switcher nav (dev helper) */}
      <div style={{
        display: "flex", gap: 4, padding: "6px 12px", background: "#F1EFE8",
        borderBottom: "1px solid #DEDCD2", flexWrap: "wrap", flexShrink: 0,
      }}>
        {SWITCH_BUTTONS.map((b) => (
          <button
            key={b.id}
            onClick={() => go(b.id)}
            style={{
              fontSize: 11, padding: "4px 10px", borderRadius: 5, border: "1px solid #DEDCD2",
              background: screen === b.id ? "#26251F" : "#fff",
              color: screen === b.id ? "#fff" : "#6B6A62",
              cursor: "pointer", fontFamily: "inherit",
            }}
          >{b.label}</button>
        ))}
      </div>

      {/* Main frame */}
      <div className="mm-frame" style={{ flex: 1, minHeight: 0 }}>
        {topBar}
        <div className="mm-layout" style={{ flex: 1, minHeight: 0 }}>
          {showSidebar && <Sidebar screen={screen} go={go} />}
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
