const { request } = require("../../utils/api");
const { copy } = require("../../utils/i18n");

function decorate(item, index) {
  return {
    ...item,
    index: String(index + 1).padStart(2, "0"),
    nameEn: item.name.en,
    nameZh: item.name.zh,
    originEn: item.origin.en,
    originZh: item.origin.zh,
  };
}

Page({
  data: { categories: [], products: [], featured: null, error: "", lang: "en", t: {} },
  onShow() {
    this.applyLang();
    if (typeof this.getTabBar === "function" && this.getTabBar()) {
      this.getTabBar().setData({ selected: 0 });
      this.getTabBar().refresh();
    }
    Promise.all([request("/categories"), request("/products")])
      .then(([categories, products]) => {
        const decorated = products.map(decorate);
        this.setData({
          categories: categories.map((item) => ({ ...item, nameEn: item.name.en, nameZh: item.name.zh })),
          products: decorated,
          featured: decorated.find((item) => item.featured) || decorated[0] || null,
          error: "",
        });
      })
      .catch((error) => this.setData({ error: error.message }));
  },
  applyLang() {
    this.setData(copy());
  },
  onLang() {
    this.applyLang();
    if (typeof this.getTabBar === "function" && this.getTabBar()) this.getTabBar().refresh();
    this.onShow();
  },
  openKind(event) {
    wx.navigateTo({ url: `/pages/kind/kind?id=${event.currentTarget.dataset.id}` });
  },
  open(event) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${event.currentTarget.dataset.id}` });
  },
});
