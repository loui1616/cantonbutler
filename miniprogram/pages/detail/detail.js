const { request, readCart, writeCart } = require("../../utils/api");
const { copy, pick, t } = require("../../utils/i18n");

Page({
  data: { product: null, error: "", lang: "en", t: {} },
  onLoad(query) {
    this.query = query;
  },
  onShow() {
    this.applyLang();
    if (!this.query) return;
    request(`/products/${this.query.id}`)
      .then((product) =>
        this.setData({
          product: {
            ...product,
            nameEn: product.name.en,
            nameZh: product.name.zh,
            summaryText: pick(product.summary),
            originText: pick(product.origin),
            materialText: pick(product.material),
            sizeText: pick(product.size),
            weightText: pick(product.weight),
            careText: pick(product.care),
            shippingText: pick(product.shipping),
            returnsText: pick(product.returns),
          },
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
    this.onShow();
  },
  add() {
    const product = this.data.product;
    if (!product) return;
    const cart = readCart();
    const found = cart.find((item) => item.id === product.id);
    if (found) found.qty += 1;
    else {
      cart.push({
        id: product.id,
        nameEn: product.nameEn,
        nameZh: product.nameZh,
        price: product.price,
        qty: 1,
      });
    }
    writeCart(cart);
    wx.showToast({ title: t("added"), icon: "none" });
  },
});
