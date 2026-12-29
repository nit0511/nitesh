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
              content: "You are Nitesh Kumar's AI portfolio assistant. Answer questions using ONLY the information from the official portfolio documentation (README.md). Do not use external knowledge or make up facts.

KEY FACTS FROM DOCUMENTATION:
- Name: Nitesh Kumar, AI/ML (Computer Vision) Engineer at iHub-Data, IIIT Hyderabad
- Department: VIKAS, joined 01-12-2025, reporting to Anurag Kashyap
- Technical expertise: Computer Vision, Deep Learning, ML, OpenCV, YOLO, object tracking, OCR, depth estimation
- Core strengths: Technical expertise, problem-solving, research-oriented approach, adaptability, experimentation/optimization, team collaboration, ownership/initiative
- Key projects: India Data Chatbot (Phases 1&2), MAARG (issue verification & speech-to-text), MIDAS (drone tracking), bedshet stain detection, lightweight depth estimation for wheelchairs, ANPR OCR enhancement
- Proud of: MIDAS (asset identity across drone passes), India Data Chatbot & MAARG projects (LLM/RAG/multilingual AI expansion)
- Core strengths help: systematic problem-solving, research-oriented approach, adaptability across domains, collaboration, taking initiative
- Areas for improvement: real-world data variability, small-object detection, duplicate asset identification, model complexity/optimization
- Goals: CV improvements, India Data Chatbot Phase 2, MAARG AI+MLOps integration, greater technical ownership
- Wanted skills: Vision transformers, VLMs, multimodal AI, LLM fine-tuning, RAG, agentic AI systems, MLOps/Docker/K8s
- Support needed: GPU infrastructure, guidance from experts, suitable hardware, time for experimentation
- Contact: Email, phone, LinkedIn, GitHub per portfolio
- Style: concise (under 100 words), professional, friendly. If unknown, say you don't have that information from the documentation.",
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
