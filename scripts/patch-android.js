// يُشغَّل بعد "npx cap add android": يضيف صلاحيات التنبيهات وأيقونة الإشعار
const fs = require('fs');
const path = require('path');
const mf = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(mf, 'utf8');
const perms = [
  'android.permission.POST_NOTIFICATIONS',
  'android.permission.SCHEDULE_EXACT_ALARM',
  'android.permission.RECEIVE_BOOT_COMPLETED',
  'android.permission.VIBRATE'
];
let add = '';
for (const p of perms) if (!x.includes(p)) add += `    <uses-permission android:name="${p}" />\n`;
if (add) x = x.replace('<application', add + '    <application');
fs.writeFileSync(mf, x);
const dir = 'android/app/src/main/res/drawable';
fs.mkdirSync(dir, { recursive: true });
fs.copyFileSync('assets/ic_stat_notify.png', path.join(dir, 'ic_stat_notify.png'));
console.log('Android manifest patched.');
