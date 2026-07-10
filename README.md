# meeting-notes-summarizer

녹취록·메모·채팅 로그를 구조화된 회의록 요약으로 변환하는 Agent Skill.

## 설치
어떤 코딩 에이전트에서든 이 저장소를 스킬 경로에 두면 됩니다.

### Claude Code / Claude 계열
```bash
# 프로젝트 스킬로 사용
mkdir -p .claude/skills
git clone https://github.com/jinyoung-plus/202607 .claude/skills/meeting-notes-summarizer
```

### 그 외 에이전트 (Cursor / Copilot / Gemini CLI 등)
`SKILL.md`는 규격을 몰라도 읽히는 일반 Markdown 지침서입니다.
저장소를 프로젝트에 포함하고, 에이전트에게 `SKILL.md`를 참고하도록 지시하면 됩니다.

## 사용
회의 기록을 붙여넣고 "회의록 요약해줘"라고 요청하세요.

## 개발 (TypeScript 참고 구현체)
```bash
npm install
npx tsx scripts/summarize.ts
```

## 라이선스
MIT
