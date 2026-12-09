"use client";

import { useState } from "react";

type Mode = "text" | "image";

export default function Home() {
  const [mode, setMode] = useState<Mode>("text");
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState("10");
  const [ratio, setRatio] = useState("9:16");
  const [quality, setQuality] = useState("1080p");
  const [image, setImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [videoUrl, setVideoUrl] = useState("");

  async function generate() {
    setNotice("");
    setVideoUrl("");

    if (!prompt.trim()) {
      setNotice("كتب وصف المشهد أولاً.");
      return;
    }
    if (mode === "image" && !image) {
      setNotice("رفع صورة باش تحولها إلى فيديو.");
      return;
    }

    setBusy(true);
    try {
      const body = new FormData();
      body.append("mode", mode);
      body.append("prompt", prompt);
      body.append("duration", duration);
      body.append("ratio", ratio);
      body.append("quality", quality);
      if (image) body.append("image", image);

      const response = await fetch("/api/generate", { method: "POST", body });
      const data = await response.json();

      if (!response.ok) throw new Error(data.error || "وقع خطأ أثناء إرسال الطلب.");
      if (data.videoUrl) setVideoUrl(data.videoUrl);
      setNotice(data.message || "تم إرسال طلب التوليد.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "تعذر الاتصال بالخادم.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">▶</span> AI VIDEO <b>STUDIO</b></a>
        <span className="status"><i /> استوديو الذكاء الاصطناعي</span>
      </header>

      <section className="hero">
        <div className="eyebrow">اصنع مشهدك القادم</div>
        <h1>حوّل <span>أفكارك</span> إلى فيديو</h1>
        <p>اكتب وصفاً إبداعياً أو ارفع صورة، وحضّر فيديوك بإعداداتك المفضلة.</p>
      </section>

      <section className="workspace">
        <div className="panel">
          <div className="panel-heading">
            <div><small>إنشاء جديد</small><h2>ماذا تريد أن تصنع؟</h2></div>
            <span className="step">01 / 03</span>
          </div>

          <div className="mode-switch">
            <button className={mode === "text" ? "active" : ""} onClick={() => setMode("text")}>✦ نص إلى فيديو</button>
            <button className={mode === "image" ? "active" : ""} onClick={() => setMode("image")}>▧ صورة إلى فيديو</button>
          </div>

          <label className="field-label" htmlFor="prompt">وصف الفيديو</label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="مثال: لقطة سينمائية لرجل يمشي في شارع مغربي قديم وقت الغروب، حركة كاميرا بطيئة، إضاءة واقعية..."
            rows={5}
          />

          {mode === "image" && (
            <label className="upload">
              <input type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => {
                const f = e.target.files?.[0] || null;
                setImage(f);
                setImagePreview(f ? URL.createObjectURL(f) : "");
              }} />
              {imagePreview ? <img src={imagePreview} alt="معاينة الصورة" /> : <span className="upload-icon">＋</span>}
              <strong>{image ? image.name : "اضغط لرفع صورة مرجعية"}</strong>
              <small>PNG أو JPG أو WEBP</small>
            </label>
          )}

          <div className="settings-title"><span>إعدادات الفيديو</span><span className="step">02 / 03</span></div>
          <div className="settings-grid">
            <div>
              <label className="field-label" htmlFor="duration">المدة</label>
              <select id="duration" value={duration} onChange={(e) => setDuration(e.target.value)}>
                {[5, 10, 15, 20, 25, 30].map((n) => <option key={n} value={n}>{n} ثانية</option>)}
              </select>
            </div>
            <div>
              <label className="field-label" htmlFor="ratio">الأبعاد</label>
              <select id="ratio" value={ratio} onChange={(e) => setRatio(e.target.value)}>
                <option>9:16</option><option>16:9</option><option>1:1</option>
              </select>
            </div>
            <div className="full">
              <label className="field-label" htmlFor="quality">الجودة المطلوبة</label>
              <select id="quality" value={quality} onChange={(e) => setQuality(e.target.value)}>
                <option>720p</option><option>1080p</option><option>4K</option>
              </select>
              <small className="hint">الجودة النهائية تعتمد على محرك التوليد المتصل بالتطبيق.</small>
            </div>
          </div>

          <button className="generate" onClick={generate} disabled={busy}>
            {busy ? <><span className="spinner" /> جارٍ إرسال الطلب...</> : <>✦ ابدأ إنشاء الفيديو <span>←</span></>}
          </button>
          <p className="disclaimer">التوليد الفعلي يحتاج ربط التطبيق بمزود فيديو API وقد تُطبق تكلفة على كل عملية.</p>
          {notice && <div className="notice" role="status">{notice}</div>}
        </div>

        <aside className="preview">
          <div className="preview-head"><div><small>مساحة العمل</small><h2>معاينة الفيديو</h2></div><span className="live">PREVIEW</span></div>
          {videoUrl ? (
            <video className="video-result" src={videoUrl} controls playsInline />
          ) : (
            <div className="empty-preview">
              <div className="play-orb">▶</div>
              <strong>الفيديو ديالك غادي يبان هنا</strong>
              <p>اكتب وصف المشهد واضغط على إنشاء الفيديو للبدء.</p>
            </div>
          )}
          <div className="preview-meta">
            <div><small>المدة</small><b>{duration} ثانية</b></div>
            <div><small>الأبعاد</small><b>{ratio}</b></div>
            <div><small>الجودة</small><b>{quality}</b></div>
          </div>
          {videoUrl && <a className="download" href={videoUrl} download>تنزيل الفيديو ↓</a>}
        </aside>
      </section>

      <footer>AI VIDEO STUDIO <span>•</span> مساحة إبداعية لصناعة الفيديو</footer>
    </main>
  );
}
