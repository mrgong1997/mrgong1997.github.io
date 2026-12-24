#!/usr/bin/env node
/**
 * 把 stardust-christmas-main 的构建产物同步到 public/christmas，
 * 让它随主站一起部署到 https://mrgong1997.github.io/christmas/。
 *
 * 用法：
 *   node scripts/sync-christmas.js            # 先构建圣诞树项目，再同步
 *   node scripts/sync-christmas.js --no-build # 直接复用已有的 stardust dist/
 *
 * 圣诞树源码默认在仓库同级的 ../stardust-christmas-main，
 * 也可以用环境变量 CHRISTMAS_SOURCE 指向其它路径。
 */
import { cp, rm, access } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = process.env.CHRISTMAS_SOURCE
  ? path.resolve(process.env.CHRISTMAS_SOURCE)
  : path.resolve(root, '../stardust-christmas-main');
const sourceDist = path.join(sourceRoot, 'dist');
const target = path.join(root, 'public', 'christmas');

if (!process.argv.includes('--no-build')) {
  console.log(`[christmas] 构建 ${sourceRoot}`);
  const result = spawnSync('npm run build', {
    cwd: sourceRoot,
    stdio: 'inherit',
    shell: true,
  });
  if (result.status !== 0) {
    console.error('[christmas] 构建失败，已中止同步');
    process.exit(result.status ?? 1);
  }
}

try {
  await access(path.join(sourceDist, 'index.html'));
} catch {
  console.error(
    `[christmas] 找不到 ${sourceDist}/index.html，请先在该项目执行 npm run build`,
  );
  process.exit(1);
}

await rm(target, { recursive: true, force: true });
await cp(sourceDist, target, { recursive: true });
console.log(`[christmas] 已同步到 ${target}`);
