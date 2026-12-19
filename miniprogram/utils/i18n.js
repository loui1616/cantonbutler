const strings = {
  en: {
    shop: "Shop",
    collections: "Collections",
    cart: "Cart",
    orders: "Orders",
    goodsOnly: "Objects to take home.",
    goodsLede: "This shop sells goods only. A butler day is booked separately.",
    heroLede: "Silk, craft, tea, and porcelain.",
    photoCredit: "Chen Clan Ancestral Hall · Shujianyang, CC BY-SA 4.0",
    featured: "Featured",
    theList: "The list",
    draft: "Draft price",
    photoSoon: "Photograph to come",
    emptyCart: "The cart is empty.",
    emptyOrders: "No orders yet.",
    remove: "Remove",
    total: "Total",
    checkout: "Checkout",
    confirm: "Confirm order",
    confirmLede: "Leave the delivery details. WeChat Pay stays closed until the merchant account is ready.",
    recipient: "Recipient",
    phone: "Phone",
    address: "Address",
    submit: "Place order",
    add: "Add to cart",
    added: "Added",
    origin: "Origin",
    material: "Material",
    size: "Size",
    weight: "Weight",
    care: "Care",
    shipping: "Shipping",
    returns: "Returns",
    butler: "A butler day is booked separately.",
    collectionsLede: "Choose by craft. The origin sits on each piece.",
    emptyKind: "Nothing in this collection yet.",
    apiDown: "The shop service is not open.",
    requestFailed: "Request failed",
    needAddress: "Please fill in recipient, phone, and address.",
    paid: "paid",
    recorded: "saved",
    pending: "Awaiting payment",
  },
  zh: {
    shop: "商店",
    collections: "分类",
    cart: "购物车",
    orders: "订单",
    goodsOnly: "可以带走的物件。",
    goodsLede: "这里只卖货。管家的日子另外约。",
    heroLede: "丝织、手作、茶和瓷。",
    photoCredit: "广州陈家祠 · Shujianyang, CC BY-SA 4.0",
    featured: "主推",
    theList: "在售",
    draft: "草稿价",
    photoSoon: "待实拍",
    emptyCart: "购物车是空的。",
    emptyOrders: "还没有订单。",
    remove: "移除",
    total: "合计",
    checkout: "去结算",
    confirm: "确认订单",
    confirmLede: "先记下收货信息。微信支付要等商户号开通后才能收款。",
    recipient: "收货人",
    phone: "电话",
    address: "地址",
    submit: "提交订单",
    add: "加入购物车",
    added: "已加入",
    origin: "产地",
    material: "材料",
    size: "尺寸",
    weight: "重量",
    care: "保存",
    shipping: "寄送",
    returns: "退换",
    butler: "管家的日子另外约。",
    collectionsLede: "按手艺选。产地写在每件货上。",
    emptyKind: "这一类还没有上架。",
    apiDown: "商店服务没有打开。",
    requestFailed: "请求失败",
    needAddress: "请填写收货人、电话和地址。",
    paid: "已支付",
    recorded: "已记下",
    pending: "待支付",
  },
};

function getLang() {
  return wx.getStorageSync("lang") || "en";
}

function setLang(lang) {
  wx.setStorageSync("lang", lang === "zh" ? "zh" : "en");
}

function t(key) {
  const lang = getLang();
  return (strings[lang] && strings[lang][key]) || strings.en[key] || key;
}

function pick(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  const lang = getLang();
  return value[lang] || value.en || value.zh || "";
}

function copy() {
  const lang = getLang();
  return { lang, t: strings[lang] };
}

const zhErrors = {
  "That collection is not here.": "没有这一类。",
  "That piece is not here.": "没有这件商品。",
  "Please fill in recipient, phone, and address.": "请填写收货人、电话和地址。",
  "The cart is empty.": "购物车是空的。",
  "The cart has a piece that is no longer listed.": "购物车里有已经下架的商品。",
  "WeChat Pay is not open yet. This order has not been charged.": "微信支付尚未开通，这笔订单还没有收款。",
  "No such endpoint.": "没有这个接口。",
  "The request is not valid JSON.": "请求内容不是有效的 JSON。",
  "Request failed.": "请求失败。",
  "The shop service is not open.": "商店服务没有打开。",
};

function localizeError(message) {
  if (getLang() !== "zh") return message;
  return zhErrors[message] || message;
}

module.exports = { getLang, setLang, t, pick, copy, localizeError };
