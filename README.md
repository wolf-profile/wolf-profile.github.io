# 高丹丹个人简历网站

## 文件说明
- `index.html`：网站内容
- `style.css`：页面样式
- `script.js`：中英文切换
- `assets/project-demo.mp4`：项目演示视频（需要你自己放入）
- `assets/video-cover.svg`：视频封面占位图

## 发布到 GitHub Pages
1. 解压文件。
2. 将解压后的所有文件和 `assets` 文件夹上传到仓库 `wolf-profile.github.io` 的根目录。
3. 确认 `index.html`、`style.css`、`script.js` 位于仓库根目录。
4. Settings → Pages → Build and deployment：选择 `Deploy from a branch`、`main`、`/(root)`，保存。
5. 等待发布后访问 `https://wolf-profile.github.io/`。

## 添加本地视频
把本地录制的视频转成 MP4（H.264 视频编码 + AAC 音频编码），命名为 `project-demo.mp4`，放到 `assets` 文件夹中。
注意：GitHub 单个普通文件上传有大小限制；建议视频尽量压缩到 25MB 以下。若视频较大，建议放到公开视频平台后再嵌入，或使用 Git LFS/外部视频托管（GitHub Pages 不适合作为大视频存储）。

## 添加简历照片
将照片命名为 `portrait.jpg` 放入 `assets`，再按 README 的说明修改首页照片占位区域；当前版本先保留照片占位框。

## 发布前检查
- 你提供的手机号和邮箱会在网页公开显示。确认愿意公开后再部署。
- 检查演示视频是否含个人手机号、客户信息、内部系统地址、账号、工作数据等敏感内容。
- 当前项目标题和项目介绍是待补充占位内容，不代表已完成项目。
- 备考经历以“学习经历”呈现，不写成正式工作岗位。
