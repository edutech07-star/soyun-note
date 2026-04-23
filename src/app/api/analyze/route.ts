import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

export const maxDuration = 60;

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * POST /api/analyze
 * 문제 이미지를 GPT-4o로 분석하여 유사 문제 및 핵심 개념 반환
 */
export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const image = formData.get('image') as File | null;
    const subject = formData.get('subject') as string | null;
    const problemCount = parseInt((formData.get('problemCount') as string) ?? '5', 10);

    if (!image || !subject) {
      return NextResponse.json({ error: '이미지와 과목을 선택해주세요.' }, { status: 400 });
    }

    const bytes = await image.arrayBuffer();
    const base64 = Buffer.from(bytes).toString('base64');
    const mimeType = image.type || 'image/jpeg';

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64}`,
                detail: 'high',
              },
            },
            {
              type: 'text',
              text: `당신은 중학교 ${subject} 전문 교사입니다. 업로드된 시험 문제 사진을 분석하여 다음 JSON 형식으로만 응답해주세요.

{
  "topicAnalysis": "이 문제의 주제, 관련 단원, 핵심 개념을 200자 이내로 분석",
  "keyConcepts": [
    {
      "title": "개념명",
      "description": "개념 설명 (2~3문장)"
    }
  ],
  "similarProblems": [
    {
      "number": 1,
      "question": "문제 내용",
      "choices": ["① 선택지1", "② 선택지2", "③ 선택지3", "④ 선택지4", "⑤ 선택지5"],
      "answer": "정답 (예: ③)",
      "explanation": "풀이 및 해설"
    }
  ],
  "fillInTheBlank": [
    {
      "number": 1,
      "sentence": "( )에 해당하는 내용이 포함된 문장",
      "answer": "빈칸 정답",
      "hint": "힌트 (선택사항)"
    }
  ]
}

규칙:
- keyConcepts: 관련 단원의 핵심 개념 3~5개
- similarProblems: 업로드된 문제와 유사한 ${problemCount}개 생성 (5지선다 형식 권장)
- fillInTheBlank: 핵심 개념 관련 빈칸 채우기 문제 정확히 10개
- 모든 내용은 중학교 ${subject} 수준, 한국어로 작성
- JSON만 응답하세요`,
            },
          ],
        },
      ],
      max_tokens: 4096,
      response_format: { type: 'json_object' },
    });

    const content = response.choices[0].message.content;
    if (!content) {
      throw new Error('AI 응답이 없습니다.');
    }

    const result = JSON.parse(content);
    return NextResponse.json(result);
  } catch (err) {
    console.error('분석 오류:', err);
    const message = err instanceof Error ? err.message : '문제 분석 중 오류가 발생했습니다.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
