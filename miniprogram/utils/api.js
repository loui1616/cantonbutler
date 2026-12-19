const { t, localizeError } = require("./i18n");

function request(path, method, data) {
  const app = getApp();
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${app.globalData.apiBase}${path}`,
      method: method || "GET",
      data: data || {},
      success(res) {
        if (res.statusCode >= 400) {
          reject(new Error(localizeError((res.data && res.data.error) || t("requestFailed"))));
          return;
        }
        resolve(res.data);
      },
      fail() {
        reject(new Error(t("apiDown")));
      },
    });
  });
}

function readCart() {
  return wx.getStorageSync("cart") || [];
}

function writeCart(cart) {
  wx.setStorageSync("cart", cart);
}

module.exports = { request, readCart, writeCart };
