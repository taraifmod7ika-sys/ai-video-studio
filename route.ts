import { NextResponse } from "next/server";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const apiUrl = process.env.VIDEO_API_URL;
  const apiKey = process.env.VIDEO_API_KEY;

  if (!apiUrl || !apiKey) {
    return NextResponse.json(
      {
        error: "واجهة التطبيق جاهزة، لكن محرك توليد الفيديو لم يتم ربطه بعد. أضف VIDEO_API_URL و VIDEO_API_KEY في إعدادات Vercel ثم نكمل ربط مزود الفيديو."
      },
      { status: 501 }
    );
  }

  // Adapter placeholder:
  // The exact request body, authentication header, and response parsing depend
  // on the selected video provider (for example Kling or another API).
  // Do not guess the provider's API schema. Implement it after choosing a provider.
  const form = await request.formData();
  const prompt = String(form.get("prompt") || "");
  const mode = String(form.get("mode") || "text");
  const duration = Number(form.get("duration") || 10);
  const ratio = String(form.get("ratio") || "9:16");
  const quality = String(form.get("quality") || "1080p");
  const image = form.get("image");

  if (!prompt.trim()) {
    return NextResponse.json({ error: "وصف الفيديو مطلوب." }, { status: 400 });
  }
  if (![5, 10, 15, 20, 25, 30].includes(duration)) {
    return NextResponse.json({ error: "المدة المختارة غير صالحة." }, { status: 400 });
  }

  // Provider-specific integration goes here. This endpoint intentionally
  // refuses to send an invented request to an unknown API.
  return NextResponse.json({
    error: "تم العثور على إعدادات API، لكن يلزم تركيب موصل المزود الصحيح. اختر محرك التوليد وسأضيف طلبه الفعلي هنا.",
    received: { mode, prompt, duration, ratio, quality, hasImage: image instanceof File }
  }, { status: 501 });
}
