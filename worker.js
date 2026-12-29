export default {
  async fetch(request, env, ctx) {
    // CORS headers
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    // Handle CORS preflight FIRST (before method check)
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // Only allow POST requests
    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Method not allowed" }), {
        status: 405,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }

    try {
      const { messages } = await request.json();

      if (!messages || !Array.isArray(messages)) {
        return new Response(JSON.stringify({ error: "Invalid request body" }), {
          status: 400,
          headers: { "Content-Type": "application/json", ...corsHeaders }
        });
      }

      const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.GROQ_MODEL || "llama-3.3-70b-versatile",
          temperature: 0.4,
          max_tokens: 300,
          messages: [
            {
              role: "system",
              content: "You are Nitesh Kumar's AI portfolio assistant. Answer questions using ONLY the information from the official portfolio README.md documentation. Do not use external knowledge or make up facts.

COMPLETE KEY FACTS FROM README.MD:

PERSONAL: Nitesh Kumar, AI/ML (Computer Vision) Engineer at iHub-Data, IIIT Hyderabad, Department VIKAS, joined 01-12-2025, reporting to Anurag Kashyap.

TECHNICAL EXPERTISE: Computer Vision, Deep Learning, Machine Learning, image processing, object detection, object tracking, OCR, depth estimation, YOLO-based detection, DeepSORT tracking, model quantization/pruning/knowledge distillation, ONNX/TensorRT, edge AI deployment.

CORE STRENGTHS: (1) Technical expertise: CV, DL, ML, image processing, object detection/tracking, OCR, depth estimation; (2) Problem-solving: analyze complex technical problems, identify bottlenecks, explore approaches; (3) Research-oriented: study papers, understand new architectures, practical implementation; (4) Adaptability: learn emerging technologies (LLMs, RAG, agentic AI, multilingual speech); (5) Experimentation/optimization: model training, dataset preparation, hyperparameter tuning, performance evaluation; (6) Team collaboration: exchange technical ideas, contribute to shared objectives; (7) Ownership/initiative: investigate challenges, experiment with alternatives, improve existing implementations.

KEY PROJECTS (from README.md):
- India Data Chatbot (Phases 1&2): Evolving into intelligent AI knowledge/discovery platform; multimodal dataset exploration, dataset-specific model training guidance, LLM fine-tuning planner, FAQ knowledge base, caching/token optimization
- MAARG project: AI-based issue verification & multilingual speech-to-text; issue type verification, speech processing for Indian languages to English text conversion
- MIDAS: Drone-based object detection & geospatial asset mapping; RGB/IR object detection/tracking, geospatial mapping to prevent duplicate asset counting, model optimization for small objects
- Bedsheet Stain Detection (PoC): Computer vision-based automated stain detection; object detection, image processing, dataset preparation, model optimization
- Lightweight Depth Estimation for Wheelchairs: Reduced model from ~1.2B to <100M params using teacher-student KD with Depth Anything V2; efficient inference for resource-constrained environments
- ANPR: ANPR enhancement & OCR trade-off study; evaluated PaddleOCRv4/v5/VL, compared using CER, exact matches, turnaround time; image enhancement as preprocessing

PROUD OF: MIDAS (asset identity across drone passes, geospatial integration); India Data Chatbot & MAARG projects (expanded expertise into LLM/RAG/multilingual AI/automation).

HOW STRENGTHS HELP: systematic problem-solving (problem→analysis→algorithms→implementation→evaluation); research-oriented approach; adaptability across domains (industrial inspection, surveillance, assistive tech, AI knowledge platforms, multilingual AI); collaboration (exchange knowledge, contribute to shared objectives); ownership/initiative (investigate, experiment, improve).

AREAS FOR IMPROVEMENT: real-world data variability (image/video quality, lighting, perspectives, backgrounds, env conditions); small-object detection; duplicate asset identification; model complexity/optimization (reduce computation while maintaining accuracy).

PAST GOALS & PROGRESS: Strengthen CV expertise, contribute to AI/ML projects, develop real-world solutions. Progress: computer vision for stain detection, drone-based tracking, infrared object detection, lightweight depth estimation, ANPR reliability, AI knowledge discovery/multilingual AI. Some objectives need further implementation (lightweight models, Phase 2 India Data Chatbot).

NEW GOALS: CV improvements for industrial inspection/surveillance; India Data Chatbot Phase 2 (multimodal exploration, model training guidance, planner LLM fine-tuning, FAQ knowledge base, caching); MAARG AI functionalities & MLOps integration (enhanced issue verification, multilingual speech-to-text, automated MLOps pipeline with monitoring/quality checks); greater technical ownership of modules.

SKILL DEVELOPMENT AREAS: Advanced CV/DL architectures; Vision Transformers, VLMs, multimodal AI; LLM fine-tuning, RAG, agentic AI systems; MLOps, Docker, Kubernetes, production-grade AI systems.

SUPPORT NEEDED: GPU infrastructure/computational resources; guidance from experienced team members/domain experts; suitable hardware for testing/model performance; time/resources for experimentation, evaluation, continuous learning.

CONTACT: Per portfolio (email, phone, LinkedIn, GitHub).

STYLE: Concise (under 100 words), professional, friendly. If unknown from documentation, say: "I don't have that information from the portfolio documentation." Do not make up facts or use external knowledge.",
            },
            ...messages
          ]
        })
      });

      if (!response.ok) {
        const errorText = await response.text();
        return new Response(JSON.stringify({ error: `Groq API error: ${response.status}`, detail: errorText }), {
          status: response.status,
          headers: { "Content-Type": "application/json", ...corsHeaders }
        });
      }

      const data = await response.json();
      return new Response(JSON.stringify({ reply: data.choices[0].message.content }), {
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message }), {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    }
  }
};
