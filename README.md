# Ask X

在 X 上划词，一键问右下角的 Grok 小窗与 `x.com/i/grok` 全页。**一切皆插件**：结构参照 void++（`definePlugin` / `definePluginSettings` / `OptionType`、必需插件、收藏和置顶、插件页 + 插件设置弹窗），每个功能都是一个可单独开关、单独设置的插件。

## 安装

可直接安装仓库根目录已构建的 [`Ask X.user.js`](./Ask%20X.user.js)（支持脚本管理器自动更新），或本地自行构建：

```sh
npm run build        # 或在 Chat-blocker 根目录 npm run build:askx
```

将构建产物 `dist/Ask X.user.js` 导入暴力猴 / Tampermonkey。

## 插件（共 33 个）

| 插件 | 默认 | 作用 |
| --- | --- | --- |
| AskGrok | 必需 | 划词后弹出工具条，点引号把选中文字和推文链接写进 Grok 小窗；支持双击复用上次提示词并发送、右键选最近提示词；其他插件挂在它上面 |
| Settings | 必需 | 设置界面：插件列表、开关和各插件设置；可从脚本管理器菜单“Ask X 设置”或 Grok 历史记录按钮左侧的设置图标打开 |
| NewChat | 开 | 每次提问前先点 Grok 小窗的 New Chat，在新对话里问；输入框里没发的草稿会带到新对话 |
| Incognito | 开 | 划词工具条上的幽灵按钮走 Private Chat（无痕）；普通提问时先关掉残留无痕；输入框内的“Private”标记默认只显示图标 |
| QuoteFormat | 开 | 自定义写进 Grok 的引用格式（`{text}` `{quote}` `{url}` `{author}`）；关闭时用默认格式 |
| QuickPrompts | 开 | 在划词工具条上加“解释”“翻译”等一键提问按钮，支持自定义图标 URL、名称、提问模板、无痕与自动发送 |
| PostGrok | 开 | 接管帖子右上角 X 自带的 Grok 按钮：改用自定义提示词（默认“解释一下”）提问并支持自定义悬停提示、自动发送与无痕 |
| FollowUp | 开 | 在 Grok 小窗或全页里划选回复中的文字，点“追问”将引文追加到当前对话输入框 |
| MenuCommands | 开 | 在脚本管理器菜单里添加“问 Grok / 无痕问 Grok（当前划词）”入口 |
| ModelChips | 开 | 在 Grok 输入框里放 Auto / Fast / Expert 图标按钮，一键切换模型；可选隐藏原模型菜单按钮 |
| InputHistory | 开 | 在 Grok 输入框里用 ↑ ↓ 翻阅历史提问，Esc 恢复草稿，点击计数可搜索与挑选历史 |
| MessageNavigator | 开 | 在 Grok 对话右侧显示消息刻度导航与目录，支持快捷键（↑ ↓ / Home / End）跳转 |
| UserQuotes | 开 | 给自己发给 Grok 的消息里以 `>` 开头的引用行加上左侧竖线，可选斜体与引号 |
| Markdown | 开 | 渲染你发给 Grok 的消息中的 Markdown（标题、粗体、斜体、删除线、代码、列表、链接、分隔线），并补全 Grok 回复里漏渲染的 `**粗体**` |
| BetterLinks | 开 | 将 Grok 回复中纯文本域名（如 `pearltrees.com`）转为可点击的新标签页链接，已访问链接变色 |
| PostTypography | 开 | Grok 消息文字改用与 X 帖子一致的字号与行距（15px / 20px），收紧列表项距与缩进 |
| DrawerHeight | 开 | 调整 Grok 小窗高度，默认拉满整个右侧边栏，也可自定义高度或保持 X 默认 |
| ComposerOpacity | 开 | 调整 Grok 输入框背景的不透明度与背景模糊度 |
| CustomGreeting | 开 | 替换 Grok 空对话的问候语（含文本标题与 SuperGrok Hero SVG），支持按新对话、定时或点击轮换 |
| GrokScrollbars | 开 | 去掉 Grok 小窗与全页滚动条灰色导轨，默认仅在滚动时显示细圆角滑块，或完全隐藏 |
| GrokState | 开 | 小窗收起时在 Grok 按钮上显示状态（回复中蓝、完成绿、待发送黄、出错红），可选标签页图标状态点 |
| StatusBadge | 开 | 小窗收起时在按钮右上角用圆点显示状态（当 GrokState 的按钮变色开启时自动让位） |
| ResponseNotification | 开 | Grok 回复结束时提醒（提示音、系统通知、小窗收起时页面提示） |
| CompleteToast | 开 | 让“回复完成”提示持续显示直到关闭或打开小窗，可选显示回复开头预览 |
| Toasts | 开 | 在页面底部提示写入结果、无痕状态与错误（小窗开着时默认不提示普通成功） |
| AutoRetry | 开 | Grok 回复出现“Something went wrong”时自动点一次 Retry（一分钟内最多一次） |
| NoSuggestions | 开 | 隐藏 Grok 输入框下方的功能提示按钮（Create Videos / Create Images / Edit Image / Latest News 等） |
| HideFollowUps | 开 | 隐藏 Grok 回复下方的“猜你想问”建议问题（默认保留最新一条回复下的） |
| NoSideScroll | 开 | 让过长的建议问题自动换行，避免 Grok 对话区出现横向滚动条（代码块仍可横向滚动） |
| NoVoiceMode | 开 | 隐藏 Grok 输入框为空时的语音模式按钮 |
| NoGrokComLink | 开 | 隐藏 Grok 模型菜单底部的“Go to grok.com”及其分隔线 |
| NoLinkAccounts | 开 | 隐藏 Grok 全页（`x.com/i/grok`）右上角的“Link accounts”提示按钮与图标 |
| NoLinkPrompt | 开 | 自动跳过 X 的“One Grok, everywhere”关联/合并账号弹窗（`Not now` / `Keep accounts separate` 及 `/i/jf/grok/error` 死胡同），直接回到目标 Grok 页 |

设置界面支持左侧导航（插件 / 关于）、分类标签（收藏、全部、输入框、对话、隐私、通知、导航、精简、开发）、搜索与启用状态筛选；旧版（v1.0）设置会自动迁移。

## 开发

```sh
npm test       # 87 个 jsdom 单元测试
npm run verify # 构建 + 元数据校验 + 测试
```

| 目录 / 文件 | 职责 |
| --- | --- |
| `src/api/` | 插件框架（`plugins.js`）、插件间事件（`events.js`）、v1 设置迁移（`migrate.js`） |
| `src/plugins/` | 33 个独立插件，`index.js` 决定注册顺序 |
| `src/ui/` | 设置窗口、插件设置弹窗、快捷提问编辑器、右键提示词菜单与表单控件 |
| `src/drawer.js` / `src/grok.js` | Grok 小窗操作、双页面（小窗 + `/i/grok`）结构识别与消息定位 |
| `src/toolbar.js` | 划词工具条（按钮由已启用插件动态提供） |
| `src/text.js` / `src/source.js` / `src/x-strings.js` | 引文规范化与模板、推文来源提取、X 多语言按钮文案 |
| `Ask X.user.js` | 仓库根目录发布产物（与 `src/` 同步提交，供 `@updateURL` 自动更新） |
