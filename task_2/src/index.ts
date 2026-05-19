import QRCode from 'qrcode';

const args = process.argv.slice(2);

if (args[0] !== 'generate') {
  console.log('Ошибка: Укажите текст или ссылку');
  process.exit(1);
}

const sizeIndex = args.indexOf('--size');
let text: string;

if (sizeIndex !== -1) {
  text = args.slice(1, sizeIndex).join(' ');
} else {
  text = args.slice(1).join(' ');
}

if (!text) {
  console.log('Ошибка: Укажите текст или ссылку');
  process.exit(1);
}

if (text.length > 2000) {
  console.log('Ошибка: Слишком длинный текст');
  process.exit(1);
}

const size = sizeIndex !== -1 ? Number(args[sizeIndex + 1]) : 5;

QRCode.toString(text, { type: 'utf8', scale: size })
  .then(qr => console.log(qr))
  .catch(() => console.log('Ошибка генерации QR-кода'));