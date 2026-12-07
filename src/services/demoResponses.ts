import {
  AudienceAnalysisResult,
  BrandSafetyAnalysis,
  Chapter,
  CommentAnalysis,
  IdeaLabResult,
  ImageMetadata,
  Language,
  OptimizedContent,
  ScriptAnalysisFeedback,
  ViralClipsResult,
} from '../types';

function makeDemoThumbnailDataUrl(title: string, badge: string): string {
  const safe = (title || "Creator's Suite Preview").replace(/[<>&"]/g, '').slice(0, 34);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="720" viewBox="0 0 1280 720"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#090D16"/><stop offset="100%" stop-color="#1E293B"/></linearGradient></defs><rect width="1280" height="720" fill="url(#g)"/><rect x="44" y="44" width="1192" height="632" rx="20" fill="none" stroke="#F59E0B" stroke-width="4"/><text x="90" y="190" fill="#22D3EE" font-family="sans-serif" font-size="30" font-weight="bold">${badge}</text><text x="90" y="330" fill="#F8FAFC" font-family="sans-serif" font-size="54" font-weight="bold">${safe}</text><text x="90" y="430" fill="#F59E0B" font-family="sans-serif" font-size="28">Demo Sandbox Mode • Add Gemini Key in Ecosystem Bar</text></svg>`;
  return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
}

export function demoAnalyzeScript(script: string, language: Language, seoOptimize: boolean): ScriptAnalysisFeedback {
  const snippet = script.trim().slice(0, 90) || 'Opening scene hook';
  const isVi = language === Language.VI;
  return {
    overallFeedback: isVi
      ? '[Demo Sandbox] Kịch bản có cấu trúc rõ ràng; hãy rút ngắn phần dẫn nhập 20% để vào thẳng kết quả trực quan.'
      : '[Demo Sandbox] Strong core premise; tighten the opening setup by 20% so viewers see the payoff in the first 15 seconds.',
    rephrasingSuggestions: [
      {
        original: snippet,
        suggestion: isVi
          ? 'Bắt đầu ngay bằng kết quả cuối cùng trước khi giải thích các bước thực hiện.'
          : 'Open with the concrete end result upfront, then walk through the 3 steps.',
        reason: isVi ? 'Tăng tốc độ giữ chân 30 giây đầu.' : 'Boosts 30-second hook retention.',
      },
    ],
    ctaSuggestions: isVi
      ? ['Mời người xem tải checklist hoặc xem tập tiếp theo.', 'Đặt câu hỏi ngắn để kích thích bình luận.']
      : ['Invite viewers to grab the checklist or jump to the next episode.', 'Ask a specific 1-sentence question in the pinned comment.'],
    rewrittenScript: seoOptimize
      ? (isVi
          ? `[Bản viết lại Demo] ${snippet} — Đây là quy trình 3 bước giúp tối ưu giữ chân và tỷ lệ nhấp.`
          : `[Demo Rewrite] ${snippet} — Here is the exact 3-step blueprint to double retention and click-through rate.`)
      : '',
  };
}

export function demoTranscriptionFeedback(language: Language): string {
  return language === Language.VI
    ? '[Demo Sandbox] Bản ghi rõ ràng; hãy thêm điểm ngắt nhịp mỗi 45 giây và nhấn mạnh từ khóa chính ở câu mở đầu.'
    : '[Demo Sandbox] Transcript pacing is clear; add a visual pattern interrupt every 45 seconds and front-load your primary keyword.';
}

export function demoThumbnailFeedback(language: Language): string {
  return language === Language.VI
    ? '[Demo Sandbox] Phương án A nổi bật hơn trên màn hình di động nhờ độ tương phản cao và ít chữ gây nhiễu.'
    : '[Demo Sandbox] Concept A wins on mobile readability with higher foreground contrast and cleaner 3-word focal framing.';
}

export function demoThumbnails(prompt: string): string[] {
  return [
    makeDemoThumbnailDataUrl(prompt, 'DEMO VARIANT A • 16:9'),
    makeDemoThumbnailDataUrl(`${prompt} (Alt)`, 'DEMO VARIANT B • 16:9'),
  ];
}

export function demoImageMetadata(videoTitle: string, language: Language): ImageMetadata {
  const title = videoTitle.trim() || "Creator's Suite Production";
  return {
    seoTags: ['creator suite', 'youtube production', 'video workflow', title.toLowerCase()],
    altText: `Widescreen 16:9 visual card for ${title}`,
    socialMediaCaption:
      language === Language.VI
        ? `Hậu trường sản xuất "${title}" — xem trọn bộ quy trình ngay.`
        : `Behind the scenes of "${title}" — full production breakdown now live.`,
  };
}

export function demoContentIdeas(topic: string, language: Language): IdeaLabResult {
  const clean = topic.trim() || 'Creator Production Workflow';
  const isVi = language === Language.VI;
  return {
    ideas: [
      {
        title: isVi ? `Quy trình 3 bước làm chủ ${clean}` : `The 3-Step ${clean} Production Blueprint`,
        description: isVi
          ? `Hướng dẫn thực chiến từ ý tưởng đến xuất bản cho ${clean}.`
          : `End-to-end walkthrough turning raw ${clean} concepts into high-retention uploads.`,
        hook: isVi
          ? `90% nhà sáng tạo mất hàng giờ cho ${clean} vì bỏ qua bước này.`
          : `Most creators spend hours on ${clean} and still miss this one retention lever.`,
        keywords: [clean.toLowerCase(), 'creator workflow', 'retention'],
        monetization: isVi ? 'Template Notion / gói preset sản xuất' : 'Workflow templates & affiliate gear',
        visualConcepts: ['Split-screen before/after timeline', 'Animated 3-step roadmap'],
        sfxSuggestions: ['Crisp UI whoosh on chapter change', 'Subtle riser before reveal'],
      },
      {
        title: isVi ? `Tôi đã thử nghiệm ${clean} trong 14 ngày` : `I Tested ${clean} for 14 Days: Real Metrics`,
        description: isVi
          ? 'Phân tích số liệu thực tế và bài học rút ra.'
          : 'Transparent metrics teardown showing what drove watch time.',
        hook: 'Here are the exact numbers after 14 days of testing.',
        keywords: [clean.toLowerCase(), 'case study', 'youtube analytics'],
        monetization: 'Sponsor integration in step 2',
        visualConcepts: ['Clean retention curve overlay', 'B-roll studio desk montage'],
        sfxSuggestions: ['Pop chime on metric callout'],
      },
    ],
    targetAudience: isVi ? 'Nhà sáng tạo nội dung và đội ngũ marketing số' : 'Digital creators, editors, and growth teams',
    suggestedFormats: ['8-Minute Deep Dive', '60-Second Vertical Teaser'],
  };
}

export function demoViralClips(script: string): ViralClipsResult {
  const base = script.trim().slice(0, 70) || 'Key insight from your script';
  return {
    clips: [
      {
        clipScript: `${base} — here is the 20-second shortcut that changes everything.`,
        suggestedTitle: 'The 20-Second Retention Fix',
        viralityReason: 'Strong curiosity gap paired with immediate actionable payoff.',
        suggestedHashtags: ['#creatoreconomy', '#videomarketing', '#youtube'],
        visualIdeas: ['Kinetic bold captions synced to beat', 'Zoom-in on timeline proof'],
        sfxAndAnimations: ['Punchy whoosh + subtle bass hit'],
      },
    ],
    overallSummary: '[Demo Sandbox] Extracted 1 high-velocity short-form clip ready for Shorts, Reels, and TikTok.',
  };
}

export function demoOptimizeContent(script: string, language: Language): OptimizedContent {
  const topic = script.trim().slice(0, 45) || 'Creator Production Guide';
  return {
    titles: [
      `How to Master ${topic} (Complete Guide)`,
      `Stop Doing ${topic} the Hard Way`,
      `${topic}: The 2026 Studio Workflow`,
    ],
    description:
      language === Language.VI
        ? `[Demo Sandbox] Tổng hợp quy trình tối ưu cho "${topic}". Đăng ký kênh để đón xem các tập tiếp theo.`
        : `[Demo Sandbox] Complete breakdown and timestamps for "${topic}".`,
    tags: ['creator suite', 'youtube seo', 'video production', topic.toLowerCase()],
  };
}

export function demoAudienceAnalysis(language: Language): AudienceAnalysisResult {
  const isVi = language === Language.VI;
  return {
    predictedDemographics: {
      ageRange: '22-38',
      interests: ['Video Production', 'AI Tools', 'Creator Growth'],
    },
    engagementAnalysis: {
      predictedSentiment: isVi ? 'Tích cực & Tò mò' : 'Positive & Action-Oriented',
      emotionalTriggers: ['Curiosity', 'Clarity', 'Efficiency'],
    },
    suggestedQuestions: [
      isVi ? 'Bạn đang gặp khó khăn ở bước nào nhất?' : 'Which production step takes you the longest right now?',
    ],
    automatedCommentReplies: [
      isVi ? 'Cảm ơn bạn! Checklist chi tiết đã có trong phần mô tả nhé.' : 'Thanks for watching! You can grab the full workflow steps in the description.',
    ],
  };
}

export function demoChapters(): Chapter[] {
  return [
    { timestamp: '00:00', title: 'Opening Hook & Stakes' },
    { timestamp: '01:20', title: 'Core Studio Workflow' },
    { timestamp: '04:45', title: 'Optimization & Launch Checklist' },
  ];
}

export function demoCommentAnalysis(language: Language): CommentAnalysis {
  return {
    overallSentiment: language === Language.VI ? 'Rất tích cực (88%)' : 'Strongly Positive (88%)',
    commonThemes: ['Appreciation for clear pacing', 'Requests for template links'],
    futureVideoIdeas: ['Part 2: Live Q&A and workflow teardown', 'Beginner-friendly setup guide'],
  };
}

export function demoBrandSafety(language: Language): BrandSafetyAnalysis {
  return {
    overallTone: language === Language.VI ? 'Chuyên nghiệp & An toàn' : 'Professional & Brand-Safe',
    brandSafetySummary:
      language === Language.VI
        ? '[Demo Sandbox] Kịch bản đạt chuẩn an toàn thương hiệu 100%, không chứa nội dung nhạy cảm.'
        : '[Demo Sandbox] Script passes all brand-safety checks with clear, advertiser-friendly framing.',
    potentialIssues: [],
  };
}
