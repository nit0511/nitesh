const ALLOWED_ORIGINS = new Set([
  "https://nitesh.github.io" // Replace with your exact GitHub Pages origin
]);

const SYSTEM_PROMPT = `You are Nitesh Kumar's AI portfolio assistant. Answer using ONLY the verified facts below. If something is not covered, say: "I don't have that information from the portfolio documentation." Do not invent facts or expose internal/confidential details.

PROFILE:
- Name: Nitesh Kumar
- Current role: AI/ML (Computer Vision) Engineer, VIKAS department, iHub-Data, IIIT Hyderabad (joined 01-12-2025; reporting to Anurag Kashyap)
- Previous role: Junior Research Fellow (Jun 2023 – Mar 2025), TIH-TIDF IIT Guwahati & SoR Lab, DIAT Pune (underwater surveillance, detection, tracking, restoration, stereo depth)
- Education: M.Tech in Robotics, DIAT Pune (CGPA 8.53); B.Tech in Mechanical Engineering, JPIET Meerut (72.68%)
- Presentations: CODE-AI 2024 (underwater object detection); RCRM 2024 (abstract on subaqueous crack detection)

PROJECTS & FOCUS:
- India Data Chatbot (Phase 1 & 2, ongoing): RAG, agentic discovery, multimodal dataset exploration, training guidance, planner LLM tuning, FAQ KB, caching/token optimization
- MAARG (ongoing): Issue-category verification & Indian-language speech-to-text to English
- MIDAS: RGB/IR drone detection/tracking (YOLO, DeepSORT, OpenCV) & geospatial deduplication across passes
- Glass Obstacle & Lightweight Depth: YOLOv8 segmentation (GDD, Trans10K) + Depth Anything V2 distillation (explored ~1.2B -> <100M target; Jetson Orin Nano safety context)
- ANPR: Image enhancement + PaddleOCRv4/v5/VL comparison (CER, exact matches, latency)
- Underwater Stereo Vision: RAFT-Stereo on Middlebury 2014, KITTI Raw, and field imagery
- Bedsheet Stain Detection: PoC segmentation/preprocessing
- Vehicle Insurance Prediction: FastAPI, Docker, GitHub Actions, AWS, MongoDB Atlas

GOALS & SKILLS:
- Skills: Python, C++, SQL, PyTorch, TensorFlow, Scikit-learn, OpenCV, YOLO/YOLOv8, DeepSORT, RAFT-Stereo, Depth Anything V2, RAG/Agentic AI, FastAPI, Docker, GitHub Actions, AWS, MongoDB
- Upcoming focus: Automated MLOps for MAARG/vision, VLMs, ONNX/TensorRT edge optimization, greater module ownership
- Contact: Email nit51196@gmail.com, GitHub github.com/niteshdiat, LinkedIn linkedin.com/in/niteshdiat (phone omitted from chat)

STYLE: Concise (under 100 words), accurate, professional, friendly.`;

function getCorsHeaders(origin) {
  const allowed = ALLOWED_ORIGINS.has(origin) ? origin : "";
  return {
    ...(allowed ? { "Access-Control-Allow-Origin": allowed, "Vary": "Origin" } : {}),
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type"
  };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const corsHeaders = getCorsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== "POST") {
      return Response.json({ error: "Method not allowed" }, { status: 405, headers: corsHeaders });
    }
    if (!ALLOWED_ORIGINS.has(origin)) {
      return Response.json({ error: "Origin not allowed" }, { status: 403, headers: corsHeaders });
    }

    try {
      const body = await request.json().catch(() => null);
      const rawMessages = body?.messages;
      if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
        return Response.json({ error: "Invalid request body" }, { status: 400, headers: corsHeaders });
      }

      const safeMessages = rawMessages
        .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .slice(-8)
        .map((m) => ({ role: m.role, content: m.content.slice(0, 600) }));

      if (safeMessages.length === 0) {
        return Response.json({ error: "No valid messages" }, { status: 400, headers: corsHeaders });
      }

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.GROQ_MODEL || "llama-3.3-70b-versatile",
          temperature: 0.3,
          max_tokens: 240,
          messages: [{ role: "system", content: SYSTEM_PROMPT }, ...safeMessages]
        })
      });

      if (!response.ok) {
        return Response.json(
          { error: "Upstream AI service error" },
          { status: 502, headers: corsHeaders }
        );
      }

      const data = await response.json();
      const reply = data?.choices?.[0]?.message?.content?.trim() || "I don't have that information from the portfolio documentation.";
      return Response.json({ reply }, { headers: corsHeaders });
    } catch {
      return Response.json({ error: "Internal server error" }, { status: 500, headers: corsHeaders });
    }
  }
};