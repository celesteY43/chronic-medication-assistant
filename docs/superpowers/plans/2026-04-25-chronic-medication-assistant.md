# 慢病用药小管家 Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个全中文、响应式、基于 localStorage 的“慢病用药小管家”网页应用，完整提供 8 个页面，并重点打磨首页、今日用药、我的药箱、续方中心。

**Architecture:** 使用 React + TypeScript + Vite + Tailwind CSS 构建单页应用，采用前端路由承载页面，使用统一本地数据中心管理用户、药品、计划、打卡记录与续方信息。页面状态和业务计算通过集中 store 与纯函数派生，确保首页、今日用药、药箱、续方口径一致。

**Tech Stack:** React, TypeScript, Vite, Tailwind CSS, React Router, localStorage, Vitest, Testing Library

---

### Task 1: 初始化项目骨架与开发环境

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.app.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `vitest.config.ts`
- Create: `index.html`
- Create: `postcss.config.js`
- Create: `tailwind.config.ts`
- Create: `src/main.tsx`
- Create: `src/app/App.tsx`
- Create: `src/styles/index.css`
- Create: `src/routes/index.tsx`
- Create: `.gitignore`

- [ ] **Step 1: 写一个最小的应用渲染测试**

```tsx
import { render, screen } from '@testing-library/react';
import { App } from '../app/App';

test('显示应用标题', () => {
  render(<App />);
  expect(screen.getByText('慢病用药小管家')).toBeInTheDocument();
});
```

- [ ] **Step 2: 运行测试，确认当前失败**

Run: `npm test -- --run src/app/App.test.tsx`
Expected: FAIL，提示缺少项目文件或组件实现

- [ ] **Step 3: 初始化 Vite React TypeScript 项目与测试配置**

创建 Vite 应用基础配置，补齐 Tailwind、Vitest、Testing Library、入口文件与最小版 `App` 组件。

- [ ] **Step 4: 再次运行测试，确认通过**

Run: `npm test -- --run src/app/App.test.tsx`
Expected: PASS

- [ ] **Step 5: 运行基础构建验证**

Run: `npm run build`
Expected: BUILD SUCCESS

### Task 2: 建立全局数据模型、本地存储与示例数据

**Files:**
- Create: `src/types/domain.ts`
- Create: `src/lib/storage.ts`
- Create: `src/lib/date.ts`
- Create: `src/lib/medication.ts`
- Create: `src/lib/demo-data.ts`
- Create: `src/store/app-store.tsx`
- Create: `src/store/selectors.ts`
- Test: `src/lib/medication.test.ts`
- Test: `src/lib/storage.test.ts`

- [ ] **Step 1: 为示例数据初始化与库存计算写失败测试**

```ts
import { createDemoState } from './demo-data';
import { calculateRemainingDays } from './medication';

test('首次初始化包含 4 个中文示例药品', () => {
  const state = createDemoState();
  expect(state.medicines).toHaveLength(4);
  expect(state.medicines[0].name).toBe('苯磺酸氨氯地平片');
});

test('按每日总用量计算剩余天数', () => {
  expect(calculateRemainingDays(10, 2)).toBe(5);
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `npm test -- --run src/lib/medication.test.ts src/lib/storage.test.ts`
Expected: FAIL，提示函数缺失

- [ ] **Step 3: 实现领域类型、示例数据、localStorage 读写和核心计算函数**

实现：
- 应用状态结构
- localStorage 初始化
- 4 个药品示例数据
- 剩余天数计算
- 当前时段与任务状态计算基础方法

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test -- --run src/lib/medication.test.ts src/lib/storage.test.ts`
Expected: PASS

### Task 3: 搭建应用框架、导航和中文视觉系统

**Files:**
- Create: `src/components/layout/AppShell.tsx`
- Create: `src/components/layout/SidebarNav.tsx`
- Create: `src/components/layout/BottomTabBar.tsx`
- Create: `src/components/layout/PageHeader.tsx`
- Create: `src/components/common/LargeButton.tsx`
- Create: `src/components/common/StatusBadge.tsx`
- Create: `src/components/common/AlertBanner.tsx`
- Create: `src/components/common/EmptyState.tsx`
- Modify: `src/app/App.tsx`
- Modify: `src/routes/index.tsx`
- Modify: `src/styles/index.css`
- Test: `src/components/layout/AppShell.test.tsx`

- [ ] **Step 1: 为导航与中文主入口写失败测试**

```tsx
test('移动端和桌面导航包含中文核心入口', () => {
  render(<App />);
  expect(screen.getAllByText('首页').length).toBeGreaterThan(0);
  expect(screen.getAllByText('今日用药').length).toBeGreaterThan(0);
  expect(screen.getAllByText('我的药箱').length).toBeGreaterThan(0);
  expect(screen.getAllByText('续方中心').length).toBeGreaterThan(0);
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `npm test -- --run src/components/layout/AppShell.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现应用外壳、导航、页面头部与基础视觉变量**

要求：
- 全中文 UI
- 大字号与大按钮
- 响应式布局
- 桌面侧边栏、移动底部导航

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test -- --run src/components/layout/AppShell.test.tsx`
Expected: PASS

### Task 4: 实现首页与今日用药核心流程

**Files:**
- Create: `src/pages/HomePage.tsx`
- Create: `src/pages/TodayPage.tsx`
- Create: `src/components/home/SummaryCard.tsx`
- Create: `src/components/home/InventoryAlertCard.tsx`
- Create: `src/components/today/TodayMedicationList.tsx`
- Create: `src/components/today/MedicationTaskCard.tsx`
- Create: `src/components/today/TimelineSection.tsx`
- Create: `src/components/common/ConfirmModal.tsx`
- Modify: `src/store/selectors.ts`
- Modify: `src/store/app-store.tsx`
- Test: `src/pages/TodayPage.test.tsx`
- Test: `src/store/app-store.test.tsx`

- [ ] **Step 1: 为打卡、重复确认、漏服状态写失败测试**

```ts
test('首次打卡会新增记录并扣减库存', () => {
  const state = createDemoState();
  const next = markDoseTaken(state, { medicineId: 'med-1', scheduleId: 'sch-1' });
  expect(next.records).toHaveLength(state.records.length + 1);
  expect(findMedicine(next, 'med-1')?.inventory.current).toBe(17);
});

test('同一计划重复打卡需要确认标记', () => {
  const state = createDemoState();
  const once = markDoseTaken(state, { medicineId: 'med-1', scheduleId: 'sch-1' });
  expect(() => markDoseTaken(once, { medicineId: 'med-1', scheduleId: 'sch-1' })).toThrow();
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `npm test -- --run src/store/app-store.test.tsx src/pages/TodayPage.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现首页和今日用药页面及核心操作**

实现：
- 首页概览、紧急提醒、待服药列表、库存提醒、快捷入口
- 今日用药时间轴与按时段分组
- “我吃过了”“稍后提醒”“补记”
- 重复打卡确认弹窗

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test -- --run src/store/app-store.test.tsx src/pages/TodayPage.test.tsx`
Expected: PASS

### Task 5: 实现药箱与新增/编辑/删除药品流程

**Files:**
- Create: `src/pages/MedicineBoxPage.tsx`
- Create: `src/pages/MedicineFormPage.tsx`
- Create: `src/components/medicine/MedicineCard.tsx`
- Create: `src/components/medicine/MedicineFormWizard.tsx`
- Create: `src/components/form/TextInput.tsx`
- Create: `src/components/form/NumberInput.tsx`
- Create: `src/components/form/TimePicker.tsx`
- Create: `src/components/form/SelectChips.tsx`
- Modify: `src/store/app-store.tsx`
- Test: `src/pages/MedicineFormPage.test.tsx`
- Test: `src/pages/MedicineBoxPage.test.tsx`

- [ ] **Step 1: 为新增、编辑、停用、删除药品写失败测试**

```ts
test('新增药品后药箱列表出现新药品', () => {
  const state = createDemoState();
  const next = addMedicine(state, {
    name: '缬沙坦胶囊',
    dosage: '1 粒',
    frequencyPerDay: 1,
    times: ['08:00'],
    inventory: 30,
    unit: '粒',
  });
  expect(next.medicines.some((item) => item.name === '缬沙坦胶囊')).toBe(true);
});

test('删除药品会清理关联计划', () => {
  const state = createDemoState();
  const next = deleteMedicine(state, 'med-1');
  expect(next.medicines.some((item) => item.id === 'med-1')).toBe(false);
  expect(next.schedules.some((item) => item.medicineId === 'med-1')).toBe(false);
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `npm test -- --run src/pages/MedicineFormPage.test.tsx src/pages/MedicineBoxPage.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现药箱页面与分步药品表单**

实现：
- 搜索、筛选、药品卡片
- 新增、编辑、调整库存、停用、删除
- 删除确认弹窗
- 全中文分步表单

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test -- --run src/pages/MedicineFormPage.test.tsx src/pages/MedicineBoxPage.test.tsx`
Expected: PASS

### Task 6: 实现续方中心与购药检查

**Files:**
- Create: `src/pages/RefillPage.tsx`
- Create: `src/pages/PurchaseCheckPage.tsx`
- Create: `src/components/refill/RefillCard.tsx`
- Create: `src/components/refill/RefillPacket.tsx`
- Create: `src/components/purchase/PurchaseCheckPanel.tsx`
- Modify: `src/lib/medication.ts`
- Test: `src/pages/RefillPage.test.tsx`
- Test: `src/pages/PurchaseCheckPage.test.tsx`

- [ ] **Step 1: 为续方分级提醒与购药匹配写失败测试**

```ts
test('剩余 7 天内药品进入重点续方提醒', () => {
  const refillItems = getRefillAlerts(createDemoState());
  expect(refillItems.some((item) => item.level === '紧急')).toBe(true);
});

test('同名药品会返回已有库存提示', () => {
  const result = checkPurchaseDuplicate(createDemoState(), {
    name: '二甲双胍片',
  });
  expect(result.status).toBe('家中已有');
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `npm test -- --run src/pages/RefillPage.test.tsx src/pages/PurchaseCheckPage.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现续方中心和购药检查页面**

实现：
- 14 / 7 / 3 天提醒概览
- 续方资料包整理与复制
- 手动输入药品比对
- 从药箱选择药品比对
- 中文风险结果提示

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test -- --run src/pages/RefillPage.test.tsx src/pages/PurchaseCheckPage.test.tsx`
Expected: PASS

### Task 7: 实现处方记录、设置与家属分享

**Files:**
- Create: `src/pages/RecordsPage.tsx`
- Create: `src/pages/SettingsPage.tsx`
- Create: `src/components/records/PrescriptionRecordCard.tsx`
- Create: `src/components/share/FamilySharePanel.tsx`
- Modify: `src/store/app-store.tsx`
- Test: `src/pages/RecordsPage.test.tsx`
- Test: `src/pages/SettingsPage.test.tsx`

- [ ] **Step 1: 为记录新增和分享预览写失败测试**

```ts
test('新增记录后可以在列表中看到备注', () => {
  const state = createDemoState();
  const next = addPrescriptionRecord(state, {
    type: '处方',
    title: '复诊处方',
    note: '医生建议继续按时服药',
  });
  expect(next.records.some((item) => item.note === '医生建议继续按时服药')).toBe(true);
});

test('家属分享预览包含今日状态与库存提醒', () => {
  const preview = getFamilySharePreview(createDemoState());
  expect(preview.todaySummary).toContain('今日');
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `npm test -- --run src/pages/RecordsPage.test.tsx src/pages/SettingsPage.test.tsx`
Expected: FAIL

- [ ] **Step 3: 实现记录页、设置页与分享面板**

实现：
- 图片上传预览
- 记录新增与详情展示
- 用户信息设置
- 提醒设置
- 模拟分享链接与预览
- 清空演示数据与恢复示例数据

- [ ] **Step 4: 运行测试验证通过**

Run: `npm test -- --run src/pages/RecordsPage.test.tsx src/pages/SettingsPage.test.tsx`
Expected: PASS

### Task 8: 收尾样式、回归测试与构建验证

**Files:**
- Modify: `src/**/*.tsx`
- Modify: `src/styles/index.css`
- Test: `src/app/App.integration.test.tsx`

- [ ] **Step 1: 为关键集成流写失败测试**

```tsx
test('从首页进入药箱后新增药品，返回首页可看到最新提醒入口', async () => {
  // 集成流程测试
});
```

- [ ] **Step 2: 运行测试，确认失败**

Run: `npm test -- --run src/app/App.integration.test.tsx`
Expected: FAIL

- [ ] **Step 3: 完成中文文案校对、空状态、移动端适配与集成收尾**

重点：
- 核对所有中文界面
- 补齐边界态
- 优化卡片与按钮尺寸
- 修复回归问题

- [ ] **Step 4: 运行完整测试与构建**

Run: `npm test -- --run`
Expected: PASS

Run: `npm run build`
Expected: PASS
