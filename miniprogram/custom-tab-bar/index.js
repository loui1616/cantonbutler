const { getLang, t } = require("../utils/i18n");

Component({
  data: {
    selected: 0,
    list: [],
  },
  lifetimes: {
    attached() {
      this.refresh();
    },
  },
  methods: {
    refresh() {
      this.setData({
        list: [
          { pagePath: "/pages/shop/shop", text: t("shop") },
          { pagePath: "/pages/kinds/kinds", text: t("collections") },
          { pagePath: "/pages/cart/cart", text: t("cart") },
          { pagePath: "/pages/orders/orders", text: t("orders") },
        ],
        lang: getLang(),
      });
    },
    switchTab(event) {
      const { path, index } = event.currentTarget.dataset;
      wx.switchTab({ url: path });
      this.setData({ selected: index });
    },
  },
});
