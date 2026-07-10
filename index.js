#!/usr/bin/env node
// index.js — create-meeting-summary-skill 생성기
// npx create-meeting-summary-skill 실행 시 현재 폴더에 스킬 파일을 복사한다.

const fs = require("fs");
const path = require("path");

const pkgRoot = __dirname;          // 패키지가 설치된 위치
const targetDir = process.cwd();    // 사용자가 명령을 실행한 위치
const skillName = "meeting-summary-skill";
const dest = path.join(targetDir, skillName);

// 복사할 항목 (없는 항목은 건너뜀)
const items = ["SKILL.md", "README.md", "scripts", "references"];

function copyRecursive(src, dst) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dst, { recursive: true });
    for (const child of fs.readdirSync(src)) {
      copyRecursive(path.join(src, child), path.join(dst, child));
    }
  } else {
    fs.copyFileSync(src, dst);
  }
}

console.log(`\nCreating meeting-summary skill in ./${skillName} ...`);
fs.mkdirSync(dest, { recursive: true });

for (const item of items) {
  copyRecursive(path.join(pkgRoot, item), path.join(dest, item));
}

console.log("Done!");
console.log(`\nNext steps:`);
console.log(`  cd ${skillName}`);
console.log(`  # SKILL.md 를 에이전트 스킬 경로에 두고 사용하세요\n`);
