/**
 * 商品マスタ
 *
 * 項目立てはアーティファクト①商品ページに準拠：
 *   学名 ／ 鉢サイズ ／ 高さ ／ 置き場所 ／ 水やり ／ ひとこと
 *
 * 商品QRの遷移先は /products/<id>。id はスマレジ商品コードと対応させる前提
 * （SPEC T-5 は未確定のため、当面このスラッグを唯一の識別子として扱う）。
 */

export type Product = {
  id: string;
  name: string;
  latin: string;
  price: number;
  potSize: string;
  height: string;
  place: string;
  water: string;
  /** 育て方のひとこと。無人店ではこれが接客の代わりになる */
  story: string;
  stock: number;
  image?: string;
};

export const PRODUCTS: Product[] = [
  /* ---------- 2026-12 佐賀駅 追加入荷（12） ---------- */
  {
    id: "monstera-2680",
    name: "モンステラ",
    latin: "Monstera deliciosa",
    price: 2680,
    potSize: "鉢植え",
    height: "—",
    place: "明るい室内（レースカーテン越し）",
    water: "土の表面が乾いたら たっぷり。冬はひかえめに",
    story:
      "切れこみの入った大きな葉が、お部屋をぐっと明るくしてくれる人気の観葉植物。寒さが苦手なので、冬は10℃以上の部屋で育ててください。",
    stock: 16,
  },
  /* ---------- 2026-12 佐賀駅 追加入荷（11） ---------- */
  {
    id: "nagi",
    name: "ナギ",
    latin: "Nageia nagi",
    price: 1180,
    potSize: "鉢植え",
    height: "—",
    place: "明るい室内〜半日陰。屋外でも育つ",
    water: "土の表面が乾いたら たっぷり",
    story:
      "神社の御神木としても親しまれる縁起木。「凪（なぎ）」に通じることから、穏やかな毎日を願うお守りの木とされています。葉は縦にさけにくく、丈夫で育てやすい木です。",
    stock: 8,
  },
  {
    id: "benjamin-baroque-m",
    name: "ベンジャミン・バロック",
    latin: "Ficus benjamina 'Baroque'",
    price: 1180,
    potSize: "鉢植え",
    height: "—",
    place: "明るい室内（レースカーテン越し）",
    water: "土の表面が乾いたら たっぷり。冬はひかえめに",
    story:
      "葉がくるんと丸まる、ちょっと変わったベンジャミン。置き場所を急に変えると葉を落としやすいので、気に入った場所に落ち着かせてあげてください。",
    stock: 8,
  },
  /* ---------- 2026-12 佐賀駅 追加入荷（10） ---------- */
  {
    id: "platycerium",
    name: "コウモリラン",
    latin: "Platycerium",
    price: 1980,
    potSize: "鉢植え",
    height: "—",
    place: "明るい室内（レースカーテン越し）・風通しのよい場所",
    water: "植えこみ材が乾いたら たっぷり。葉水も好き",
    story:
      "鹿の角のように広がる葉がかっこいい、ビカクシダの仲間。根元の丸い貯水葉は茶色くなっても自然な姿なので、そのままで大丈夫です。冬は10℃以上の部屋で。",
    stock: 40,
    image: "/images/products/platycerium.jpg",
  },
  /* ---------- 2026-12 佐賀駅 追加入荷（9）お正月 ---------- */
  {
    id: "philodendron",
    name: "フィロデンドロン",
    latin: "Philodendron",
    price: 1480,
    potSize: "鉢植え",
    height: "—",
    place: "明るい室内（レースカーテン越し）",
    water: "土の表面が乾いたら たっぷり。冬はひかえめに",
    story:
      "つやのある葉が育つほど大きく広がる、熱帯生まれの観葉植物。寒さが苦手なので、冬は窓ぎわの冷えこみに気をつけてください。",
    stock: 8,
    image: "/images/products/philodendron.jpg",
  },
  {
    id: "kokedama-davallia",
    name: "苔玉ダバリア",
    latin: "Davallia (Kokedama)",
    price: 980,
    potSize: "苔玉",
    height: "—",
    place: "明るい日陰・室内向き",
    water: "苔玉が軽くなったら、バケツの水に5〜10分ひたす",
    story:
      "ころんとした苔玉から、ふさふさの根茎と細かな葉がのぞくダバリア。器や小皿にのせて、机の上で気軽に楽しめます。",
    stock: 8,
    image: "/images/products/kokedama-davallia.jpg",
  },
  {
    id: "kuwazuimo",
    name: "クワズイモ",
    latin: "Alocasia odora",
    price: 1180,
    potSize: "鉢植え",
    height: "—",
    place: "明るい室内（直射日光はさける）",
    water: "土の表面が乾いたら たっぷり。冬はひかえめに",
    story:
      "太い幹と、大きなハート形の葉が南国らしい存在感。寒さには弱いので、冬は10℃以上の部屋で育ててください。",
    stock: 8,
    image: "/images/products/kuwazuimo.jpg",
  },
  {
    id: "shimekazari-3480",
    name: "しめ飾り",
    latin: "Shimekazari",
    price: 3480,
    potSize: "お正月飾り",
    height: "—",
    place: "玄関・門まわり",
    water: "水やりは不要です",
    story:
      "新しい年の神さまをお迎えする、お正月のしめ飾り。12月28日ごろまでに飾り、松の内が明けたら外すのが目安です。",
    stock: 8,
  },
  {
    id: "shimekazari-3680",
    name: "しめ飾り",
    latin: "Shimekazari",
    price: 3680,
    potSize: "お正月飾り",
    height: "—",
    place: "玄関・門まわり",
    water: "水やりは不要です",
    story:
      "新しい年の神さまをお迎えする、お正月のしめ飾り。12月28日ごろまでに飾り、松の内が明けたら外すのが目安です。",
    stock: 8,
  },
  /* ---------- 2026-11 佐賀駅 追加入荷（8） ---------- */
  {
    id: "davallia",
    name: "ダバリア",
    latin: "Davallia",
    price: 980,
    potSize: "鉢植え",
    height: "—",
    place: "明るい日陰・室内向き",
    water: "土の表面が乾いたら たっぷり。葉水も好き",
    story:
      "細かく切れこんだ葉と、鉢からはい出すふさふさの根茎がかわいいシダの仲間。乾燥が苦手なので、ときどき霧吹きをしてあげてください。",
    stock: 20,
  },
  {
    id: "tokiwashinobu-1180",
    name: "トキワシノブ",
    latin: "Humata tyermannii",
    price: 1180,
    potSize: "鉢植え",
    height: "—",
    place: "明るい日陰・室内向き",
    water: "土の表面が乾いたら たっぷり。葉水も好き",
    story:
      "鉢のふちからのぞく、白くふさふさした根茎が魅力のシダ。湿り気のある空気が好きです。",
    stock: 20,
  },
  /* ---------- 2026-11 佐賀駅 追加入荷（7） ---------- */
  {
    id: "pilea-m",
    name: "ピレア・ペペロミオイデス",
    latin: "Pilea peperomioides",
    price: 1180,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり",
    story:
      "まるいコインのような葉が、くるくると茎から広がります。ときどき鉢を回して、まんべんなく光を当てると形よく育ちます。",
    stock: 10,
    image: "/images/products/pilea-m.jpg",
  },
  {
    id: "pachira-figure-s",
    name: "パキラ（フィギュア付き）",
    latin: "Pachira glabra",
    price: 1180,
    potSize: "Sサイズ（当店で植え込み）",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。冬は控えめに",
    story:
      "小さなフィギュアをそえた、当店で植え込みのミニパキラ。デスクや窓辺に、ちいさな物語をどうぞ。",
    stock: 10,
    image: "/images/products/pachira-figure-s.jpg",
  },
  {
    id: "gajumaru-figure-s",
    name: "ガジュマル（フィギュア付き）",
    latin: "Ficus microcarpa",
    price: 1180,
    potSize: "Sサイズ（当店で植え込み）",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。冬は控えめに",
    story:
      "小さなフィギュアをそえた、当店で植え込みのミニガジュマル。ぷっくりした根もとで、フィギュアがひと休みしています。",
    stock: 10,
    image: "/images/products/gajumaru-figure-s.jpg",
  },
  /* ---------- 2026-11 佐賀駅 追加入荷（6） ---------- */
  {
    id: "sugarvine-m",
    name: "シュガーバイン",
    latin: "Parthenocissus 'Sugar Vine'",
    price: 1180,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり",
    story:
      "手のひらのような5枚の小さな葉が、つるに沿ってやさしく広がります。棚の上から垂らして飾るのもおすすめです。",
    stock: 10,
    image: "/images/products/sugarvine-m.jpg",
  },
  {
    id: "mini-cactus",
    name: "ミニサボテン",
    latin: "Cactaceae",
    price: 580,
    potSize: "ミニ鉢",
    height: "—",
    place: "明るい窓辺（日当たりが好き）",
    water: "土がしっかり乾いてから。冬は月1回ほど",
    story:
      "手のひらにのる小さなサボテン。日当たりのよい窓辺で、水は控えめに育てるのがコツです。",
    stock: 10,
  },
  {
    id: "usneoides-m",
    name: "ウスネオイデス",
    latin: "Tillandsia usneoides",
    price: 980,
    potSize: "Mサイズ",
    height: "—",
    place: "明るく風通しのよい室内（直射日光は避ける）",
    water: "週2〜3回、全体がしっとりするまで霧吹き",
    story:
      "土のいらないエアプランツ。銀色の細い葉がふわふわと垂れ下がります。霧吹きのあとは、よく乾かしてあげてください。",
    stock: 10,
    image: "/images/products/usneoides-m.jpg",
  },
  /* ---------- 2026-11 佐賀駅 追加入荷（5）クリスマス ---------- */
  {
    id: "poinsettia-m",
    name: "ポインセチア",
    latin: "Euphorbia pulcherrima",
    price: 980,
    potSize: "Mサイズ",
    height: "—",
    place: "明るく暖かい室内（10℃以上・暖房の風が直接当たらない場所）",
    water: "土の表面が乾いたら たっぷり。受け皿の水は捨てる",
    story:
      "冬を彩る赤い葉（苞）が主役のクリスマスの定番。寒さが苦手なので、明るい窓辺の暖かい場所に置くと長く楽しめます。",
    stock: 20,
    image: "/images/products/poinsettia-m.jpg",
  },
  {
    id: "poinsettia-l",
    name: "ポインセチア",
    latin: "Euphorbia pulcherrima",
    price: 1980,
    potSize: "Lサイズ",
    height: "—",
    place: "明るく暖かい室内（10℃以上・暖房の風が直接当たらない場所）",
    water: "土の表面が乾いたら たっぷり。受け皿の水は捨てる",
    story:
      "冬を彩る赤い葉（苞）が主役のクリスマスの定番。寒さが苦手なので、明るい窓辺の暖かい場所に置くと長く楽しめます。",
    stock: 20,
  },
  /* ---------- 2026-11 佐賀駅 追加入荷（4） ---------- */
  {
    id: "euphorbia-oncoclada-s",
    name: "ユーフォルビア オンコクラータ",
    latin: "Euphorbia oncoclada",
    price: 1480,
    potSize: "Sサイズ",
    height: "—",
    place: "明るい窓辺（日当たりが好き）",
    water: "春〜秋は土がしっかり乾いてから。冬は控えめに",
    story:
      "鉛筆のような細い茎がつながって伸びる、ユニークな姿の多肉植物。乾かし気味に育てるのがコツです。",
    stock: 10,
    image: "/images/products/euphorbia-oncoclada-s.jpg",
  },
  {
    id: "monstera-thai-constellation",
    name: "モンステラ タイコンステレーション",
    latin: "Monstera deliciosa 'Thai Constellation'",
    price: 3680,
    potSize: "4号（直径12cm）",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり",
    story:
      "星を散らしたようなクリーム色の斑が入る、人気のモンステラ。一枚ごとに斑の出方が違うので、お気に入りの一鉢を選んでください。",
    stock: 10,
    image: "/images/products/monstera-thai-constellation.jpg",
  },
  {
    id: "gymnocalycium-hydro-s",
    name: "ギムノカリキウム 水耕栽培",
    latin: "Gymnocalycium",
    price: 1980,
    potSize: "Sサイズ",
    height: "—",
    place: "明るい窓辺（日当たりが好き）",
    water: "根の先が少し浸かるくらいの水を。2週間に1回ほど入れ替え",
    story:
      "土を使わない水耕栽培のサボテン。透明な容器から根の様子も楽しめます。水は少なめ、日当たりのよい場所でどうぞ。",
    stock: 10,
    image: "/images/products/gymnocalycium-hydro-s.jpg",
  },
  {
    id: "gymnocalycium-hydro-m",
    name: "ギムノカリキウム 水耕栽培",
    latin: "Gymnocalycium",
    price: 2980,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい窓辺（日当たりが好き）",
    water: "根の先が少し浸かるくらいの水を。2週間に1回ほど入れ替え",
    story:
      "土を使わない水耕栽培のサボテン。透明な容器から根の様子も楽しめます。水は少なめ、日当たりのよい場所でどうぞ。",
    stock: 10,
    image: "/images/products/gymnocalycium-hydro-m.jpg",
  },
  /* ---------- 2026-11 佐賀駅 追加入荷（3） ---------- */
  {
    id: "pothos-enjoy",
    name: "ポトス エンジョイ",
    latin: "Epipremnum aureum 'N'Joy'",
    price: 1180,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり",
    story:
      "白い斑がくっきり入る、小さめの葉のポトス。つるが伸びてきたら、棚の上から垂らして楽しんでください。",
    stock: 10,
    image: "/images/products/pothos-enjoy.jpg",
  },
  {
    id: "gajumaru-3480",
    name: "ガジュマル",
    latin: "Ficus microcarpa",
    price: 3480,
    potSize: "鉢植え",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。冬は控えめに",
    story:
      "ぷっくりした根がかわいい、沖縄では「精霊が宿る木」と呼ばれる縁起もの。丈夫で育てやすく、贈りものにもおすすめです。",
    stock: 10,
    image: "/images/products/gajumaru-3480.jpg",
  },
  /* ---------- 2026-11 佐賀駅 追加入荷（2） ---------- */
  {
    id: "euphorbia-obesa",
    name: "ユーフォルビア・オベサ",
    latin: "Euphorbia obesa",
    price: 1680,
    potSize: "鉢植え",
    height: "—",
    place: "明るい窓辺（日当たりが好き）",
    water: "春〜秋は土がしっかり乾いてから。冬は断水気味に",
    story:
      "まんまるの姿から「野球ボール」とも呼ばれる多肉植物。よく日に当てて、乾かし気味に育てるのがコツです。",
    stock: 15,
    image: "/images/products/euphorbia-obesa.jpg",
  },
  /* ---------- 2026-11 佐賀駅 追加入荷 ----------
   * 価格：Sサイズ 980円／Mサイズ 1,180円／アスプレニウム 2,480円／トキワシノブ 1,980円
   * 高さは未計測のため「—」。stock は入荷数。 */
  {
    id: "asplenium",
    name: "アスプレニウム エメラルドウェーブ",
    latin: "Asplenium nidus 'Emerald Wave'",
    price: 2480,
    potSize: "鉢植え",
    height: "—",
    place: "明るい日陰（強い日差しは苦手）",
    water: "土の表面が乾いたら たっぷり。ときどき葉水を",
    story:
      "波打つ葉がきれいなシダの仲間。葉に霧吹きをしてあげると、つやつやの緑が長もちします。",
    stock: 2,
    image: "/images/products/asplenium.jpg",
  },
  {
    id: "tokiwashinobu",
    name: "トキワシノブ",
    latin: "Humata tyermannii",
    price: 1980,
    potSize: "鉢植え",
    height: "—",
    place: "明るい日陰・室内向き",
    water: "土の表面が乾いたら たっぷり。葉水も好き",
    story:
      "鉢のふちからのぞく、白くふさふさした根茎が魅力のシダ。湿り気のある空気が好きです。",
    stock: 2,
    image: "/images/products/tokiwashinobu.jpg",
  },
  {
    id: "gajumaru-s",
    name: "ガジュマル",
    latin: "Ficus microcarpa",
    price: 980,
    potSize: "Sサイズ（当店で植え込み）",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。冬は控えめに",
    story:
      "ぷっくりした根がかわいい、沖縄では「精霊が宿る木」と呼ばれる縁起もの。丈夫で育てやすい一鉢です。",
    stock: 10,
    image: "/images/products/gajumaru-s.jpg",
  },
  {
    id: "pachira-s",
    name: "パキラ",
    latin: "Pachira glabra",
    price: 980,
    potSize: "Sサイズ（当店で植え込み）",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。冬は控えめに",
    story:
      "手のひらのような葉を広げる定番の観葉植物。伸びたら切り戻して、好みの形に育てられます。",
    stock: 6,
    image: "/images/products/pachira-s.jpg",
  },
  {
    id: "peperomia-s",
    name: "ペペロミア",
    latin: "Peperomia",
    price: 980,
    potSize: "Sサイズ（当店で植え込み）",
    height: "—",
    place: "明るい日陰・室内向き",
    water: "土がしっかり乾いてから",
    story:
      "肉厚の葉に水をためこむタイプ。乾かし気味に育てるのが長もちのコツです。",
    stock: 4,
    image: "/images/products/peperomia-s.jpg",
  },
  {
    id: "gajumaru-m",
    name: "ガジュマル",
    latin: "Ficus microcarpa",
    price: 1180,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。冬は控えめに",
    story:
      "ぷっくりした根がかわいい、沖縄では「精霊が宿る木」と呼ばれる縁起もの。丈夫で育てやすい一鉢です。",
    stock: 4,
    image: "/images/products/gajumaru-m.jpg",
  },
  {
    id: "sansevieria-m",
    name: "サンスベリア",
    latin: "Sansevieria trifasciata",
    price: 1180,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい場所・日陰でも可",
    water: "乾かし気味に。冬は月1回ほど",
    story:
      "水やりを忘れても平気なくらい丈夫です。すっと立つ葉が、置くだけで空気を引きしめてくれます。",
    stock: 3,
    image: "/images/products/sansevieria-m.jpg",
  },
  {
    id: "peperomia-m",
    name: "ペペロミア",
    latin: "Peperomia",
    price: 1180,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい日陰・室内向き",
    water: "土がしっかり乾いてから",
    story:
      "肉厚の葉に水をためこむタイプ。乾かし気味に育てるのが長もちのコツです。",
    stock: 4,
    image: "/images/products/peperomia-m.jpg",
  },
  {
    id: "asparagus-m",
    name: "アスパラガス",
    latin: "Asparagus setaceus",
    price: 1180,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。乾かしすぎに注意",
    story:
      "霧のようにふわふわの葉。乾燥が苦手なので、ときどき霧吹きをしてあげると元気に育ちます。",
    stock: 3,
    image: "/images/products/asparagus-m.jpg",
  },
  {
    id: "cordyline-m",
    name: "コルジリネ",
    latin: "Cordyline fruticosa",
    price: 1180,
    potSize: "Mサイズ",
    height: "—",
    place: "明るい室内（日に当てると色が冴えます）",
    water: "土の表面が乾いたら たっぷり",
    story:
      "赤や黄色の葉色が一鉢ごとに少しずつ違います。お気に入りの色を選んでください。",
    stock: 4,
    image: "/images/products/cordyline-m.jpg",
  },
  /* ---------- 2026-11 佐賀駅 初回入荷 ----------
   * 価格：Sサイズ（当店で植え込み）980円／Mサイズ 1,180円／Mのペペロミア 1,680円／ヒボタン 980円
   * 高さは入荷時の写真からの目安。stock は初回の陳列数。 */
  {
    id: "hibotan",
    name: "ヒボタン",
    latin: "Gymnocalycium mihanovichii",
    price: 980,
    potSize: "ミニ鉢",
    height: "約15cm",
    place: "明るい窓辺（日当たりが好き）",
    water: "土が乾いて数日たってから。冬は月1回ほど",
    story:
      "上の赤い玉がヒボタン、下の緑は台木のサボテン。接ぎ木でいっしょに育っています。よく日に当てると色が長もちします。",
    stock: 10,
    image: "/images/products/hibotan.jpg",
  },
  {
    id: "peperomia",
    name: "ペペロミア",
    latin: "Peperomia argyreia",
    price: 1680,
    potSize: "Mサイズ",
    height: "約25cm",
    place: "明るい日陰・室内向き",
    water: "土がしっかり乾いてから",
    story:
      "スイカの皮のような葉もようから「スイカペペ」とも。葉に水をためこむので、乾かし気味が長もちのコツです。",
    stock: 4,
    image: "/images/products/peperomia.jpg",
  },
  {
    id: "ficus-ruby",
    name: "ゴムの木 ルビー",
    latin: "Ficus elastica 'Ruby'",
    price: 1180,
    potSize: "Mサイズ",
    height: "約35cm",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり",
    story:
      "新しい葉ほどピンクが濃く出ます。明るい場所に置くと、色がきれいにのってきます。",
    stock: 4,
    image: "/images/products/ficus-ruby.jpg",
  },
  {
    id: "schefflera",
    name: "シェフレラ",
    latin: "Schefflera arboricola",
    price: 1180,
    potSize: "Mサイズ",
    height: "約25cm",
    place: "明るい室内・日陰でも可",
    water: "土の表面が乾いたら たっぷり",
    story:
      "とても丈夫な斑入りのカポック。多少の水やり忘れでもへこたれない、はじめての方にもおすすめの一鉢です。",
    stock: 3,
    image: "/images/products/schefflera.jpg",
  },
  {
    id: "pachira",
    name: "パキラ",
    latin: "Pachira glabra",
    price: 1180,
    potSize: "Mサイズ",
    height: "約40cm",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。冬は控えめに",
    story:
      "ぷっくりした幹から手のひらのような葉を広げます。伸びたら切り戻して、好みの形に育てられます。",
    stock: 4,
    image: "/images/products/pachira.jpg",
  },
  {
    id: "asparagus",
    name: "アスパラガス",
    latin: "Asparagus setaceus",
    price: 980,
    potSize: "Sサイズ（当店で植え込み）",
    height: "約25cm",
    place: "明るい室内・レースカーテン越し",
    water: "土の表面が乾いたら たっぷり。乾かしすぎに注意",
    story:
      "霧のようにふわふわの葉。乾燥が苦手なので、ときどき霧吹きをしてあげると元気に育ちます。",
    stock: 2,
    image: "/images/products/asparagus.jpg",
  },
  {
    id: "cordyline",
    name: "コルジリネ",
    latin: "Cordyline fruticosa",
    price: 980,
    potSize: "Sサイズ（当店で植え込み）",
    height: "約20cm",
    place: "明るい室内（日に当てると色が冴えます）",
    water: "土の表面が乾いたら たっぷり",
    story:
      "赤や黄色の葉色が一鉢ごとに少しずつ違います。お気に入りの色を選んでください。",
    stock: 4,
    image: "/images/products/cordyline.jpg",
  },
  {
    id: "everfresh",
    name: "エバーフレッシュ",
    latin: "Cojoba arborea",
    price: 2800,
    potSize: "4号（直径12cm）",
    height: "約41cm",
    place: "明るい日陰・室内向き",
    water: "土の表面が乾いたら たっぷり",
    story:
      "夜になると葉を閉じて眠ります。日中の明るい窓辺に置いてあげると、朝きちんと開いてご挨拶を。",
    stock: 4,
  },
  {
    id: "monstera",
    name: "モンステラ",
    latin: "Monstera deliciosa",
    price: 1980,
    potSize: "4号（直径12cm）",
    height: "約38cm",
    place: "レースカーテン越しの光",
    water: "土の表面が乾いたら たっぷり",
    story:
      "大きな切れ込みの入った葉が一枚増えるたび、部屋の景色が変わります。育てやすさは折り紙つき。",
    stock: 5,
    image: "/images/monstera.jpg",
  },
  {
    id: "sansevieria",
    name: "サンスベリア",
    latin: "Sansevieria trifasciata",
    price: 1600,
    potSize: "3号（直径9cm）",
    height: "約25cm",
    place: "明るい場所・日陰でも可",
    water: "乾かし気味に。冬は月1回ほど",
    story:
      "水やりを忘れても平気なくらい丈夫です。すっと立つ葉が、置くだけで空気を引きしめてくれます。",
    stock: 3,
    image: "/images/products/sansevieria.jpg",
  },
  {
    id: "pothos",
    name: "ポトス",
    latin: "Epipremnum aureum",
    price: 980,
    potSize: "3号（直径9cm）",
    height: "約20cm",
    place: "レースカーテン越しの光",
    water: "土の表面が乾いたら たっぷり",
    story:
      "はじめての一鉢に。つるが伸びてきたら、棚の上から垂らして楽しんでください。",
    stock: 8,
  },
];

export function findProduct(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}
