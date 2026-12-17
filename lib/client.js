window.__ModuleLoader__.load({
  id: "@axiaohungry/dsh-llm-workbuddy",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client/index.ts
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);

// src/client/locales.ts
var NS = "llmWorkbuddy";
var zh = {
  "auth.heading": "连接与认证",
  "auth.description": "管理账号、API Key 和会话独立凭据",
  "mode.apiKey": "API Key",
  "mode.token": "令牌登录",
  "mode.tokenShort": "令牌",
  "fields.currentApiKey": "当前 API Key",
  "fields.newApiKey": "新增 API Key",
  "fields.apiKeyPlaceholder": "粘贴新的 API Key",
  "fields.apiKeyNamePlaceholder": "名称（可选）",
  "fields.apiKeyNameAria": "API Key 名称",
  "fields.newApiKeyAria": "新增 WorkBuddy API Key",
  "fields.apiKeySelectAria": "WorkBuddy API Key 来源",
  "fields.tokenAccount": "令牌账号",
  "fields.accountSelectAria": "WorkBuddy 令牌账号",
  "hint.tokenSection": "令牌登录后可切换账号，并查看积分与今日请求量。",
  "hint.keySourceCurrent": "当前来源：{label}",
  "hint.keySourceOptional": "可选来源：{label}",
  "hint.keyNone": "未检测到可用 API Key，可输入新 Key 保存",
  "hint.keyTokenMode": "当前使用 WorkBuddy 账号令牌",
  "hint.keyPlaceholder": "输入新的 API Key（保存到 DSH）",
  "hint.routingLabel": "会话级账号/API Key",
  "hint.routingHint": "关闭时保持原有全局认证方式",
  "hint.routingTitleOn": "已启用：每个会话可单独选择 WorkBuddy 账号或 API Key",
  "hint.routingTitleOff": "关闭时使用原有的全局账号或 API Key",
  "action.addKey": "添加并使用",
  "action.addingKey": "添加中…",
  "action.delete": "删除",
  "action.deleteAccount": "删除账号",
  "action.login": "登录 WorkBuddy",
  "action.addAccount": "添加账号",
  "action.waitingLogin": "等待浏览器登录…",
  "action.switching": "切换中…",
  "status.tokenReady": "令牌已登录，可正常使用",
  "status.tokenMissing": "令牌缺失，请重新登录",
  "status.keyReady": "API Key 已就绪，可正常使用",
  "status.keyMissing": "未配置 API Key，请输入后保存",
  "message.switchingAuth": "正在切换…",
  "message.switchingKey": "正在切换 API Key…",
  "message.savingKey": "正在保存 API Key…",
  "message.enterKey": "请输入新的 API Key",
  "message.deletingKey": "正在删除 API Key…",
  "message.switchingToken": "正在切换令牌账号…",
  "message.browserLogin": "请在浏览器中完成 WorkBuddy 中国站登录",
  "message.deletingAccount": "正在删除账号…",
  "message.enablingRouting": "正在启用会话级认证…",
  "message.disablingRouting": "正在关闭会话级认证…",
  "message.loadFailed": "认证状态读取失败",
  "message.switchFailed": "切换失败",
  "message.saveFailed": "保存失败",
  "message.deleteFailed": "删除失败",
  "message.loginFailed": "登录失败",
  "message.routingFailed": "切换会话级认证失败",
  "message.creditsFailed": "查询 WorkBuddy 积分失败",
  "message.todayUsageFailed": "查询 WorkBuddy 今日请求量失败",
  "message.overviewLoadFailed": "读取签到记录失败，请刷新重试",
  "message.operationFailed": "操作失败，请重试",
  "confirm.deleteKey": "确定删除当前 DSH 保存的 API Key 吗？",
  "confirm.deleteAccount": "确定删除这个 WorkBuddy 登录账号吗？令牌将从 DSH 凭据中移除。",
  "account.unnamed": "未命名账号",
  "account.environment": "环境变量 {ref}",
  "account.savedKey": "DSH 保存的 API Key",
  "account.unavailable": "{label}（不可用）",
  "account.current": "当前账号：{account}",
  "credits.loading": "剩余积分：读取中…",
  "credits.unlimited": "剩余积分：不限量",
  "credits.value": "剩余积分：{amount}",
  "credits.unavailable": "剩余积分：暂不可用",
  "credits.empty": "剩余积分：—",
  "credits.usageLoading": "今日请求：读取中…",
  "credits.usageValue": "今日请求：{count} 次 · 用量 {used} 积分",
  "credits.usageUnavailable": "今日请求：暂不可用",
  "credits.usageEmpty": "今日请求：—",
  "credits.expiryLoading": "到期信息读取中…",
  "credits.expiryUnknown": "到期时间未知",
  "credits.expiryExpired": "已到期，待服务端更新",
  "credits.expiryUnderHour": "不足 1 小时后到期",
  "credits.expiryHours": "{hours} 小时后到期",
  "credits.expiryDays": "{days} 天后到期",
  "credits.expiryWillExpire": "{amount} 积分将于 {remaining}",
  "credits.expiryExpiredLine": "{amount} 积分：{remaining}",
  "credits.dateSuffix": "（北京时间）",
  "credits.batchTitle": "积分批次与到期时间",
  "credits.batchEmpty": "暂无积分批次数据，到期时间未知",
  "credits.batchSourceDefault": "积分",
  "credits.chartEmpty": "暂无积分批次数据",
  "credits.batchDetail": "{source} · {remaining} 积分 · {date}",
  "credits.points": "{amount} 积分",
  "credits.listSeparator": "，",
  "credits.colon": "：",
  "credits.ringAria": "查看积分到期分布",
  "credits.ringHeading": "积分到期分布",
  "credits.ringOwnerDefault": "当前会话账号",
  "credits.ringCaption": "剩余积分",
  "credits.ringNoBatches": "暂无批次数据",
  "credits.ringEmptyBatches": "服务端尚未返回有效的积分批次信息",
  "credits.ringBatchesAria": "积分批次到期明细",
  "credits.group.within3": "3 天内到期",
  "credits.group.within7": "4–7 天到期",
  "credits.group.after7": "7 天后到期",
  "credits.group.unknown": "到期未知",
  "overview.summary": "全部账号 · 每日签到与积分",
  "overview.summaryChecked": "全部账号 · 今日已签到 {done}/{eligible}",
  "overview.summaryUnsupported": " · 含不支持签到的账号",
  "overview.hint": "仅插件保存的登录账号；DSH 启动和跨日自动签到。API Key 不支持签到。",
  "overview.todayCheckin": "今日签到",
  "overview.todayCheckinNote": "按北京时间每日检查",
  "overview.knownBalance": "已知总余额",
  "overview.knownBalanceNote": "已读取 {known} / {total} 个账号",
  "overview.soonExpiry": "7 天内到期",
  "overview.soonExpiryNote": "积分到期后由上游清理",
  "overview.noAccounts": "尚无登录账号，请先添加账号。",
  "overview.pendingCheckin": "今日待签到",
  "overview.checkinReward": "{message} · 获得 {reward} 积分",
  "overview.balanceUnlimited": "剩余积分：不限量",
  "overview.balanceValue": "剩余积分：{amount} · {expiry}",
  "overview.balancePending": "余额待刷新",
  "overview.lastRun": "最近执行：{time}",
  "overview.neverRun": "尚未执行",
  "overview.balanceUpdated": " · 余额更新：{time}",
  "overview.retryTitleUnsupported": "企业账号不支持签到，可正常查询余额",
  "overview.retryTitleDone": "今日已完成，无需重复签到",
  "overview.retryTitle": "为此账号签到，不切换当前账号",
  "overview.checkinDate": "签到记录日期：{date}（北京时间）",
  "overview.busyTitle": "正在处理账号，请稍候",
  "overview.processing": "正在处理账号…",
  "action.checkin": "签到 / 重试",
  "action.checkinAll": "全部签到",
  "action.refreshBalances": "刷新全部余额",
  "models.heading": "模型目录",
  "models.emptyHint": "使用当前账号的在线模型目录；获取后可选择模型进行自定义。",
  "models.cardTitle": "模型 {index}",
  "models.id": "模型 ID",
  "models.name": "显示名称",
  "models.contextWindow": "上下文窗口",
  "models.maxTokens": "最大输出 Token",
  "models.images": "图片输入",
  "models.reasoningSummary": "模型思考档位",
  "models.reasoningAria": "{id} 思考档位 JSON",
  "action.discoverModels": "获取可用模型",
  "action.addModel": "添加模型",
  "action.resetCatalog": "恢复在线目录",
  "action.saveModels": "保存模型",
  "action.addSelectedModels": "添加选中模型",
  "message.fetchingModels": "正在获取模型…",
  "message.noNewModels": "没有新的可用模型",
  "message.discoveredModels": "获取到 {count} 个模型，请选择后保存",
  "message.invalidReasoning": "思考档位 JSON 格式无效",
  "message.fixReasoning": "请先修正模型思考档位 JSON",
  "message.invalidModel": "请检查模型 ID 和 Token 数值",
  "message.modelsSaved": "模型已保存",
  "message.loadModelsFailed": "读取模型失败",
  "message.saveModelsFailed": "保存模型失败",
  "message.fetchModelsFailed": "获取模型失败",
  "message.resetCatalogConfirm": "恢复在线模型目录？自定义模型列表会被移除。",
  "message.catalogRestored": "已恢复在线模型目录",
  "message.restoreFailed": "恢复失败",
  "usage.summaryDefault": "用量统计 · 全部 DSH",
  "usage.summaryFiltered": "用量统计 · 整个 DSH · 已按条件筛选",
  "usage.summaryCounts": "用量统计 · {providers} 个服务商 / {models} 个模型",
  "usage.intro": "按北京时间统计整个 DSH 的历史用量；仅使用日志已报告的计量数据，包含缓存 Token。",
  "usage.filterProvider": "服务商",
  "usage.filterModel": "模型",
  "usage.allProviders": "全部服务商",
  "usage.allModels": "全部模型",
  "usage.unknownFilter": "未知（日志未记录）",
  "usage.unknownProvider": "未知服务商",
  "usage.unknownModel": "未知模型",
  "usage.period.today": "今日",
  "usage.period.week": "本周",
  "usage.period.month": "本月",
  "usage.period.all": "累计",
  "usage.metricTitle": "{label} Token",
  "usage.metricWaiting": "等待读取",
  "usage.metricDetail": "输入 {input} · 输出 {output} · 缓存 {cache}",
  "usage.trendTitle": "Token 趋势",
  "usage.granularity.day": "按日",
  "usage.granularity.week": "按周",
  "usage.granularity.month": "按月",
  "usage.rangeNote": "{period}范围 · 最多显示最近 30 个{unit}周期",
  "usage.unit.day": "日",
  "usage.unit.week": "周",
  "usage.unit.month": "月",
  "usage.captionDay": "按日",
  "usage.captionWeek": "周一开始的周",
  "usage.captionMonth": "按月",
  "usage.noRecords": "尚未找到可统计的会话记录。",
  "usage.scanning": "正在扫描 {done} / {total} 份日志；当前为阶段结果。",
  "usage.scanned": "已扫描 {total} 份日志；{updated}",
  "usage.updatedAt": "更新于 {time}",
  "usage.waitingScan": "等待首次扫描",
  "usage.warnZstd": "当前 DSH 运行时不能读取压缩日志，请升级 DSH",
  "usage.warnFailed": "{count} 份日志读取失败（保留上次有效数据）",
  "usage.warnIncomplete": "{count} 份日志尾部未完成（稍后自动重读）",
  "usage.warnBadLines": "{count} 行损坏数据已跳过",
  "usage.warnReadError": "部分日志目录无法读取，统计可能不完整",
  "usage.warnCacheError": "统计缓存暂不可用，重启后将重新扫描",
  "usage.warnMissingUsage": "{count} 次响应缺少用量，未计入 Token",
  "usage.providersTitle": "{period}服务商用量",
  "usage.noProviderData": "当前范围暂无数据",
  "usage.modelsTitle": "{period}模型用量与速度",
  "usage.modelsNote": "生成速度 = 有效样本输出 Token 总量 ÷ 流式耗时总和，包含思考及工具参数；计时不足或用量缺失时不估算。",
  "usage.tableProvider": "服务商",
  "usage.tableModel": "模型",
  "usage.tableToken": "Token",
  "usage.tableSpeed": "生成速度",
  "usage.noModels": "当前范围暂无模型记录",
  "usage.speedNone": "暂无有效计时",
  "usage.speedValue": "{speed} Token/s",
  "usage.speedTitle": "有效速度样本 {samples} 次；缺少用量 {missing} 次",
  "usage.refresh": "刷新统计",
  "usage.scanningButton": "扫描中…",
  "usage.refreshing": "正在刷新统计…",
  "usage.loadFailed": "读取用量统计失败，请重试",
  "usage.tooltipScope": "当前服务商 / 模型筛选范围内 · 北京时间",
  "usage.tooltipTotal": "Token 总量",
  "usage.tooltipInput": "未缓存输入",
  "usage.tooltipOutput": "输出",
  "usage.tooltipCacheRead": "缓存读取",
  "usage.tooltipCacheWrite": "缓存写入",
  "usage.tooltipCalls": "请求次数",
  "usage.tooltipSpeed": "生成速度",
  "usage.tooltipSamples": "有效速度样本",
  "usage.tooltipMissing": "缺少用量的响应",
  "dock.bound": "已绑定",
  "dock.unbound": "未绑定",
  "dock.boundTitle": "当前会话已使用独立凭证",
  "dock.unboundTitle": "当前会话未绑定，下次发送将固化当前默认凭证",
  "dock.modeAria": "当前会话认证模式",
  "dock.credentialAria": "当前会话凭证",
  "dock.unbind": "解除绑定",
  "dock.unbindTitle": "解除当前绑定，下次发送时重新绑定默认凭证",
  "dock.apiKeyLabel": "当前会话 API Key",
  "dock.confirmSwitch": "切换后，当前已发出的请求继续使用原凭证；后续模型调用将使用新凭证。确定切换吗？",
  "dock.confirmMode": "切换后，当前已发出的请求继续使用原凭证；后续模型调用将使用新凭证。确定切换认证模式吗？",
  "dock.confirmUnbind": "解除后，当前会话将在下一次模型调用时绑定当前默认凭证。确定解除吗？",
  "dock.switchCredentialFailed": "切换会话凭证失败",
  "dock.switchModeFailed": "切换会话认证模式失败",
  "dock.unbindFailed": "解除会话凭证失败",
  "dock.modlensHintTitle": "ModLens 会先处理会话中的历史图片，首次响应可能较慢；若超时、无响应或返回 429，请检查视觉引擎登录、网络和额度。纯文本任务可切换 WorkBuddy 直连。",
  "dock.modlensHint": "ModLens：历史图片会先处理，响应较慢或出现 429 时请检查视觉引擎与额度；纯文本可切换 WorkBuddy 直连",
  "dock.pendingLabel": "新会话默认凭证",
  "dock.pendingModeAria": "新会话认证模式",
  "dock.pendingCredentialAria": "新会话 WorkBuddy 凭证",
  "dock.pendingHint": "发送时自动绑定所选凭证",
  "dock.pendingSaving": "正在保存新会话默认凭证…",
  "dock.pendingSaveFailed": "保存新会话凭证失败",
  "dock.slotLabel": "WorkBuddy 用量",
  "dock.pendingSlotLabel": "WorkBuddy 新会话默认凭证"
};
var en = {
  "auth.heading": "Connection & sign-in",
  "auth.description": "Manage accounts, API keys, and per-session credentials",
  "mode.apiKey": "API Key",
  "mode.token": "Token sign-in",
  "mode.tokenShort": "Token",
  "fields.currentApiKey": "Current API key",
  "fields.newApiKey": "New API key",
  "fields.apiKeyPlaceholder": "Paste a new API key",
  "fields.apiKeyNamePlaceholder": "Name (optional)",
  "fields.apiKeyNameAria": "API key name",
  "fields.newApiKeyAria": "New WorkBuddy API key",
  "fields.apiKeySelectAria": "WorkBuddy API key source",
  "fields.tokenAccount": "Token account",
  "fields.accountSelectAria": "WorkBuddy token account",
  "hint.tokenSection": "Sign in with a token to switch accounts and view credits and today's requests.",
  "hint.keySourceCurrent": "Current source: {label}",
  "hint.keySourceOptional": "Available source: {label}",
  "hint.keyNone": "No usable API key detected; paste a new key to save it",
  "hint.keyTokenMode": "Currently using a WorkBuddy account token",
  "hint.keyPlaceholder": "Enter a new API key (saved to DSH)",
  "hint.routingLabel": "Per-session account / API key",
  "hint.routingHint": "When off, the global credential is used",
  "hint.routingTitleOn": "Enabled: each session can choose its own WorkBuddy account or API key",
  "hint.routingTitleOff": "When off, the existing global account or API key is used",
  "action.addKey": "Add and use",
  "action.addingKey": "Adding…",
  "action.delete": "Delete",
  "action.deleteAccount": "Remove account",
  "action.login": "Sign in to WorkBuddy",
  "action.addAccount": "Add account",
  "action.waitingLogin": "Waiting for browser sign-in…",
  "action.switching": "Switching…",
  "status.tokenReady": "Token signed in and ready",
  "status.tokenMissing": "Token missing; sign in again",
  "status.keyReady": "API key ready",
  "status.keyMissing": "No API key configured; enter one and save it",
  "message.switchingAuth": "Switching…",
  "message.switchingKey": "Switching API key…",
  "message.savingKey": "Saving API key…",
  "message.enterKey": "Enter a new API key",
  "message.deletingKey": "Deleting API key…",
  "message.switchingToken": "Switching token account…",
  "message.browserLogin": "Complete WorkBuddy sign-in in the browser",
  "message.deletingAccount": "Removing account…",
  "message.enablingRouting": "Enabling per-session sign-in…",
  "message.disablingRouting": "Disabling per-session sign-in…",
  "message.loadFailed": "Failed to read sign-in state",
  "message.switchFailed": "Switch failed",
  "message.saveFailed": "Save failed",
  "message.deleteFailed": "Delete failed",
  "message.loginFailed": "Sign-in failed",
  "message.routingFailed": "Failed to toggle per-session sign-in",
  "message.creditsFailed": "Failed to query WorkBuddy credits",
  "message.todayUsageFailed": "Failed to query today's WorkBuddy usage",
  "message.overviewLoadFailed": "Failed to read check-in records; refresh and retry",
  "message.operationFailed": "Operation failed; retry",
  "confirm.deleteKey": "Delete the API key saved by DSH?",
  "confirm.deleteAccount": "Remove this WorkBuddy account? Its token will be removed from DSH credentials.",
  "account.unnamed": "Unnamed account",
  "account.environment": "Environment variable {ref}",
  "account.savedKey": "API key saved by DSH",
  "account.unavailable": "{label} (unavailable)",
  "account.current": "Current account: {account}",
  "credits.loading": "Remaining credits: loading…",
  "credits.unlimited": "Remaining credits: unlimited",
  "credits.value": "Remaining credits: {amount}",
  "credits.unavailable": "Remaining credits: unavailable",
  "credits.empty": "Remaining credits: —",
  "credits.usageLoading": "Today's requests: loading…",
  "credits.usageValue": "Today's requests: {count} · {used} credits used",
  "credits.usageUnavailable": "Today's requests: unavailable",
  "credits.usageEmpty": "Today's requests: —",
  "credits.expiryLoading": "Loading expiry info…",
  "credits.expiryUnknown": "Expiry time unknown",
  "credits.expiryExpired": "Expired; awaiting server update",
  "credits.expiryUnderHour": "Expires in less than 1 hour",
  "credits.expiryHours": "Expires in {hours} hours",
  "credits.expiryDays": "Expires in {days} days",
  "credits.expiryWillExpire": "{amount} credits will expire {remaining}",
  "credits.expiryExpiredLine": "{amount} credits: {remaining}",
  "credits.dateSuffix": " (Beijing time)",
  "credits.batchTitle": "Credit batches and expiry",
  "credits.batchEmpty": "No credit batch data; expiry time unknown",
  "credits.batchSourceDefault": "Credits",
  "credits.chartEmpty": "No credit batch data",
  "credits.batchDetail": "{source} · {remaining} credits · {date}",
  "credits.points": "{amount} credits",
  "credits.listSeparator": ", ",
  "credits.colon": ": ",
  "credits.ringAria": "View credit expiry distribution",
  "credits.ringHeading": "Credit expiry distribution",
  "credits.ringOwnerDefault": "Current session account",
  "credits.ringCaption": "Remaining credits",
  "credits.ringNoBatches": "No batch data",
  "credits.ringEmptyBatches": "The server has not returned valid credit batch details",
  "credits.ringBatchesAria": "Credit batch expiry details",
  "credits.group.within3": "Within 3 days",
  "credits.group.within7": "4–7 days",
  "credits.group.after7": "After 7 days",
  "credits.group.unknown": "Expiry unknown",
  "overview.summary": "All accounts · daily check-in and credits",
  "overview.summaryChecked": "All accounts · checked in today {done}/{eligible}",
  "overview.summaryUnsupported": " · includes accounts that cannot check in",
  "overview.hint": "Only accounts saved by this plugin; signs in on DSH startup and at day rollover. API keys cannot check in.",
  "overview.todayCheckin": "Checked in today",
  "overview.todayCheckinNote": "Checked daily in Beijing time",
  "overview.knownBalance": "Known balance",
  "overview.knownBalanceNote": "Read {known} / {total} accounts",
  "overview.soonExpiry": "Expiring within 7 days",
  "overview.soonExpiryNote": "Upstream clears expired credits",
  "overview.noAccounts": "No signed-in accounts yet; add an account first.",
  "overview.pendingCheckin": "Check-in pending",
  "overview.checkinReward": "{message} · earned {reward} credits",
  "overview.balanceUnlimited": "Remaining credits: unlimited",
  "overview.balanceValue": "Remaining credits: {amount} · {expiry}",
  "overview.balancePending": "Balance not refreshed",
  "overview.lastRun": "Last run: {time}",
  "overview.neverRun": "Never run",
  "overview.balanceUpdated": " · balance updated: {time}",
  "overview.retryTitleUnsupported": "Enterprise accounts cannot check in, but balances remain available",
  "overview.retryTitleDone": "Already completed today; no need to retry",
  "overview.retryTitle": "Check in this account without switching the current account",
  "overview.checkinDate": "Check-in date: {date} (Beijing time)",
  "overview.busyTitle": "Processing accounts; please wait",
  "overview.processing": "Processing accounts…",
  "action.checkin": "Check in / Retry",
  "action.checkinAll": "Check in all",
  "action.refreshBalances": "Refresh all balances",
  "models.heading": "Model catalog",
  "models.emptyHint": "Uses the current account's online model catalog; fetch it and select models to customize.",
  "models.cardTitle": "Model {index}",
  "models.id": "Model ID",
  "models.name": "Display name",
  "models.contextWindow": "Context window",
  "models.maxTokens": "Max output tokens",
  "models.images": "Image input",
  "models.reasoningSummary": "Model reasoning efforts",
  "models.reasoningAria": "Reasoning efforts JSON for {id}",
  "action.discoverModels": "Fetch available models",
  "action.addModel": "Add model",
  "action.resetCatalog": "Restore online catalog",
  "action.saveModels": "Save models",
  "action.addSelectedModels": "Add selected models",
  "message.fetchingModels": "Fetching models…",
  "message.noNewModels": "No new models available",
  "message.discoveredModels": "Found {count} models; select and save",
  "message.invalidReasoning": "Reasoning efforts JSON is invalid",
  "message.fixReasoning": "Fix the reasoning efforts JSON first",
  "message.invalidModel": "Check model IDs and token numbers",
  "message.modelsSaved": "Models saved",
  "message.loadModelsFailed": "Failed to read models",
  "message.saveModelsFailed": "Failed to save models",
  "message.fetchModelsFailed": "Failed to fetch models",
  "message.resetCatalogConfirm": "Restore the online model catalog? The custom model list will be removed.",
  "message.catalogRestored": "Online model catalog restored",
  "message.restoreFailed": "Restore failed",
  "usage.summaryDefault": "Usage statistics · all of DSH",
  "usage.summaryFiltered": "Usage statistics · all of DSH · filtered",
  "usage.summaryCounts": "Usage statistics · {providers} providers / {models} models",
  "usage.intro": "Aggregates the whole DSH history in Beijing time; uses only usage reported by logs and includes cached tokens.",
  "usage.filterProvider": "Provider",
  "usage.filterModel": "Model",
  "usage.allProviders": "All providers",
  "usage.allModels": "All models",
  "usage.unknownFilter": "Unknown (not logged)",
  "usage.unknownProvider": "Unknown provider",
  "usage.unknownModel": "Unknown model",
  "usage.period.today": "Today",
  "usage.period.week": "This week",
  "usage.period.month": "This month",
  "usage.period.all": "All time",
  "usage.metricTitle": "{label} Tokens",
  "usage.metricWaiting": "Waiting for data",
  "usage.metricDetail": "Input {input} · Output {output} · Cache {cache}",
  "usage.trendTitle": "Token trend",
  "usage.granularity.day": "Daily",
  "usage.granularity.week": "Weekly",
  "usage.granularity.month": "Monthly",
  "usage.rangeNote": "{period} range · up to the latest 30 {unit} periods",
  "usage.unit.day": "daily",
  "usage.unit.week": "weekly",
  "usage.unit.month": "monthly",
  "usage.captionDay": "daily",
  "usage.captionWeek": "weeks starting Monday",
  "usage.captionMonth": "monthly",
  "usage.noRecords": "No countable session records found yet.",
  "usage.scanning": "Scanning {done} / {total} logs; showing partial results.",
  "usage.scanned": "Scanned {total} logs; {updated}",
  "usage.updatedAt": "updated at {time}",
  "usage.waitingScan": "waiting for first scan",
  "usage.warnZstd": "This DSH runtime cannot read compressed logs; upgrade DSH",
  "usage.warnFailed": "{count} logs failed to read (last valid data kept)",
  "usage.warnIncomplete": "{count} logs have incomplete tails (will reread later)",
  "usage.warnBadLines": "{count} corrupted lines skipped",
  "usage.warnReadError": "Some log directories are unreadable; statistics may be incomplete",
  "usage.warnCacheError": "Statistics cache unavailable; will rescan after restart",
  "usage.warnMissingUsage": "{count} responses lacked usage and were excluded from tokens",
  "usage.providersTitle": "{period} provider usage",
  "usage.noProviderData": "No data in the current range",
  "usage.modelsTitle": "{period} model usage and speed",
  "usage.modelsNote": "Generation speed = valid sample output tokens ÷ total streaming time, including reasoning and tool parameters; not estimated when timing or usage is missing.",
  "usage.tableProvider": "Provider",
  "usage.tableModel": "Model",
  "usage.tableToken": "Tokens",
  "usage.tableSpeed": "Generation speed",
  "usage.noModels": "No model records in the current range",
  "usage.speedNone": "No valid timing",
  "usage.speedValue": "{speed} Token/s",
  "usage.speedTitle": "Valid speed samples: {samples}; missing usage: {missing}",
  "usage.refresh": "Refresh statistics",
  "usage.scanningButton": "Scanning…",
  "usage.refreshing": "Refreshing statistics…",
  "usage.loadFailed": "Failed to read usage statistics; retry",
  "usage.tooltipScope": "Within the current provider / model filters · Beijing time",
  "usage.tooltipTotal": "Total tokens",
  "usage.tooltipInput": "Uncached input",
  "usage.tooltipOutput": "Output",
  "usage.tooltipCacheRead": "Cache read",
  "usage.tooltipCacheWrite": "Cache write",
  "usage.tooltipCalls": "Requests",
  "usage.tooltipSpeed": "Generation speed",
  "usage.tooltipSamples": "Valid speed samples",
  "usage.tooltipMissing": "Responses missing usage",
  "dock.bound": "Bound",
  "dock.unbound": "Unbound",
  "dock.boundTitle": "This session uses its own credential",
  "dock.unboundTitle": "This session is unbound; the next send pins the current default credential",
  "dock.modeAria": "Current session auth mode",
  "dock.credentialAria": "Current session credential",
  "dock.unbind": "Unbind",
  "dock.unbindTitle": "Unbind so the next send re-binds the default credential",
  "dock.apiKeyLabel": "Current session API key",
  "dock.confirmSwitch": "Requests already sent keep the old credential; later model calls use the new one. Switch?",
  "dock.confirmMode": "Requests already sent keep the old credential; later model calls use the new auth mode. Switch mode?",
  "dock.confirmUnbind": "After unbinding, the next model call binds the current default credential. Unbind?",
  "dock.switchCredentialFailed": "Failed to switch session credential",
  "dock.switchModeFailed": "Failed to switch session auth mode",
  "dock.unbindFailed": "Failed to unbind session credential",
  "dock.modlensHintTitle": "ModLens processes historical images in the session first, so the first response may be slower. If it times out, hangs, or returns 429, check the vision engine sign-in, network, and quota. Plain-text tasks can switch to direct WorkBuddy.",
  "dock.modlensHint": "ModLens: historical images are processed first; responses may be slow or 429—check the vision engine and quota; switch to direct WorkBuddy for plain text",
  "dock.pendingLabel": "New-session default credential",
  "dock.pendingModeAria": "New-session auth mode",
  "dock.pendingCredentialAria": "New-session WorkBuddy credential",
  "dock.pendingHint": "Binds the selected credential when sending",
  "dock.pendingSaving": "Saving new-session default credential…",
  "dock.pendingSaveFailed": "Failed to save new-session credential",
  "dock.slotLabel": "WorkBuddy usage",
  "dock.pendingSlotLabel": "WorkBuddy new-session default credential"
};

// src/client/hooks/useAuthController.ts
var import_react2 = require("react");

// src/client/api.ts
var AUTH_ROUTE = "/dsh-llm-workbuddy/auth";
var USAGE_ROUTE = "/dsh-llm-workbuddy/usage";
var AUTH_STATE_EVENT = "dsh-llm-workbuddy:auth-state";
var RequestError = class extends Error {
  status;
  constructor(message, status) {
    super(message);
    this.name = "RequestError";
    this.status = status;
  }
};
async function authRequest(path, body, sessionId) {
  const options = {
    method: body === void 0 ? "GET" : "POST",
    cache: "no-store"
  };
  if (body !== void 0) {
    options.headers = { "content-type": "application/json" };
    options.body = JSON.stringify({
      ...body,
      ...sessionId && body.sessionId === void 0 ? { sessionId: String(sessionId) } : {}
    });
  }
  const query = sessionId && body === void 0 ? `?sessionId=${encodeURIComponent(String(sessionId))}` : "";
  const response = await fetch(`${AUTH_ROUTE}/${path}${query}`, options);
  const text = await response.text();
  let result = {};
  try {
    result = text ? JSON.parse(text) : {};
  } catch {
    result = {};
  }
  if (!response.ok || result.ok === false) {
    const message = typeof result.message === "string" ? result.message : `请求失败（${response.status}）`;
    throw new RequestError(message, response.status);
  }
  return result;
}
async function request(path, body) {
  const options = { method: "POST" };
  if (body !== void 0) {
    options.headers = { "content-type": "application/json" };
    options.body = JSON.stringify(body);
  }
  const response = await fetch(`${AUTH_ROUTE}/${path}`, options);
  let result;
  try {
    result = await response.json();
  } catch {
    result = {};
  }
  if (!response.ok || !result.ok) {
    const message = typeof result.message === "string" ? result.message : `请求失败（${response.status}）`;
    throw new RequestError(message, response.status);
  }
  return result;
}
function errorMessage(error, fallback) {
  return error instanceof Error && error.message ? error.message : fallback;
}
function notifyAuthState() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(AUTH_STATE_EVENT));
}
function subscribeAuthState(listener) {
  if (typeof window === "undefined") return () => {
  };
  window.addEventListener(AUTH_STATE_EVENT, listener);
  return () => {
    window.removeEventListener(AUTH_STATE_EVENT, listener);
  };
}

// src/client/hooks.ts
var import_react = require("react");
function useAuthStateListener(listener) {
  const ref = (0, import_react.useRef)(listener);
  ref.current = listener;
  (0, import_react.useEffect)(() => subscribeAuthState(() => {
    ref.current();
  }), []);
}

// src/client/hooks/useAuthController.ts
var EMPTY_STATUS = {
  mode: "api-key",
  authenticated: false,
  routingEnabled: false,
  accounts: [],
  apiKeys: [],
  credits: void 0,
  segments: [],
  creditLoading: false,
  creditError: null,
  todayUsage: null,
  todayUsageError: null
};
var EMPTY_CREDITS = {
  credits: void 0,
  segments: [],
  creditLoading: false,
  creditError: null,
  todayUsage: null,
  todayUsageError: null
};
function useAuthController(t) {
  const [status, setStatus] = (0, import_react2.useState)(EMPTY_STATUS);
  const [loading, setLoading] = (0, import_react2.useState)(true);
  const [busy, setBusy] = (0, import_react2.useState)(false);
  const [feedback, setFeedback] = (0, import_react2.useState)(null);
  const busyRef = (0, import_react2.useRef)(false);
  const creditRequestId = (0, import_react2.useRef)(0);
  const statusRequestId = (0, import_react2.useRef)(0);
  const clearCredits = () => {
    setStatus((prev) => ({ ...prev, ...EMPTY_CREDITS }));
  };
  const loadCredits = async (accountId) => {
    const requestId = ++creditRequestId.current;
    if (!accountId) {
      clearCredits();
      return;
    }
    setStatus((prev) => ({
      ...prev,
      credits: void 0,
      segments: [],
      creditLoading: true,
      creditError: null,
      todayUsage: null,
      todayUsageError: null
    }));
    try {
      const result = await request("credits", { accountId });
      if (requestId !== creditRequestId.current) return;
      setStatus((prev) => {
        if (prev.activeAccountId !== accountId) return prev;
        return { ...prev, ...result, creditLoading: false };
      });
    } catch (error) {
      if (requestId !== creditRequestId.current) return;
      setStatus((prev) => {
        if (prev.activeAccountId !== accountId) return prev;
        return {
          ...prev,
          credits: null,
          segments: [],
          creditLoading: false,
          creditError: errorMessage(error, t("message.creditsFailed")),
          todayUsage: null,
          todayUsageError: t("message.todayUsageFailed")
        };
      });
    }
  };
  const applyStatus = async (next) => {
    setStatus((prev) => ({ ...prev, ...next }));
    notifyAuthState();
    if (next.mode === "token" && next.activeAccountId) {
      await loadCredits(next.activeAccountId);
    } else {
      ++creditRequestId.current;
      clearCredits();
    }
  };
  const refreshStatus = async () => {
    const requestId = ++statusRequestId.current;
    setLoading(true);
    try {
      const next = await authRequest("status");
      if (requestId !== statusRequestId.current) return;
      setStatus((prev) => ({ ...prev, ...next }));
      if (next.mode === "token" && next.activeAccountId) {
        await loadCredits(next.activeAccountId);
      } else {
        ++creditRequestId.current;
        clearCredits();
      }
    } catch (error) {
      if (requestId === statusRequestId.current) {
        setFeedback({ text: errorMessage(error, t("message.loadFailed")), tone: "danger" });
      }
    } finally {
      if (requestId === statusRequestId.current) setLoading(false);
    }
  };
  const runAction = async (options) => {
    if (busyRef.current) return void 0;
    busyRef.current = true;
    setBusy(true);
    if (options.loadingMessage) setFeedback({ text: options.loadingMessage, tone: "muted" });
    try {
      const result = await options.action();
      setFeedback(null);
      return result;
    } catch (error) {
      setFeedback({ text: errorMessage(error, options.failureMessage), tone: "danger" });
      return void 0;
    } finally {
      busyRef.current = false;
      setBusy(false);
    }
  };
  const setActiveBalance = (record) => {
    setStatus((prev) => {
      if (record.id !== prev.activeAccountId) return prev;
      return {
        ...prev,
        credits: record.credits,
        segments: record.segments ?? [],
        unlimited: record.unlimited === true,
        creditError: record.creditError ?? null,
        creditLoading: false
      };
    });
  };
  (0, import_react2.useEffect)(() => {
    void refreshStatus();
  }, []);
  useAuthStateListener(() => {
    if (!busyRef.current) void refreshStatus();
  });
  return {
    status,
    setStatus,
    loading,
    busy,
    feedback,
    setFeedback,
    refreshStatus,
    applyStatus,
    loadCredits,
    runAction,
    setActiveBalance
  };
}

// src/client/components/AuthSection.tsx
var import_react3 = require("react");
var import_client = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/format.ts
var WORKBUDDY_PROVIDER_PATTERN = /(?:^|-)(?:work-?buddy|code-?buddy)(?:-|$)/;
function normalizeProvider(value) {
  return String(value ?? "").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function isWorkBuddyProvider(value) {
  const normalized = normalizeProvider(value);
  return normalized.length > 0 && WORKBUDDY_PROVIDER_PATTERN.test(normalized);
}
function isModLensWorkBuddyProvider(value) {
  const normalized = normalizeProvider(value);
  return /^modlens-(?:work-?buddy|code-?buddy)(?:-|$)/.test(normalized);
}
var ZH_ACCOUNT_LABELS = { unnamed: "未命名账号" };
function accountLabel(account, labels = ZH_ACCOUNT_LABELS) {
  return account?.accountName || account?.label || account?.account?.displayName || account?.account?.email || account?.account?.userId || labels.unnamed;
}
function accountText(account, labels = ZH_ACCOUNT_LABELS) {
  const label = accountLabel(account, labels);
  const userId = account?.userId || account?.account?.userId;
  return userId && userId !== label ? `${label} · ${String(userId).slice(0, 8)}` : label;
}
var ZH_API_KEY_LABELS = {
  environment: (ref) => `环境变量 ${ref}`,
  saved: "DSH 保存的 API Key",
  unavailable: (label) => `${label}（不可用）`
};
function apiKeyLabel(key, labels = ZH_API_KEY_LABELS) {
  return key?.label || (key?.kind === "environment" ? labels.environment(key.ref ?? "") : labels.saved);
}
function apiKeyText(key, labels = ZH_API_KEY_LABELS) {
  const label = apiKeyLabel(key, labels);
  const suffix = key?.masked ? ` · ${key.masked}` : "";
  return key?.configured === false ? labels.unavailable(label) : `${label}${suffix}`;
}
function formatCredits(value) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toLocaleString("zh-CN", { maximumFractionDigits: 2 }) : "—";
}
var zhExpiryLabels = {
  unknown: "到期时间未知",
  expired: "已到期，待服务端更新",
  underHour: "不足 1 小时后到期",
  hours: (hours) => `${hours} 小时后到期`,
  days: (days) => `${days} 天后到期`,
  combine: (amount, remaining, expired) => `${amount} 积分${expired ? "：" : "将于 "}${remaining}`
};
function expiryText(segments, now = Date.now(), labels = zhExpiryLabels) {
  const known = (Array.isArray(segments) ? segments : []).filter((segment) => Number(segment.remaining) > 0 && typeof segment.expiresAt === "number" && Number.isFinite(segment.expiresAt)).sort((left, right) => left.expiresAt - right.expiresAt);
  if (!known.length) return labels.unknown;
  const first = known[0];
  const firstExpiry = first.expiresAt;
  const amount = known.filter((segment) => segment.expiresAt === firstExpiry).reduce((total, segment) => total + Number(segment.remaining), 0);
  const delta = firstExpiry - now;
  const remaining = delta <= 0 ? labels.expired : delta < 36e5 ? labels.underHour : delta < 864e5 ? labels.hours(Math.ceil(delta / 36e5)) : labels.days(Math.ceil(delta / 864e5));
  return labels.combine(formatCredits(amount), remaining, delta <= 0);
}
var zhExpiryDateLabels = {
  unknown: "到期时间未知",
  suffix: "（北京时间）"
};
function expiryDate(value, labels = zhExpiryDateLabels) {
  if (!(typeof value === "number" && Number.isFinite(value))) return labels.unknown;
  const documentLang = typeof document === "undefined" ? "" : document.documentElement?.lang ?? "";
  const locale = documentLang && !documentLang.toLowerCase().startsWith("zh") ? documentLang : "zh-CN";
  return new Date(value).toLocaleString(locale, { timeZone: "Asia/Shanghai", hour12: false }) + labels.suffix;
}
function creditDistribution(segments, now = Date.now()) {
  const groups = [
    { key: "within3", label: "3 天内到期", value: 0, color: "#fb923c" },
    { key: "within7", label: "4–7 天到期", value: 0, color: "#facc15" },
    { key: "after7", label: "7 天后到期", value: 0, color: "#818cf8" },
    { key: "unknown", label: "到期未知", value: 0, color: "#94a3b8" }
  ];
  for (const item of Array.isArray(segments) ? segments : []) {
    const amount = Number(item.remaining);
    if (!Number.isFinite(amount) || amount <= 0) continue;
    const delta = typeof item.expiresAt === "number" && Number.isFinite(item.expiresAt) ? item.expiresAt - now : null;
    const index = delta === null ? 3 : delta <= 3 * 864e5 ? 0 : delta <= 7 * 864e5 ? 1 : 2;
    groups[index].value += amount;
  }
  return groups;
}
function creditRingBackground(segments) {
  const groups = creditDistribution(segments).filter((group) => group.value > 0);
  const total = groups.reduce((sum, group) => sum + group.value, 0);
  if (!total) return "conic-gradient(#94a3b8 0% 100%)";
  let start = 0;
  return "conic-gradient(" + groups.map((group, index) => {
    const end = index === groups.length - 1 ? 100 : start + group.value / total * 100;
    const part = `${group.color} ${start}% ${end}%`;
    start = end;
    return part;
  }).join(", ") + ")";
}
function compactTokens(value) {
  const n = Number(value) || 0;
  if (n < 1e4) return formatCredits(n);
  const documentLang = typeof document === "undefined" ? "" : document.documentElement?.lang ?? "";
  const locale = documentLang && !documentLang.toLowerCase().startsWith("zh") ? documentLang : "zh-CN";
  return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 2 }).format(n);
}
function selectedProvider(selection) {
  return selection?.next?.provider ?? selection?.lastUsed?.provider ?? selection?.provider;
}
function pendingCredentialOptions(status, mode, labels) {
  if (!status) return [];
  return mode === "token" ? (Array.isArray(status.accounts) ? status.accounts : []).map((account) => ({
    id: account.id,
    label: accountText(account, labels?.account)
  })) : (Array.isArray(status.apiKeys) ? status.apiKeys : []).map((key) => ({
    id: key.id,
    label: apiKeyText(key, labels?.apiKey),
    ...key.configured === false ? { disabled: true } : {}
  }));
}

// src/client/labels.ts
function accountLabels(t) {
  return { unnamed: t("account.unnamed") };
}
function apiKeyLabels(t) {
  return {
    environment: (ref) => t("account.environment", { ref }),
    saved: t("account.savedKey"),
    unavailable: (label) => t("account.unavailable", { label })
  };
}
function expiryLabels(t) {
  return {
    unknown: t("credits.expiryUnknown"),
    expired: t("credits.expiryExpired"),
    underHour: t("credits.expiryUnderHour"),
    hours: (hours) => t("credits.expiryHours", { hours }),
    days: (days) => t("credits.expiryDays", { days }),
    combine: (amount, remaining, expired) => t(
      expired ? "credits.expiryExpiredLine" : "credits.expiryWillExpire",
      { amount, remaining }
    )
  };
}
function expiryDateLabels(t) {
  return {
    unknown: t("credits.expiryUnknown"),
    suffix: t("credits.dateSuffix")
  };
}
function creditGroupLabel(t, key) {
  switch (key) {
    case "within3": {
      return t("credits.group.within3");
    }
    case "within7": {
      return t("credits.group.within7");
    }
    case "after7": {
      return t("credits.group.after7");
    }
    default: {
      return t("credits.group.unknown");
    }
  }
}

// src/client/wb-credits.module.css
var wb_credits_default = {
  chart: "wb_credits_chart",
  track: "wb_credits_track",
  trackPart: "wb_credits_trackPart",
  legend: "wb_credits_legend",
  legendItem: "wb_credits_legendItem",
  dot: "wb_credits_dot",
  details: "wb_credits_details",
  detailLine: "wb_credits_detailLine",
  ringTrigger: "wb_credits_ringTrigger",
  ringMini: "wb_credits_ringMini",
  bubble: "wb_credits_bubble",
  bubbleTitle: "wb_credits_bubbleTitle",
  bubbleOwner: "wb_credits_bubbleOwner",
  bubbleVisual: "wb_credits_bubbleVisual",
  bigRing: "wb_credits_bigRing",
  ringCenter: "wb_credits_ringCenter",
  ringAmount: "wb_credits_ringAmount",
  ringCaption: "wb_credits_ringCaption",
  bubbleLegend: "wb_credits_bubbleLegend",
  legendRow: "wb_credits_legendRow",
  upcoming: "wb_credits_upcoming",
  batches: "wb_credits_batches",
  batchItem: "wb_credits_batchItem",
  batchTitle: "wb_credits_batchTitle",
  batchDetail: "wb_credits_batchDetail"
};

// src/client/components/CreditChart.tsx
var import_jsx_runtime = require("react/jsx-runtime");
function CreditChart({ t, segments }) {
  const groups = creditDistribution(segments);
  const total = groups.reduce((sum, group) => sum + group.value, 0);
  const active = groups.filter((group) => group.value > 0);
  const label = total ? active.map((group) => `${creditGroupLabel(t, group.key)} ${t("credits.points", { amount: formatCredits(group.value) })}`).join(t("credits.listSeparator")) : t("credits.chartEmpty");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: wb_credits_default.chart, children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: wb_credits_default.track, role: "img", "aria-label": label, children: active.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "span",
      {
        className: wb_credits_default.trackPart,
        style: { width: `${group.value / total * 100}%`, background: group.color },
        title: `${creditGroupLabel(t, group.key)}${t("credits.colon")}${t("credits.points", { amount: formatCredits(group.value) })}`
      },
      group.key
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: wb_credits_default.legend, children: active.length > 0 ? active.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { className: wb_credits_default.legendItem, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { className: wb_credits_default.dot, "aria-hidden": "true", style: { background: group.color } }),
      creditGroupLabel(t, group.key),
      " ",
      formatCredits(group.value)
    ] }, group.key)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("credits.chartEmpty") }) })
  ] });
}

// src/client/components/CreditDetails.tsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function CreditDetails({
  t,
  segments,
  withChart = true
}) {
  const list = Array.isArray(segments) ? segments : [];
  const dateLabels = expiryDateLabels(t);
  const textLabels = expiryLabels(t);
  const now = Date.now();
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("details", { className: wb_credits_default.details, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("summary", { children: t("credits.batchTitle") }),
    list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: wb_credits_default.detailLine, children: t("credits.batchEmpty") }) : withChart ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(CreditChart, { t, segments: list }) : null,
    list.map((item, index) => {
      const validExpiry = typeof item.expiresAt === "number" && Number.isFinite(item.expiresAt);
      const detail = t("credits.batchDetail", {
        source: String(item.source || t("credits.batchSourceDefault")),
        remaining: formatCredits(item.remaining),
        date: expiryDate(item.expiresAt, dateLabels)
      }) + (validExpiry ? ` · ${expiryText([item], now, textLabels)}` : "");
      return /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: wb_credits_default.detailLine, children: detail }, `${item.source ?? "credit"}-${item.expiresAt ?? "unknown"}-${index}`);
    })
  ] });
}

// src/client/wb-base.module.css
var wb_base_default = {
  root: "wb_base_root",
  heading: "wb_base_heading",
  headingTitle: "wb_base_headingTitle",
  headingDescription: "wb_base_headingDescription",
  muted: "wb_base_muted",
  note: "wb_base_note",
  card: "wb_base_card",
  inset: "wb_base_inset",
  row: "wb_base_row",
  field: "wb_base_field",
  fieldLabel: "wb_base_fieldLabel",
  fieldControl: "wb_base_fieldControl",
  select: "wb_base_select",
  textarea: "wb_base_textarea",
  button: "wb_base_button",
  linkButton: "wb_base_linkButton",
  selectCompact: "wb_base_selectCompact",
  buttonSmall: "wb_base_buttonSmall",
  secondary: "wb_base_secondary",
  quiet: "wb_base_quiet",
  danger: "wb_base_danger",
  status: "wb_base_status",
  statusDanger: "wb_base_statusDanger",
  statusSuccess: "wb_base_statusSuccess",
  statusWarning: "wb_base_statusWarning",
  badge: "wb_base_badge",
  badgeSuccess: "wb_base_badgeSuccess",
  badgeWarning: "wb_base_badgeWarning",
  metricGrid: "wb_base_metricGrid",
  metric: "wb_base_metric",
  metricTitle: "wb_base_metricTitle",
  metricValue: "wb_base_metricValue",
  metricDetail: "wb_base_metricDetail",
  progressRing: "wb_base_progressRing",
  progressRingInner: "wb_base_progressRingInner",
  srOnly: "wb_base_srOnly"
};

// src/client/wb-settings.module.css
var wb_settings_default = {
  root: "wb_settings_root",
  workbuddy: "wb_settings_workbuddy",
  authCard: "wb_settings_authCard",
  tabsRow: "wb_settings_tabsRow",
  modeTabs: "wb_settings_modeTabs",
  keySourceRow: "wb_settings_keySourceRow",
  rowLabel: "wb_settings_rowLabel",
  keyAddRow: "wb_settings_keyAddRow",
  passwordField: "wb_settings_passwordField",
  nameField: "wb_settings_nameField",
  tokenAccountRow: "wb_settings_tokenAccountRow",
  currentAccountName: "wb_settings_currentAccountName",
  tokenActionRow: "wb_settings_tokenActionRow",
  accountStats: "wb_settings_accountStats",
  stat: "wb_settings_stat",
  statExpiry: "wb_settings_statExpiry",
  batches: "wb_settings_batches",
  routingRow: "wb_settings_routingRow",
  routingHint: "wb_settings_routingHint",
  statusBox: "wb_settings_statusBox",
  statEmpty: "wb_settings_statEmpty"
};

// src/client/components/AuthSection.tsx
var import_jsx_runtime3 = require("react/jsx-runtime");
function AuthSection({
  t,
  controller
}) {
  const { status, busy } = controller;
  const modeId = (0, import_react3.useId)();
  const newKeyRef = (0, import_react3.useRef)(null);
  const [newKey, setNewKey] = (0, import_react3.useState)("");
  const [newKeyLabel, setNewKeyLabel] = (0, import_react3.useState)("");
  const [addingKey, setAddingKey] = (0, import_react3.useState)(false);
  const [loggingIn, setLoggingIn] = (0, import_react3.useState)(false);
  const token = status.mode === "token";
  const apiKeys = Array.isArray(status.apiKeys) ? status.apiKeys : [];
  const activeApiKeyId = status.activeApiKeyId ?? apiKeys[0]?.id;
  const activeApiKey = apiKeys.find((key) => key.id === activeApiKeyId);
  const accounts = Array.isArray(status.accounts) ? status.accounts : [];
  const activeAccountId = status.activeAccountId ?? accounts[0]?.id;
  const activeAccount = accounts.find((account) => account.id === activeAccountId);
  const accountL = accountLabels(t);
  const apiKeyL = apiKeyLabels(t);
  const switchMode = async (nextMode) => {
    if (nextMode === "api-key") {
      const result = await controller.runAction({
        loadingMessage: t("message.switchingAuth"),
        failureMessage: t("message.switchFailed"),
        action: async () => {
          const next = await request("api-key", status.activeApiKeyId ? { keyId: status.activeApiKeyId } : void 0);
          await controller.applyStatus(next);
          return next;
        }
      });
      if (result !== void 0) newKeyRef.current?.focus();
      return;
    }
    const hasAccounts = accounts.length > 0;
    await controller.runAction({
      loadingMessage: hasAccounts ? t("message.switchingToken") : t("message.browserLogin"),
      failureMessage: t("message.loginFailed"),
      action: async () => {
        const next = await request(hasAccounts ? "token" : "login");
        await controller.applyStatus(next);
        return next;
      }
    });
  };
  const changeApiKey = async (keyId) => {
    if (!keyId) return;
    await controller.runAction({
      loadingMessage: t("message.switchingKey"),
      failureMessage: t("message.switchFailed"),
      action: async () => {
        const next = await request("api-key", { keyId });
        await controller.applyStatus(next);
        return next;
      }
    });
  };
  const addKey = async () => {
    if (busy || token) return;
    const value = newKey.trim();
    if (!value) {
      controller.setFeedback({ text: t("message.enterKey"), tone: "danger" });
      newKeyRef.current?.focus();
      return;
    }
    setAddingKey(true);
    try {
      await controller.runAction({
        loadingMessage: t("message.savingKey"),
        failureMessage: t("message.saveFailed"),
        action: async () => {
          const label = newKeyLabel.trim();
          const next = await request("api-key/add", {
            key: value,
            ...label ? { label } : {}
          });
          setNewKey("");
          setNewKeyLabel("");
          await controller.applyStatus(next);
          return next;
        }
      });
    } finally {
      setAddingKey(false);
    }
  };
  const removeKey = async () => {
    if (!activeApiKeyId) return;
    if (!window.confirm(t("confirm.deleteKey"))) return;
    await controller.runAction({
      loadingMessage: t("message.deletingKey"),
      failureMessage: t("message.deleteFailed"),
      action: async () => {
        const next = await request("api-key/remove", { keyId: activeApiKeyId });
        await controller.applyStatus(next);
        return next;
      }
    });
  };
  const changeAccount = async (accountId) => {
    if (!accountId) return;
    await controller.runAction({
      loadingMessage: t("message.switchingToken"),
      failureMessage: t("message.switchFailed"),
      action: async () => {
        const next = await request("token", { accountId });
        await controller.applyStatus(next);
        return next;
      }
    });
  };
  const login = async () => {
    if (busy) return;
    setLoggingIn(true);
    try {
      await controller.runAction({
        loadingMessage: t("message.browserLogin"),
        failureMessage: t("message.loginFailed"),
        action: async () => {
          const next = await request("login");
          await controller.applyStatus(next);
          return next;
        }
      });
    } finally {
      setLoggingIn(false);
    }
  };
  const removeAccount = async () => {
    if (!activeAccountId) return;
    if (!window.confirm(t("confirm.deleteAccount"))) return;
    await controller.runAction({
      loadingMessage: t("message.deletingAccount"),
      failureMessage: t("message.deleteFailed"),
      action: async () => {
        const next = await request("remove", { accountId: activeAccountId });
        await controller.applyStatus(next);
        return next;
      }
    });
  };
  const toggleRouting = async (enabled) => {
    await controller.runAction({
      loadingMessage: enabled ? t("message.enablingRouting") : t("message.disablingRouting"),
      failureMessage: t("message.routingFailed"),
      action: async () => {
        const next = await authRequest("routing", { enabled });
        await controller.applyStatus(next);
        return next;
      }
    });
  };
  const keyHint = token ? "" : activeApiKey ? t(status.apiKeyConfigured ? "hint.keySourceCurrent" : "hint.keySourceOptional", {
    label: apiKeyText(activeApiKey, apiKeyL)
  }) : t("hint.keyNone");
  const keyHintTitle = activeApiKey ? apiKeyLabel(activeApiKey, apiKeyL) : void 0;
  const creditsText = status.creditLoading ? t("credits.loading") : status.unlimited ? t("credits.unlimited") : typeof status.credits === "number" && Number.isFinite(status.credits) ? t("credits.value", { amount: formatCredits(status.credits) }) : status.creditError ? t("credits.unavailable") : t("credits.empty");
  const today = status.todayUsage;
  const usageText = today?.synced === true ? t("credits.usageValue", {
    count: Number.isFinite(Number(today.count)) ? Number(today.count) : 0,
    used: formatCredits(today.used)
  }) : status.creditLoading ? t("credits.usageLoading") : status.todayUsageError ? t("credits.usageUnavailable") : t("credits.usageEmpty");
  const expiryStatText = status.creditLoading ? t("credits.expiryLoading") : status.unlimited ? "" : expiryText(status.segments, Date.now(), expiryLabels(t));
  const computedStatus = token ? {
    text: status.authenticated ? t("status.tokenReady") : t("status.tokenMissing"),
    tone: status.authenticated ? "success" : "danger"
  } : {
    text: status.apiKeyConfigured ? t("status.keyReady") : t("status.keyMissing"),
    tone: status.apiKeyConfigured ? "success" : "danger"
  };
  const statusLine = controller.feedback ?? computedStatus;
  const statusToneClass = statusLine.tone === "danger" ? wb_base_default.statusDanger : statusLine.tone === "success" ? wb_base_default.statusSuccess : "";
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("section", { className: `${wb_base_default.card} ${wb_settings_default.authCard}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: wb_base_default.heading, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("strong", { className: wb_base_default.headingTitle, children: t("auth.heading") }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: wb_base_default.headingDescription, children: t("auth.description") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: wb_settings_default.tabsRow, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      import_client.SegmentedControl,
      {
        id: `${modeId}-mode`,
        value: status.mode,
        label: t("auth.heading"),
        options: [
          { value: "api-key", label: t("mode.apiKey") },
          { value: "token", label: t("mode.token") }
        ],
        onChange: (value) => {
          void switchMode(value);
        },
        disabled: busy || controller.loading,
        className: wb_settings_default.modeTabs
      }
    ) }),
    !token && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: wb_base_default.inset, children: [
      apiKeys.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: wb_settings_default.keySourceRow, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `${wb_base_default.fieldLabel} ${wb_settings_default.rowLabel}`, children: t("fields.currentApiKey") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "select",
          {
            className: wb_base_default.select,
            "aria-label": t("fields.apiKeySelectAria"),
            value: activeApiKeyId ?? "",
            disabled: busy,
            onChange: (event) => {
              void changeApiKey(event.target.value);
            },
            children: apiKeys.map((key) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: key.id, title: apiKeyLabel(key, apiKeyL), children: apiKeyText(key, apiKeyL) }, key.id))
          }
        ),
        activeApiKey && activeApiKey.kind === "dsh" ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            type: "button",
            className: `${wb_base_default.button} ${wb_base_default.danger}`,
            disabled: busy,
            onClick: () => {
              void removeKey();
            },
            children: t("action.delete")
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {})
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: wb_settings_default.keyAddRow, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `${wb_base_default.fieldLabel} ${wb_settings_default.rowLabel}`, children: t("fields.newApiKey") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          import_client.Input,
          {
            ref: newKeyRef,
            className: `${wb_base_default.fieldControl} ${wb_settings_default.passwordField}`,
            type: "password",
            autoComplete: "new-password",
            placeholder: t("fields.apiKeyPlaceholder"),
            "aria-label": t("fields.newApiKeyAria"),
            value: newKey,
            disabled: token || busy,
            onChange: (event) => {
              setNewKey(event.target.value);
            },
            onKeyDown: (event) => {
              if (event.key === "Enter" && !busy && !token) {
                event.preventDefault();
                void addKey();
              }
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          import_client.Input,
          {
            className: `${wb_base_default.fieldControl} ${wb_settings_default.nameField}`,
            type: "text",
            autoComplete: "off",
            placeholder: t("fields.apiKeyNamePlaceholder"),
            "aria-label": t("fields.apiKeyNameAria"),
            value: newKeyLabel,
            disabled: token || busy,
            onChange: (event) => {
              setNewKeyLabel(event.target.value);
            }
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          import_client.Button,
          {
            type: "button",
            variant: "primary",
            size: "md",
            disabled: token || busy,
            onClick: () => {
              void addKey();
            },
            children: addingKey ? t("action.addingKey") : t("action.addKey")
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: wb_base_default.note, title: keyHintTitle, children: keyHint })
    ] }),
    token && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: wb_base_default.inset, children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: wb_base_default.note, children: t("hint.tokenSection") }),
      accounts.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: wb_settings_default.tokenAccountRow, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: `${wb_base_default.fieldLabel} ${wb_settings_default.rowLabel}`, children: t("fields.tokenAccount") }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "select",
          {
            className: wb_base_default.select,
            "aria-label": t("fields.accountSelectAria"),
            value: activeAccountId ?? "",
            disabled: busy,
            onChange: (event) => {
              void changeAccount(event.target.value);
            },
            children: accounts.map((account) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("option", { value: account.id, title: accountLabel(account, accountL), children: accountText(account, accountL) }, account.id))
          }
        ),
        activeAccount ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "button",
          {
            type: "button",
            className: `${wb_base_default.button} ${wb_base_default.danger}`,
            disabled: busy,
            onClick: () => {
              void removeAccount();
            },
            children: t("action.deleteAccount")
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", {}),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "span",
          {
            className: wb_settings_default.currentAccountName,
            title: activeAccount ? accountLabel(activeAccount, accountL) : void 0,
            children: activeAccount ? t("account.current", { account: accountText(activeAccount, accountL) }) : ""
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: wb_settings_default.tokenActionRow, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
        import_client.Button,
        {
          type: "button",
          variant: "primary",
          size: "md",
          disabled: busy,
          onClick: () => {
            void login();
          },
          children: loggingIn ? t("action.waitingLogin") : accounts.length > 0 ? t("action.addAccount") : t("action.login")
        }
      ) }),
      activeAccount && /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: wb_settings_default.accountStats, children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: wb_settings_default.stat, title: status.creditError ?? void 0, children: creditsText }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: wb_settings_default.stat, title: status.todayUsageError ?? void 0, children: usageText }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: `${wb_settings_default.stat} ${wb_settings_default.statExpiry}`, children: expiryStatText }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: wb_settings_default.batches, children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(CreditDetails, { t, segments: status.segments, withChart: true }) })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)(
      "div",
      {
        className: wb_settings_default.routingRow,
        title: status.routingEnabled ? t("hint.routingTitleOn") : t("hint.routingTitleOff"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            import_client.Checkbox,
            {
              checked: status.routingEnabled === true,
              onChange: (next) => {
                void toggleRouting(next);
              },
              label: t("hint.routingLabel"),
              disabled: busy
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: wb_settings_default.routingHint, children: t("hint.routingHint") })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: `${wb_settings_default.statusBox} ${wb_base_default.status} ${statusToneClass}`, role: "status", "aria-live": "polite", children: statusLine.text })
  ] });
}

// src/client/components/AccountOverview.tsx
var import_react4 = require("react");

// src/client/wb-account-overview.module.css
var wb_account_overview_default = {
  panel: "wb_account_overview_panel",
  summary: "wb_account_overview_summary",
  body: "wb_account_overview_body",
  dashboard: "wb_account_overview_dashboard",
  tile: "wb_account_overview_tile",
  tileText: "wb_account_overview_tileText",
  tileTitle: "wb_account_overview_tileTitle",
  tileValue: "wb_account_overview_tileValue",
  tileNote: "wb_account_overview_tileNote",
  actions: "wb_account_overview_actions",
  list: "wb_account_overview_list",
  accountCard: "wb_account_overview_accountCard",
  accountHeader: "wb_account_overview_accountHeader",
  accountName: "wb_account_overview_accountName",
  balance: "wb_account_overview_balance",
  accountTime: "wb_account_overview_accountTime",
  empty: "wb_account_overview_empty",
  retryButton: "wb_account_overview_retryButton"
};

// src/client/components/AccountOverview.tsx
var import_jsx_runtime4 = require("react/jsx-runtime");
function AccountOverview({
  t,
  controller
}) {
  const [open, setOpen] = (0, import_react4.useState)(false);
  const [data, setData] = (0, import_react4.useState)(null);
  const [busy, setBusy] = (0, import_react4.useState)(false);
  const [message, setMessage] = (0, import_react4.useState)("");
  const busyRef = (0, import_react4.useRef)(false);
  const loadedRef = (0, import_react4.useRef)(false);
  const requestId = (0, import_react4.useRef)(0);
  const statusRef = (0, import_react4.useRef)(controller.status);
  statusRef.current = controller.status;
  const accountL = accountLabels(t);
  const records = data?.accounts ?? [];
  const accounts = controller.status.accounts ?? [];
  const applyData = (next) => {
    setData(next);
    setMessage(busyRef.current || next.running ? t("overview.processing") : t("overview.checkinDate", { date: next.date }));
  };
  const load = async () => {
    const id = ++requestId.current;
    try {
      const result = await request("accounts", {});
      if (id !== requestId.current) return;
      applyData(result);
    } catch {
      if (id === requestId.current) setMessage(t("message.overviewLoadFailed"));
    }
  };
  const run = async (body) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    ++requestId.current;
    setMessage(t("overview.processing"));
    try {
      const result = await request("checkin", body);
      const active = result.accounts?.find((account) => account.id === statusRef.current.activeAccountId);
      if (active?.balanceAt) controller.setActiveBalance(active);
      busyRef.current = false;
      setBusy(false);
      applyData(result);
    } catch (error) {
      busyRef.current = false;
      setBusy(false);
      await load();
      setMessage(errorMessage(error, t("message.operationFailed")));
    }
  };
  (0, import_react4.useEffect)(() => {
    void load();
  }, []);
  (0, import_react4.useEffect)(() => {
    if (!open) return;
    const timer = window.setInterval(() => {
      if (!busyRef.current) void load();
    }, 15e3);
    return () => {
      window.clearInterval(timer);
    };
  }, [open]);
  useAuthStateListener(() => {
    loadedRef.current = false;
    if (!busyRef.current) void load();
  });
  const onToggle = (event) => {
    const nextOpen = event.currentTarget.open;
    setOpen(nextOpen);
    if (!nextOpen) return;
    if (!loadedRef.current) {
      loadedRef.current = true;
      void run({ refreshOnly: true });
    } else {
      void load();
    }
  };
  const complete = records.filter((account) => account.checkin?.date === data?.date && account.checkin?.ok === true).length;
  const eligible = records.filter((account) => !account.checkin?.unsupported).length;
  const known = records.filter((account) => typeof account.credits === "number" && Number.isFinite(account.credits));
  const total = known.reduce((sum, account) => sum + (account.credits ?? 0), 0);
  const soon = records.flatMap((account) => creditDistribution(account.segments).slice(0, 2)).reduce((sum, group) => sum + group.value, 0);
  const summary = data ? t("overview.summaryChecked", { done: complete, eligible }) + (records.some((account) => account.checkin?.unsupported) ? t("overview.summaryUnsupported") : "") : t("overview.summary");
  const percent = eligible ? Math.round(complete / eligible * 100) : null;
  const running = busy || data?.running === true;
  const dateLabels = expiryDateLabels(t);
  const textLabels = expiryLabels(t);
  const tiles = [
    {
      title: t("overview.todayCheckin"),
      value: `${complete} / ${eligible}`,
      note: t("overview.todayCheckinNote"),
      ring: true
    },
    {
      title: t("overview.knownBalance"),
      value: known.length ? formatCredits(total) : "—",
      note: t("overview.knownBalanceNote", { known: known.length, total: records.length }),
      ring: false
    },
    {
      title: t("overview.soonExpiry"),
      value: known.length ? formatCredits(soon) : "—",
      note: t("overview.soonExpiryNote"),
      ring: false
    }
  ];
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: wb_account_overview_default.panel, open, onToggle, children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { className: wb_account_overview_default.summary, children: summary }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: wb_account_overview_default.body, children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: wb_base_default.note, children: t("overview.hint") }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: wb_account_overview_default.dashboard, children: tiles.map((tile) => /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: wb_account_overview_default.tile, children: [
        tile.ring && /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "div",
          {
            className: wb_base_default.progressRing,
            style: { "--wb-progress": `${percent ?? 0}%` },
            "aria-hidden": "true",
            children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: wb_base_default.progressRingInner, children: percent === null ? "—" : `${percent}%` })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: wb_account_overview_default.tileText, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: wb_account_overview_default.tileTitle, children: tile.title }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { className: wb_account_overview_default.tileValue, children: tile.value }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("p", { className: wb_account_overview_default.tileNote, children: tile.note })
        ] })
      ] }, tile.title)) }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: wb_account_overview_default.actions, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            className: `${wb_base_default.button} ${wb_base_default.secondary} ${wb_base_default.buttonSmall}`,
            disabled: running,
            title: data?.running ? t("overview.busyTitle") : void 0,
            onClick: () => {
              void run({});
            },
            children: t("action.checkinAll")
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            className: `${wb_base_default.button} ${wb_base_default.secondary} ${wb_base_default.buttonSmall}`,
            disabled: running,
            title: data?.running ? t("overview.busyTitle") : void 0,
            onClick: () => {
              void run({ refreshOnly: true });
            },
            children: t("action.refreshBalances")
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: wb_base_default.status, role: "status", "aria-live": "polite", children: message }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: wb_account_overview_default.list, children: records.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: wb_account_overview_default.empty, children: t("overview.noAccounts") }) : records.map((item) => {
        const account = accounts.find((entry) => entry.id === item.id) ?? { id: item.id };
        const checkin = item.checkin;
        const isToday = checkin?.date === data?.date;
        const badgeText = isToday && checkin?.message ? checkin.ok && checkin.reward != null ? t("overview.checkinReward", { message: checkin.message, reward: formatCredits(checkin.reward) }) : checkin.message : t("overview.pendingCheckin");
        const badgeClass = isToday && checkin?.ok ? wb_base_default.badgeSuccess : checkin?.unsupported ? "" : wb_base_default.badgeWarning;
        const balance = item.creditError || (item.unlimited ? t("overview.balanceUnlimited") : typeof item.credits === "number" ? t("overview.balanceValue", {
          amount: formatCredits(item.credits),
          expiry: expiryText(item.segments, Date.now(), textLabels)
        }) : t("overview.balancePending"));
        const lastRun = t("overview.lastRun", {
          time: checkin?.checkedAt ? expiryDate(checkin.checkedAt, dateLabels) : t("overview.neverRun")
        }) + (item.balanceAt ? t("overview.balanceUpdated", { time: expiryDate(item.balanceAt, dateLabels) }) : "");
        const retryDisabled = running || checkin?.unsupported === true || isToday && checkin?.ok === true;
        const retryTitle = checkin?.unsupported ? t("overview.retryTitleUnsupported") : isToday && checkin?.ok ? t("overview.retryTitleDone") : t("overview.retryTitle");
        return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: wb_account_overview_default.accountCard, children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: wb_account_overview_default.accountHeader, children: [
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { className: wb_account_overview_default.accountName, children: accountText(account, accountL) }),
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: `${wb_base_default.badge} ${badgeClass}`, children: badgeText })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: wb_account_overview_default.balance, children: balance }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CreditChart, { t, segments: item.segments }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: wb_account_overview_default.accountTime, children: lastRun }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(CreditDetails, { t, segments: item.segments, withChart: false }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
            "button",
            {
              type: "button",
              className: `${wb_base_default.button} ${wb_base_default.secondary} ${wb_base_default.buttonSmall} ${wb_account_overview_default.retryButton}`,
              disabled: retryDisabled,
              title: retryTitle,
              onClick: () => {
                void run({ accountId: item.id });
              },
              children: t("action.checkin")
            }
          )
        ] }, item.id);
      }) })
    ] })
  ] });
}

// src/client/components/UsagePanel.tsx
var import_react5 = require("react");
var import_client2 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/wb-usage.module.css
var wb_usage_default = {
  panel: "wb_usage_panel",
  summary: "wb_usage_summary",
  body: "wb_usage_body",
  intro: "wb_usage_intro",
  note: "wb_usage_note",
  warning: "wb_usage_warning",
  filters: "wb_usage_filters",
  filterField: "wb_usage_filterField",
  metrics: "wb_usage_metrics",
  periodTile: "wb_usage_periodTile",
  toolbar: "wb_usage_toolbar",
  toolbarTitle: "wb_usage_toolbarTitle",
  rangeNote: "wb_usage_rangeNote",
  granularityButton: "wb_usage_granularityButton",
  chart: "wb_usage_chart",
  chartEmpty: "wb_usage_chartEmpty",
  column: "wb_usage_column",
  bar: "wb_usage_bar",
  axis: "wb_usage_axis",
  providers: "wb_usage_providers",
  providersTitle: "wb_usage_providersTitle",
  providerRow: "wb_usage_providerRow",
  providerName: "wb_usage_providerName",
  providerValue: "wb_usage_providerValue",
  track: "wb_usage_track",
  providerFill: "wb_usage_providerFill",
  speedFill: "wb_usage_speedFill",
  models: "wb_usage_models",
  modelsTitle: "wb_usage_modelsTitle",
  tableScroll: "wb_usage_tableScroll",
  table: "wb_usage_table",
  speedLabel: "wb_usage_speedLabel",
  speedTrack: "wb_usage_speedTrack",
  tooltip: "wb_usage_tooltip",
  tooltipRows: "wb_usage_tooltipRows",
  tooltipRow: "wb_usage_tooltipRow",
  refreshButton: "wb_usage_refreshButton",
  workbuddy: "wb_usage_workbuddy"
};

// src/client/components/UsagePanel.tsx
var import_jsx_runtime5 = require("react/jsx-runtime");
var PERIODS = ["today", "week", "month", "all"];
var GRANULARITIES = ["day", "week", "month"];
var EMPTY_TOTALS = {
  inputTokens: 0,
  outputTokens: 0,
  cacheReadTokens: 0,
  cacheWriteTokens: 0,
  totalTokens: 0,
  calls: 0,
  missingUsage: 0,
  speedOutputTokens: 0,
  speedMs: 0,
  speedSamples: 0,
  speed: null
};
function periodLabel(t, period) {
  switch (period) {
    case "today": {
      return t("usage.period.today");
    }
    case "week": {
      return t("usage.period.week");
    }
    case "month": {
      return t("usage.period.month");
    }
    default: {
      return t("usage.period.all");
    }
  }
}
function granularityLabel(t, granularity) {
  switch (granularity) {
    case "day": {
      return t("usage.granularity.day");
    }
    case "week": {
      return t("usage.granularity.week");
    }
    default: {
      return t("usage.granularity.month");
    }
  }
}
function unitLabel(t, granularity) {
  switch (granularity) {
    case "day": {
      return t("usage.unit.day");
    }
    case "week": {
      return t("usage.unit.week");
    }
    default: {
      return t("usage.unit.month");
    }
  }
}
function captionLabel(t, granularity) {
  switch (granularity) {
    case "day": {
      return t("usage.captionDay");
    }
    case "week": {
      return t("usage.captionWeek");
    }
    default: {
      return t("usage.captionMonth");
    }
  }
}
function UsagePanel({
  t,
  Portal
}) {
  const tooltipId = (0, import_react5.useId)();
  const [open, setOpen] = (0, import_react5.useState)(false);
  const [query, setQuery] = (0, import_react5.useState)({
    provider: "",
    model: "",
    period: "all",
    granularity: "day"
  });
  const [data, setData] = (0, import_react5.useState)(null);
  const [loadError, setLoadError] = (0, import_react5.useState)(null);
  const [refreshing, setRefreshing] = (0, import_react5.useState)(false);
  const [tooltip, setTooltip] = (0, import_react5.useState)(null);
  const queryRef = (0, import_react5.useRef)(query);
  queryRef.current = query;
  const requestIdRef = (0, import_react5.useRef)(0);
  const signatureRef = (0, import_react5.useRef)("");
  const disposedRef = (0, import_react5.useRef)(false);
  const closeTimerRef = (0, import_react5.useRef)(void 0);
  const bubbleRef = (0, import_react5.useRef)(null);
  const clearCloseTimer = () => {
    if (closeTimerRef.current !== void 0) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = void 0;
    }
  };
  const hideTooltip = () => {
    clearCloseTimer();
    setTooltip(null);
  };
  const laterTooltip = () => {
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      if (!bubbleRef.current?.contains(document.activeElement)) setTooltip(null);
    }, 160);
  };
  const load = async (action) => {
    const requestId = ++requestIdRef.current;
    if (action === "refresh") {
      signatureRef.current = "";
      setRefreshing(true);
      setLoadError(null);
    }
    try {
      const response = await fetch(USAGE_ROUTE, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...queryRef.current, ...action ? { action } : {} }),
        cache: "no-store"
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || t("usage.loadFailed"));
      if (disposedRef.current || requestId !== requestIdRef.current) return;
      setLoadError(null);
      const signature = JSON.stringify(result);
      if (signature !== signatureRef.current) {
        signatureRef.current = signature;
        setData(result);
      }
    } catch (error) {
      if (!disposedRef.current && requestId === requestIdRef.current) {
        setLoadError(errorMessage(error, t("usage.loadFailed")));
      }
    } finally {
      if (!disposedRef.current && action === "refresh") setRefreshing(false);
    }
  };
  const updateQuery = (patch) => {
    const next = { ...queryRef.current, ...patch };
    queryRef.current = next;
    setQuery(next);
    void load();
  };
  (0, import_react5.useEffect)(() => {
    disposedRef.current = false;
    void load();
    return () => {
      disposedRef.current = true;
      ++requestIdRef.current;
      clearCloseTimer();
    };
  }, []);
  (0, import_react5.useEffect)(() => {
    if (!open) return;
    const timer = window.setInterval(() => {
      void load();
    }, 5e3);
    return () => {
      window.clearInterval(timer);
    };
  }, [open]);
  (0, import_react5.useEffect)(() => {
    setTooltip(null);
  }, [data, query]);
  (0, import_react5.useEffect)(() => {
    if (!tooltip) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") hideTooltip();
    };
    const onResize = () => {
      hideTooltip();
    };
    const onScroll = (event) => {
      if (!bubbleRef.current?.contains(event.target)) hideTooltip();
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [tooltip]);
  (0, import_react5.useLayoutEffect)(() => {
    if (!tooltip) return;
    const position = () => {
      const anchor = tooltip.anchor;
      const bubble = bubbleRef.current;
      if (!anchor || !bubble) return;
      const rect = anchor.getBoundingClientRect();
      const width = Math.min(300, window.innerWidth - 24);
      bubble.style.width = `${width}px`;
      bubble.style.maxHeight = `${Math.max(100, window.innerHeight - 24)}px`;
      const size = bubble.getBoundingClientRect();
      const left = Math.max(12, Math.min(rect.left + rect.width / 2 - size.width / 2, window.innerWidth - size.width - 12));
      const above = rect.top - size.height - 10;
      const top = Math.max(12, Math.min(above >= 12 ? above : rect.bottom + 10, window.innerHeight - size.height - 12));
      bubble.style.left = `${left}px`;
      bubble.style.top = `${top}px`;
      bubble.style.visibility = "visible";
    };
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [tooltip]);
  const showTooltip = (anchor, point) => {
    clearCloseTimer();
    setTooltip({ anchor, point, caption: captionLabel(t, queryRef.current.granularity) });
  };
  const onToggle = (event) => {
    const nextOpen = event.currentTarget.open;
    setOpen(nextOpen);
    if (nextOpen) {
      hideTooltip();
      void load();
    }
  };
  const filters = data?.filters ?? { providers: [], models: [] };
  const scan = data?.scan ?? {};
  const allTotals = data?.summary?.all ?? EMPTY_TOTALS;
  const dateLabels = expiryDateLabels(t);
  const warnings = [
    scan.supportsZstd === false ? t("usage.warnZstd") : "",
    scan.failedFiles ? t("usage.warnFailed", { count: scan.failedFiles }) : "",
    scan.incompleteFiles ? t("usage.warnIncomplete", { count: scan.incompleteFiles }) : "",
    scan.badLines ? t("usage.warnBadLines", { count: scan.badLines }) : "",
    scan.readError ? t("usage.warnReadError") : "",
    scan.cacheError ? t("usage.warnCacheError") : "",
    allTotals.missingUsage ? t("usage.warnMissingUsage", { count: allTotals.missingUsage }) : ""
  ].filter(Boolean);
  const statusText = refreshing ? t("usage.refreshing") : loadError ? loadError : data ? (scan.scanning ? t("usage.scanning", { done: scan.done ?? 0, total: scan.totalFiles ?? 0 }) : t("usage.scanned", {
    total: scan.totalFiles ?? 0,
    updated: scan.lastScanAt ? t("usage.updatedAt", { time: expiryDate(scan.lastScanAt, dateLabels) }) : t("usage.waitingScan")
  })) + (warnings.length ? ` · ${warnings.join("；")}` : "") : "";
  const statusWarning = loadError !== null || data !== null && warnings.length > 0;
  const scanning = refreshing || scan.scanning === true;
  const summaryText = query.provider || query.model ? t("usage.summaryFiltered") : data ? t("usage.summaryCounts", { providers: filters.providers.length, models: filters.models.length }) : t("usage.summaryDefault");
  const providerMax = Math.max(1, ...(data?.providers ?? []).map((row) => row.totalTokens));
  const modelMaxSpeed = Math.max(1, ...(data?.models ?? []).map((row) => row.speed ?? 0));
  const trendMax = Math.max(1, ...(data?.trend ?? []).map((point) => point.totalTokens));
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("details", { className: wb_usage_default.panel, open, onToggle, children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("summary", { className: wb_usage_default.summary, children: summaryText }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: wb_usage_default.body, children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: wb_usage_default.intro, children: t("usage.intro") }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: wb_usage_default.filters, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: wb_usage_default.filterField, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("usage.filterProvider") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "select",
            {
              className: wb_base_default.select,
              "aria-label": t("usage.filterProvider"),
              value: query.provider,
              onChange: (event) => {
                updateQuery({ provider: event.target.value, model: "" });
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: t("usage.allProviders") }),
                filters.providers.map((value) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value, children: value === "unknown" ? t("usage.unknownFilter") : value }, value))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("label", { className: wb_usage_default.filterField, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: t("usage.filterModel") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "select",
            {
              className: wb_base_default.select,
              "aria-label": t("usage.filterModel"),
              value: query.model,
              onChange: (event) => {
                updateQuery({ model: event.target.value });
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value: "", children: t("usage.allModels") }),
                filters.models.map((value) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("option", { value, children: value === "unknown" ? t("usage.unknownFilter") : value }, value))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          import_client2.Button,
          {
            type: "button",
            variant: "primary",
            size: "md",
            className: wb_usage_default.refreshButton,
            disabled: scanning,
            onClick: () => {
              void load("refresh");
            },
            children: scan.scanning ? t("usage.scanningButton") : t("usage.refresh")
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: wb_usage_default.metrics, children: PERIODS.map((period) => {
        const totals = data?.summary?.[period] ?? EMPTY_TOTALS;
        const label = periodLabel(t, period);
        return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
          "button",
          {
            type: "button",
            className: `${wb_base_default.metric} ${wb_usage_default.periodTile}`,
            "aria-pressed": query.period === period,
            onClick: () => {
              updateQuery({ period });
            },
            children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: wb_base_default.metricTitle, children: t("usage.metricTitle", { label }) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: wb_base_default.metricValue, title: `${formatCredits(totals.totalTokens)} Token`, children: data ? compactTokens(totals.totalTokens) : "—" }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: wb_base_default.metricDetail, children: data ? t("usage.metricDetail", {
                input: compactTokens(totals.inputTokens),
                output: compactTokens(totals.outputTokens),
                cache: compactTokens(totals.cacheReadTokens + totals.cacheWriteTokens)
              }) : t("usage.metricWaiting") })
            ]
          },
          period
        );
      }) }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: `${wb_base_default.status} ${statusWarning ? wb_base_default.statusWarning : ""}`, role: "status", "aria-live": "polite", children: statusText }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: wb_usage_default.toolbar, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: wb_usage_default.toolbarTitle, children: t("usage.trendTitle") }),
        GRANULARITIES.map((granularity) => /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
          "button",
          {
            type: "button",
            className: `${wb_base_default.button} ${wb_base_default.secondary} ${wb_base_default.buttonSmall} ${wb_usage_default.granularityButton}`,
            "aria-pressed": query.granularity === granularity,
            onClick: () => {
              updateQuery({ granularity });
            },
            children: granularityLabel(t, granularity)
          },
          granularity
        )),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: `${wb_usage_default.note} ${wb_usage_default.rangeNote}`, children: t("usage.rangeNote", {
          period: periodLabel(t, query.period),
          unit: unitLabel(t, query.granularity)
        }) })
      ] }),
      data && data.trend.length && (allTotals.calls > 0 || scan.scanning === true) ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: wb_usage_default.chart, children: data.trend.map((point) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
        "div",
        {
          className: wb_usage_default.column,
          role: "img",
          tabIndex: 0,
          "aria-label": `${point.bucket} · ${formatCredits(point.totalTokens)} Token`,
          onMouseEnter: (event) => {
            showTooltip(event.currentTarget, point);
          },
          onMouseLeave: laterTooltip,
          onFocus: (event) => {
            showTooltip(event.currentTarget, point);
          },
          onBlur: laterTooltip,
          onClick: (event) => {
            showTooltip(event.currentTarget, point);
          },
          children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "div",
              {
                className: wb_usage_default.bar,
                style: {
                  height: `${point.totalTokens / trendMax * 112}px`,
                  minHeight: point.totalTokens ? "3px" : "0px"
                }
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: wb_usage_default.axis, children: query.granularity === "month" ? point.bucket.slice(2) : point.bucket.slice(5) })
          ]
        },
        point.bucket
      )) }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: `${wb_usage_default.chart} ${wb_usage_default.chartEmpty}`, children: data && !allTotals.calls && !scan.scanning ? t("usage.noRecords") : "" }),
      data && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: wb_usage_default.providers, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: wb_usage_default.providersTitle, children: t("usage.providersTitle", { period: periodLabel(t, query.period) }) }),
        data.providers.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: wb_usage_default.note, children: t("usage.noProviderData") }) : data.providers.map((row) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: wb_usage_default.providerRow, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: wb_usage_default.providerName, title: row.provider === "unknown" ? t("usage.unknownProvider") : row.provider, children: row.provider === "unknown" ? t("usage.unknownProvider") : row.provider }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: wb_usage_default.track, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: wb_usage_default.providerFill, style: { width: `${row.totalTokens / providerMax * 100}%` } }) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: wb_usage_default.providerValue, title: `${formatCredits(row.totalTokens)} Token`, children: compactTokens(row.totalTokens) })
        ] }, row.provider))
      ] }),
      data && /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: wb_usage_default.models, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: wb_usage_default.modelsTitle, children: t("usage.modelsTitle", { period: periodLabel(t, query.period) }) }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: wb_usage_default.note, children: t("usage.modelsNote") }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: wb_usage_default.tableScroll, children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("table", { className: wb_usage_default.table, children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { scope: "col", children: t("usage.tableProvider") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { scope: "col", children: t("usage.tableModel") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { scope: "col", children: t("usage.tableToken") }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("th", { scope: "col", children: t("usage.tableSpeed") })
          ] }) }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tbody", { children: data.models.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { colSpan: 4, children: t("usage.noModels") }) }) : data.models.map((row) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("tr", { children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: row.provider === "unknown" ? t("usage.unknownProvider") : row.provider }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: row.model === "unknown" ? t("usage.unknownModel") : row.model }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("td", { children: formatCredits(row.totalTokens) }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("td", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: wb_usage_default.speedLabel, children: row.speed === null || row.speed === void 0 ? t("usage.speedNone") : t("usage.speedValue", { speed: formatCredits(row.speed) }) }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: `${wb_usage_default.track} ${wb_usage_default.speedTrack}`, title: t("usage.speedTitle", {
                samples: row.speedSamples,
                missing: row.missingUsage
              }), children: /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: wb_usage_default.speedFill, style: { width: `${(row.speed ?? 0) / modelMaxSpeed * 100}%` } }) })
            ] })
          ] }, `${row.provider}/${row.model}`)) })
        ] }) })
      ] })
    ] }),
    tooltip && /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "div",
      {
        ref: bubbleRef,
        id: tooltipId,
        className: `${wb_credits_default.bubble} ${wb_usage_default.tooltip}`,
        role: "tooltip",
        style: { visibility: "hidden" },
        onMouseEnter: clearCloseTimer,
        onMouseLeave: laterTooltip,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { className: wb_credits_default.bubbleTitle, children: `${tooltip.point.bucket} · ${tooltip.caption}` }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: wb_credits_default.bubbleOwner, children: t("usage.tooltipScope") }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: wb_usage_default.tooltipRows, children: (() => {
            const point = tooltip.point;
            const rows = [
              [t("usage.tooltipTotal"), formatCredits(point.totalTokens)],
              [t("usage.tooltipInput"), formatCredits(point.inputTokens)],
              [t("usage.tooltipOutput"), formatCredits(point.outputTokens)],
              [t("usage.tooltipCacheRead"), formatCredits(point.cacheReadTokens)],
              [t("usage.tooltipCacheWrite"), formatCredits(point.cacheWriteTokens)],
              [t("usage.tooltipCalls"), formatCredits(point.calls)],
              [
                t("usage.tooltipSpeed"),
                point.speed === null || point.speed === void 0 ? t("usage.speedNone") : t("usage.speedValue", { speed: formatCredits(point.speed) })
              ],
              [t("usage.tooltipSamples"), formatCredits(point.speedSamples)]
            ];
            if (point.missingUsage) {
              rows.push([t("usage.tooltipMissing"), formatCredits(point.missingUsage)]);
            }
            return rows.map(([name, value]) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: wb_usage_default.tooltipRow, children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: name }),
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: value })
            ] }, name));
          })() })
        ]
      }
    ) })
  ] });
}

// src/client/components/ModelEditor.tsx
var import_react6 = require("react");
var import_client3 = require("@deepseek-ai/dsh-client-ui-primitives/client");

// src/client/wb-models.module.css
var wb_models_default = {
  actions: "wb_models_actions",
  list: "wb_models_list",
  candidates: "wb_models_candidates",
  candidateList: "wb_models_candidateList",
  candidate: "wb_models_candidate",
  modelCard: "wb_models_modelCard",
  modelHeader: "wb_models_modelHeader",
  modelFields: "wb_models_modelFields",
  modelField: "wb_models_modelField",
  imagesField: "wb_models_imagesField",
  input: "wb_models_input",
  reasoning: "wb_models_reasoning",
  reasoningTextarea: "wb_models_reasoningTextarea",
  saveRow: "wb_models_saveRow",
  emptyHint: "wb_models_emptyHint",
  workbuddy: "wb_models_workbuddy"
};

// src/client/components/ModelEditor.tsx
var import_jsx_runtime6 = require("react/jsx-runtime");
var nextDraftKey = 0;
function createDraft(model) {
  const key = `model-${++nextDraftKey}`;
  return {
    ...model,
    key,
    ...model.reasoningEfforts !== void 0 ? { reasoningText: JSON.stringify(model.reasoningEfforts) } : {}
  };
}
function cleanModel(draft) {
  const { key: _key, reasoningText: _text, reasoningError: _error, ...model } = draft;
  return model;
}
function ModelEditor({ t }) {
  const [models, setModels] = (0, import_react6.useState)(null);
  const [revision, setRevision] = (0, import_react6.useState)(void 0);
  const [busy, setBusy] = (0, import_react6.useState)(false);
  const [feedback, setFeedback] = (0, import_react6.useState)(null);
  const [candidates, setCandidates] = (0, import_react6.useState)([]);
  const [selectedCandidates, setSelectedCandidates] = (0, import_react6.useState)(() => /* @__PURE__ */ new Set());
  const [focusKey, setFocusKey] = (0, import_react6.useState)(null);
  const rootRef = (0, import_react6.useRef)(null);
  const say = (text, error = false) => {
    setFeedback(text ? { text, error } : null);
  };
  (0, import_react6.useEffect)(() => {
    let disposed = false;
    fetch(`${AUTH_ROUTE}/models`, { cache: "no-store" }).then((response) => response.json()).then((state) => {
      if (disposed) return;
      if (!state.ok) throw new Error(state.message || t("message.loadModelsFailed"));
      setModels(state.models ? state.models.map(createDraft) : null);
      setRevision(state.revision);
    }).catch((error) => {
      if (!disposed) say(errorMessage(error, t("message.loadModelsFailed")), true);
    });
    return () => {
      disposed = true;
    };
  }, []);
  (0, import_react6.useEffect)(() => {
    if (!focusKey) return;
    const input = rootRef.current?.querySelector(`[data-model-key="${focusKey}"] input[data-field="id"]`);
    input?.focus();
    setFocusKey(null);
  }, [focusKey, models]);
  const updateModel = (key, patch) => {
    setModels((prev) => prev ? prev.map((model) => model.key === key ? { ...model, ...patch } : model) : prev);
  };
  const addModel = () => {
    if (busy) return;
    const draft = { key: `model-${++nextDraftKey}`, id: "", name: "" };
    setModels((prev) => [...prev ?? [], draft]);
    setFocusKey(draft.key);
  };
  const removeModel = (key) => {
    setModels((prev) => prev ? prev.filter((model) => model.key !== key) : prev);
  };
  const updateReasoning = (key, text) => {
    try {
      const value = JSON.parse(text);
      if (value !== false && (!value || typeof value !== "object" || Array.isArray(value))) throw new Error("invalid");
      updateModel(key, { reasoningText: text, reasoningEfforts: value, reasoningError: false });
      say("");
    } catch {
      updateModel(key, { reasoningText: text, reasoningError: true });
      say(t("message.invalidReasoning"), true);
    }
  };
  const discover = async () => {
    if (busy) return;
    setBusy(true);
    say(t("message.fetchingModels"));
    try {
      const result = await request("models", { action: "discover" });
      const choices = (result.models ?? []).filter((model) => !models?.some((existing) => existing.id === model.id));
      setCandidates(choices);
      setSelectedCandidates(/* @__PURE__ */ new Set());
      if (!choices.length) {
        say(t("message.noNewModels"));
        return;
      }
      say(t("message.discoveredModels", { count: result.models.length }));
    } catch (error) {
      say(errorMessage(error, t("message.fetchModelsFailed")), true);
    } finally {
      setBusy(false);
    }
  };
  const addSelected = () => {
    if (!selectedCandidates.size) return;
    const choices = candidates.filter((model) => selectedCandidates.has(model.id)).map((model) => createDraft({ ...model }));
    setModels((prev) => [...prev ?? [], ...choices]);
    setCandidates([]);
    setSelectedCandidates(/* @__PURE__ */ new Set());
  };
  const save = async () => {
    if (busy || models === null) return;
    if (models.some((model) => model.reasoningError)) {
      say(t("message.fixReasoning"), true);
      return;
    }
    if (models.some((model) => !model.id || !Number.isSafeInteger(model.contextWindow ?? 1) || !Number.isSafeInteger(model.maxTokens ?? 1))) {
      say(t("message.invalidModel"), true);
      return;
    }
    setBusy(true);
    try {
      const result = await request("models", {
        action: "save",
        models: models.map(cleanModel),
        revision
      });
      setRevision(result.revision);
      say(t("message.modelsSaved"));
    } catch (error) {
      say(errorMessage(error, t("message.saveModelsFailed")), true);
    } finally {
      setBusy(false);
    }
  };
  const reset = async () => {
    if (busy || !window.confirm(t("message.resetCatalogConfirm"))) return;
    setBusy(true);
    try {
      const result = await request("models", { action: "reset", revision });
      setModels(null);
      setRevision(result.revision);
      setCandidates([]);
      setSelectedCandidates(/* @__PURE__ */ new Set());
      say(t("message.catalogRestored"));
    } catch (error) {
      say(errorMessage(error, t("message.restoreFailed")), true);
    } finally {
      setBusy(false);
    }
  };
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("section", { ref: rootRef, className: wb_base_default.card, children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: wb_base_default.heading, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { className: wb_base_default.headingTitle, children: t("models.heading") }) }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: wb_models_default.actions, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client3.Button, { type: "button", variant: "outline", size: "md", disabled: busy, onClick: () => {
        void discover();
      }, children: t("action.discoverModels") }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client3.Button, { type: "button", variant: "outline", size: "md", disabled: busy, onClick: addModel, children: t("action.addModel") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: wb_models_default.list, children: models === null ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { className: wb_models_default.emptyHint, children: t("models.emptyHint") }) : models.map((model, index) => /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { "data-model-key": model.key, className: `${wb_base_default.inset} ${wb_models_default.modelCard}`, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: wb_models_default.modelHeader, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("strong", { children: t("models.cardTitle", { index: String(index + 1).padStart(2, "0") }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "button",
          {
            type: "button",
            className: `${wb_base_default.button} ${wb_base_default.danger} ${wb_base_default.buttonSmall}`,
            disabled: busy,
            onClick: () => {
              removeModel(model.key);
            },
            children: t("action.delete")
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: wb_models_default.modelFields, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: wb_models_default.modelField, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: t("models.id") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            import_client3.Input,
            {
              className: wb_models_default.input,
              "data-field": "id",
              type: "text",
              value: model.id ?? "",
              title: t("models.id"),
              "aria-label": t("models.id"),
              disabled: busy,
              onChange: (event) => {
                updateModel(model.key, { id: event.target.value.trim() });
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: wb_models_default.modelField, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: t("models.name") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            import_client3.Input,
            {
              className: wb_models_default.input,
              "data-field": "name",
              type: "text",
              value: model.name ?? "",
              title: t("models.name"),
              "aria-label": t("models.name"),
              disabled: busy,
              onChange: (event) => {
                updateModel(model.key, { name: event.target.value });
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: wb_models_default.modelField, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: t("models.contextWindow") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            import_client3.Input,
            {
              className: wb_models_default.input,
              "data-field": "contextWindow",
              type: "number",
              value: model.contextWindow === void 0 ? "" : String(model.contextWindow),
              title: t("models.contextWindow"),
              "aria-label": t("models.contextWindow"),
              disabled: busy,
              onChange: (event) => {
                const value = event.target.value;
                updateModel(model.key, { contextWindow: value ? Number(value) : void 0 });
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("label", { className: wb_models_default.modelField, children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: t("models.maxTokens") }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
            import_client3.Input,
            {
              className: wb_models_default.input,
              "data-field": "maxTokens",
              type: "number",
              value: model.maxTokens === void 0 ? "" : String(model.maxTokens),
              title: t("models.maxTokens"),
              "aria-label": t("models.maxTokens"),
              disabled: busy,
              onChange: (event) => {
                const value = event.target.value;
                updateModel(model.key, { maxTokens: value ? Number(value) : void 0 });
              }
            }
          )
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: wb_models_default.imagesField, children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          import_client3.Checkbox,
          {
            checked: model.input?.includes("image") === true,
            disabled: busy,
            label: t("models.images"),
            onChange: (next) => {
              updateModel(model.key, { input: next ? ["text", "image"] : ["text"] });
            }
          }
        ) })
      ] }),
      model.reasoningEfforts !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("details", { className: wb_models_default.reasoning, children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("summary", { children: t("models.reasoningSummary") }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "textarea",
          {
            className: `${wb_base_default.textarea} ${wb_models_default.reasoningTextarea}`,
            "aria-label": t("models.reasoningAria", { id: model.id }),
            value: model.reasoningText ?? JSON.stringify(model.reasoningEfforts),
            disabled: busy,
            onChange: (event) => {
              updateReasoning(model.key, event.target.value);
            }
          }
        )
      ] })
    ] }, model.key)) }),
    candidates.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: wb_models_default.candidates, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: wb_models_default.candidateList, children: candidates.map((model) => /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        import_client3.Checkbox,
        {
          className: wb_models_default.candidate,
          checked: selectedCandidates.has(model.id),
          label: `${model.name || model.id} (${model.id})`,
          disabled: busy,
          onChange: (next) => {
            setSelectedCandidates((prev) => {
              const updated = new Set(prev);
              if (next) updated.add(model.id);
              else updated.delete(model.id);
              return updated;
            });
          }
        },
        model.id
      )) }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(import_client3.Button, { type: "button", variant: "outline", size: "md", disabled: busy, onClick: addSelected, children: t("action.addSelectedModels") })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: wb_models_default.saveRow, children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        "button",
        {
          type: "button",
          className: `${wb_base_default.button} ${wb_base_default.quiet}`,
          disabled: busy,
          onClick: () => {
            void reset();
          },
          children: t("action.resetCatalog")
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        import_client3.Button,
        {
          type: "button",
          variant: "primary",
          size: "md",
          disabled: busy || models === null,
          onClick: () => {
            void save();
          },
          children: t("action.saveModels")
        }
      )
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: `${wb_base_default.status} ${feedback?.error ? wb_base_default.statusDanger : ""}`, role: "status", "aria-live": "polite", children: feedback?.text ?? "" })
  ] });
}

// src/client/components/WorkBuddySettings.tsx
var import_jsx_runtime7 = require("react/jsx-runtime");
function WorkBuddySettings({
  t,
  Portal
}) {
  const controller = useAuthController(t);
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: `${wb_base_default.root} ${wb_settings_default.root}`, children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AuthSection, { t, controller }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AccountOverview, { t, controller }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(UsagePanel, { t, Portal }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ModelEditor, { t })
  ] });
}

// src/client/components/WorkBuddyProviderCard.tsx
var import_jsx_runtime8 = require("react/jsx-runtime");
function WorkBuddyProviderCard({ provider, useDocumentPortal, t }) {
  const Portal = useDocumentPortal();
  if (provider.provider !== "workbuddy-cn" && provider.provider !== "codebuddy-cn") return null;
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(WorkBuddySettings, { t, Portal });
}

// src/client/components/WorkBuddyPluginDetails.tsx
var import_jsx_runtime9 = require("react/jsx-runtime");
var PACKAGE_NAME = "@axiaohungry/dsh-llm-workbuddy";
function WorkBuddyPluginDetails({ subject, useDocumentPortal, t }) {
  const Portal = useDocumentPortal();
  const pkg = subject.kind === "bundle" || subject.kind === "row" ? subject.pkg : void 0;
  if (!pkg || pkg.name !== PACKAGE_NAME) return null;
  return /* @__PURE__ */ (0, import_jsx_runtime9.jsx)(WorkBuddySettings, { t, Portal });
}

// src/client/components/WorkBuddyCreditsDock.tsx
var import_react8 = require("react");

// src/client/components/CreditExpiryRing.tsx
var import_react7 = require("react");
var import_jsx_runtime10 = require("react/jsx-runtime");
function CreditExpiryRing({
  t,
  Portal,
  segments,
  credits,
  accountName,
  creditError
}) {
  const id = (0, import_react7.useId)();
  const trigger = (0, import_react7.useRef)(null);
  const bubble = (0, import_react7.useRef)(null);
  const closeTimer = (0, import_react7.useRef)(void 0);
  const [open, setOpen] = (0, import_react7.useState)(false);
  const groups = creditDistribution(segments);
  const activeGroups = groups.filter((group) => group.value > 0);
  const background = creditRingBackground(segments);
  const items = Array.isArray(segments) ? [...segments].sort((left, right) => (left.expiresAt ?? Infinity) - (right.expiresAt ?? Infinity)) : [];
  const now = Date.now();
  const dateLabels = expiryDateLabels(t);
  const textLabels = expiryLabels(t);
  const clearClose = () => {
    if (closeTimer.current !== void 0) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = void 0;
    }
  };
  const show = () => {
    clearClose();
    setOpen(true);
  };
  const later = () => {
    clearClose();
    closeTimer.current = window.setTimeout(() => {
      const active = document.activeElement;
      if (!bubble.current?.contains(active) && active !== trigger.current) setOpen(false);
    }, 160);
  };
  (0, import_react7.useEffect)(() => () => {
    clearClose();
  }, []);
  (0, import_react7.useEffect)(() => {
    if (!open) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      setOpen(false);
    };
    const onScroll = (event) => {
      if (!bubble.current?.contains(event.target)) setOpen(false);
    };
    const onPointerDown = (event) => {
      const target = event.target;
      if (!trigger.current?.contains(target) && !bubble.current?.contains(target)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);
  (0, import_react7.useLayoutEffect)(() => {
    if (!open) return;
    const position = () => {
      const anchor = trigger.current;
      const element = bubble.current;
      if (!anchor || !element) return;
      const rect = anchor.getBoundingClientRect();
      element.style.width = `${Math.min(380, window.innerWidth - 24)}px`;
      const above = rect.top - 22;
      const below = window.innerHeight - rect.bottom - 22;
      const useAbove = above >= below;
      element.style.maxHeight = `${Math.min(window.innerHeight - 24, Math.max(180, useAbove ? above : below))}px`;
      const size = element.getBoundingClientRect();
      element.style.left = `${Math.max(12, Math.min(rect.right - size.width, window.innerWidth - size.width - 12))}px`;
      element.style.top = `${Math.max(12, useAbove ? rect.top - size.height - 10 : Math.min(rect.bottom + 10, window.innerHeight - size.height - 12))}px`;
    };
    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, true);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position, true);
    };
  }, [open, segments, credits, accountName, creditError]);
  return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(import_jsx_runtime10.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(
      "button",
      {
        ref: trigger,
        type: "button",
        className: wb_credits_default.ringTrigger,
        "aria-label": t("credits.ringAria"),
        "aria-expanded": open,
        "aria-controls": open ? id : void 0,
        "aria-describedby": open ? id : void 0,
        onMouseEnter: show,
        onMouseLeave: later,
        onFocus: show,
        onBlur: later,
        onClick: show,
        children: /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { className: wb_credits_default.ringMini, "aria-hidden": "true", style: { background } })
      }
    ),
    open && /* @__PURE__ */ (0, import_jsx_runtime10.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)(
      "div",
      {
        ref: bubble,
        id,
        className: wb_credits_default.bubble,
        role: "tooltip",
        onMouseEnter: show,
        onMouseLeave: later,
        onFocus: show,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { className: wb_credits_default.bubbleTitle, children: t("credits.ringHeading") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: wb_credits_default.bubbleOwner, children: accountName || t("credits.ringOwnerDefault") }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: wb_credits_default.bubbleVisual, children: [
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: wb_credits_default.bigRing, style: { background }, children: /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: wb_credits_default.ringCenter, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("strong", { className: wb_credits_default.ringAmount, children: typeof credits === "number" ? formatCredits(credits) : "—" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: wb_credits_default.ringCaption, children: t("credits.ringCaption") })
            ] }) }),
            /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: wb_credits_default.bubbleLegend, children: activeGroups.length > 0 ? activeGroups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: wb_credits_default.legendRow, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("i", { className: wb_credits_default.dot, style: { background: group.color }, "aria-hidden": "true" }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("span", { children: [
                creditGroupLabel(t, group.key),
                " · ",
                formatCredits(group.value)
              ] })
            ] }, group.key)) : /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: t("credits.ringNoBatches") }) })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: wb_credits_default.upcoming, children: creditError || expiryText(segments, now, textLabels) }),
          /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("div", { className: wb_credits_default.batches, tabIndex: 0, "aria-label": t("credits.ringBatchesAria"), children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("span", { children: t("credits.ringEmptyBatches") }) : items.map((item, index) => {
            const validExpiry = typeof item.expiresAt === "number" && Number.isFinite(item.expiresAt);
            return /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: wb_credits_default.batchItem, children: [
              /* @__PURE__ */ (0, import_jsx_runtime10.jsxs)("div", { className: wb_credits_default.batchTitle, children: [
                String(item.source || t("credits.batchSourceDefault")),
                " · ",
                t("credits.points", { amount: formatCredits(item.remaining) })
              ] }),
              /* @__PURE__ */ (0, import_jsx_runtime10.jsx)("small", { className: wb_credits_default.batchDetail, children: `${expiryDate(item.expiresAt, dateLabels)}${validExpiry ? ` · ${expiryText([item], now, textLabels)}` : ""}` })
            ] }, `${item.source ?? "credit"}-${item.expiresAt ?? "unknown"}-${index}`);
          }) })
        ]
      }
    ) })
  ] });
}

// src/client/wb-composer-dock.module.css
var wb_composer_dock_default = {
  root: "wb_composer_dock_root",
  sessionControls: "wb_composer_dock_sessionControls",
  sessionState: "wb_composer_dock_sessionState",
  compactSelect: "wb_composer_dock_compactSelect",
  modeSelect: "wb_composer_dock_modeSelect",
  credentialSelect: "wb_composer_dock_credentialSelect",
  inlineButton: "wb_composer_dock_inlineButton",
  statGroup: "wb_composer_dock_statGroup",
  separator: "wb_composer_dock_separator",
  modlensHint: "wb_composer_dock_modlensHint"
};

// src/client/components/WorkBuddyCreditsDock.tsx
var import_jsx_runtime11 = require("react/jsx-runtime");
function WorkBuddyCreditsDock({
  sessionId,
  useProjection,
  useDocumentPortal,
  t
}) {
  const Portal = useDocumentPortal();
  let selection;
  try {
    selection = typeof useProjection === "function" ? useProjection("modelSelection") : void 0;
  } catch {
    selection = void 0;
  }
  const provider = selectedProvider(selection);
  const selected = isWorkBuddyProvider(provider);
  const modlens = isModLensWorkBuddyProvider(provider);
  const [state, setState] = (0, import_react8.useState)(null);
  const accountL = accountLabels(t);
  const apiKeyL = apiKeyLabels(t);
  (0, import_react8.useEffect)(() => {
    let disposed = false;
    let requestId = 0;
    const load = async () => {
      const currentRequestId = ++requestId;
      if (!selected) {
        setState(null);
        return;
      }
      setState({
        mode: "token",
        routingEnabled: false,
        creditLoading: true,
        credits: void 0,
        segments: [],
        todayUsage: null,
        creditError: null,
        todayUsageError: null
      });
      let status;
      try {
        status = await authRequest("status", void 0, sessionId);
      } catch {
        if (!disposed && currentRequestId === requestId) setState(null);
        return;
      }
      if (disposed || currentRequestId !== requestId) return;
      if (status.mode !== "token" || !status.activeAccountId) {
        setState({ ...status, creditLoading: false });
        return;
      }
      try {
        const result = await authRequest("credits", { accountId: status.activeAccountId }, sessionId);
        if (!disposed && currentRequestId === requestId) {
          setState({ ...status, ...result, creditLoading: false });
        }
      } catch (error) {
        if (!disposed && currentRequestId === requestId) {
          setState({
            ...status,
            credits: null,
            segments: [],
            creditLoading: false,
            creditError: errorMessage(error, t("message.creditsFailed")),
            todayUsage: null,
            todayUsageError: t("message.todayUsageFailed")
          });
        }
      }
    };
    void load();
    const onAuthState = () => {
      void load();
    };
    window.addEventListener(AUTH_STATE_EVENT, onAuthState);
    const timer = window.setInterval(() => {
      void load();
    }, 6e4);
    return () => {
      disposed = true;
      ++requestId;
      window.removeEventListener(AUTH_STATE_EVENT, onAuthState);
      window.clearInterval(timer);
    };
  }, [provider, selected, sessionId]);
  const applyBindingResult = async (result) => {
    setState(result);
    if (result.mode === "token" && result.activeAccountId) {
      try {
        const credits = await authRequest("credits", { accountId: result.activeAccountId }, sessionId);
        setState({ ...result, ...credits, creditLoading: false });
      } catch (error) {
        setState({
          ...result,
          credits: null,
          segments: [],
          creditLoading: false,
          creditError: errorMessage(error, t("message.creditsFailed")),
          todayUsage: null,
          todayUsageError: t("message.todayUsageFailed")
        });
      }
    }
  };
  const bindCredential = async (mode, value, failureMessage) => {
    try {
      const result = mode === "token" ? await authRequest("token", { accountId: value }, sessionId) : await authRequest("api-key", { keyId: value }, sessionId);
      await applyBindingResult(result);
    } catch (error) {
      setState((prev) => prev ? { ...prev, creditError: errorMessage(error, failureMessage) } : prev);
    }
  };
  const confirmBindingChange = (message) => typeof window === "undefined" || window.confirm(message);
  const onSessionCredentialChange = async (event) => {
    if (!state?.routingEnabled || !sessionId) return;
    const value = event.target.value;
    if (!confirmBindingChange(t("dock.confirmSwitch"))) return;
    await bindCredential(state.mode, value, t("dock.switchCredentialFailed"));
  };
  const onSessionModeChange = async (event) => {
    if (!state?.routingEnabled || !sessionId) return;
    const mode = event.target.value;
    const value = mode === "token" ? state.accounts?.[0]?.id : state.apiKeys?.find((key) => key.configured)?.id;
    if (!value) return;
    if (!confirmBindingChange(t("dock.confirmMode"))) return;
    await bindCredential(mode, value, t("dock.switchModeFailed"));
  };
  const onUnbind = async (event) => {
    event.preventDefault();
    if (!state?.routingEnabled || !sessionId || !state.sessionBinding) return;
    if (!confirmBindingChange(t("dock.confirmUnbind"))) return;
    try {
      await applyBindingResult(await authRequest("unbind", {}, sessionId));
    } catch (error) {
      setState((prev) => prev ? { ...prev, creditError: errorMessage(error, t("dock.unbindFailed")) } : prev);
    }
  };
  const hasTokenAccount = state?.mode === "token" && Boolean(state.activeAccountId);
  if (!selected || !state || !state.routingEnabled && state.mode !== "token" || !state.routingEnabled && state.mode === "token" && !state.activeAccountId || !sessionId && !hasTokenAccount) {
    return null;
  }
  const creditsText = state.creditLoading ? t("credits.loading") : state.unlimited ? t("credits.unlimited") : typeof state.credits === "number" && Number.isFinite(state.credits) ? t("credits.value", { amount: formatCredits(state.credits) }) : state.creditError ? t("credits.unavailable") : t("credits.empty");
  const today = state.todayUsage;
  const usageText = today?.synced === true ? t("credits.usageValue", {
    count: Number.isFinite(Number(today.count)) ? Number(today.count) : 0,
    used: formatCredits(today.used)
  }) : state.creditLoading ? t("credits.usageLoading") : state.todayUsageError ? t("credits.usageUnavailable") : t("credits.usageEmpty");
  const activeAccount = Array.isArray(state.accounts) ? state.accounts.find((account) => account.id === state.activeAccountId) : void 0;
  const credentialOptions = state.mode === "token" ? (Array.isArray(state.accounts) ? state.accounts : []).map((account) => ({
    value: account.id,
    label: accountText(account, accountL),
    disabled: false
  })) : (Array.isArray(state.apiKeys) ? state.apiKeys : []).map((key) => ({
    value: key.id,
    label: apiKeyText(key, apiKeyL),
    disabled: key.configured === false
  }));
  const sessionControls = state.routingEnabled && sessionId ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: wb_composer_dock_default.sessionControls, "data-workbuddy-session-controls": "", children: [
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "span",
      {
        className: wb_composer_dock_default.sessionState,
        title: state.sessionBinding ? t("dock.boundTitle") : t("dock.unboundTitle"),
        children: state.sessionBinding ? t("dock.bound") : t("dock.unbound")
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
      "select",
      {
        className: `${wb_composer_dock_default.compactSelect} ${wb_composer_dock_default.modeSelect}`,
        value: state.mode,
        onChange: (event) => {
          void onSessionModeChange(event);
        },
        "aria-label": t("dock.modeAria"),
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: "token", children: t("mode.tokenShort") }),
          /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: "api-key", children: t("mode.apiKey") })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "select",
      {
        className: `${wb_composer_dock_default.compactSelect} ${wb_composer_dock_default.credentialSelect}`,
        value: state.mode === "token" ? state.activeAccountId ?? "" : state.activeApiKeyId ?? "",
        onChange: (event) => {
          void onSessionCredentialChange(event);
        },
        "aria-label": t("dock.credentialAria"),
        children: credentialOptions.map((option) => /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("option", { value: option.value, disabled: option.disabled, children: option.label }, option.value))
      }
    ),
    state.sessionBinding ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
      "button",
      {
        type: "button",
        className: wb_composer_dock_default.inlineButton,
        onClick: (event) => {
          void onUnbind(event);
        },
        title: t("dock.unbindTitle"),
        children: t("dock.unbind")
      }
    ) : null,
    /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: wb_composer_dock_default.separator, "aria-hidden": "true", children: "·" })
  ] }) : null;
  const title = [
    activeAccount ? t("account.current", { account: accountText(activeAccount, accountL) }) : "",
    state.creditError,
    state.todayUsageError
  ].filter(Boolean).join("；") || void 0;
  return /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)(
    "div",
    {
      className: wb_composer_dock_default.root,
      "data-workbuddy-credits": "",
      "data-workbuddy-session-aware": state.routingEnabled ? "" : void 0,
      role: "status",
      "aria-live": "polite",
      title,
      children: [
        sessionControls,
        state.mode === "token" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsxs)("span", { className: wb_composer_dock_default.statGroup, children: [
          creditsText,
          !state.creditLoading && !state.unlimited ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)(
            CreditExpiryRing,
            {
              t,
              Portal,
              segments: state.segments,
              credits: state.credits,
              creditError: state.creditError,
              accountName: activeAccount ? accountText(activeAccount, accountL) : ""
            }
          ) : null
        ] }) : null,
        state.mode === "token" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: wb_composer_dock_default.separator, "aria-hidden": "true", children: "·" }) : null,
        state.mode === "token" ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: usageText }) : /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { children: t("dock.apiKeyLabel") }),
        modlens ? /* @__PURE__ */ (0, import_jsx_runtime11.jsx)("span", { className: wb_composer_dock_default.modlensHint, "data-workbuddy-modlens-hint": "", title: t("dock.modlensHintTitle"), children: t("dock.modlensHint") }) : null
      ]
    }
  );
}

// src/client/components/WorkBuddyNewSessionCredential.tsx
var import_react9 = require("react");

// src/client/wb-new-session.module.css
var wb_new_session_default = {
  root: "wb_new_session_root",
  label: "wb_new_session_label",
  select: "wb_new_session_select",
  hint: "wb_new_session_hint",
  hintError: "wb_new_session_hintError"
};

// src/client/components/WorkBuddyNewSessionCredential.tsx
var import_jsx_runtime12 = require("react/jsx-runtime");
function WorkBuddyNewSessionCredential({
  session,
  t
}) {
  const isBlank = session.blank === true && session.promptAttempted !== true;
  const [status, setStatus] = (0, import_react9.useState)(null);
  const [preferredMode, setPreferredMode] = (0, import_react9.useState)(null);
  const [busy, setBusy] = (0, import_react9.useState)(false);
  const [hintError, setHintError] = (0, import_react9.useState)(null);
  const accountL = accountLabels(t);
  const apiKeyL = apiKeyLabels(t);
  (0, import_react9.useEffect)(() => {
    if (!isBlank) return;
    let disposed = false;
    const load = async () => {
      try {
        const next = await authRequest("status");
        if (!disposed) {
          setStatus(next);
          setHintError(null);
        }
      } catch {
        if (!disposed) setStatus(null);
      }
    };
    void load();
    const unsubscribe = subscribeAuthState(() => {
      void load();
    });
    const timer = window.setInterval(() => {
      void load();
    }, 6e4);
    return () => {
      disposed = true;
      unsubscribe();
      window.clearInterval(timer);
    };
  }, [isBlank]);
  if (!isBlank || !status || !status.routingEnabled) return null;
  const tokenOptions = pendingCredentialOptions(status, "token", { account: accountL });
  const apiOptions = pendingCredentialOptions(status, "api-key", { apiKey: apiKeyL });
  const tokenAvailable = tokenOptions.length > 0;
  const apiAvailable = apiOptions.some((option) => !option.disabled);
  if (!tokenAvailable && !apiAvailable) return null;
  const suggestedMode = status.suggestedBinding?.mode;
  const modeAvailable = (value) => value === "token" ? tokenAvailable : value === "api-key" ? apiAvailable : false;
  const mode = modeAvailable(preferredMode) ? preferredMode : modeAvailable(suggestedMode) ? suggestedMode : status.mode === "token" && tokenAvailable ? "token" : "api-key";
  const options = mode === "token" ? tokenOptions : apiOptions;
  const activeId = mode === "token" ? status.suggestedAccountId ?? status.activeAccountId : status.suggestedApiKeyId ?? status.activeApiKeyId;
  const credentialValue = activeId && options.some((option) => option.id === activeId && !option.disabled) ? activeId : options.find((option) => !option.disabled)?.id ?? options[0]?.id ?? "";
  const saveDefault = async (targetMode, credentialId) => {
    if (busy || !credentialId) return;
    setBusy(true);
    setHintError(null);
    try {
      const next = targetMode === "token" ? await authRequest("token", { accountId: credentialId }) : await authRequest("api-key", { keyId: credentialId });
      setPreferredMode(targetMode);
      setStatus(next);
      notifyAuthState();
    } catch (error) {
      setHintError(errorMessage(error, t("dock.pendingSaveFailed")));
    } finally {
      setBusy(false);
    }
  };
  const onModeChange = (event) => {
    const target = event.target.value;
    const targetOptions = target === "token" ? tokenOptions : apiOptions;
    const preferredId = target === "token" ? status.suggestedAccountId ?? status.activeAccountId : status.suggestedApiKeyId ?? status.activeApiKeyId;
    const nextId = preferredId && targetOptions.some((option) => option.id === preferredId && !option.disabled) ? preferredId : targetOptions.find((option) => !option.disabled)?.id ?? "";
    setPreferredMode(target);
    if (nextId) void saveDefault(target, nextId);
  };
  const onCredentialChange = (event) => {
    void saveDefault(mode, event.target.value);
  };
  const hint = busy ? t("dock.pendingSaving") : hintError ?? t("dock.pendingHint");
  return /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)("div", { className: wb_new_session_default.root, "data-workbuddy-new-session-selector": "", children: [
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("span", { className: wb_new_session_default.label, children: t("dock.pendingLabel") }),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsxs)(
      "select",
      {
        className: wb_new_session_default.select,
        "aria-label": t("dock.pendingModeAria"),
        value: mode,
        disabled: busy,
        onChange: onModeChange,
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { value: "token", disabled: !tokenAvailable, children: t("mode.tokenShort") }),
          /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { value: "api-key", disabled: !apiAvailable, children: t("mode.apiKey") })
        ]
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "select",
      {
        className: wb_new_session_default.select,
        "aria-label": t("dock.pendingCredentialAria"),
        value: credentialValue,
        disabled: busy,
        onChange: onCredentialChange,
        children: options.map((option) => /* @__PURE__ */ (0, import_jsx_runtime12.jsx)("option", { value: option.id, disabled: option.disabled, children: option.label }, option.id))
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime12.jsx)(
      "span",
      {
        className: `${wb_new_session_default.hint}${hintError ? ` ${wb_new_session_default.hintError}` : ""}`,
        title: hintError ?? void 0,
        children: hint
      }
    )
  ] });
}

// src/client/index.ts
var inject = ["slots", "locale"];
function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "llm-workbuddy: dictionaries");
  const t = ctx.locale.bind(NS);
  ctx.slots.inject("settings.models.provider-card", () => ctx.slots.register({
    name: "settings.models.provider-card",
    key: "llm-pi-ai",
    locale: NS
  }, WorkBuddyProviderCard));
  ctx.slots.inject("settings.models.provider-card", () => ctx.slots.register({
    name: "settings.models.provider-card",
    key: "llm-workbuddy",
    locale: NS
  }, WorkBuddyProviderCard));
  ctx.slots.inject("plugins.detail.section", () => ctx.slots.register({
    name: "plugins.detail.section",
    id: "llm-workbuddy",
    order: 100,
    label: () => t("auth.heading"),
    locale: NS
  }, WorkBuddyPluginDetails));
  ctx.slots.inject("conversation.composer.dock", () => ctx.slots.register({
    name: "conversation.composer.dock",
    id: "workbuddy-credits",
    order: 100,
    label: () => t("dock.slotLabel"),
    locale: NS
  }, WorkBuddyCreditsDock));
  ctx.slots.inject("conversation.input.dock", () => ctx.slots.register({
    name: "conversation.input.dock",
    id: "workbuddy-new-session-credential",
    order: 50,
    label: () => t("dock.pendingSlotLabel"),
    locale: NS
  }, WorkBuddyNewSessionCredential));
}

    return module.exports;
  },
  meta: () => ({ stylesheets: { "src/client/workbuddy.css": { text: () => "/* src/client/wb-credits.module.css */\n.wb_credits_chart {\n  margin: 8px 0 6px;\n}\n.wb_credits_track {\n  display: flex;\n  gap: 2px;\n  height: 9px;\n  border-radius: 8px;\n  overflow: hidden;\n  background: var(--dsw-alias-border-l4);\n}\n.wb_credits_trackPart {\n  display: block;\n  min-width: 2px;\n  border-radius: 2px;\n}\n.wb_credits_legend {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px 12px;\n  margin-top: 6px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_credits_legendItem {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n}\n.wb_credits_dot {\n  display: inline-block;\n  width: 7px;\n  height: 7px;\n  flex: none;\n  border-radius: 50%;\n  corner-shape: round;\n}\n.wb_credits_details {\n  margin: 4px 0;\n  font-size: 12px;\n  line-height: 1.6;\n}\n.wb_credits_details > summary {\n  cursor: pointer;\n  color: var(--dsw-alias-label-secondary);\n  outline-offset: 4px;\n}\n.wb_credits_details > summary:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  border-radius: 4px;\n}\n.wb_credits_detailLine {\n  padding: 5px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l4);\n  color: var(--dsw-alias-label-secondary);\n  overflow-wrap: anywhere;\n}\n.wb_credits_detailLine:last-child {\n  border-bottom: 0;\n}\n.wb_credits_ringTrigger {\n  display: inline-grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  padding: 2px;\n  border: 0;\n  border-radius: 50%;\n  corner-shape: round;\n  background: transparent;\n  color: inherit;\n  cursor: pointer;\n  flex: none;\n}\n.wb_credits_ringTrigger:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n.wb_credits_ringMini {\n  position: relative;\n  display: block;\n  width: 17px;\n  height: 17px;\n  border-radius: 50%;\n  corner-shape: round;\n  box-shadow: 0 0 7px rgba(129, 140, 248, 0.19);\n}\n.wb_credits_ringMini::after {\n  content: \"\";\n  position: absolute;\n  inset: 4px;\n  border-radius: 50%;\n  corner-shape: round;\n  background: var(--dsw-alias-bg-layer-1, #fff);\n}\n.wb_credits_bubble {\n  position: fixed;\n  z-index: 2147483000;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  padding: 14px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-bg-layer-1, #fff);\n  color: var(--dsw-alias-label-primary);\n  box-shadow: 0 18px 60px rgba(15, 23, 42, 0.22);\n  overflow: auto;\n  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif);\n  font-size: 12px;\n  line-height: 1.6;\n  overflow-wrap: anywhere;\n}\n.wb_credits_bubbleTitle {\n  font-size: 14px;\n  line-height: 20px;\n  font-weight: 600;\n}\n.wb_credits_bubbleOwner {\n  margin-top: 2px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_credits_bubbleVisual {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  flex-wrap: wrap;\n  margin: 12px 0;\n}\n.wb_credits_bigRing {\n  display: grid;\n  place-items: center;\n  width: 104px;\n  height: 104px;\n  flex: none;\n  border-radius: 50%;\n  corner-shape: round;\n}\n.wb_credits_ringCenter {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  width: 82px;\n  height: 82px;\n  border-radius: 50%;\n  corner-shape: round;\n  background: var(--dsw-alias-bg-layer-1, #fff);\n}\n.wb_credits_ringAmount {\n  font-size: 17px;\n  line-height: 1.4;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n}\n.wb_credits_ringCaption {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n}\n.wb_credits_bubbleLegend {\n  display: grid;\n  gap: 6px;\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_credits_legendRow {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n.wb_credits_upcoming {\n  flex: none;\n  padding: 8px 10px;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #f97316) 12%, transparent);\n  color: var(--dsw-alias-state-warn-label, #9a4b15);\n  font-size: 12px;\n  font-weight: 600;\n}\n.wb_credits_batches {\n  min-height: 0;\n  max-height: 230px;\n  margin-top: 8px;\n  overflow: auto;\n  overscroll-behavior: contain;\n}\n.wb_credits_batches:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n  border-radius: var(--dsw-radius-xs, 4px);\n}\n.wb_credits_batchItem {\n  padding: 8px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l4);\n}\n.wb_credits_batchItem:last-child {\n  border-bottom: 0;\n}\n.wb_credits_batchTitle {\n  color: var(--dsw-alias-label-primary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_credits_batchDetail {\n  display: block;\n  margin-top: 2px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n/* src/client/wb-base.module.css */\n.wb_base_root {\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n  max-width: 100%;\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, \"Segoe UI\", \"PingFang SC\", \"Microsoft YaHei\", sans-serif);\n  font-size: 13px;\n  line-height: 1.6;\n  overflow-wrap: anywhere;\n}\n.wb_base_root *,\n.wb_base_root *::before,\n.wb_base_root *::after {\n  box-sizing: border-box;\n}\n.wb_base_heading {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n.wb_base_headingTitle {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 15px;\n  line-height: 22px;\n  font-weight: 600;\n}\n.wb_base_headingTitle::before {\n  content: \"\";\n  display: inline-block;\n  width: 3px;\n  height: 13px;\n  border-radius: 3px;\n  background: var(--dsw-alias-state-business-primary, #4f46e5);\n  flex: none;\n}\n.wb_base_headingDescription {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_base_muted {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_base_note {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n  overflow-wrap: anywhere;\n}\n.wb_base_card {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 100%;\n  min-width: 0;\n  padding: 14px 16px;\n  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l4));\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2));\n}\n.wb_base_inset {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  width: 100%;\n  min-width: 0;\n  padding: 12px;\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-1));\n}\n.wb_base_row {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n}\n.wb_base_field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  flex: 1 1 160px;\n  min-width: 0;\n}\n.wb_base_fieldLabel {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n  font-weight: 600;\n}\n.wb_base_fieldControl {\n  width: 100%;\n  min-width: 0;\n}\n.wb_base_select {\n  box-sizing: border-box;\n  width: 100%;\n  min-width: 0;\n  height: 36px;\n  padding: 0 10px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 13px;\n  line-height: 20px;\n  cursor: pointer;\n  text-overflow: ellipsis;\n}\n.wb_base_select:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.wb_base_select:focus-visible,\n.wb_base_textarea:focus-visible,\n.wb_base_button:focus-visible,\n.wb_base_linkButton:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n.wb_base_selectCompact {\n  height: 28px;\n  padding: 0 8px;\n  border-radius: var(--dsw-radius-sm, 8px);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_base_textarea {\n  box-sizing: border-box;\n  width: 100%;\n  min-height: 72px;\n  padding: 8px 10px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font-family: var(--ds-font-family-code, ui-monospace, \"SF Mono\", Consolas, monospace);\n  font-size: 12px;\n  line-height: 1.6;\n  resize: vertical;\n}\n.wb_base_button {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 4px;\n  height: 36px;\n  padding: 0 14px;\n  border: 0.5px solid transparent;\n  border-radius: var(--dsw-radius-md, 12px);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 13px;\n  line-height: 22px;\n  font-weight: 500;\n  white-space: nowrap;\n  cursor: pointer;\n  transition:\n    background-color 120ms ease,\n    border-color 120ms ease,\n    opacity 120ms ease;\n}\n.wb_base_button:disabled {\n  opacity: 0.4;\n  cursor: not-allowed;\n}\n.wb_base_buttonSmall {\n  height: 28px;\n  padding: 0 10px;\n  border-radius: var(--dsw-radius-sm, 8px);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_base_secondary {\n  border-color: var(--dsw-alias-border-l3);\n  background: transparent;\n}\n@media (hover: hover) {\n  .wb_base_secondary:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.wb_base_quiet {\n  border-color: transparent;\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n}\n@media (hover: hover) {\n  .wb_base_quiet:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover);\n  }\n}\n.wb_base_danger {\n  border-color: transparent;\n  background: transparent;\n  color: var(--dsw-alias-state-error-primary);\n}\n@media (hover: hover) {\n  .wb_base_danger:hover:not(:disabled) {\n    background: var(--dsw-alias-interactive-bg-hover-danger);\n  }\n}\n.wb_base_linkButton {\n  display: inline;\n  padding: 0 2px;\n  border: 0;\n  border-radius: var(--dsw-radius-xs, 4px);\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-size: 12px;\n  line-height: inherit;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.wb_base_linkButton:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.wb_base_status {\n  min-height: 18px;\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_base_statusDanger {\n  color: var(--dsw-alias-state-error-primary);\n}\n.wb_base_statusSuccess {\n  color: var(--dsw-alias-state-success-primary);\n}\n.wb_base_statusWarning {\n  color: var(--dsw-alias-state-warn-label, #9a4b15);\n}\n.wb_base_badge {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  max-width: 100%;\n  padding: 1px 8px;\n  border-radius: 999px;\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n  font-weight: 600;\n  overflow-wrap: anywhere;\n}\n.wb_base_badgeSuccess {\n  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 12%, transparent);\n  color: var(--dsw-alias-state-success-primary);\n}\n.wb_base_badgeWarning {\n  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary, #f97316) 12%, transparent);\n  color: var(--dsw-alias-state-warn-label, #9a4b15);\n}\n.wb_base_metricGrid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n}\n.wb_base_metric {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  padding: 10px 12px;\n  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l4));\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1));\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  text-align: left;\n}\n.wb_base_metricTitle {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_base_metricValue {\n  color: var(--dsw-alias-label-primary);\n  font-size: 20px;\n  line-height: 1.35;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  overflow-wrap: anywhere;\n}\n.wb_base_metricDetail {\n  margin: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n  overflow-wrap: anywhere;\n}\n.wb_base_progressRing {\n  display: grid;\n  place-items: center;\n  width: 48px;\n  height: 48px;\n  flex: none;\n  border-radius: 50%;\n  corner-shape: round;\n  background: conic-gradient(var(--dsw-alias-state-business-primary, #4f46e5) var(--wb-progress, 0%), var(--dsw-alias-border-l4) 0);\n}\n.wb_base_progressRing::before {\n  content: \"\";\n  display: none;\n}\n.wb_base_progressRingInner {\n  display: grid;\n  place-items: center;\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  corner-shape: round;\n  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2));\n  color: var(--dsw-alias-label-primary);\n  font-size: 11px;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n.wb_base_srOnly {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n/* src/client/wb-settings.module.css */\n.wb_settings_root {\n  container: wb_settings_workbuddy / inline-size;\n}\n.wb_settings_authCard {\n  gap: 10px;\n}\n.wb_settings_tabsRow {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  min-width: 0;\n}\n.wb_settings_modeTabs {\n  width: min(240px, 100%);\n}\n.wb_settings_keySourceRow {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 8px;\n  align-items: center;\n  width: 100%;\n  min-width: 0;\n}\n.wb_settings_rowLabel {\n  grid-column: 1 / -1;\n}\n.wb_settings_keyAddRow {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 0.7fr) auto;\n  gap: 8px;\n  align-items: center;\n  width: 100%;\n  min-width: 0;\n}\n.wb_settings_keyAddRow .wb_settings_passwordField,\n.wb_settings_keyAddRow .wb_settings_nameField {\n  width: 100%;\n}\n.wb_settings_tokenAccountRow {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) auto;\n  gap: 8px;\n  align-items: center;\n  width: 100%;\n  min-width: 0;\n}\n.wb_settings_currentAccountName {\n  grid-column: 1 / -1;\n  min-width: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n  overflow-wrap: anywhere;\n}\n.wb_settings_tokenActionRow {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n.wb_settings_accountStats {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n}\n.wb_settings_stat {\n  display: flex;\n  align-items: center;\n  min-width: 0;\n  min-height: 48px;\n  padding: 8px 10px;\n  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l4));\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 1.55;\n  overflow-wrap: anywhere;\n}\n.wb_settings_statExpiry {\n  color: var(--dsw-alias-state-warn-label, #9a4b15);\n}\n.wb_settings_batches {\n  grid-column: 1 / -1;\n  min-width: 0;\n}\n.wb_settings_routingRow {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  padding: 10px 12px;\n  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l4));\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-1));\n}\n.wb_settings_routingHint {\n  padding-left: 24px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_settings_statusBox {\n  display: flex;\n  align-items: center;\n  min-height: 32px;\n  padding: 6px 10px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: var(--dsw-alias-bg-layer-1);\n}\n.wb_settings_accountStats .wb_settings_statEmpty {\n  grid-column: 1 / -1;\n}\n@container wb_settings_workbuddy (max-width: 640px) {\n  .wb_settings_accountStats {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n}\n@container wb_settings_workbuddy (max-width: 460px) {\n  .wb_settings_keyAddRow {\n    grid-template-columns: minmax(0, 1fr) auto;\n  }\n  .wb_settings_keyAddRow .wb_settings_passwordField {\n    grid-column: 1 / -1;\n  }\n  .wb_settings_accountStats {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n\n/* src/client/wb-account-overview.module.css */\n.wb_account_overview_panel {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px 14px;\n  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l4));\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-bg-module-platform, var(--dsw-alias-bg-layer-1));\n}\n.wb_account_overview_summary {\n  cursor: pointer;\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  line-height: 22px;\n  font-weight: 600;\n  outline-offset: 4px;\n}\n.wb_account_overview_summary:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  border-radius: 4px;\n}\n.wb_account_overview_body {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin-top: 4px;\n  min-width: 0;\n}\n.wb_account_overview_dashboard {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 8px;\n  width: 100%;\n}\n.wb_account_overview_tile {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  padding: 10px 12px;\n  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l4));\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2));\n}\n.wb_account_overview_tileText {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  flex: 1;\n}\n.wb_account_overview_tileTitle {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_account_overview_tileValue {\n  color: var(--dsw-alias-label-primary);\n  font-size: 20px;\n  line-height: 1.35;\n  font-weight: 600;\n  font-variant-numeric: tabular-nums;\n  overflow-wrap: anywhere;\n}\n.wb_account_overview_tileNote {\n  margin: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n  overflow-wrap: anywhere;\n}\n.wb_account_overview_actions {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 8px;\n}\n.wb_account_overview_list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n}\n.wb_account_overview_accountCard {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  min-width: 0;\n  padding: 12px 12px 12px 14px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n  overflow: hidden;\n}\n.wb_account_overview_accountCard::before {\n  content: \"\";\n  position: absolute;\n  inset: 0 auto 0 0;\n  width: 3px;\n  background: var(--dsw-alias-state-business-primary, #818cf8);\n}\n.wb_account_overview_accountHeader {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n  min-width: 0;\n}\n.wb_account_overview_accountName {\n  min-width: 0;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 600;\n  overflow-wrap: anywhere;\n}\n.wb_account_overview_balance {\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 600;\n  overflow-wrap: anywhere;\n}\n.wb_account_overview_accountTime {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n  overflow-wrap: anywhere;\n}\n.wb_account_overview_empty {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_account_overview_retryButton {\n  align-self: flex-start;\n}\n\n/* src/client/wb-usage.module.css */\n.wb_usage_panel {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px 14px;\n  border: 0.5px solid var(--dsw-alias-settings-card-stroke, var(--dsw-alias-border-l4));\n  border-radius: var(--dsw-radius-lg, 16px);\n  background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-2));\n}\n.wb_usage_summary {\n  cursor: pointer;\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  line-height: 22px;\n  font-weight: 600;\n  outline-offset: 4px;\n}\n.wb_usage_summary:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  border-radius: 4px;\n}\n.wb_usage_body {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin-top: 4px;\n  min-width: 0;\n}\n.wb_usage_intro {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 1.7;\n  overflow-wrap: anywhere;\n}\n.wb_usage_note {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 1.7;\n  overflow-wrap: anywhere;\n}\n.wb_usage_warning {\n  color: var(--dsw-alias-state-warn-label, #9a4b15);\n}\n.wb_usage_filters {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;\n  gap: 8px;\n  align-items: end;\n  width: 100%;\n}\n.wb_usage_filterField {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_usage_metrics {\n  display: grid;\n  grid-template-columns: repeat(4, minmax(0, 1fr));\n  gap: 8px;\n  width: 100%;\n}\n.wb_usage_periodTile {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n  min-height: 94px;\n  padding: 10px 12px;\n  border: 1.5px solid transparent;\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n.wb_usage_periodTile[aria-pressed=true] {\n  border-color: var(--dsw-alias-state-business-primary, #818cf8);\n  box-shadow: 0 0 0 2px color-mix(in srgb, var(--dsw-alias-state-business-primary, #818cf8) 25%, transparent);\n}\n.wb_usage_periodTile:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 3px;\n}\n.wb_usage_toolbar {\n  display: grid;\n  grid-template-columns: auto repeat(3, minmax(0, 1fr));\n  gap: 6px;\n  align-items: center;\n  width: 100%;\n}\n.wb_usage_toolbarTitle {\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 600;\n}\n.wb_usage_rangeNote {\n  grid-column: 1 / -1;\n}\n.wb_usage_granularityButton {\n  min-width: 0;\n}\n.wb_usage_granularityButton[aria-pressed=true] {\n  border-color: var(--dsw-alias-state-business-primary, #818cf8);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wb_usage_chart {\n  display: flex;\n  align-items: flex-end;\n  gap: 5px;\n  min-height: 160px;\n  padding: 14px 8px 8px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n  overflow-x: auto;\n  box-sizing: border-box;\n}\n.wb_usage_chartEmpty {\n  align-items: center;\n  justify-content: center;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n}\n.wb_usage_column {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: flex-end;\n  flex: 1 0 18px;\n  min-width: 18px;\n  height: 136px;\n}\n.wb_usage_column:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  border-radius: 4px;\n}\n.wb_usage_bar {\n  width: 100%;\n  max-width: 38px;\n  border-radius: 5px 5px 1px 1px;\n  background:\n    linear-gradient(\n      180deg,\n      var(--dsw-alias-state-business-tertiary, #a5b4fc),\n      var(--dsw-alias-state-business-primary, #6366f1));\n}\n.wb_usage_axis {\n  height: 32px;\n  margin-top: 5px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  writing-mode: vertical-rl;\n}\n.wb_usage_providers {\n  padding: 12px;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n}\n.wb_usage_providersTitle {\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 600;\n}\n.wb_usage_providerRow {\n  display: grid;\n  grid-template-columns: minmax(70px, 1fr) minmax(30px, 2fr) minmax(50px, auto);\n  gap: 10px;\n  align-items: center;\n  margin-top: 8px;\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_usage_providerName {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  color: var(--dsw-alias-label-primary);\n}\n.wb_usage_providerValue {\n  font-variant-numeric: tabular-nums;\n  text-align: right;\n}\n.wb_usage_track {\n  display: flex;\n  height: 8px;\n  border-radius: 8px;\n  overflow: hidden;\n  background: var(--dsw-alias-border-l4);\n}\n.wb_usage_providerFill {\n  height: 100%;\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      var(--dsw-alias-state-business-primary, #818cf8),\n      #a78bfa);\n}\n.wb_usage_speedFill {\n  height: 100%;\n  border-radius: 8px;\n  background:\n    linear-gradient(\n      90deg,\n      #14b8a6,\n      #67e8f9);\n}\n.wb_usage_models {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n.wb_usage_modelsTitle {\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n  font-weight: 600;\n}\n.wb_usage_tableScroll {\n  max-height: 380px;\n  margin-top: 6px;\n  overflow: auto;\n  border: 0.5px solid var(--dsw-alias-border-l4);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-bg-layer-1);\n}\n.wb_usage_table {\n  width: 100%;\n  min-width: 440px;\n  border-collapse: collapse;\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_usage_table th {\n  position: sticky;\n  top: 0;\n  z-index: 1;\n  padding: 10px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l4);\n  background: var(--dsw-alias-bg-layer-2);\n  color: var(--dsw-alias-label-primary);\n  font-weight: 600;\n  text-align: left;\n}\n.wb_usage_table td {\n  padding: 10px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l4);\n  color: var(--dsw-alias-label-primary);\n  overflow-wrap: anywhere;\n  vertical-align: top;\n}\n.wb_usage_table tr:last-child td {\n  border-bottom: 0;\n}\n.wb_usage_table td:nth-child(3) {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;\n}\n.wb_usage_table td:last-child {\n  min-width: 125px;\n}\n.wb_usage_speedLabel {\n  display: block;\n  font-variant-numeric: tabular-nums;\n}\n.wb_usage_speedTrack {\n  margin-top: 5px;\n}\n.wb_usage_tooltip {\n  width: 300px;\n  max-width: calc(100vw - 24px);\n}\n.wb_usage_tooltipRows {\n  display: grid;\n  gap: 6px;\n  margin-top: 10px;\n}\n.wb_usage_tooltipRow {\n  display: flex;\n  justify-content: space-between;\n  gap: 20px;\n}\n.wb_usage_tooltipRow > span {\n  color: var(--dsw-alias-label-secondary);\n}\n.wb_usage_tooltipRow > strong {\n  flex: none;\n  font-variant-numeric: tabular-nums;\n  text-align: right;\n}\n.wb_usage_tooltipRow:first-child {\n  padding-bottom: 8px;\n  margin-bottom: 2px;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l4);\n  color: var(--dsw-alias-state-business-primary, #6366f1);\n}\n.wb_usage_tooltipRow:first-child > span {\n  color: inherit;\n}\n@container wb_usage_workbuddy (max-width: 640px) {\n  .wb_usage_filters {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .wb_usage_refreshButton {\n    grid-column: 1 / -1;\n  }\n  .wb_usage_metrics {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n  }\n  .wb_usage_toolbar {\n    grid-template-columns: repeat(3, minmax(0, 1fr));\n  }\n  .wb_usage_toolbarTitle {\n    grid-column: 1 / -1;\n  }\n}\n\n/* src/client/wb-models.module.css */\n.wb_models_actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n.wb_models_actions > button {\n  flex: 1 1 120px;\n  min-width: 0;\n}\n.wb_models_list {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  width: 100%;\n  min-width: 0;\n}\n.wb_models_candidates {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 10px;\n  border: 1px dashed var(--dsw-alias-state-business-primary, #818cf8);\n  border-radius: var(--dsw-radius-md, 12px);\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n.wb_models_candidateList {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  max-height: 220px;\n  overflow: auto;\n}\n.wb_models_candidate {\n  padding: 2px 0;\n  overflow-wrap: anywhere;\n}\n.wb_models_modelCard {\n  border-left: 3px solid var(--dsw-alias-state-business-primary, #818cf8);\n}\n.wb_models_modelHeader {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n  font-weight: 600;\n}\n.wb_models_modelFields {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 8px;\n  align-items: end;\n  width: 100%;\n  min-width: 0;\n}\n.wb_models_modelField {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_models_modelField > span {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n.wb_models_modelField > label,\n.wb_models_modelField > span:first-child {\n  font-weight: 600;\n}\n.wb_models_imagesField {\n  grid-column: 1 / -1;\n  display: flex;\n  align-items: center;\n  min-height: 36px;\n}\n.wb_models_input {\n  width: 100%;\n  min-width: 0;\n}\n.wb_models_reasoning {\n  font-size: 12px;\n  line-height: 18px;\n  color: var(--dsw-alias-label-secondary);\n}\n.wb_models_reasoning > summary {\n  cursor: pointer;\n  outline-offset: 4px;\n}\n.wb_models_reasoning > summary:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  border-radius: 4px;\n}\n.wb_models_reasoningTextarea {\n  width: 100%;\n  margin-top: 6px;\n}\n.wb_models_saveRow {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  flex-wrap: wrap;\n  padding-top: 10px;\n  border-top: 0.5px solid var(--dsw-alias-border-l4);\n}\n.wb_models_saveRow > button {\n  min-width: 112px;\n}\n.wb_models_emptyHint {\n  margin: 0;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n@container wb_models_workbuddy (max-width: 520px) {\n  .wb_models_modelFields {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\n@container wb_models_workbuddy (min-width: 680px) {\n  .wb_models_modelFields {\n    grid-template-columns: repeat(4, minmax(0, 1fr));\n  }\n}\n\n/* src/client/wb-composer-dock.module.css */\n.wb_composer_dock_root {\n  box-sizing: border-box;\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 2px 8px;\n  min-width: 0;\n  max-width: 100%;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 18px;\n  font-variant-numeric: tabular-nums;\n}\n.wb_composer_dock_sessionControls {\n  display: inline-flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 4px;\n  min-width: 0;\n  max-width: 100%;\n}\n.wb_composer_dock_sessionState {\n  padding: 1px 7px;\n  border-radius: var(--dsw-radius-xs, 4px);\n  background: var(--dsw-alias-interactive-bg-hover);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 11px;\n  line-height: 16px;\n}\n.wb_composer_dock_compactSelect {\n  box-sizing: border-box;\n  height: 24px;\n  min-width: 0;\n  padding: 0 4px;\n  border: 0;\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n}\n.wb_composer_dock_compactSelect:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n.wb_composer_dock_modeSelect {\n  max-width: 110px;\n}\n.wb_composer_dock_credentialSelect {\n  max-width: 190px;\n}\n.wb_composer_dock_inlineButton {\n  padding: 0 2px;\n  border: 0;\n  border-radius: var(--dsw-radius-xs, 4px);\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-size: 12px;\n  line-height: inherit;\n  text-decoration: underline;\n  cursor: pointer;\n}\n.wb_composer_dock_inlineButton:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n.wb_composer_dock_statGroup {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-width: 0;\n}\n.wb_composer_dock_separator {\n  opacity: 0.55;\n  padding: 0 2px;\n}\n.wb_composer_dock_modlensHint {\n  flex: 1 1 100%;\n  min-width: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n  text-align: right;\n}\n\n/* src/client/wb-new-session.module.css */\n.wb_new_session_root {\n  box-sizing: border-box;\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 6px;\n  width: 100%;\n  max-width: var(--dsh-composer-card-max-width, 720px);\n  margin: 0 auto 8px;\n  padding: 0 8px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  line-height: 20px;\n  min-width: 0;\n}\n.wb_new_session_label {\n  color: inherit;\n}\n.wb_new_session_select {\n  box-sizing: border-box;\n  min-width: 0;\n  max-width: min(240px, 100%);\n  height: 28px;\n  padding: 0 8px;\n  border: 0.5px solid var(--dsw-alias-border-l3);\n  border-radius: var(--dsw-radius-sm, 8px);\n  background: var(--dsw-alias-bg-layer-1);\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n}\n.wb_new_session_select:disabled {\n  opacity: 0.5;\n  cursor: default;\n}\n.wb_new_session_select:focus-visible {\n  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 1px;\n}\n.wb_new_session_hint {\n  color: var(--dsw-alias-label-tertiary);\n}\n.wb_new_session_hintError {\n  color: var(--dsw-alias-state-error-primary);\n}\n" } } }),
});
