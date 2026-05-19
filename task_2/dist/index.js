"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const qrcode_1 = __importDefault(require("qrcode"));
const args = process.argv.slice(2);
if (args[0] !== 'generate' || !args[1]) {
    console.log('Ошибка: Укажите текст или ссылку');
    process.exit(1);
}
const text = args[1];
const sizeIndex = args.indexOf('--size');
const size = sizeIndex !== -1 ? Number(args[sizeIndex + 1]) : 5;
qrcode_1.default.toString(text, { type: 'utf8', scale: size })
    .then(qr => console.log(qr))
    .catch(() => console.log('Ошибка генерации'));
