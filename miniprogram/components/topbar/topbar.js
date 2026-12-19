const { getLang, setLang } = require("../../utils/i18n");

Component({
  data: { lang: "en" },
  lifetimes: {
    attached() {
      this.setData({ lang: getLang() });
    },
  },
  pageLifetimes: {
    show() {
      this.setData({ lang: getLang() });
    },
  },
  methods: {
    choose(event) {
      const lang = event.currentTarget.dataset.lang;
      setLang(lang);
      this.setData({ lang });
      this.triggerEvent("change", { lang });
    },
  },
});
