const { request } = require("../../utils/api");
const { copy, t } = require("../../utils/i18n");

Page({
  data: { orders: [], error: "", lang: "en", t: {} },
  onShow() {
    this.applyLang();
    if (typeof this.getTabBar === "function" && this.getTabBar()) {
      this.getTabBar().setData({ selected: 3 });
      this.getTabBar().refresh();
    }
    request("/orders")
      .then((orders) =>
        this.setData({
          orders: orders.map((item) => ({
            ...item,
            statusText: item.status === "待支付" ? t("pending") : item.status,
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
    this.onShow();
  },
});
