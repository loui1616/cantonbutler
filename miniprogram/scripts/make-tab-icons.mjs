import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "images");
fs.mkdirSync(dir, { recursive: true });

function crc32(buf) {
  let crc = ~0;
  for (const byte of buf) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return ~crc >>> 0;
}

function chunk(type, data) {
  const body = Buffer.concat([Buffer.from(type), data]);
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  body.copy(out, 4);
  out.writeUInt32BE(crc32(body), 8 + data.length);
  return out;
}

function png(paint) {
  const size = 81;
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y += 1) {
    raw[y * (size * 4 + 1)] = 0;
    for (let x = 0; x < size; x += 1) {
      const [r, g, b, a] = paint(x, y);
      const i = y * (size * 4 + 1) + 1 + x * 4;
      raw[i] = r;
      raw[i + 1] = g;
      raw[i + 2] = b;
      raw[i + 3] = a;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", zlib.deflateSync(raw)),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function stroke(color) {
  return (x, y, on) => (on ? [...color, 255] : [0, 0, 0, 0]);
}

function shop(color) {
  const paint = stroke(color);
  return png((x, y) => {
    const bag = x >= 22 && x <= 58 && y >= 30 && y <= 62 && (x === 22 || x === 58 || y === 30 || y === 62 || (y > 30 && y < 62 && (x === 23 || x === 57)));
    const handle = y >= 18 && y <= 32 && ((x >= 30 && x <= 33) || (x >= 47 && x <= 50) || (y <= 21 && x >= 30 && x <= 50));
    return paint(x, y, bag || handle);
  });
}

function cart(color) {
  const paint = stroke(color);
  return png((x, y) => {
    const basket = y >= 28 && y <= 50 && x >= 24 && x <= 60 && (y === 28 || y === 50 || x === 24 || x === 60);
    const handle = (x >= 16 && x <= 26 && y >= 20 && y <= 23) || (x >= 24 && x <= 27 && y >= 20 && y <= 30);
    const wheel = (x - 32) ** 2 + (y - 60) ** 2 <= 16 || (x - 52) ** 2 + (y - 60) ** 2 <= 16;
    return paint(x, y, basket || handle || wheel);
  });
}

function kinds(color) {
  const paint = stroke(color);
  return png((x, y) => {
    const cell = (left, top) =>
      x >= left && x <= left + 18 && y >= top && y <= top + 18 &&
      (x === left || x === left + 18 || y === top || y === top + 18);
    return paint(x, y, cell(20, 20) || cell(43, 20) || cell(20, 43) || cell(43, 43));
  });
}

function orders(color) {
  const paint = stroke(color);
  return png((x, y) => {
    const page = x >= 24 && x <= 57 && y >= 16 && y <= 64 && (x === 24 || x === 57 || y === 16 || y === 64);
    const line = y >= 30 && y <= 32 && x >= 32 && x <= 50;
    const line2 = y >= 40 && y <= 42 && x >= 32 && x <= 50;
    const line3 = y >= 50 && y <= 52 && x >= 32 && x <= 44;
    return paint(x, y, page || line || line2 || line3);
  });
}

const muted = [163, 156, 146];
const brass = [212, 180, 131];
fs.writeFileSync(path.join(dir, "tab-shop.png"), shop(muted));
fs.writeFileSync(path.join(dir, "tab-shop-active.png"), shop(brass));
fs.writeFileSync(path.join(dir, "tab-kinds.png"), kinds(muted));
fs.writeFileSync(path.join(dir, "tab-kinds-active.png"), kinds(brass));
fs.writeFileSync(path.join(dir, "tab-cart.png"), cart(muted));
fs.writeFileSync(path.join(dir, "tab-cart-active.png"), cart(brass));
fs.writeFileSync(path.join(dir, "tab-orders.png"), orders(muted));
fs.writeFileSync(path.join(dir, "tab-orders-active.png"), orders(brass));
