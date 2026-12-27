使用说明

1. 将 resume-civil.html、resume-test.html、style.css、script.js 放在项目根目录。
2. 将 data/profile.yaml 放在 data 文件夹中。
3. 将原项目的 assets 文件夹整体复制到项目根目录（其中应包含 portrait.jpg、project-demo.mp4、video-cover.svg 和简历 PDF）。
4. 上传到 GitHub Pages 后，通过网页地址访问。不要双击 HTML 用 file:// 打开，因为浏览器会阻止 fetch 读取 YAML。
5. 个人资料和页面文案集中修改 data/profile.yaml；两个 HTML 不需要逐条改文字。
6. YAML 由浏览器读取，不会以原文显示在简历页面上；但网页访客仍可通过开发者工具查看已加载的数据。
