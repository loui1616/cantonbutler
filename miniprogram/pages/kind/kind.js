const { request } = require("../../utils/api");
const { copy } = require("../../utils/i18n");

Page({
  data: { category: null, products: [], error: "", lang: "en", t: {} },
  onLoad(query) {
    this.query = query;
  },
  onShow() {
    this.applyLang();
    if (!this.query) return;
    Promise.all([request(`/categories/${this.query.id}`), request(`/products?category=${this.query.id}`)])
      .then(([category, products]) =>
        this.setData({
          category: {
            ...category,
            nameEn: category.name.en,
            nameZh: category.name.zh,
            ledeEn: category.lede.en,
            ledeZh: category.lede.zh,
          },
          products: products.map((item, index) => ({
            ...item,
            index: String(index + 1).padStart(2, "0"),
            nameEn: item.name.en,
            nameZh: item.name.zh,
            originEn: item.origin.en,
            originZh: item.origin.zh,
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
  },
  open(event) {
    wx.navigateTo({ url: `/pages/detail/detail?id=${event.currentTarget.dataset.id}` });
  },
});
