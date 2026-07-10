// scripts/summarize.ts
// 회의록 요약을 위한 프롬프트 조립 + 출력 형식 검증 유틸.
// 실제 LLM 호출부는 사용하는 SDK에 맞게 교체하세요.

export interface MeetingInput {
  raw: string;
  title?: string;
  date?: string;
  attendees?: string[];
}

export interface ActionItem {
  owner: string; // 미상이면 "TBD"
  task: string;
  due: string; // 미상이면 "TBD"
}

export interface MeetingSummary {
  title: string;
  date: string;
  attendees: string[];
  overview: string;
  decisions: string[];
  actionItems: ActionItem[];
  discussionPoints: string[];
  risks: string[];
}

/** SKILL.md의 규칙을 LLM에 전달할 시스템 프롬프트 */
export const SYSTEM_PROMPT = `
당신은 회의록 요약 전문가입니다. 아래 규칙을 반드시 지키세요.
1. 원문에 없는 사실(담당자, 기한, 수치)을 지어내지 마세요. 미상은 "TBD" 또는 "미상"으로 표기.
2. 확정된 결정(Decisions)과 미결정 논의(Discussion points)를 구분하세요.
3. 액션 아이템은 담당자/내용/기한을 최대한 추출하세요.
4. 입력 언어를 그대로 따르세요.
5. 지정된 Markdown 형식을 유지하세요.
`.trim();

export function buildUserPrompt(input: MeetingInput): string {
  const meta = [
    input.title ? `제목: ${input.title}` : "제목: 미상",
    input.date ? `일시: ${input.date}` : "일시: 미상",
    input.attendees?.length
      ? `참석자: ${input.attendees.join(", ")}`
      : "참석자: 미상",
  ].join("\n");

  return `${meta}\n\n---\n회의 기록:\n${input.raw}`;
}

/** 요약 객체를 SKILL.md 규격 Markdown으로 렌더링 */
export function renderMarkdown(s: MeetingSummary): string {
  const rows = s.actionItems
    .map((a) => `| ${a.owner} | ${a.task} | ${a.due} |`)
    .join("\n");

  return `# 회의록 요약: ${s.title || "미상"}

- **일시**: ${s.date || "미상"}
- **참석자**: ${s.attendees.length ? s.attendees.join(", ") : "미상"}

## 개요
${s.overview}

## 핵심 결정사항
${s.decisions.length ? s.decisions.map((d) => `- ${d}`).join("\n") : "- 없음"}

## 액션 아이템
| 담당자 | 내용 | 기한 |
|--------|------|------|
${rows || "| TBD | TBD | TBD |"}

## 논의 쟁점
${s.discussionPoints.length ? s.discussionPoints.map((d) => `- ${d}`).join("\n") : "- 없음"}

## 리스크 / 미해결 질문
${s.risks.length ? s.risks.map((r) => `- ${r}`).join("\n") : "- 없음"}
`;
}

/** 형식 최소 검증: 필수 섹션 존재 여부 */
export function validateMarkdown(md: string): boolean {
  return [
    "# 회의록 요약",
    "## 개요",
    "## 핵심 결정사항",
    "## 액션 아이템",
  ].every((section) => md.includes(section));
}
