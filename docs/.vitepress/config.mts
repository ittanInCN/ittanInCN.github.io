import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'ittan',
  description: 'AI Engineering Notes — Agent Harness, Evaluation & SaaS Architecture',
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: '/avatar.jpg' }]
  ],
  themeConfig: {
    logo: '/avatar.jpg',
    search: { provider: 'local' },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/ittanInCN' }
    ]
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: 'ittan',
      description: 'AI 工程笔记 — Agent Harness、评测体系与开源二开 SaaS 实战',
      themeConfig: {
        nav: [
          { text: 'AI 工程', link: '/eval/prompt-regression', activeMatch: '^/(eval|engineering)/' },
          { text: '前端工程', link: '/frontend/platform-sdk-architecture', activeMatch: '^/frontend/' },
          { text: '实战拆解', link: '/nanobot/architecture-notes', activeMatch: '^/(nanobot|deerflow)/' },
          { text: '关于', link: '/about' }
        ],
        sidebar: {
          '/eval/': [
            { text: '评测体系', items: [
            { text: 'Prompt 回归集与分层校验', link: '/eval/prompt-regression' },
            { text: 'Skill 级评测与过程指标', link: '/eval/skill-eval' },
            { text: '原子化评测（Atomic Evaluation）', link: '/eval/atomic-eval' },
            { text: '基于失败轨迹的 Skill 迭代与 CI 门禁', link: '/eval/eval-driven-iteration' },
            { text: '团队 Skill 库目录规范与版本锁定', link: '/eval/skill-library-governance' },
            { text: 'alibaba/skill-up 笔记：声明式 Skill 评测与 skill-upper', link: '/eval/alibaba-skill-up-teardown' }
            ] },
            { text: 'AI 工程化实践', items: [
            { text: 'Prompt、Context、Harness 与 Loop 的职责划分', link: '/engineering/prompt-to-harness-loop' },
            { text: '上下文工程：渐进式披露、缓存前缀与压缩防遗忘', link: '/engineering/context-progressive-disclosure' },
            { text: 'MCP Server 开发与线上避坑备忘', link: '/engineering/mcp-server-production-guide' },
            { text: 'MCP、A2A 与共享文件系统选型', link: '/engineering/mcp-a2a-filesystem' },
            { text: 'BYOK 编程 Agent 与滚动配额网关', link: '/engineering/byok-rolling-quota' },
            { text: 'Agent Span 观测：OTel GenAI + ClickHouse 冷热分离', link: '/engineering/observability-clickhouse' },
            { text: 'IM 集成合规、Agent SaaS 安全与 3D 交付检查项', link: '/engineering/im-compliance-and-delivery' }
            ] }
          ],
          '/engineering/': [
            { text: '评测体系', items: [
            { text: 'Prompt 回归集与分层校验', link: '/eval/prompt-regression' },
            { text: 'Skill 级评测与过程指标', link: '/eval/skill-eval' },
            { text: '原子化评测（Atomic Evaluation）', link: '/eval/atomic-eval' },
            { text: '基于失败轨迹的 Skill 迭代与 CI 门禁', link: '/eval/eval-driven-iteration' },
            { text: '团队 Skill 库目录规范与版本锁定', link: '/eval/skill-library-governance' },
            { text: 'alibaba/skill-up 笔记：声明式 Skill 评测与 skill-upper', link: '/eval/alibaba-skill-up-teardown' }
            ] },
            { text: 'AI 工程化实践', items: [
            { text: 'Prompt、Context、Harness 与 Loop 的职责划分', link: '/engineering/prompt-to-harness-loop' },
            { text: '上下文工程：渐进式披露、缓存前缀与压缩防遗忘', link: '/engineering/context-progressive-disclosure' },
            { text: 'MCP Server 开发与线上避坑备忘', link: '/engineering/mcp-server-production-guide' },
            { text: 'MCP、A2A 与共享文件系统选型', link: '/engineering/mcp-a2a-filesystem' },
            { text: 'BYOK 编程 Agent 与滚动配额网关', link: '/engineering/byok-rolling-quota' },
            { text: 'Agent Span 观测：OTel GenAI + ClickHouse 冷热分离', link: '/engineering/observability-clickhouse' },
            { text: 'IM 集成合规、Agent SaaS 安全与 3D 交付检查项', link: '/engineering/im-compliance-and-delivery' }
            ] }
          ],
          '/frontend/': [
            { text: '前端工程化与平台 SDK', items: [
            { text: '通用 SDK 分层与 Tree-Shaking 配置', link: '/frontend/platform-sdk-architecture' },
            { text: '内网私有包治理与 pnpm Monorepo', link: '/frontend/private-pkg-monorepo' },
            { text: '请求网关 SDK：并发 401 单飞锁与幂等重试', link: '/frontend/http-gateway-silent-auth' },
            { text: '前端监控与埋点 SDK：Web Vitals、卸载防丢数与自隔离', link: '/frontend/frontend-observability-sdk' },
            { text: '前端构建优化：分包、缓存与 SourceMap 隔离', link: '/frontend/modern-build-optimization' },
            { text: '微前端与嵌入式 SDK 隔离要点', link: '/frontend/micro-frontend-isolation' },
            { text: '大型前端项目的 TypeScript 契约与编译性能', link: '/frontend/typescript-type-governance' },
            { text: '浏览器渲染性能与 3D/Canvas 帧率控制', link: '/frontend/browser-rendering-performance' }
            ] }
          ],
          '/nanobot/': [
            { text: 'Nanobot 二开 SaaS', items: [
            { text: 'HKUDS/nanobot 内核结构拆解', link: '/nanobot/architecture-notes' },
            { text: '记忆并发写冲突与租户级 MCP 挂载', link: '/nanobot/memory-skills-mcp' },
            { text: '多租户隔离与 Postgres RLS', link: '/nanobot/multitenant-isolation' },
            { text: 'BYOK 模型预设池、两阶段预扣与熔断', link: '/nanobot/byok-quota-billing' },
            { text: '无状态 WebSocket 网关与分布式 Cron', link: '/nanobot/distributed-cron-ws' }
            ] },
            { text: 'DeerFlow 2.0 生产改造', items: [
            { text: 'DeerFlow 2.0 架构拆解', link: '/deerflow/deerflow-v2-teardown' },
            { text: 'LangGraph 状态归约与动态 Sub-Agent 预算控制', link: '/deerflow/langgraph-subagents-skills' },
            { text: 'DeerFlow 沙箱层改造：K8s 预热池与零信任出口', link: '/deerflow/sandbox-k8s-hardening' },
            { text: '长程任务：Checkpoint 指针卸载与 SSE 断线重连', link: '/deerflow/long-horizon-checkpoint' },
            { text: '分级 HITL、产物交付与单位成本控制', link: '/deerflow/hitl-artifacts-cost' }
            ] }
          ],
          '/deerflow/': [
            { text: 'Nanobot 二开 SaaS', items: [
            { text: 'HKUDS/nanobot 内核结构拆解', link: '/nanobot/architecture-notes' },
            { text: '记忆并发写冲突与租户级 MCP 挂载', link: '/nanobot/memory-skills-mcp' },
            { text: '多租户隔离与 Postgres RLS', link: '/nanobot/multitenant-isolation' },
            { text: 'BYOK 模型预设池、两阶段预扣与熔断', link: '/nanobot/byok-quota-billing' },
            { text: '无状态 WebSocket 网关与分布式 Cron', link: '/nanobot/distributed-cron-ws' }
            ] },
            { text: 'DeerFlow 2.0 生产改造', items: [
            { text: 'DeerFlow 2.0 架构拆解', link: '/deerflow/deerflow-v2-teardown' },
            { text: 'LangGraph 状态归约与动态 Sub-Agent 预算控制', link: '/deerflow/langgraph-subagents-skills' },
            { text: 'DeerFlow 沙箱层改造：K8s 预热池与零信任出口', link: '/deerflow/sandbox-k8s-hardening' },
            { text: '长程任务：Checkpoint 指针卸载与 SSE 断线重连', link: '/deerflow/long-horizon-checkpoint' },
            { text: '分级 HITL、产物交付与单位成本控制', link: '/deerflow/hitl-artifacts-cost' }
            ] }
          ]
        },
        outline: { label: '本页目录', level: [2, 3] },
        docFooter: { prev: '上一篇', next: '下一篇' },
        lastUpdated: { text: '最后更新于' },
        returnToTopLabel: '回到顶部',
        sidebarMenuLabel: '菜单',
        darkModeSwitchLabel: '主题'
      }
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'ittan',
      description: 'AI Engineering Notes — Agent Harness, Evaluation & SaaS Architecture',
      themeConfig: {
        nav: [
          { text: 'AI Engineering', link: '/en/eval/prompt-regression', activeMatch: '^/en/(eval|engineering)/' },
          { text: 'Frontend', link: '/en/frontend/platform-sdk-architecture', activeMatch: '^/en/frontend/' },
          { text: 'Case Studies', link: '/en/nanobot/architecture-notes', activeMatch: '^/en/(nanobot|deerflow)/' },
          { text: 'About', link: '/en/about' }
        ],
        sidebar: {
          '/en/eval/': [
            { text: 'Evaluation Systems', items: [
            { text: 'Prompt Regression Suites & Layered Grading', link: '/en/eval/prompt-regression' },
            { text: 'Skill-Level Evaluation & Process Metrics', link: '/en/eval/skill-eval' },
            { text: 'Atomic Evaluation: Verifying State Over Prose', link: '/en/eval/atomic-eval' },
            { text: 'Trace-Driven Skill Iteration & CI Gates', link: '/en/eval/eval-driven-iteration' },
            { text: 'Team Skill Library Structure & Version Pinning', link: '/en/eval/skill-library-governance' },
            { text: 'Notes on alibaba/skill-up: Declarative Eval & skill-upper', link: '/en/eval/alibaba-skill-up-teardown' }
            ] },
            { text: 'AI Engineering', items: [
            { text: 'Separating Prompt, Context, Harness, and Loop', link: '/en/engineering/prompt-to-harness-loop' },
            { text: 'Context Engineering: Progressive Disclosure, Cache & Compaction', link: '/en/engineering/context-progressive-disclosure' },
            { text: 'Production MCP Server Notes', link: '/en/engineering/mcp-server-production-guide' },
            { text: 'Choosing Between MCP, A2A, and Shared Filesystems', link: '/en/engineering/mcp-a2a-filesystem' },
            { text: 'BYOK Coding Agents & Rolling Quota Gateways', link: '/en/engineering/byok-rolling-quota' },
            { text: 'Agent Tracing with OTel GenAI + ClickHouse', link: '/en/engineering/observability-clickhouse' },
            { text: 'IM Compliance, Agent SaaS Security & 3D Delivery Checklist', link: '/en/engineering/im-compliance-and-delivery' }
            ] }
          ],
          '/en/engineering/': [
            { text: 'Evaluation Systems', items: [
            { text: 'Prompt Regression Suites & Layered Grading', link: '/en/eval/prompt-regression' },
            { text: 'Skill-Level Evaluation & Process Metrics', link: '/en/eval/skill-eval' },
            { text: 'Atomic Evaluation: Verifying State Over Prose', link: '/en/eval/atomic-eval' },
            { text: 'Trace-Driven Skill Iteration & CI Gates', link: '/en/eval/eval-driven-iteration' },
            { text: 'Team Skill Library Structure & Version Pinning', link: '/en/eval/skill-library-governance' },
            { text: 'Notes on alibaba/skill-up: Declarative Eval & skill-upper', link: '/en/eval/alibaba-skill-up-teardown' }
            ] },
            { text: 'AI Engineering', items: [
            { text: 'Separating Prompt, Context, Harness, and Loop', link: '/en/engineering/prompt-to-harness-loop' },
            { text: 'Context Engineering: Progressive Disclosure, Cache & Compaction', link: '/en/engineering/context-progressive-disclosure' },
            { text: 'Production MCP Server Notes', link: '/en/engineering/mcp-server-production-guide' },
            { text: 'Choosing Between MCP, A2A, and Shared Filesystems', link: '/en/engineering/mcp-a2a-filesystem' },
            { text: 'BYOK Coding Agents & Rolling Quota Gateways', link: '/en/engineering/byok-rolling-quota' },
            { text: 'Agent Tracing with OTel GenAI + ClickHouse', link: '/en/engineering/observability-clickhouse' },
            { text: 'IM Compliance, Agent SaaS Security & 3D Delivery Checklist', link: '/en/engineering/im-compliance-and-delivery' }
            ] }
          ],
          '/en/frontend/': [
            { text: 'Frontend & Platform SDK', items: [
            { text: 'Platform SDK Layering & Tree-Shaking', link: '/en/frontend/platform-sdk-architecture' },
            { text: 'Internal Private Packages & pnpm Monorepo', link: '/en/frontend/private-pkg-monorepo' },
            { text: 'HTTP Gateway SDK: Single-Flight 401 Refresh & Retries', link: '/en/frontend/http-gateway-silent-auth' },
            { text: 'Frontend Observability & Telemetry SDK', link: '/en/frontend/frontend-observability-sdk' },
            { text: 'Frontend Build Optimization: Chunks, Cache & SourceMaps', link: '/en/frontend/modern-build-optimization' },
            { text: 'Micro-Frontend & Embedded SDK Isolation', link: '/en/frontend/micro-frontend-isolation' },
            { text: 'TypeScript Contracts & Compiler Performance', link: '/en/frontend/typescript-type-governance' },
            { text: 'Browser Rendering & 3D/Canvas Frame Budgets', link: '/en/frontend/browser-rendering-performance' }
            ] }
          ],
          '/en/nanobot/': [
            { text: 'Nanobot to SaaS', items: [
            { text: 'HKUDS/nanobot Core Architecture Notes', link: '/en/nanobot/architecture-notes' },
            { text: 'Concurrency-Safe Memory & Tenant MCP Mounting', link: '/en/nanobot/memory-skills-mcp' },
            { text: 'Multi-Tenant Isolation & Postgres RLS', link: '/en/nanobot/multitenant-isolation' },
            { text: 'BYOK Model Pools, Two-Phase Quota & Circuit Breakers', link: '/en/nanobot/byok-quota-billing' },
            { text: 'Stateless WebSocket Edge & Distributed Cron', link: '/en/nanobot/distributed-cron-ws' }
            ] },
            { text: 'DeerFlow 2.0 in Production', items: [
            { text: 'DeerFlow 2.0 Architecture Notes', link: '/en/deerflow/deerflow-v2-teardown' },
            { text: 'LangGraph Reducers & Sub-Agent Budget Slicing', link: '/en/deerflow/langgraph-subagents-skills' },
            { text: 'DeerFlow Sandboxes: K8s Warm Pools & Zero-Trust Egress', link: '/en/deerflow/sandbox-k8s-hardening' },
            { text: 'Long-Horizon Runs: Pointer Offloading & SSE Reconnects', link: '/en/deerflow/long-horizon-checkpoint' },
            { text: 'Tiered HITL, Artifact Delivery & Unit Cost Control', link: '/en/deerflow/hitl-artifacts-cost' }
            ] }
          ],
          '/en/deerflow/': [
            { text: 'Nanobot to SaaS', items: [
            { text: 'HKUDS/nanobot Core Architecture Notes', link: '/en/nanobot/architecture-notes' },
            { text: 'Concurrency-Safe Memory & Tenant MCP Mounting', link: '/en/nanobot/memory-skills-mcp' },
            { text: 'Multi-Tenant Isolation & Postgres RLS', link: '/en/nanobot/multitenant-isolation' },
            { text: 'BYOK Model Pools, Two-Phase Quota & Circuit Breakers', link: '/en/nanobot/byok-quota-billing' },
            { text: 'Stateless WebSocket Edge & Distributed Cron', link: '/en/nanobot/distributed-cron-ws' }
            ] },
            { text: 'DeerFlow 2.0 in Production', items: [
            { text: 'DeerFlow 2.0 Architecture Notes', link: '/en/deerflow/deerflow-v2-teardown' },
            { text: 'LangGraph Reducers & Sub-Agent Budget Slicing', link: '/en/deerflow/langgraph-subagents-skills' },
            { text: 'DeerFlow Sandboxes: K8s Warm Pools & Zero-Trust Egress', link: '/en/deerflow/sandbox-k8s-hardening' },
            { text: 'Long-Horizon Runs: Pointer Offloading & SSE Reconnects', link: '/en/deerflow/long-horizon-checkpoint' },
            { text: 'Tiered HITL, Artifact Delivery & Unit Cost Control', link: '/en/deerflow/hitl-artifacts-cost' }
            ] }
          ]
        },
        outline: { label: 'On this page', level: [2, 3] },
        docFooter: { prev: 'Previous', next: 'Next' }
      }
    }
  }
})
