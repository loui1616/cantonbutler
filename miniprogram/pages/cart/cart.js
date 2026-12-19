const { readCart, writeCart } = require("../../utils/api");
const { copy } = require("../../utils/i18n");

Page({
  data: { cart: [], total: 0, lang: "en", t: {} },
  onShow() {
    this.applyLang();
    if (typeof this.getTabBar === "function" && this.getTabBar()) {
      this.getTabBar().setData({ selected: 2 });
      this.getTabBar().refresh();
    }
    this.refresh();
  },
  applyLang() {
    this.setData(copy());
  },
  onLang() {
    this.applyLang();
    if (typeof this.getTabBar === "function" && this.getTabBar()) this.getTabBar().refresh();
  },
  refresh() {
    const cart = readCart().map((item) => ({
      ...item,
      nameEn: item.nameEn || item.name || "",
      nameZh: item.nameZh || "",
    }));
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    this.setData({ cart, total });
  },
  remove(event) {
    const id = event.currentTarget.dataset.id;
    writeCart(readCart().filter((item) => item.id !== id));
    this.refresh();
  },
  checkout() {
    if (!this.data.cart.length) return;
    wx.navigateTo({ url: "/pages/checkout/checkout" });
  },
});
