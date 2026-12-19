import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));
const productsFile = path.join(root, "data", "products.json");
const categoriesFile = path.join(root, "data", "categories.json");
const ordersFile = path.join(root, "data", "orders.json");
const port = 3780;

function readJson(file, fallback) {
  if (!fs.existsSync(file)) return fallback;
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  });
  res.end(JSON.stringify(body));
}

function sendFile(res, file, type) {
  res.writeHead(200, { "Content-Type": type });
  res.end(fs.readFileSync(file));
}

function productName(product) {
  if (product.name && typeof product.name === "object") return product.name.en || product.name.zh || "";
  return product.name || "";
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch {
        reject(new Error("The request is not valid JSON."));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "OPTIONS") return send(res, 204, {});
    const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
    const products = readJson(productsFile, []);
    const categories = readJson(categoriesFile, []);

    if (req.method === "GET" && (url.pathname === "/" || url.pathname === "/preview.html")) {
      return sendFile(res, path.join(root, "preview.html"), "text/html; charset=utf-8");
    }

    if (req.method === "GET" && url.pathname.startsWith("/images/")) {
      const file = path.normalize(path.join(root, url.pathname));
      const imagesRoot = path.join(root, "images");
      if (file.startsWith(imagesRoot) && fs.existsSync(file)) {
        const type = file.endsWith(".png") ? "image/png" : "image/jpeg";
        return sendFile(res, file, type);
      }
    }

    if (req.method === "GET" && url.pathname === "/categories") return send(res, 200, categories);

    const categoryMatch = url.pathname.match(/^\/categories\/([^/]+)$/);
    if (req.method === "GET" && categoryMatch) {
      const category = categories.find((item) => item.id === categoryMatch[1]);
      if (!category) return send(res, 404, { error: "That collection is not here." });
      return send(res, 200, category);
    }

    if (req.method === "GET" && url.pathname === "/products") {
      const category = url.searchParams.get("category");
      const list = category ? products.filter((item) => item.category === category) : products;
      return send(res, 200, list);
    }

    const productMatch = url.pathname.match(/^\/products\/([^/]+)$/);
    if (req.method === "GET" && productMatch) {
      const product = products.find((item) => item.id === productMatch[1]);
      if (!product) return send(res, 404, { error: "That piece is not here." });
      return send(res, 200, product);
    }

    if (req.method === "GET" && url.pathname === "/orders") {
      return send(res, 200, readJson(ordersFile, []));
    }

    if (req.method === "POST" && url.pathname === "/orders") {
      const body = await readBody(req);
      const name = String(body.name || "").trim();
      const phone = String(body.phone || "").trim();
      const address = String(body.address || "").trim();
      const items = Array.isArray(body.items) ? body.items : [];
      if (!name || !phone || !address) return send(res, 400, { error: "Please fill in recipient, phone, and address." });
      if (!items.length) return send(res, 400, { error: "The cart is empty." });

      const lines = [];
      for (const item of items) {
        const product = products.find((entry) => entry.id === item.id);
        const qty = Number(item.qty);
        if (!product || !Number.isInteger(qty) || qty < 1) {
          return send(res, 400, { error: "The cart has a piece that is no longer listed." });
        }
        lines.push({ id: product.id, name: productName(product), price: product.price, qty });
      }

      const orders = readJson(ordersFile, []);
      const order = {
        id: `CB${Date.now()}`,
        name,
        phone,
        address,
        items: lines,
        total: lines.reduce((sum, line) => sum + line.price * line.qty, 0),
        status: "待支付",
        createdAt: new Date().toISOString(),
      };
      orders.unshift(order);
      fs.writeFileSync(ordersFile, JSON.stringify(orders, null, 2));
      return send(res, 200, order);
    }

    if (req.method === "POST" && url.pathname === "/pay") {
      return send(res, 503, { error: "WeChat Pay is not open yet. This order has not been charged." });
    }

    send(res, 404, { error: "No such endpoint." });
  } catch (error) {
    send(res, 400, { error: error instanceof Error ? error.message : "Request failed." });
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`shop api http://127.0.0.1:${port}`);
});
