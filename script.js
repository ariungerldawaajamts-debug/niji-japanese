// Хичээлийн агуулга
const make = text => text.trim().split('\n').map(line => {
  const [jp, reading, mn, example, translation] = line.split('|');
  return { jp, reading, mn, example, translation };
});

const kanaGroups = [
  ['Үндсэн', 'あいうえお かきくけこ さしすせそ たちつてと なにぬねの はひふへほ まみむめも やゆよ らりるれろ わをん', 'a i u e o ka ki ku ke ko sa shi su se so ta chi tsu te to na ni nu ne no ha hi fu he ho ma mi mu me mo ya yu yo ra ri ru re ro wa o n'],
  ['Дуутай авиа', 'がぎぐげご ざじずぜぞ だぢづでど ばびぶべぼ ぱぴぷぺぽ', 'ga gi gu ge go za ji zu ze zo da ji zu de do ba bi bu be bo pa pi pu pe po'],
  ['Нийлмэл авиа', 'きゃ,きゅ,きょ しゃ,しゅ,しょ ちゃ,ちゅ,ちょ にゃ,にゅ,にょ ひゃ,ひゅ,ひょ みゃ,みゅ,みょ りゃ,りゅ,りょ ぎゃ,ぎゅ,ぎょ じゃ,じゅ,じょ びゃ,びゅ,びょ ぴゃ,ぴゅ,ぴょ', 'kya kyu kyo sha shu sho cha chu cho nya nyu nyo hya hyu hyo mya myu myo rya ryu ryo gya gyu gyo ja ju jo bya byu byo pya pyu pyo'],
];
const katakana = word => word.replace(/[ぁ-ゖ]/g, char => String.fromCharCode(char.charCodeAt(0) + 96));
function kana(isKatakana) {
  const words = isKatakana ? make(`パン|pan|талх
ノート|nōto|дэвтэр
カメラ|kamera|зургийн аппарат
コーヒー|kōhī|кофе
チケット|chiketto|тасалбар`) : make(`ねこ|neko|муур
いぬ|inu|нохой
そら|sora|тэнгэр
がっこう|gakkō|сургууль
しゃしん|shashin|гэрэл зураг`);
  return {
    kana: true,
    groups: [...kanaGroups.map(([name, letters, readings]) => {
      const sounds = readings.split(' ');
      const units = letters.includes(',') ? letters.split(/[ ,]/) : [...letters.replaceAll(' ', '')];
      return [name, units.map((letter, i) => ({ jp: isKatakana ? katakana(letter) : letter, reading: sounds[i] }))];
    }), ['Жишээ үгс', words]],
  };
}

const count = ['れい','いち','に','さん','よん','ご','ろく','なな','はち','きゅう'];
function number(n) {
  if (n < 10) return count[n];
  const tens = Math.floor(n / 10), rest = n % 10;
  return (tens > 1 ? count[tens] : '') + 'じゅう' + (rest ? count[rest] : '');
}
const range = n => Array.from({length: n}, (_, i) => i + 1);
const row = (jp, reading, mn) => ({jp, reading, mn});
const dates = ['ついたち','ふつか','みっか','よっか','いつか','むいか','なのか','ようか','ここのか','とおか'];
const months = {4:'し',7:'しち',9:'く'};
const days = {14:'じゅうよっか',17:'じゅうしちにち',19:'じゅうくにち',20:'はつか',24:'にじゅうよっか',27:'にじゅうしちにち',29:'にじゅうくにち'};
const hours = {4:'よ',7:'しち',9:'く'};
const mins = ['いっぷん','にふん','さんぷん','よんぷん','ごふん','ろっぷん','ななふん','はっぷん','きゅうふん','じゅっぷん'];
const counters = [
  ['つ · Ерөнхий эд зүйл', 'つ', ['ひとつ','ふたつ','みっつ','よっつ','いつつ','むっつ','ななつ','やっつ','ここのつ','とお']],
  ['にん · Хүн', '人', ['ひとり','ふたり','さんにん','よにん','ごにん','ろくにん','ななにん','はちにん','きゅうにん','じゅうにん']],
  ['ほん · Урт нарийн зүйл', '本', ['いっぽん','にほん','さんぼん','よんほん','ごほん','ろっぽん','ななほん','はっぽん','きゅうほん','じゅっぽん']],
  ['まい · Нимгэн хавтгай зүйл', '枚', range(10).map(n => number(n)+'まい')],
  ['さつ · Ном, дэвтэр', '冊', ['いっさつ','にさつ','さんさつ','よんさつ','ごさつ','ろくさつ','ななさつ','はっさつ','きゅうさつ','じゅっさつ']],
];

const lessons = [
  {id:'hiragana', name:'Хирагана', japanese:'ひらがな', mark:'あ', color:'peach', summary:'Япон бичгийн эхний алхам', note:'Хираганагаар япон үг, нөхцөл бичдэг. Үсгээ дарж сонсоод дагаж хэлээрэй. Жижиг っ нь дараагийн гийгүүлэгчийг давхардуулна.', ...kana(false)},
  {id:'katakana', name:'Катакана', japanese:'カタカナ', mark:'ア', color:'lavender', summary:'Гадаад гаралтай үгсийг унших', note:'Катаканаг гадаад гаралтай үг, гадаад хүний нэрэнд түгээмэл хэрэглэнэ. ー нь өмнөх эгшгийг уртасгана.', ...kana(true)},
  {id:'numbers', name:'Тоо', japanese:'すうじ', mark:'123', color:'mint', summary:'0–100 ба түүнээс дээш', note:'11 бол 10 + 1, 21 бол 2 × 10 + 1. Тоолоход 4-ийг よん, 7-г なな, 9-ийг きゅう гэж хэлэх нь түгээмэл.', groups:[
    ['0–20', [0,...range(20)].map(n=>row(String(n),number(n),String(n)))],
    ['Аравт ба зуут', [...range(7).map(n=>10*(n+2)),100,200,300,600,800,1000].map((n,i)=>row(String(n), i<7 ? number(n) : ['ひゃく','にひゃく','さんびゃく','ろっぴゃく','はっぴゃく','せん'][i-7],String(n)))]
  ]},
  {id:'months', name:'Сар', japanese:'つき', mark:'つき', color:'gold', summary:'Нэгдүгээр сараас арван хоёрдугаар сар', note:'Сарын дугаарын ард がつ нэмнэ. 4, 7, 9-р сарын дуудлагыг тусад нь тогтоогоорой.', groups:[['12 сар',range(12).map(n=>row(n+'月',(months[n]??number(n))+'がつ',n+'-р сар'))]]},
  {id:'dates', name:'Өдөр', japanese:'ひにち', mark:'ひ', color:'peach', summary:'Сарын өдрүүд, өчигдөр ба маргааш', note:'Сарын 1–10, 14, 20, 24-ний өдрүүд тусгай дуудлагатай. Сарын 1-нийг ついたち, нэг өдрийн хугацааг いちにち гэдэг.', groups:[
    ['Сарын өдөр',range(31).map(n=>row(n+'日',dates[n-1]??days[n]??number(n)+'にち','Сарын '+n+([1,4,9].includes(n%10)?'-ний':'-ны')+' өдөр'))],
    ['Хэзээ?',make(`今日|きょう|өнөөдөр
昨日|きのう|өчигдөр
明日|あした|маргааш
一昨日|おととい|уржигдар
明後日|あさって|нөгөөдөр
毎日|まいにち|өдөр бүр`)]
  ]},
  {id:'weekdays', name:'Гариг', japanese:'ようび', mark:'よう', color:'lavender', summary:'Долоо хоногийн долоон гариг', note:'Гаргийн нэрс бүгд ようび-ээр төгсөнө. なんようびですか гэдэг нь «Ямар гариг вэ?» гэсэн асуулт.', groups:[['Долоо хоног',make(`月曜日|げつようび|Даваа
火曜日|かようび|Мягмар
水曜日|すいようび|Лхагва
木曜日|もくようび|Пүрэв
金曜日|きんようび|Баасан
土曜日|どようび|Бямба
日曜日|にちようび|Ням`)]]},
  {id:'time', name:'Цаг', japanese:'じかん', mark:'じ', color:'mint', summary:'Цаг, минут, өглөө ба үдээс хойш', note:'Цагийн ард じ, минутын ард ふん эсвэл ぷん орно. はん нь хагас гэсэн үг. よじはん бол дөрөв хагас.', groups:[
    ['Цаг',range(12).map(n=>row(n+'時',(hours[n]??number(n))+'じ',n+' цаг'))],
    ['Минут',range(10).map((n,i)=>row(n+'分',mins[i],n+' минут'))],
    ['Хэллэг',make(`午前|ごぜん|үдээс өмнө
午後|ごご|үдээс хойш
4時半|よじはん|дөрөв хагас
今、何時ですか。|いま、なんじですか。|Одоо хэдэн цаг болж байна вэ?
午後3時です。|ごごさんじです。|Үдээс хойш гурван цаг болж байна.`)]
  ]},
  {id:'i-adjectives', name:'い тэмдэг нэр', japanese:'いけいようし', mark:'い', color:'gold', summary:'Том, жижиг, хөгжилтэй гэх мэт', note:'Нэр үгийн өмнө шууд орно: おおきい いぬ (том нохой). Үгүйсгэхдээ төгсгөлийн い-г くない болгоно: おおきくない. いい → よくない гэдэг нь онцгой хувирал.', groups:[['Түгээмэл үгс',make(`大きい|おおきい|том|おおきい いぬです。|Том нохой байна.
小さい|ちいさい|жижиг|ちいさい ねこです。|Жижиг муур байна.
新しい|あたらしい|шинэ|あたらしい ほんです。|Шинэ ном байна.
古い|ふるい|хуучин
高い|たかい|өндөр, үнэтэй
安い|やすい|хямд
楽しい|たのしい|хөгжилтэй
おいしい|おいしい|амттай
暑い|あつい|халуун (цаг агаар)
寒い|さむい|хүйтэн (цаг агаар)
いい|いい|сайн
難しい|むずかしい|хэцүү`)]]},
  {id:'na-adjectives', name:'な тэмдэг нэр', japanese:'なけいようし', mark:'な', color:'peach', summary:'Чимээгүй, цэвэрхэн, алдартай гэх мэт', note:'Нэр үгийн өмнө な холбоно: しずかな まち (чимээгүй хот). Өгүүлбэрийн төгсгөлд しずかです гэнэ. きれい, ゆうめい нь い авиагаар төгссөн ч な тэмдэг нэр.', groups:[['Түгээмэл үгс',make(`静か|しずか|чимээгүй|しずかな まちです。|Чимээгүй хот байна.
きれい|きれい|цэвэрхэн, үзэсгэлэнтэй|きれいな へやです。|Цэвэрхэн өрөө байна.
元気|げんき|эрч хүчтэй
有名|ゆうめい|алдартай
便利|べんり|хэрэглэхэд эвтэйхэн
簡単|かんたん|хялбар
親切|しんせつ|тусч
好き|すき|дуртай
大切|たいせつ|чухал, эрхэм
にぎやか|にぎやか|хөл хөдөлгөөнтэй`)]]},
  {id:'verbs', name:'Үйл үг', japanese:'どうし', mark:'する', color:'lavender', summary:'Өдөр бүр хэрэглэдэг үйл үгс', note:'Карт дээр толь бичгийн хэлбэрийг харууллаа. Эелдэг ярианд ます хэлбэр хэрэглэнэ. Үгүйсгэхдээ ません, өнгөрсөн цагт ました гэж төгсгөнө.', groups:[['Өдөр тутмын үйлдэл',make(`食べる|たべる|идэх|あさごはんを たべます。|Би өглөөний хоолоо иддэг.
飲む|のむ|уух|みずを のみます。|Би ус уудаг.
行く|いく|явах|がっこうに いきます。|Би сургуульд явдаг.
来る|くる|ирэх|ともだちが きます。|Найз маань ирнэ.
見る|みる|үзэх, харах
聞く|きく|сонсох, асуух
読む|よむ|унших
書く|かく|бичих
話す|はなす|ярих
起きる|おきる|босох, сэрэх
寝る|ねる|унтах, орондоо орох
する|する|хийх
勉強する|べんきょうする|хичээллэх
買う|かう|худалдаж авах
遊ぶ|あそぶ|тоглох`)]]},
  {id:'counters', name:'Тоолох нэгж', japanese:'じょすうし', mark:'つ', color:'mint', summary:'Хүн, ном, эд зүйл тоолох', note:'Юуг тоолж байгаагаас нэгж нь хамаарна. Жишээ нь «нэг ном» бол いっさつ, «нэг харандаа» бол いっぽん.', groups:counters.map(([name, suffix, readings])=>[name,readings.map((reading,i)=>row(suffix==='つ'&&i===9?'十':(i+1)+suffix,reading,(i+1)+' '+({つ:'ширхэг',人:'хүн',本:'урт нарийн зүйл',枚:'нимгэн хавтгай зүйл',冊:'ном, дэвтэр'}[suffix])))])},
];

const pictureWords = [
  `あめ|🌧️|бороо いぬ|🐶|нохой うみ|🌊|далай えき|🚉|өртөө おにぎり|🍙|будааны_бөмбөлөг
かさ|☂️|шүхэр き|🌳|мод くま|🐻|баавгай けいと|🧶|ноосон_утас こおり|🧊|мөс
さかな|🐟|загас しお|🧂|давс すいか|🍉|тарвас せっけん|🧼|саван そら|🌤️|тэнгэр
たまご|🥚|өндөг ちず|🗺️|газрын_зураг つき|🌙|сар て|✋|гар とり|🐦|шувуу
なす|🍆|хаш にく|🥩|мах ぬいぐるみ|🧸|чихмэл_тоглоом ねこ|🐱|муур のり|🍙|далайн_байцаа
はな|🌸|цэцэг ひ|🔥|гал ふね|🚢|усан_онгоц へび|🐍|могой ほし|⭐|од
まめ|🫘|буурцаг みみ|👂|чих むし|🐛|шавж め|👁️|нүд もも|🍑|тоор
やま|⛰️|уул ゆき|❄️|цас よる|🌃|шөнө
らくだ|🐪|тэмээ りんご|🍎|алим くるま|🚗|машин れいぞうこ|🧊|хөргөгч ろうそく|🕯️|лаа
わに|🐊|матар みずをのむ|🥤|ус_уух ほん|📖|ном`,
  `アイス|🍦|зайрмаг イヤホン|🎧|чихэвч ウサギ|🐰|туулай エアコン|❄️|агааржуулагч オレンジ|🍊|жүрж
カメラ|📷|камер キウイ|🥝|киви クッキー|🍪|жигнэмэг ケーキ|🍰|бялуу コーヒー|☕|кофе
サッカー|⚽|хөлбөмбөг シャツ|👕|цамц スイカ|🍉|тарвас セーター|🧶|ноосон_цамц ソファ|🛋️|буйдан
タクシー|🚕|такси チーズ|🧀|бяслаг ツナ|🐟|туна テレビ|📺|зурагт トマト|🍅|улаан_лооль
ナイフ|🍴|хутга ニット|🧶|сүлжмэл_хувцас ヌードル|🍜|гоймон ネクタイ|👔|зангиа ノート|📓|дэвтэр
ハート|❤️|зүрх ヒーロー|🦸|баатар フォーク|🍴|сэрээ ヘリコプター|🚁|нисдэг_тэрэг ホテル|🏨|зочид_буудал
マイク|🎤|микрофон ミルク|🥛|сүү ハム|🥓|хиам メロン|🍈|амтат_гуа モニター|🖥️|дэлгэц
ヤギ|🐐|ямаа ユニフォーム|👕|дүрэмт_хувцас ヨーグルト|🥣|тараг
ライオン|🦁|арслан リボン|🎀|тууз ルビー|💎|бадмаараг レモン|🍋|нимбэг ロボット|🤖|робот
ワッフル|🧇|вафли ミズヲノム|🥤|ус_уух パン|🍞|талх`,
];
pictureWords.forEach((text,index)=>{
  const cards = lessons[index].groups[0][1];
  text.trim().split(/\s+/).forEach((entry,i)=>{
    const [word,emoji,meaning] = entry.split('|');
    cards[i].picture = {word,emoji,meaning:meaning.replaceAll('_',' ')};
  });
});

// Хуваалцах QR код
// QR Code Model 2, version 5-L, byte mode. This profile has one Reed–Solomon
// block: 108 data codewords and 26 error-correction codewords.
function qrModules(text) {
  const payload = new TextEncoder().encode(text);
  if (payload.length > 106) throw new RangeError('URL exceeds QR capacity');
  const bits = [];
  const append = (value, length) => {
    for (let i = length - 1; i >= 0; i--) bits.push((value >>> i) & 1);
  };
  append(4, 4);
  append(payload.length, 8);
  for (const byte of payload) append(byte, 8);
  append(0, 4);
  const codewords = [];
  for (let i = 0; i < bits.length; i += 8) {
    codewords.push(bits.slice(i, i + 8).reduce((word, bit) => word * 2 + bit, 0));
  }
  for (let i = 0; codewords.length < 108; i++) codewords.push(i % 2 ? 0x11 : 0xec);

  const multiply = (a, b) => {
    let product = 0;
    for (let i = 0; i < 8; i++) {
      if (b & 1) product ^= a;
      b >>>= 1;
      a = (a << 1) ^ ((a & 0x80) ? 0x11d : 0);
    }
    return product;
  };
  let polynomial = [1];
  let root = 1;
  for (let i = 0; i < 26; i++) {
    const next = Array(polynomial.length + 1).fill(0);
    polynomial.forEach((value, j) => {
      next[j] ^= value;
      next[j + 1] ^= multiply(value, root);
    });
    polynomial = next;
    root = multiply(root, 2);
  }
  const remainder = [...codewords, ...Array(26).fill(0)];
  for (let i = 0; i < codewords.length; i++) {
    const factor = remainder[i];
    polynomial.forEach((coefficient, j) => { remainder[i + j] ^= multiply(coefficient, factor); });
  }
  codewords.push(...remainder.slice(108));

  const size = 37;
  const modules = Array.from({length:size}, () => Array(size).fill(null));
  const set = (x, y, dark) => {
    if (x >= 0 && y >= 0 && x < size && y < size) modules[y][x] = !!dark;
  };
  for (let i = 0; i < size; i++) {
    set(6, i, i % 2 === 0);
    set(i, 6, i % 2 === 0);
  }
  for (const [cx,cy] of [[3,3],[size-4,3],[3,size-4]]) {
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      const distance = Math.max(Math.abs(dx), Math.abs(dy));
      set(cx+dx,cy+dy,distance!==2 && distance!==4);
    }
  }
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
    set(30+dx,30+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  }
  const format = 0x77c4; // ECC level L, mask 0, BCH encoded and XOR masked.
  const bit = i => (format >>> i) & 1;
  for (let i = 0; i < 6; i++) set(8,i,bit(i));
  set(8,7,bit(6));
  set(8,8,bit(7));
  set(7,8,bit(8));
  for (let i = 9; i < 15; i++) set(14-i,8,bit(i));
  for (let i = 0; i < 8; i++) set(size-1-i,8,bit(i));
  for (let i = 8; i < 15; i++) set(8,size-15+i,bit(i));
  set(8,size-8,true);

  let index = 0;
  for (let right = size - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let offset = 0; offset < size; offset++) {
      const y = ((right + 1) & 2) === 0 ? size - 1 - offset : offset;
      for (let x = right; x >= right - 1; x--) {
        if (modules[y][x] !== null) continue;
        const value = ((codewords[index >>> 3] ?? 0) >>> (7 - (index & 7))) & 1;
        set(x,y,value ^ ((x+y)%2===0));
        index++;
      }
    }
  }
  return modules;
}

function drawQr(text) {
  const modules = qrModules(text);
  const scale = 8;
  const quiet = 4;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = (modules.length + quiet * 2) * scale;
  canvas.setAttribute('role','img');
  canvas.setAttribute('aria-label','Сайтын линкийг агуулсан QR код');
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'white';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = 'black';
  modules.forEach((row,y)=>row.forEach((dark,x)=>{
    if (dark) ctx.fillRect((x+quiet)*scale,(y+quiet)*scale,scale,scale);
  }));
  return canvas;
}

// Сайтын цэс, карт, сорил ба ахиц
const view = document.querySelector('#view');
const dialog = document.querySelector('#share-dialog');
const playIcon = '<span aria-hidden="true">♪</span>';
const lookup = id => lessons.find(lesson => lesson.id === id);
const allCards = lesson => lesson.groups.flatMap(([, rows]) => rows).filter(item => item.reading);
const learnerText = item => /\p{Script=Han}/u.test(item.jp) ? item.reading : item.jp;
const read = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem('niji-'+key)) ?? fallback; }
  catch { return fallback; }
};
const save = (key, value) => {
  try { localStorage.setItem('niji-'+key, JSON.stringify(value)); }
  catch { /* The current lesson still works without storage. */ }
};
const progress = read('card-progress', {});
const dayNumber = () => {
  const now = new Date();
  return Date.UTC(now.getFullYear(),now.getMonth(),now.getDate()) / 86400000;
};
const core = lesson => lesson.kana ? lesson.groups[0][1] : allCards(lesson);
const learned = lesson => core(lesson).filter(item=>progress[savedKey(lesson,item)]?.correct).length;
const isDone = lesson => learned(lesson) === core(lesson).length;
function record(lesson,item,correct) {
  const key = savedKey(lesson,item);
  const today = dayNumber();
  const previous = progress[key];
  const tomorrow = correct ? (previous?.due > today ? previous.due : null) : today+1;
  progress[key] = {correct,due:tomorrow};
  save('card-progress',progress);
}
function reviews() {
  const entries = lessons.flatMap(lesson=>allCards(lesson).map(item=>({lesson,item})));
  return entries.filter(({lesson,item})=>{
    const state = progress[savedKey(lesson,item)];
    return state && (!state.correct || (state.due && state.due<=dayNumber()));
  });
}
function pictureExample(item) {
  const {word,emoji,meaning} = item.picture;
  const note = item.jp==='ヲ' ? ' · Өдөр тутам みずをのむ гэж бичнэ.' : '';
  return `<span class="picture-word" lang="ja">${emoji} ${word.replace(item.jp,'<mark>'+item.jp+'</mark>')}</span> ${meaning}${note}`;
}
let toastTimer;
let group = 0;
let session;
let miniGame;

function notify(message) {
  const toast = document.querySelector('#toast');
  toast.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.textContent = ''; }, 3800);
}

function speak(text) {
  if (!('speechSynthesis' in window)) {
    notify('Энэ хөтөч дуугаар унших боломжгүй байна.');
    return;
  }
  const voice = speechSynthesis.getVoices().find(item => /^ja([-_]|$)/i.test(item.lang));
  if (!voice && speechSynthesis.getVoices().length) {
    notify('Төхөөрөмжийнхөө тохиргоонд япон хэлний дуу хоолой нэмээрэй.');
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'ja-JP';
  if (voice) utterance.voice = voice;
  utterance.rate = 0.8;
  utterance.onerror = event => {
    if (!['canceled','interrupted'].includes(event.error)) notify('Япон дуудлага тоглуулж чадсангүй. Төхөөрөмжийн дуу хоолойн тохиргоог шалгаарай.');
  };
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function button(label, action, style = 'light') {
  return '<button class="button '+style+'" data-act="'+action+'">'+label+'</button>';
}

function tile(lesson) {
  return `<a class="tile" href="#lesson/${lesson.id}"><span class="mark ${lesson.color}" lang="ja">${lesson.mark}</span>
    ${isDone(lesson) ? '<span class="done" aria-label="Дуусгасан">✓</span>' : ''}
    <h3>${lesson.name}</h3><p>${lesson.summary}</p></a>`;
}

function home() {
  const completed = lessons.filter(isDone);
  const next = lookup(read('last', 'hiragana')) ?? lessons[0];
  view.innerHTML = `
    <section class="hero" aria-labelledby="home-title">
      <div class="hero-copy">
        <div class="eyebrow teacher-intro">Ирвэс багштай</div>
        <h1 id="home-title">Япон хэлээр<br><span>тоглож суръя</span></h1>
        <p>Үсгээ сонсоод, үгээ картаар тогтоогоорой.</p>
        <div class="actions"><a class="button primary" href="#lesson/${next.id}">${read('last', null) ? 'Хичээлээ үргэлжлүүлэх' : 'Хичээлээ эхлэх'}</a>
          </div>
      </div>
      <div class="hero-art">
        <span class="hero-bubble" lang="ja">こんにちは！</span>
        <span class="hero-kana hero-kana-a" aria-hidden="true">あ</span>
        <span class="hero-kana hero-kana-ka" aria-hidden="true">カ</span>
        <img class="hero-mascot" src="mascot.png" alt="Ногоон дээлтэй, ном барьсан Ирвэс багш" width="1254" height="1254" fetchpriority="high">
      </div>
    </section>
    <div class="home-grid">
      <section class="mini-game" aria-labelledby="mini-heading">
        <div class="mini-heading"><div><p class="mini-label">3 АСУУЛТ</p><h2 id="mini-heading">Үсэг таах тоглоом</h2></div><span class="mini-sparkle" aria-hidden="true">✦</span></div>
        <div id="mini-board"></div>
      </section>
      <div class="overview" aria-label="Миний хичээл">
        <div class="panel progress-panel"><div class="progress-label"><span>Миний ахиц</span><span>${completed.length} / ${lessons.length}</span></div>
        <progress aria-label="Дуусгасан хичээл" value="${completed.length}" max="${lessons.length}"></progress>
        ${reviews().length ? `<a class="back" href="#quiz/review">Давтах карт · ${reviews().length}</a>` : ''}</div>
        <div class="panel phrase-panel"><span class="mark mint" aria-hidden="true">♪</span><div><h2>Өдрийн хэллэг</h2><p><strong lang="ja">${phrase.jp}</strong> · ${phrase.mn}</p></div>
        <button class="icon-button" data-act="phrase" aria-label="Өдрийн хэллэгийг сонсох">♪</button></div>
      </div>
    </div>
    <section><div class="section-head"><h2>Үсэг ба дуудлага</h2></div><div class="tiles alphabet-tiles">${lessons.slice(0,2).map(tile).join('')}</div></section>
    <section><div class="section-head"><h2>Тоо, цаг ба өдөр тутмын үгс</h2></div><div class="tiles">${lessons.slice(2).map(tile).join('')}</div></section>`;
  if (!miniGame) startMiniGame();
  renderMiniGame();
}

function startMiniGame() {
  const deck = lessons.slice(0,2).flatMap(lesson=>core(lesson).map(item=>({lesson,item})));
  const due = shuffle(reviews().filter(entry=>entry.item.picture));
  const selected = shuffle(deck).slice(0,3);
  if (due.length && !selected.some(entry=>entry.item===due[0].item)) selected[0] = due[0];
  const sounds = [...new Set(deck.map(entry=>entry.item.reading))];
  const questions = selected.map(({lesson,item}) => ({
    item, lesson, choices: shuffle([item.reading, ...shuffle(sounds.filter(sound=>sound!==item.reading)).slice(0,2)]),
  }));
  miniGame = {questions, index:0, selected:null, score:0};
}

function renderMiniGame(focusAction) {
  const board = document.querySelector('#mini-board');
  const {questions, index, selected, score} = miniGame;
  if (index === questions.length) {
    board.innerHTML = `<div class="mini-result"><strong>${score} / 3</strong><p>${score===3 ? 'Гурвууланг нь зөв таалаа!' : 'Дахиад тоглоод шинэ үсэг таагаарай.'}</p></div>
      <div class="mini-foot">${button('Дахин тоглох','mini-restart','play-action')}</div>`;
  } else {
    const {item,choices} = questions[index];
    board.innerHTML = `
      <div class="mini-prompt"><span lang="ja">${item.jp}</span><div><p>Энэ үсгийг яаж дуудах вэ?</p><span>${index+1} / ${questions.length}</span></div></div>
      <div class="mini-choices">${choices.map(choice => {
        const state = selected===null ? '' : choice===item.reading ? ' correct' : choice===selected ? ' wrong' : '';
        return `<button class="choice${state}" data-act="mini-choose" data-value="${choice}" ${selected!==null?'disabled':''}>${choice}</button>`;
      }).join('')}</div>
      ${selected===null ? '' : `<div class="mini-foot">
        <p role="status">${selected===item.reading ? 'Зөв байна!' : 'Зөв хариулт: '+item.reading}</p>
        <button class="button mini-sound" data-act="mini-say" aria-label="Дуудлага сонсох">${playIcon}</button>
        ${button(index===questions.length-1?'Дүн харах':'Дараах','mini-next','play-action')}
      </div>`}`;
  }
  const next = focusAction && board.querySelector('[data-act="'+focusAction+'"]');
  if (next) next.focus({preventScroll:true});
}

const phrases = [
  {jp:'おはようございます。', mn:'Өглөөний мэнд.'},
  {jp:'ありがとうございます。', mn:'Баярлалаа.'},
  {jp:'また あした。', mn:'Маргааш уулзъя.'},
  {jp:'きょうは なんようびですか。', mn:'Өнөөдөр ямар гариг вэ?'},
  {jp:'いま、なんじですか。', mn:'Одоо хэдэн цаг болж байна вэ?'},
  {jp:'こんにちは。', mn:'Өдрийн мэнд.'},
  {jp:'はじめまして。', mn:'Танилцсандаа таатай байна.'},
];
const phrase = phrases[new Date().getDay()];

function renderRows(lesson) {
  const rows = lesson.groups[group][1];
  const board = document.querySelector('#board');
  const chars = lesson.kana && group < lesson.groups.length - 1;
  const example = document.querySelector('#example');
  if (example) {
    example.hidden = group!==0;
    if (!group) example.innerHTML = pictureExample(rows[0]);
  }
  board.className = chars ? 'kana-grid' : 'word-grid';
  board.innerHTML = rows.map((item, i) => chars
    ? `<button class="kana-cell" data-act="say" data-index="${i}" ${group===0 && [36,37,44].includes(i) ? 'style="grid-column:'+(i===36?3:5)+'"' : ''}><strong lang="ja">${item.jp}</strong><span>${item.reading}</span></button>`
    : `<button class="lesson-row" data-act="say" data-index="${i}"><span><strong lang="ja">${learnerText(item)}</strong>${learnerText(item)===item.reading?'':`<small>${item.reading}</small>`}</span>
      <span class="meaning">${item.mn}</span><span class="play">${playIcon}</span>
      ${item.example ? `<span class="example"><span lang="ja">${item.example}</span><br>${item.translation}</span>` : ''}</button>`).join('');
}

function showLesson(lesson) {
  save('last', lesson.id);
  view.innerHTML = `<section class="subpage"><a class="back" href="#home">Бүх хичээл</a>
    <div class="lesson-head"><span class="mark ${lesson.color}" lang="ja">${lesson.mark}</span><div><h1>${lesson.name}</h1><p class="quiet" lang="ja">${lesson.japanese}</p></div></div>
    <aside class="panel note teacher-tip"><div class="teacher-avatar"><img src="mascot.png" alt="" width="1254" height="1254"></div>
      <div><h2>Ирвэс багшийн зөвлөгөө</h2><p>${lesson.note}</p></div></aside>
    <p class="quiet">Дуудлагыг сонсохын тулд үсэг эсвэл үгэн дээр дараарай.</p>
    <div class="tabs" aria-label="Хичээлийн хэсэг">${lesson.groups.map(([name], i) => `<button class="tab" data-act="group" data-index="${i}" aria-pressed="${i===group}">${name}</button>`).join('')}</div>
    <p class="quiet">${learned(lesson)} / ${core(lesson).length} ${lesson.kana?'үндсэн үсэг':'карт'} · Бүгдийг зөв хариулбал хичээл дуусна.</p>
    ${lesson.kana ? `<p>Үсгээ дарж жишээг хараарай. Үгээ цээжлэх шаардлагагүй, үсгийг танихад анхаараарай.</p>
    <a class="button primary" href="#quiz/${lesson.id}/picture">Дутуу үсгийг нөхөх</a><div id="example"></div>` : ''}
    <div id="board"></div><div class="actions lesson-actions"><a class="button primary" href="#quiz/${lesson.id}">Сорил өгөх</a><a class="button light" href="#cards/${lesson.id}">Картаар давтах</a></div></section>`;
  renderRows(lesson);
}

function quizLengths(id) {
  return [5,10].map(count=>`<a class="button ${count===5?'primary':'light'}" href="#quiz/${id}/${count}">${count} асуулт</a>`).join('');
}

function practice() {
  view.innerHTML = `<section class="subpage"><h1>Давтлага</h1><p class="quiet">Сэдвээ сонгоод картаар давтах эсвэл сорил өгч өөрийгөө шалгаарай.</p>
    <div class="practice-options">
      <div class="panel"><h2>Алдсан картаа давтах</h2><p>Алдсан картыг өнөөдөр, бас маргааш давтана.</p><a class="button primary" href="#quiz/review">Давтах · ${reviews().length}</a></div>
      <div class="panel"><h2>Дутуу үсгийг нөхөх</h2><div class="actions">${lessons.slice(0,2).map(l=>`<a class="button light" href="#quiz/${l.id}/picture">${l.name}</a>`).join('')}</div></div>
      <div class="panel"><h2>Холимог сорил</h2><p>Өөр өөр сэдвийн асуултаар давтаарай.</p><div class="actions">${quizLengths('all')}</div></div>
      <div class="panel"><h2>Тэмдэглэсэн карт</h2><p>Дахин харахаар хадгалсан картуудаа давтаарай.</p><a class="button light" href="#cards/saved">Хадгалсан карт</a></div>
    </div>
    <div class="section-head"><h2>Сэдвээр давтах</h2></div>
    <div class="resource-list">${lessons.map(lesson => `<div class="panel"><h3>${lesson.name}</h3><div class="actions lesson-actions"><a class="button light" href="#cards/${lesson.id}">Карт</a><a class="button light" href="#quiz/${lesson.id}">Сорил</a></div></div>`).join('')}</div>
    </section>`;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function answer(item, lesson) {
  return lesson.id === 'numbers' ? item.reading : item.mn ?? item.reading;
}

function setupQuiz(id, count = 5, picture = false) {
  let questions;
  if (id==='review') {
    questions = shuffle(reviews()).map(({lesson,item})=>makeQuestion(item,lesson,allCards(lesson)));
  } else if (id === 'all') {
    questions = shuffle(lessons).slice(0,count).map(lesson => {
      const deck = allCards(lesson);
      return makeQuestion(shuffle(deck)[0], lesson, deck);
    });
  } else {
    const lesson = lookup(id);
    const deck = allCards(lesson);
    const pool = picture ? core(lesson) : deck;
    const priority = item => {
      const state = progress[savedKey(lesson,item)];
      if (state && (!state.correct || (state.due && state.due<=dayNumber()))) return 0;
      if (!state) return core(lesson).includes(item) ? 1 : 2;
      return 3;
    };
    const selected = shuffle(pool).sort((a,b)=>priority(a)-priority(b)).slice(0,count);
    questions = selected.map(item=>{
      if (!picture) return makeQuestion(item,lesson,deck);
      const {emoji,word,meaning} = item.picture;
      const options = shuffle(pool.filter(card=>card!==item)).slice(0,3).map(card=>card.jp);
      return {item,lesson,correct:item.jp,choices:shuffle([item.jp,...options]),prompt:emoji+' '+word.replace(item.jp,'〇'),hint:meaning+' · Дутуу үсгийг нөхөөрэй.'};
    });
    const extra = shuffle(deck).slice(0,count-questions.length);
    questions.push(...extra.map(item=>makeQuestion(item, lesson, deck, true)));
    questions = shuffle(questions);
  }
  session = {questions, index:0, score:0, selected:null, initial:questions.length, count, picture};
}

function makeQuestion(item, lesson, deck, reverse = false) {
  const peers = deck.filter(candidate => Boolean(candidate.mn) === Boolean(item.mn));
  const getAnswer = reverse ? learnerText : candidate => answer(candidate, lesson);
  const correct = getAnswer(item);
  const alternatives = [...new Set(peers.map(getAnswer))].filter(option=>option!==correct);
  const reading = lesson.id === 'numbers' || !item.mn;
  return {
    item, lesson, correct, reverse,
    prompt: reverse ? item.mn : learnerText(item),
    hint: reverse ? 'Япон нэрийг сонгоорой.' : reading ? 'Зөв дуудлагыг сонгоорой.' : 'Зөв утгыг сонгоорой.',
    choices:shuffle([correct,...shuffle(alternatives).slice(0,3)]),
  };
}

function showQuiz(id) {
  const lesson = lookup(id);
  const back = lesson ? '#lesson/'+id : '#practice';
  const header = `<a class="back" href="${back}">${lesson ? 'Хичээлдээ буцах' : 'Давтлага руу буцах'}</a><h1>${lesson ? lesson.name+' · Сорил' : id==='review'?'Алдсан картаа давтах':'Холимог сорил'}</h1>`;
  if (!session) {
    view.innerHTML = `<section class="study">${header}<div class="panel">
      <p class="quiet">Асуултын тоогоо сонгоорой.</p><div class="actions lesson-actions">${quizLengths(id)}</div>
      </div></section>`;
    return;
  }
  const {questions, index, score, selected} = session;
  if (!questions.length || index === questions.length) {
    const message = !questions.length ? 'Өнөөдөр давтах карт алга.' : lesson ? (isDone(lesson)?'Хичээл дууслаа!':learned(lesson)+' / '+core(lesson).length+' зөв хариулсан.') : 'Давтлага дууслаа.';
    view.innerHTML = `<section class="study">${header}<div class="panel">${questions.length?`<p>Эхний оролдлого</p><p class="prompt">${score} / ${session.initial}</p>`:''}
      <p class="quiet">${message}</p>
      <div class="actions lesson-actions">${id==='review'?'<a class="button light" href="#practice">Давтлага</a>':button('Дахин оролдох','restart','primary')+`<a class="button light" href="#quiz/${id}">Асуултын тоо солих</a>`}</div></div></section>`;
    return;
  }
  const question = questions[index];
  view.innerHTML = `<section class="study">${header}<div class="panel">
    <div class="progress-label"><span>${question.retry?'Давтлага':'Асуулт'} ${index+1} / ${questions.length}</span><span>${score} зөв</span></div>
    <progress aria-label="Сорилын ахиц" value="${index+1}" max="${questions.length}"></progress>
    <p class="quiet lesson-actions">${question.hint}</p>
    <div class="prompt" lang="${question.reverse?'mn':'ja'}">${question.prompt}</div>
    <div class="choices">${question.choices.map((choice, i) => {
      const state = selected === null ? '' : choice === question.correct ? ' correct' : selected === i ? ' wrong' : '';
      return `<button class="choice${state}" data-act="choose" data-index="${i}" ${selected!==null?'disabled':''}>${choice}</button>`;
    }).join('')}</div>
    <p class="feedback" role="status">${selected === null ? '' : question.choices[selected] === question.correct ? 'Зөв байна!' : 'Зөв хариулт — '+question.correct}</p>
    <div class="actions">${selected === null ? '' : button(index===questions.length-1?'Үр дүн харах':'Дараагийн асуулт','quiz-next','primary')+button(playIcon+' Сонсох','quiz-say')}</div>
    </div></section>`;
}

function savedKey(lesson, item) {
  return lesson.id + ':' + item.jp;
}

function setupCards(id) {
  const stored = read('cards', []);
  const pool = id === 'saved' ? lessons : [lookup(id)];
  const cards = pool.flatMap(lesson => allCards(lesson).map(item => ({lesson, item})));
  session = {cards:shuffle(id === 'saved' ? cards.filter(({lesson,item})=>stored.includes(savedKey(lesson,item))) : cards),index:0,flipped:false};
}

function showCards(id) {
  const {cards, index, flipped} = session;
  const lesson = lookup(id);
  const back = lesson ? '#lesson/'+id : '#practice';
  const header = `<a class="back" href="${back}">${lesson ? 'Хичээлдээ буцах' : 'Давтлага руу буцах'}</a><h1>${lesson ? lesson.name+' · Карт' : 'Тэмдэглэсэн карт'}</h1>`;
  if (!cards.length) {
    view.innerHTML = `<section class="study">${header}<p class="panel">Тэмдэглэсэн карт байхгүй байна. Сэдвийн картаас «Тэмдэглэх» дээр дарж хадгалаарай.</p></section>`;
    return;
  }
  const entry = cards[index];
  const item = entry.item;
  const marked = read('cards', []).includes(savedKey(entry.lesson,item));
  view.innerHTML = `<section class="study">${header}<div class="panel">
    <div class="progress-label"><span>Карт ${index+1} / ${cards.length}</span><span>${entry.lesson.name}</span></div>
    <button class="flash" data-act="flip" aria-pressed="${flipped}"><strong class="prompt" lang="ja">${learnerText(item)}</strong>
      <span class="answer">${flipped ? (item.reading === learnerText(item) && item.mn ? item.mn : item.reading + (item.mn && item.mn!==item.jp ? ' · '+item.mn : '')) : 'Хариултыг харах'}</span></button>
    <div class="actions">${button('Өмнөх','prev')}${button('Дараах','next','primary')}${button(playIcon+' Сонсох','card-say')}${button(marked?'✓ Тэмдэглэсэн':'Тэмдэглэх','mark')}</div>
    </div></section>`;
}

function showJapan() {
  const stories = [
    {
      topic:'Соёл', title:'Гутлаа хаана тайлах вэ?',
      alt:'Япон айлын үүдэнд гутал, дотор углааш хоёр өөр түвшинд байна',
      text:'Япон айлд орохдоо үүдний намхан хэсэгт гутлаа тайлж, хажуу тийш нь цэгцэлж тавина. Гэрийн эзэн углааш өгсөн ч татами дэвссэн өрөөнд орохдоо углаашаа тайлдаг.',
      phrase:'おじゃまします。', meaning:'Айлд орохдоо «Орж болох уу?» гэж мэндчилнэ.',
      sources:[['JNTO · Ёс заншил','https://www.japan.travel/en/guide/understanding-and-mastering-japanese-manners-and-etiquette/']]
    },
    {
      topic:'Өдөр тутмын амьдрал', title:'Өглөөний Токио',
      alt:'Хөл хөдөлгөөнтэй тавцан руу галт тэрэг орж ирж байна',
      text:'Токиод өглөөний 7:30–9:30 орчимд сургууль, ажилдаа яваа хүмүүсээр метро дүүрдэг. Шахцалдаан дунд буух хаалга руу дөхөхөд ч амаргүй. Буудал чинь ойртвол ингэж хэлээрэй.',
      phrase:'すみません、おります。', meaning:'Уучлаарай, би буух гэсэн юм.',
      sources:[['GO TOKYO · Метро','https://www.gotokyo.org/en/plan/getting-around/subways/index.html']]
    },
    {
      topic:'Хоол', title:'Онигиригийн дотор юу байдаг вэ?',
      alt:'Норигоор ороосон гурвалжин онигири, дотор нь яргай загас харагдана',
      text:'Онигири гэдэг нь агшаасан будааг базаж хэлбэр оруулсан зууш юм. Дэлгүүрт гаднаасаа ижилхэн харагдах хоёр онигиригийн нэг нь яргай загастай, нөгөө нь даршилсан чавгатай байж болно.',
      phrase:'なにが はいっていますか。', meaning:'Дотор нь юу байгаа вэ?',
      sources:[['JNTO · Дэлгүүрийн зууш','https://www.japan.travel/en/my/muslim-guide/travel-ideas/conbini-a-one-stop-shop-for-food-and-amenities/']]
    },
    {
      topic:'Баяр ёслол', title:'Аоморигийн гэрэлт аваргууд',
      alt:'Нэбута баярын жагсаалын дунд гэрэлтсэн аварга дүр',
      text:'Зуны орой Аоморигийн Нэбута баяраар дотроосоо гэрэлтдэг аварга том дүрсүүдийг гудамжаар түрж явдаг. Зарим нь есөн метр өргөн, таван метр өндөр хүрдэг. Нутгийн багууд нэг ийм бүтээлийн загварыг гаргаж, урлахад бүтэн жил зарцуулдаг.',
      phrase:'おおきいですね！', meaning:'Ямар том юм бэ!',
      sources:[['JNTO · Нэбута баяр','https://www.japan.travel/en/spot/465/']]
    },
    {
      topic:'Сургууль ба ажил', title:'Хамтдаа хийх ажил',
      alt:'Хоёр сурагч ширээнүүдийн дундуур ангиа шүүрдэж байна',
      text:'Японы олон сургуульд сурагчид ангиа хамтдаа цэвэрлэж, ажлаа хувааж авдаг. Шинэ сургуульд эсвэл ажилд ороод япон хэлээр хурдан өгсөн зааврыг нэг сонсоод ойлгоход хэцүү байж болно. Ийм үед дахин хэлж өгөхийг хүсээрэй.',
      phrase:'もういちど おねがいします。', meaning:'Дахиад нэг удаа хэлж өгнө үү.',
      sources:[['JNTO · Сургуулийн амьдрал','https://education.jnto.go.jp/en/school-in-japan/school-life-in-japan/cleaning-time-at-japanese-schools/'],['Ажлын талаарх олон хэлний зөвлөгөө','https://www.check-roudou.mhlw.go.jp/foreign_workers/']]
    }
  ];
  view.innerHTML = `<section class="japan-page"><h1>Японтой танилцъя</h1>
    <div class="japan-grid">${stories.map((story,i)=>`<article class="panel japan-card">
      <div class="japan-art scene-${i}" role="img" aria-label="${story.alt}"></div>
      <div class="japan-copy"><p class="eyebrow">${story.topic}</p><h2>${story.title}</h2>
      <p>${story.text}</p>
      <button class="japan-phrase" data-act="japan-say"><strong lang="ja">${story.phrase}</strong><span aria-hidden="true">♪</span><span>${story.meaning}</span></button>
      <div class="japan-credit">${story.sources.map(([name,url])=>`<a href="${url}" target="_blank" rel="noopener noreferrer">${name}</a>`).join(' · ')}
      <small>Зургийг «Нижи»-д зориулан OpenAI ImageGen-ээр бүтээв.</small></div></div>
    </article>`).join('')}</div></section>`;
}

function route() {
  const [page, id, count] = (location.hash.slice(1) || 'home').split('/');
  const section = ['quiz','cards','practice'].includes(page) ? 'practice' : page==='japan' ? 'japan' : 'home';
  document.querySelectorAll('nav a').forEach(link => {
    if (link.dataset.section === section) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  return {page,id,count};
}

function render() {
  const {page,id,count} = route();
  group = 0;
  if (page === 'lesson' && lookup(id)) showLesson(lookup(id));
  else if (page === 'quiz' && (id === 'all' || id==='review' || lookup(id))) {
    session = null;
    if (id==='review') setupQuiz(id);
    else if (count==='picture' && lookup(id)?.kana) setupQuiz(id,5,true);
    else if (count === '5' || count === '10') setupQuiz(id, Number(count));
    showQuiz(id);
  }
  else if (page === 'cards' && (id === 'saved' || lookup(id))) { setupCards(id); showCards(id); }
  else if (page === 'practice') practice();
  else if (page === 'japan') showJapan();
  else home();
  if (page==='resources') document.querySelector('#resources').scrollIntoView?.();
  else window.scrollTo(0,0);
  const heading = view.querySelector('h1');
  heading.tabIndex = -1;
  if (location.hash) heading.focus({preventScroll:true});
}

view.addEventListener('click', event => {
  const control = event.target.closest('[data-act]');
  if (!control) return;
  const {act,index} = control.dataset;
  const {id} = route();
  const lesson = lookup(id);
  if (act === 'mini-choose' && miniGame.selected === null) {
    miniGame.selected = control.dataset.value;
    const q = miniGame.questions[miniGame.index];
    record(q.lesson,q.item,miniGame.selected===q.item.reading);
    if (miniGame.selected === miniGame.questions[miniGame.index].item.reading) miniGame.score++;
    renderMiniGame('mini-next');
  }
  if (act === 'mini-say') speak(miniGame.questions[miniGame.index].item.jp);
  if (act === 'mini-next') {
    miniGame.index++;
    miniGame.selected = null;
    renderMiniGame(miniGame.index === miniGame.questions.length ? 'mini-restart' : 'mini-choose');
  }
  if (act === 'mini-restart') {
    startMiniGame();
    renderMiniGame('mini-choose');
  }
  if (act === 'phrase') speak(phrase.jp);
  if (act === 'japan-say') speak(control.querySelector('strong').textContent);
  if (act === 'group') {
    group = Number(index);
    view.querySelectorAll('[data-act="group"]').forEach((tab,i)=>tab.setAttribute('aria-pressed',i===group));
    renderRows(lesson);
  }
  if (act === 'say') {
    const item = lesson.groups[group][1][Number(index)];
    if (item.picture) document.querySelector('#example').innerHTML = pictureExample(item);
    speak(lesson.kana ? item.jp : item.reading);
  }
  if (act === 'restart') { setupQuiz(id, session.count,session.picture); showQuiz(id); view.querySelector('.choice').focus(); }
  if (act === 'choose' && session.selected === null) {
    const question = session.questions[session.index];
    session.selected = Number(index);
    const correct = question.choices[session.selected] === question.correct;
    record(question.lesson,question.item,correct);
    if (correct && !question.retry) session.score++;
    if (!correct && !question.retry) {
      session.questions.splice(session.index+3,0,{...question,retry:true,hint:'Давтлага · '+question.hint,choices:shuffle(question.choices)});
    }
    showQuiz(id);
    view.querySelector('[data-act="quiz-next"]').focus();
  }
  if (act === 'quiz-say') {
    const {item,lesson: subject} = session.questions[session.index];
    speak(subject.kana ? item.jp : item.reading);
  }
  if (act === 'quiz-next') {
    session.index++;
    session.selected = null;
    showQuiz(id);
    view.querySelector('.choice,[data-act="restart"],.back').focus();
  }
  if (['next','prev','flip','card-say','mark'].includes(act)) {
    const {cards} = session;
    const {item,lesson: subject} = cards[session.index];
    if (act === 'card-say') { speak(subject.kana ? item.jp : item.reading); return; }
    if (act === 'mark') {
      const stored = new Set(read('cards', []));
      const key = savedKey(subject,item);
      if (stored.has(key)) stored.delete(key); else stored.add(key);
      save('cards', [...stored]);
    }
    if (act === 'next' || act === 'prev') {
      session.index = (session.index+cards.length+(act==='next'?1:-1))%cards.length;
      session.flipped = false;
    }
    if (act === 'flip') session.flipped = !session.flipped;
    showCards(id);
    view.querySelector('[data-act="'+act+'"]').focus();
  }
});

document.querySelector('#share').addEventListener('click', () => {
  const link = new URL(location.href);
  link.hash = '';
  link.search = '';
  const field = document.querySelector('#share-link');
  const qr = document.querySelector('#qr');
  const download = document.querySelector('#qr-download');
  field.value = link.href;
  qr.replaceChildren();
  download.hidden = true;
  if (/^https?:$/.test(link.protocol) && !['localhost','127.0.0.1','[::1]'].includes(link.hostname)) {
    try {
      const canvas = drawQr(link.href);
      qr.append(canvas);
      download.href = canvas.toDataURL('image/png');
      download.hidden = false;
    } catch {
      qr.textContent = 'QR код бэлдэж чадсангүй. Линкийг хуулж болно.';
    }
  } else qr.textContent = 'Сайтыг нийтэлсний дараа энд QR код гарна.';
  dialog.showModal();
});

document.querySelector('#copy').addEventListener('click', async event => {
  const field = document.querySelector('#share-link');
  try {
    await navigator.clipboard.writeText(field.value);
    const label = event.target;
    label.textContent = 'Хуулсан ✓';
    setTimeout(()=>{ label.textContent = 'Линк хуулах'; },1800);
  } catch {
    field.focus();
    field.select();
  }
});

window.addEventListener('hashchange', render);
render();
