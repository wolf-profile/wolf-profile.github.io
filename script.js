
(() => {
  const languageButton = document.getElementById('language');

  let profile = null;
  let currentLanguage = 'zh';

  function getValue(path) {
    return path.split('.').reduce(
      (value, key) => value == null ? undefined : value[key],
      profile
    );
  }

  function render(language) {
    if (!profile) {
      console.error('简历数据尚未加载，无法切换语言。');
      return;
    }

    // 更新中英文文案
    document.querySelectorAll('[data-copy-key]').forEach(element => {
      const key = element.dataset.copyKey;
      const item = getValue(key);

      if (item === undefined || item === null) {
        console.warn('YAML 文案不存在：', key);
        return;
      }

      element.textContent = typeof item === 'string'
        ? item
        : (item[language] ?? item.zh ?? '');
    });

    // 更新图片、链接、下载文件和视频封面
    const attributeMap = {
      href: 'data-profile-href',
      download: 'data-profile-download',
      src: 'data-profile-src',
      poster: 'data-profile-poster'
    };

    Object.entries(attributeMap).forEach(([attribute, selector]) => {
      document.querySelectorAll(`[${selector}]`).forEach(element => {
        const path = element.getAttribute(selector);
        const value = getValue(path);

        if (value) {
          element.setAttribute(attribute, value);
        }
      });
    });

    // 更新网页标题
    const title = getValue('common.copy_023');
    if (title) {
      document.title = typeof title === 'string'
        ? title
        : (title[language] ?? title.zh ?? '');
    }

    document.documentElement.lang =
      language === 'zh' ? 'zh-CN' : 'en';

    currentLanguage = language;

    if (languageButton) {
      languageButton.textContent =
        language === 'zh' ? 'EN / 中' : '中 / EN';
    }
  }

  // 提前绑定点击事件
  languageButton?.addEventListener('click', () => {
    if (!profile) {
      console.error('resume.yaml 尚未加载成功。');
      return;
    }

    render(currentLanguage === 'zh' ? 'en' : 'zh');
  });

  async function init() {
    try {
      if (typeof jsyaml === 'undefined') {
        throw new Error('js-yaml 没有成功加载。');
      }

      const response = await fetch('./resume.yaml');

      if (!response.ok) {
        throw new Error(
          `resume.yaml 读取失败，HTTP 状态码：${response.status}`
        );
      }

      const yamlText = await response.text();
      profile = jsyaml.load(yamlText);

      if (!profile || typeof profile !== 'object') {
        throw new Error('resume.yaml 内容为空或格式不正确。');
      }

      render('zh');
      console.log('简历数据加载成功。');

    } catch (error) {
      console.error('页面初始化失败：', error);
    }
  }

  init();
})();
