const { request } = require("../../utils/api");
const { copy } = require("../../utils/i18n");

Page({
  data: { categories: [], error: "", lang: "en", t: {} },
  onShow() {
    this.applyLang();
    if (typeof this.getTabBar === "function" && this.getTabBar()) {
      this.getTabBar().setData({ selected: 1 });
      this.getTabBar().refresh();
    }
    request("/categories")
      .then((categories) =>
        this.setData({
          categories: categories.map((item, index) => ({
            ...item,
            index: String(index + 1).padStart(2, "0"),
            nameEn: item.name.en,
            nameZh: item.name.zh,
            ledeEn: item.lede.en,
            ledeZh: item.lede.zh,
          })),
          error: "",
        }),
      )
      .catch((error) => this.setData({ error: error.message }));
  },
  applyLang() {
    this.setData(copy());
  },
  onLang() {
    this.applyLang();
    if (typeof this.getTabBar === "function" && this.getTabBar()) this.getTabBar().refresh();
  },
  open(event) {
    wx.navigateTo({ url: `/pages/kind/kind?id=${event.currentTarget.dataset.id}` });
  },
});
