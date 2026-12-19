const { request, readCart, writeCart } = require("../../utils/api");
const { copy, t } = require("../../utils/i18n");

Page({
  data: { name: "", phone: "", address: "", error: "", notice: "", lang: "en", t: {} },
  onShow() {
    this.applyLang();
  },
  applyLang() {
    this.setData(copy());
  },
  onLang() {
    this.applyLang();
  },
  onName(event) { this.setData({ name: event.detail.value }); },
  onPhone(event) { this.setData({ phone: event.detail.value }); },
  onAddress(event) { this.setData({ address: event.detail.value }); },
  submit() {
    const items = readCart();
    request("/orders", "POST", {
      name: this.data.name,
      phone: this.data.phone,
      address: this.data.address,
      items,
    })
      .then((order) =>
        request("/pay", "POST", { orderId: order.id })
          .then(() => ({ order, paid: true }))
          .catch((error) => ({ order, paid: false, error: error.message })),
      )
      .then((result) => {
        writeCart([]);
        const notice = result.paid
          ? `${result.order.id} ${t("paid")}.`
          : `${result.order.id} ${t("recorded")}. ${result.error}`;
        this.setData({ notice, error: "" });
      })
      .catch((error) => this.setData({ error: error.message }));
  },
});
