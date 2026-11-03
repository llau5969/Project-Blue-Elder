import { L, T6 } from '@/lib/features';
import type { Lang } from '@/lib/data';

export type Cuisine = 'chinese' | 'mediterranean' | 'latin' | 'italian' | 'french';
export const cuisines: Cuisine[] = ['chinese', 'mediterranean', 'latin', 'italian', 'french'];

/** A line shown normally; `bp`/`dm` replace it when that option is on; `add` lines appear only in that mode. */
export interface Line { t?: T6; bp?: T6; dm?: T6; both?: T6; add?: 'bp' | 'dm' }
export interface Recipe {
  id: string;
  cuisine: Cuisine;
  icon: string;
  name: T6;
  servings: number;
  minutes: number;
  allergens: T6 | null;
  ingredients: Line[];
  steps: Line[];
}

export interface Prefs { bp: boolean; dm: boolean }
export interface Shown { text: string; tag: 'bp' | 'dm' | null }

export function resolveLines(lines: Line[], p: Prefs, lang: Lang): Shown[] {
  const out: Shown[] = [];
  for (const l of lines) {
    if (l.add) {
      if (p[l.add] && l.t) out.push({ text: l.t[lang], tag: l.add });
      continue;
    }
    if (p.bp && p.dm && l.both) out.push({ text: l.both[lang], tag: 'dm' });
    else if (p.dm && l.dm) out.push({ text: l.dm[lang], tag: 'dm' });
    else if (p.bp && l.bp) out.push({ text: l.bp[lang], tag: 'bp' });
    else if (l.t) out.push({ text: l.t[lang], tag: null });
  }
  return out;
}

const RICE = L('白飯 2 杯（煮熟，每人 1 杯）', '白饭 2 杯（煮熟，每人 1 杯）', '2 cups cooked white rice (1 cup per person)', '2 tazas de arroz blanco cocido (1 taza por persona)', '2 tasses de riz blanc cuit (1 tasse par personne)', '2 tazze di riso bianco cotto (1 tazza a persona)');
const RICE_DM = L('糙米飯 1 杯（煮熟，每人 ½ 杯），另加白菜或西蘭花 2 杯', '糙米饭 1 杯（煮熟，每人 ½ 杯），另加白菜或西兰花 2 杯', '1 cup cooked brown rice (½ cup per person) plus 2 cups extra bok choy or broccoli', '1 taza de arroz integral cocido (½ taza por persona) y 2 tazas extra de bok choy o brócoli', '1 tasse de riz complet cuit (½ tasse par personne) et 2 tasses de bok choy ou brocoli en plus', '1 tazza di riso integrale cotto (½ tazza a persona) e 2 tazze in più di bok choy o broccoli');

export const recipes: Recipe[] = [
  {
    id: 'ginger-fish', cuisine: 'chinese', icon: 'fish', servings: 2, minutes: 25,
    name: L('薑蔥蒸魚', '姜葱蒸鱼', 'Steamed ginger-scallion fish', 'Pescado al vapor con jengibre y cebollín', 'Poisson vapeur gingembre-ciboule', 'Pesce al vapore con zenzero e cipollotto'),
    allergens: L('魚、大豆、小麥（豉油）', '鱼、大豆、小麦（酱油）', 'Fish, soy, wheat (soy sauce)', 'Pescado, soya, trigo (salsa de soya)', 'Poisson, soja, blé (sauce soja)', 'Pesce, soia, grano (salsa di soia)'),
    ingredients: [
      { t: L('白身魚柳 2 塊（每塊約 5 安士／140 克）', '白身鱼柳 2 块（每块约 5 盎司／140 克）', '2 white fish fillets (about 5 oz / 140 g each)', '2 filetes de pescado blanco (unos 140 g / 5 oz cada uno)', '2 filets de poisson blanc (environ 140 g / 5 oz chacun)', '2 filetti di pesce bianco (circa 140 g / 5 oz ciascuno)') },
      { t: L('鮮薑 1 湯匙（切絲）', '鲜姜 1 汤匙（切丝）', '1 tbsp fresh ginger, cut in thin strips', '1 cda de jengibre fresco en tiras finas', '1 c. à soupe de gingembre frais en fines lanières', '1 cucchiaio di zenzero fresco a listarelle') },
      { t: L('蔥 2 條（切段）', '葱 2 根（切段）', '2 scallions, cut in pieces', '2 cebollines en trozos', '2 ciboules en morceaux', '2 cipollotti a pezzi') },
      { t: L('豉油 1 湯匙', '酱油 1 汤匙', '1 tbsp soy sauce', '1 cda de salsa de soya', '1 c. à soupe de sauce soja', '1 cucchiaio di salsa di soia'), bp: L('減鈉豉油 2 茶匙，另加檸檬汁 1 茶匙', '减钠酱油 2 茶匙，另加柠檬汁 1 茶匙', '2 tsp reduced-sodium soy sauce plus 1 tsp lemon juice', '2 cdtas de salsa de soya baja en sodio y 1 cdta de jugo de limón', '2 c. à café de sauce soja réduite en sel et 1 c. à café de jus de citron', '2 cucchiaini di salsa di soia a ridotto contenuto di sodio e 1 cucchiaino di succo di limone') },
      { t: L('食油 1 湯匙', '食用油 1 汤匙', '1 tbsp vegetable oil', '1 cda de aceite vegetal', "1 c. à soupe d'huile végétale", "1 cucchiaio di olio vegetale") },
      { t: RICE, dm: RICE_DM },
    ],
    steps: [
      { t: L('魚放碟上，鋪上一半薑絲。', '鱼放碟上，铺上一半姜丝。', 'Put the fish on a plate and top with half the ginger.', 'Ponga el pescado en un plato con la mitad del jengibre.', 'Mettez le poisson sur une assiette avec la moitié du gingembre.', 'Metta il pesce su un piatto con metà dello zenzero.') },
      { t: L('大火蒸 8 至 10 分鐘，至魚肉中心達 145°F／63°C，用叉可輕易分開。', '大火蒸 8 至 10 分钟，至鱼肉中心达 145°F／63°C，用叉可轻易分开。', 'Steam on high 8 to 10 minutes, until the center reaches 145°F / 63°C and flakes with a fork.', 'Cocine al vapor a fuego alto de 8 a 10 minutos, hasta que el centro llegue a 145°F / 63°C y se deshaga con un tenedor.', "Cuisez à la vapeur à feu vif 8 à 10 minutes, jusqu'à 63 °C / 145 °F à cœur, la chair s'effeuillant à la fourchette.", 'Cuocia a vapore a fuoco alto 8-10 minuti, finché il centro raggiunge 63 °C / 145 °F e si sfalda con la forchetta.') },
      { t: L('倒走碟中的水，放上蔥和餘下薑絲。', '倒掉碟中的水，放上葱和余下姜丝。', 'Pour off the liquid. Add scallions and the rest of the ginger.', 'Retire el líquido. Añada el cebollín y el resto del jengibre.', 'Jetez le liquide. Ajoutez la ciboule et le reste du gingembre.', 'Elimini il liquido. Aggiunga cipollotto e zenzero rimasto.') },
      { t: L('燒熱油，小心淋在魚上，再淋豉油。', '烧热油，小心淋在鱼上，再淋酱油。', 'Heat the oil, carefully pour it over the fish, then add the soy sauce.', 'Caliente el aceite, viértalo con cuidado sobre el pescado y luego la salsa de soya.', "Chauffez l'huile, versez-la prudemment sur le poisson, puis la sauce soja.", "Scaldi l'olio, lo versi con attenzione sul pesce, poi la salsa di soia."), bp: L('燒熱油淋在魚上，再淋減鈉豉油及檸檬汁，不另加鹽。', '烧热油淋在鱼上，再淋减钠酱油及柠檬汁，不另加盐。', 'Pour the hot oil over the fish, then the reduced-sodium soy sauce and lemon. Add no salt.', 'Vierta el aceite caliente, luego la salsa baja en sodio y el limón. No añada sal.', "Versez l'huile chaude, puis la sauce soja réduite en sel et le citron. Sans sel ajouté.", "Versi l'olio caldo, poi la soia a ridotto sodio e il limone. Senza aggiungere sale.") },
      { t: L('配飯食用。', '配饭食用。', 'Serve with the rice.', 'Sirva con el arroz.', 'Servez avec le riz.', 'Servire con il riso.'), dm: L('先把一半碟子放蔬菜，再配 ½ 杯糙米飯。', '先把一半碟子放蔬菜，再配 ½ 杯糙米饭。', 'Fill half the plate with vegetables, then add ½ cup brown rice.', 'Llene medio plato con verduras y añada ½ taza de arroz integral.', "Remplissez la moitié de l'assiette de légumes, puis ½ tasse de riz complet.", 'Riempia metà piatto di verdure, poi ½ tazza di riso integrale.') },
    ],
  },
  {
    id: 'tofu-bowl', cuisine: 'chinese', icon: 'bowl-mix', servings: 2, minutes: 20,
    name: L('豆腐雜菜飯', '豆腐杂菜饭', 'Tofu and vegetable rice bowl', 'Tazón de tofu y verduras con arroz', 'Bol de riz au tofu et légumes', 'Ciotola di riso con tofu e verdure'),
    allergens: L('大豆、小麥（豉油）', '大豆、小麦（酱油）', 'Soy, wheat (soy sauce)', 'Soya, trigo (salsa de soya)', 'Soja, blé (sauce soja)', 'Soia, grano (salsa di soia)'),
    ingredients: [
      { t: L('硬豆腐 1 盒（14 安士／400 克），切粒', '硬豆腐 1 盒（14 盎司／400 克），切粒', '1 block firm tofu (14 oz / 400 g), cubed', '1 bloque de tofu firme (400 g / 14 oz) en cubos', '1 bloc de tofu ferme (400 g / 14 oz) en cubes', '1 panetto di tofu compatto (400 g / 14 oz) a cubetti') },
      { t: L('西蘭花 2 杯（切小朵）', '西兰花 2 杯（切小朵）', '2 cups broccoli florets', '2 tazas de brócoli en ramitos', '2 tasses de bouquets de brocoli', '2 tazze di cimette di broccoli') },
      { t: L('紅蘿蔔 1 條（切片）', '胡萝卜 1 根（切片）', '1 carrot, sliced', '1 zanahoria en rodajas', '1 carotte en rondelles', '1 carota a rondelle') },
      { t: L('蒜 2 瓣（切碎）', '蒜 2 瓣（切碎）', '2 garlic cloves, chopped', '2 dientes de ajo picados', "2 gousses d'ail hachées", '2 spicchi d’aglio tritati') },
      { t: L('豉油 1 湯匙', '酱油 1 汤匙', '1 tbsp soy sauce', '1 cda de salsa de soya', '1 c. à soupe de sauce soja', '1 cucchiaio di salsa di soia'), bp: L('減鈉豉油 1 茶匙，另加米醋 1 茶匙', '减钠酱油 1 茶匙，另加米醋 1 茶匙', '1 tsp reduced-sodium soy sauce plus 1 tsp rice vinegar', '1 cdta de salsa de soya baja en sodio y 1 cdta de vinagre de arroz', '1 c. à café de sauce soja réduite en sel et 1 c. à café de vinaigre de riz', '1 cucchiaino di soia a ridotto sodio e 1 cucchiaino di aceto di riso') },
      { t: L('食油 1 湯匙', '食用油 1 汤匙', '1 tbsp vegetable oil', '1 cda de aceite vegetal', "1 c. à soupe d'huile végétale", "1 cucchiaio di olio vegetale") },
      { t: RICE, dm: RICE_DM },
    ],
    steps: [
      { t: L('用廚紙吸乾豆腐水分。', '用厨房纸吸干豆腐水分。', 'Pat the tofu dry with a paper towel.', 'Seque el tofu con papel de cocina.', 'Séchez le tofu avec du papier absorbant.', 'Asciughi il tofu con carta da cucina.') },
      { t: L('鑊中燒熱油，中火煎豆腐 6 分鐘至金黃。', '锅中烧热油，中火煎豆腐 6 分钟至金黄。', 'Heat oil in a pan and cook tofu on medium heat 6 minutes until golden.', 'Caliente el aceite y dore el tofu a fuego medio 6 minutos.', "Chauffez l'huile et faites dorer le tofu à feu moyen 6 minutes.", "Scaldi l'olio e rosoli il tofu a fuoco medio per 6 minuti.") },
      { t: L('加蒜、西蘭花、紅蘿蔔及 2 湯匙水，炒 4 分鐘至菜變軟。', '加蒜、西兰花、胡萝卜及 2 汤匙水，炒 4 分钟至菜变软。', 'Add garlic, broccoli, carrot and 2 tbsp water. Stir-fry 4 minutes until tender.', 'Añada ajo, brócoli, zanahoria y 2 cdas de agua. Saltee 4 minutos.', "Ajoutez l'ail, le brocoli, la carotte et 2 c. à soupe d'eau. Faites sauter 4 minutes.", "Aggiunga aglio, broccoli, carota e 2 cucchiai d'acqua. Saltare 4 minuti.") },
      { t: L('加豉油拌勻。', '加酱油拌匀。', 'Stir in the soy sauce.', 'Mezcle con la salsa de soya.', 'Ajoutez la sauce soja et mélangez.', 'Unisca la salsa di soia.'), bp: L('加減鈉豉油及米醋拌勻，不另加鹽。', '加减钠酱油及米醋拌匀，不另加盐。', 'Stir in the reduced-sodium soy sauce and vinegar. Add no salt.', 'Mezcle la salsa baja en sodio y el vinagre. No añada sal.', 'Ajoutez la sauce réduite en sel et le vinaigre. Sans sel ajouté.', 'Unisca soia a ridotto sodio e aceto. Senza sale.') },
      { t: L('放在飯上食用。', '放在饭上食用。', 'Serve over the rice.', 'Sirva sobre el arroz.', 'Servez sur le riz.', 'Servire sul riso.'), dm: L('碗中一半放菜，配 ½ 杯糙米飯。', '碗中一半放菜，配 ½ 杯糙米饭。', 'Fill half the bowl with vegetables and add ½ cup brown rice.', 'Llene medio tazón con verduras y ½ taza de arroz integral.', 'Remplissez la moitié du bol de légumes et ½ tasse de riz complet.', 'Riempia metà ciotola di verdure e ½ tazza di riso integrale.') },
    ],
  },
  {
    id: 'tomato-egg', cuisine: 'chinese', icon: 'egg-fried', servings: 2, minutes: 15,
    name: L('番茄炒蛋', '番茄炒蛋', 'Tomato and egg stir-fry', 'Huevo salteado con tomate', 'Œufs sautés à la tomate', 'Uova saltate al pomodoro'),
    allergens: L('蛋', '蛋', 'Egg', 'Huevo', 'Œuf', 'Uovo'),
    ingredients: [
      { t: L('雞蛋 4 隻', '鸡蛋 4 个', '4 eggs', '4 huevos', '4 œufs', '4 uova') },
      { t: L('番茄 2 個（切件）', '番茄 2 个（切块）', '2 tomatoes, cut in wedges', '2 tomates en gajos', '2 tomates en quartiers', '2 pomodori a spicchi') },
      { t: L('蔥 1 條（切粒）', '葱 1 根（切粒）', '1 scallion, chopped', '1 cebollín picado', '1 ciboule hachée', '1 cipollotto tritato') },
      { t: L('鹽 ¼ 茶匙', '盐 ¼ 茶匙', '¼ tsp salt', '¼ cdta de sal', '¼ c. à café de sel', '¼ cucchiaino di sale'), bp: L('不加鹽；改用白胡椒少許及多 1 條蔥', '不加盐；改用白胡椒少许及多 1 根葱', 'No added salt; use a pinch of white pepper and 1 extra scallion', 'Sin sal añadida; use una pizca de pimienta blanca y 1 cebollín más', 'Sans sel ajouté ; une pincée de poivre blanc et 1 ciboule de plus', 'Senza sale; un pizzico di pepe bianco e 1 cipollotto in più') },
      { t: L('糖 1 茶匙', '糖 1 茶匙', '1 tsp sugar', '1 cdta de azúcar', '1 c. à café de sucre', '1 cucchiaino di zucchero'), dm: L('不加糖', '不加糖', 'No sugar', 'Sin azúcar', 'Sans sucre', 'Senza zucchero') },
      { t: L('食油 1 湯匙', '食用油 1 汤匙', '1 tbsp vegetable oil', '1 cda de aceite vegetal', "1 c. à soupe d'huile végétale", "1 cucchiaio di olio vegetale") },
      { t: RICE, dm: RICE_DM },
    ],
    steps: [
      { t: L('雞蛋打勻。', '鸡蛋打匀。', 'Beat the eggs.', 'Bata los huevos.', 'Battez les œufs.', 'Sbatta le uova.') },
      { t: L('燒熱一半油，炒蛋至剛凝固，盛起。', '烧热一半油，炒蛋至刚凝固，盛起。', 'Heat half the oil, scramble the eggs until set with no liquid, then remove.', 'Caliente la mitad del aceite y cocine los huevos hasta que cuajen sin líquido; retírelos.', "Chauffez la moitié de l'huile, brouillez les œufs jusqu'à ce qu'ils soient pris, sans liquide ; retirez.", "Scaldi metà dell'olio, strapazzi le uova finché rapprese senza liquido; le tolga.") },
      { t: L('加餘下油，炒番茄 3 分鐘至出汁，加鹽和糖。', '加余下油，炒番茄 3 分钟至出汁，加盐和糖。', 'Add the rest of the oil and cook tomatoes 3 minutes until juicy. Add salt and sugar.', 'Añada el resto del aceite y cocine el tomate 3 minutos. Añada sal y azúcar.', "Ajoutez le reste de l'huile et cuisez les tomates 3 minutes. Ajoutez sel et sucre.", "Aggiunga il resto dell'olio e cuocia i pomodori 3 minuti. Aggiunga sale e zucchero."), bp: L('加餘下油，炒番茄 3 分鐘，加白胡椒，不加鹽。', '加余下油，炒番茄 3 分钟，加白胡椒，不加盐。', 'Cook tomatoes in the rest of the oil 3 minutes. Add white pepper, no salt.', 'Cocine el tomate 3 minutos con el resto del aceite. Añada pimienta blanca, sin sal.', 'Cuisez les tomates 3 minutes. Ajoutez du poivre blanc, sans sel.', 'Cuocia i pomodori 3 minuti. Aggiunga pepe bianco, senza sale.'), dm: L('加餘下油，炒番茄 3 分鐘至出汁，不加糖。', '加余下油，炒番茄 3 分钟至出汁，不加糖。', 'Cook tomatoes in the rest of the oil 3 minutes. Do not add sugar.', 'Cocine el tomate 3 minutos con el resto del aceite. No añada azúcar.', "Cuisez les tomates 3 minutes dans le reste de l'huile. N'ajoutez pas de sucre.", "Cuocia i pomodori 3 minuti nel resto dell'olio. Non aggiunga zucchero."),
        both: L('加餘下油，炒番茄 3 分鐘，加白胡椒，不加鹽或糖。', '加余下油，炒番茄 3 分钟，加白胡椒，不加盐或糖。', 'Cook tomatoes in the rest of the oil 3 minutes. Add white pepper; no salt or sugar.', 'Cocine el tomate 3 minutos con el resto del aceite. Añada pimienta blanca; sin sal ni azúcar.', "Cuisez les tomates 3 minutes dans le reste de l'huile. Ajoutez du poivre blanc ; sans sel ni sucre.", "Cuocia i pomodori 3 minuti nel resto dell'olio. Aggiunga pepe bianco; senza sale né zucchero.") },
      { t: L('蛋回鑊拌勻，灑上蔥，配飯。', '蛋回锅拌匀，撒上葱，配饭。', 'Return the eggs, stir, top with scallion and serve with rice.', 'Vuelva a añadir los huevos, mezcle, ponga cebollín y sirva con arroz.', 'Remettez les œufs, mélangez, parsemez de ciboule et servez avec le riz.', 'Rimetta le uova, mescoli, aggiunga il cipollotto e servi con il riso.'), dm: L('蛋回鑊拌勻，配蔬菜及 ½ 杯糙米飯。', '蛋回锅拌匀，配蔬菜及 ½ 杯糙米饭。', 'Return the eggs and serve with vegetables and ½ cup brown rice.', 'Vuelva a añadir los huevos y sirva con verduras y ½ taza de arroz integral.', 'Remettez les œufs et servez avec des légumes et ½ tasse de riz complet.', 'Rimetta le uova e servi con verdure e ½ tazza di riso integrale.') },
    ],
  },
  {
    id: 'chickpea-salad', cuisine: 'mediterranean', icon: 'leaf', servings: 2, minutes: 10,
    name: L('地中海鷹嘴豆沙律', '地中海鹰嘴豆沙拉', 'Mediterranean chickpea salad', 'Ensalada mediterránea de garbanzos', 'Salade méditerranéenne de pois chiches', 'Insalata mediterranea di ceci'),
    allergens: L('奶（菲達芝士）、小麥（皮塔餅）', '奶（菲达奶酪）、小麦（皮塔饼）', 'Milk (feta), wheat (pita)', 'Leche (feta), trigo (pan pita)', 'Lait (feta), blé (pita)', 'Latte (feta), grano (pita)'),
    ingredients: [
      { t: L('罐頭鷹嘴豆 1 罐（15 安士／425 克），瀝乾沖洗', '罐头鹰嘴豆 1 罐（15 盎司／425 克），沥干冲洗', '1 can chickpeas (15 oz / 425 g), drained and rinsed', '1 lata de garbanzos (425 g / 15 oz), escurridos y enjuagados', '1 boîte de pois chiches (425 g / 15 oz), égouttés et rincés', '1 lattina di ceci (425 g / 15 oz), scolati e sciacquati'), bp: L('無添加鹽鷹嘴豆 1 罐（15 安士／425 克），瀝乾沖洗', '无添加盐鹰嘴豆 1 罐（15 盎司／425 克），沥干冲洗', '1 can no-salt-added chickpeas (15 oz / 425 g), drained and rinsed', '1 lata de garbanzos sin sal añadida (425 g), escurridos y enjuagados', '1 boîte de pois chiches sans sel ajouté (425 g), égouttés et rincés', '1 lattina di ceci senza sale aggiunto (425 g), scolati e sciacquati') },
      { t: L('青瓜 1 條、番茄 1 個（切粒）', '黄瓜 1 根、番茄 1 个（切粒）', '1 cucumber and 1 tomato, diced', '1 pepino y 1 tomate en cubos', '1 concombre et 1 tomate en dés', '1 cetriolo e 1 pomodoro a cubetti') },
      { t: L('菲達芝士 ¼ 杯', '菲达奶酪 ¼ 杯', '¼ cup crumbled feta', '¼ taza de queso feta desmenuzado', '¼ tasse de feta émiettée', '¼ tazza di feta sbriciolata'), bp: L('菲達芝士 2 湯匙，另加切碎番茜 2 湯匙', '菲达奶酪 2 汤匙，另加切碎香芹 2 汤匙', '2 tbsp feta plus 2 tbsp chopped parsley', '2 cdas de feta y 2 cdas de perejil picado', '2 c. à soupe de feta et 2 c. à soupe de persil haché', '2 cucchiai di feta e 2 cucchiai di prezzemolo tritato') },
      { t: L('橄欖油 1 湯匙、檸檬汁 1 湯匙', '橄榄油 1 汤匙、柠檬汁 1 汤匙', '1 tbsp olive oil and 1 tbsp lemon juice', '1 cda de aceite de oliva y 1 cda de jugo de limón', "1 c. à soupe d'huile d'olive et 1 c. à soupe de jus de citron", "1 cucchiaio d'olio d'oliva e 1 cucchiaio di succo di limone") },
      { t: L('皮塔餅 2 個（每人 1 個）', '皮塔饼 2 个（每人 1 个）', '2 pita breads (1 per person)', '2 panes pita (1 por persona)', '2 pains pita (1 par personne)', '2 pane pita (1 a persona)'), dm: L('全麥皮塔餅 1 個（每人半個），另加生菜 2 杯', '全麦皮塔饼 1 个（每人半个），另加生菜 2 杯', '1 whole-wheat pita (½ per person) plus 2 cups lettuce', '1 pan pita integral (½ por persona) y 2 tazas de lechuga', '1 pita complète (½ par personne) et 2 tasses de laitue', '1 pita integrale (½ a persona) e 2 tazze di lattuga') },
    ],
    steps: [
      { t: L('所有豆和菜放入大碗。', '所有豆和菜放入大碗。', 'Put the chickpeas and vegetables in a large bowl.', 'Ponga garbanzos y verduras en un tazón grande.', 'Mettez pois chiches et légumes dans un grand bol.', 'Metta ceci e verdure in una ciotola grande.') },
      { t: L('加橄欖油和檸檬汁拌勻，灑上芝士。', '加橄榄油和柠檬汁拌匀，撒上奶酪。', 'Toss with oil and lemon, then top with feta.', 'Mezcle con aceite y limón y ponga el feta.', "Mélangez avec l'huile et le citron, puis ajoutez la feta.", "Condisca con olio e limone e aggiunga la feta."), bp: L('加橄欖油、檸檬汁和番茜拌勻，灑上少量芝士，不加鹽。', '加橄榄油、柠檬汁和香芹拌匀，撒上少量奶酪，不加盐。', 'Toss with oil, lemon and parsley; add the smaller amount of feta. No salt.', 'Mezcle con aceite, limón y perejil; añada poco feta. Sin sal.', "Mélangez avec l'huile, le citron et le persil ; peu de feta. Sans sel.", 'Condisca con olio, limone e prezzemolo; poca feta. Senza sale.') },
      { t: L('配皮塔餅食用。', '配皮塔饼食用。', 'Serve with the pita.', 'Sirva con el pan pita.', 'Servez avec le pita.', 'Servire con la pita.'), dm: L('放在生菜上，配半個全麥皮塔餅。', '放在生菜上，配半个全麦皮塔饼。', 'Serve on lettuce with ½ whole-wheat pita.', 'Sirva sobre lechuga con ½ pan pita integral.', 'Servez sur la laitue avec ½ pita complète.', 'Servire sulla lattuga con ½ pita integrale.') },
    ],
  },
  {
    id: 'bean-tacos', cuisine: 'latin', icon: 'taco', servings: 2, minutes: 15,
    name: L('黑豆蔬菜粟米餅', '黑豆蔬菜玉米饼', 'Black bean and vegetable tacos', 'Tacos de frijoles negros y verduras', 'Tacos aux haricots noirs et légumes', 'Tacos di fagioli neri e verdure'),
    allergens: null,
    ingredients: [
      { t: L('罐頭黑豆 1 罐（15 安士／425 克），瀝乾沖洗', '罐头黑豆 1 罐（15 盎司／425 克），沥干冲洗', '1 can black beans (15 oz / 425 g), drained and rinsed', '1 lata de frijoles negros (425 g / 15 oz), escurridos y enjuagados', '1 boîte de haricots noirs (425 g / 15 oz), égouttés et rincés', '1 lattina di fagioli neri (425 g / 15 oz), scolati e sciacquati'), bp: L('無添加鹽黑豆 1 罐（15 安士／425 克），瀝乾沖洗', '无添加盐黑豆 1 罐（15 盎司／425 克），沥干冲洗', '1 can no-salt-added black beans (15 oz / 425 g), drained and rinsed', '1 lata de frijoles negros sin sal añadida (425 g), escurridos y enjuagados', '1 boîte de haricots noirs sans sel ajouté (425 g), égouttés et rincés', '1 lattina di fagioli neri senza sale aggiunto (425 g), scolati e sciacquati') },
      { t: L('甜椒 1 個、洋蔥半個（切條）', '甜椒 1 个、洋葱半个（切条）', '1 bell pepper and ½ onion, sliced', '1 pimiento y ½ cebolla en tiras', '1 poivron et ½ oignon émincés', '1 peperone e ½ cipolla a strisce') },
      { t: L('孜然粉 1 茶匙、青檸 1 個', '孜然粉 1 茶匙、青柠 1 个', '1 tsp ground cumin and 1 lime', '1 cdta de comino molido y 1 limón', '1 c. à café de cumin moulu et 1 citron vert', '1 cucchiaino di cumino e 1 lime') },
      { t: L('鹽 ½ 茶匙', '盐 ½ 茶匙', '½ tsp salt', '½ cdta de sal', '½ c. à café de sel', '½ cucchiaino di sale'), bp: L('不加鹽；多加青檸汁及芫荽 2 湯匙', '不加盐；多加青柠汁及香菜 2 汤匙', 'No added salt; extra lime juice and 2 tbsp cilantro', 'Sin sal añadida; más limón y 2 cdas de cilantro', 'Sans sel ajouté ; plus de citron vert et 2 c. à soupe de coriandre', 'Senza sale; più lime e 2 cucchiai di coriandolo') },
      { t: L('食油 1 湯匙', '食用油 1 汤匙', '1 tbsp vegetable oil', '1 cda de aceite vegetal', "1 c. à soupe d'huile végétale", "1 cucchiaio di olio vegetale") },
      { t: L('粟米餅 4 塊（每人 2 塊）', '玉米饼 4 张（每人 2 张）', '4 corn tortillas (2 per person)', '4 tortillas de maíz (2 por persona)', '4 tortillas de maïs (2 par personne)', '4 tortillas di mais (2 a persona)'), dm: L('粟米餅 2 塊（每人 1 塊），另用大片生菜包 2 份', '玉米饼 2 张（每人 1 张），另用大片生菜包 2 份', '2 corn tortillas (1 per person) plus 2 large lettuce-leaf wraps', '2 tortillas de maíz (1 por persona) y 2 hojas grandes de lechuga', '2 tortillas de maïs (1 par personne) et 2 grandes feuilles de laitue', '2 tortillas di mais (1 a persona) e 2 grandi foglie di lattuga') },
    ],
    steps: [
      { t: L('燒熱油，中火炒甜椒和洋蔥 5 分鐘。', '烧热油，中火炒甜椒和洋葱 5 分钟。', 'Heat oil and cook pepper and onion on medium 5 minutes.', 'Caliente el aceite y cocine pimiento y cebolla 5 minutos.', "Chauffez l'huile et cuisez poivron et oignon 5 minutes.", "Scaldi l'olio e cuocia peperone e cipolla 5 minuti.") },
      { t: L('加黑豆、孜然和鹽，煮 3 分鐘至熱透。', '加黑豆、孜然和盐，煮 3 分钟至热透。', 'Add beans, cumin and salt; heat 3 minutes.', 'Añada frijoles, comino y sal; caliente 3 minutos.', 'Ajoutez haricots, cumin et sel ; chauffez 3 minutes.', 'Aggiunga fagioli, cumino e sale; scaldi 3 minuti.'), bp: L('加黑豆和孜然，煮 3 分鐘，熄火後加青檸汁和芫荽，不加鹽。', '加黑豆和孜然，煮 3 分钟，熄火后加青柠汁和香菜，不加盐。', 'Add beans and cumin; heat 3 minutes. Off the heat, add lime and cilantro. No salt.', 'Añada frijoles y comino; 3 minutos. Fuera del fuego, limón y cilantro. Sin sal.', 'Ajoutez haricots et cumin ; 3 minutes. Hors du feu, citron vert et coriandre. Sans sel.', 'Aggiunga fagioli e cumino; 3 minuti. Fuori dal fuoco, lime e coriandolo. Senza sale.') },
      { t: L('粟米餅在乾鑊加熱，包入餡料，擠上青檸汁。', '玉米饼在干锅加热，包入馅料，挤上青柠汁。', 'Warm tortillas in a dry pan, fill, and squeeze lime on top.', 'Caliente las tortillas en un sartén seco, rellene y ponga limón.', 'Réchauffez les tortillas à sec, garnissez et ajoutez du citron vert.', 'Scaldi le tortillas in padella asciutta, farcisca e aggiunga lime.'), dm: L('每人用 1 塊粟米餅和 1 塊生菜包餡料。', '每人用 1 张玉米饼和 1 片生菜包馅料。', 'Fill 1 tortilla and 1 lettuce wrap per person.', 'Rellene 1 tortilla y 1 hoja de lechuga por persona.', 'Garnissez 1 tortilla et 1 feuille de laitue par personne.', 'Farcisca 1 tortilla e 1 foglia di lattuga a persona.') },
    ],
  },
  {
    id: 'tomato-bean-pasta', cuisine: 'italian', icon: 'pasta', servings: 2, minutes: 20,
    name: L('番茄白豆意粉', '番茄白豆意面', 'Tomato and white bean pasta', 'Pasta con tomate y alubias blancas', 'Pâtes tomate et haricots blancs', 'Pasta pomodoro e fagioli bianchi'),
    allergens: L('小麥、奶（芝士）', '小麦、奶（奶酪）', 'Wheat, milk (cheese)', 'Trigo, leche (queso)', 'Blé, lait (fromage)', 'Grano, latte (formaggio)'),
    ingredients: [
      { t: L('乾意粉 4 安士（115 克）', '干意面 4 盎司（115 克）', '4 oz (115 g) dry pasta', '115 g (4 oz) de pasta seca', '115 g (4 oz) de pâtes sèches', '115 g (4 oz) di pasta secca'), dm: L('全麥意粉 2 安士（55 克），另加翠玉瓜 2 杯（切粒）', '全麦意面 2 盎司（55 克），另加西葫芦 2 杯（切粒）', '2 oz (55 g) whole-wheat pasta plus 2 cups diced zucchini', '55 g (2 oz) de pasta integral y 2 tazas de calabacín en cubos', '55 g (2 oz) de pâtes complètes et 2 tasses de courgette en dés', '55 g (2 oz) di pasta integrale e 2 tazze di zucchine a cubetti') },
      { t: L('罐頭番茄粒 1 罐（14.5 安士／411 克）', '罐头番茄粒 1 罐（14.5 盎司／411 克）', '1 can diced tomatoes (14.5 oz / 411 g)', '1 lata de tomate en cubos (411 g)', '1 boîte de tomates en dés (411 g)', '1 lattina di pomodori a cubetti (411 g)'), bp: L('無添加鹽番茄粒 1 罐（14.5 安士／411 克）', '无添加盐番茄粒 1 罐（14.5 盎司／411 克）', '1 can no-salt-added diced tomatoes (14.5 oz / 411 g)', '1 lata de tomate sin sal añadida (411 g)', '1 boîte de tomates sans sel ajouté (411 g)', '1 lattina di pomodori senza sale aggiunto (411 g)') },
      { t: L('罐頭白豆 1 杯，瀝乾沖洗', '罐头白豆 1 杯，沥干冲洗', '1 cup canned white beans, drained and rinsed', '1 taza de alubias blancas, escurridas y enjuagadas', '1 tasse de haricots blancs, égouttés et rincés', '1 tazza di fagioli bianchi, scolati e sciacquati') },
      { t: L('蒜 2 瓣、橄欖油 1 湯匙、羅勒葉少許', '蒜 2 瓣、橄榄油 1 汤匙、罗勒叶少许', '2 garlic cloves, 1 tbsp olive oil, a few basil leaves', '2 dientes de ajo, 1 cda de aceite de oliva, unas hojas de albahaca', "2 gousses d'ail, 1 c. à soupe d'huile d'olive, quelques feuilles de basilic", "2 spicchi d'aglio, 1 cucchiaio d'olio d'oliva, qualche foglia di basilico") },
      { t: L('巴馬臣芝士碎 2 湯匙', '帕玛森奶酪碎 2 汤匙', '2 tbsp grated Parmesan', '2 cdas de parmesano rallado', '2 c. à soupe de parmesan râpé', '2 cucchiai di parmigiano grattugiato'), bp: L('巴馬臣芝士碎 1 湯匙，另加檸檬皮 1 茶匙', '帕玛森奶酪碎 1 汤匙，另加柠檬皮 1 茶匙', '1 tbsp grated Parmesan plus 1 tsp lemon zest', '1 cda de parmesano y 1 cdta de ralladura de limón', '1 c. à soupe de parmesan et 1 c. à café de zeste de citron', '1 cucchiaio di parmigiano e 1 cucchiaino di scorza di limone') },
    ],
    steps: [
      { t: L('按包裝說明煮意粉，水中不加鹽也可以。瀝乾。', '按包装说明煮意面，水中不加盐也可以。沥干。', 'Cook pasta as the package says; salting the water is optional. Drain.', 'Cueza la pasta según el paquete; la sal en el agua es opcional. Escurra.', "Cuisez les pâtes selon l'emballage ; saler l'eau est facultatif. Égouttez.", "Cuocia la pasta come da confezione; salare l'acqua è facoltativo. Scoli."), bp: L('按包裝說明煮意粉，水中不加鹽。瀝乾。', '按包装说明煮意面，水中不加盐。沥干。', 'Cook pasta as the package says, with no salt in the water. Drain.', 'Cueza la pasta según el paquete, sin sal en el agua. Escurra.', "Cuisez les pâtes sans sel dans l'eau. Égouttez.", "Cuocia la pasta senza sale nell'acqua. Scoli."), dm: L('煮 2 安士全麥意粉，最後 2 分鐘加入翠玉瓜同煮。瀝乾。', '煮 2 盎司全麦意面，最后 2 分钟加入西葫芦同煮。沥干。', 'Cook the 2 oz whole-wheat pasta; add zucchini for the last 2 minutes. Drain.', 'Cueza los 55 g de pasta integral; añada el calabacín los últimos 2 minutos. Escurra.', 'Cuisez les 55 g de pâtes complètes ; ajoutez la courgette les 2 dernières minutes. Égouttez.', 'Cuocia i 55 g di pasta integrale; aggiunga le zucchine negli ultimi 2 minuti. Scoli.'),
        both: L('水中不加鹽，煮 2 安士全麥意粉，最後 2 分鐘加入翠玉瓜。瀝乾。', '水中不加盐，煮 2 盎司全麦意面，最后 2 分钟加入西葫芦。沥干。', 'Cook 2 oz whole-wheat pasta in unsalted water; add zucchini for the last 2 minutes. Drain.', 'Cueza 55 g de pasta integral en agua sin sal; añada calabacín los últimos 2 minutos. Escurra.', "Cuisez 55 g de pâtes complètes dans de l'eau non salée ; ajoutez la courgette les 2 dernières minutes. Égouttez.", "Cuocia 55 g di pasta integrale in acqua senza sale; aggiunga le zucchine negli ultimi 2 minuti. Scoli.") },
      { t: L('橄欖油爆香蒜 1 分鐘，加番茄及白豆煮 8 分鐘。', '橄榄油爆香蒜 1 分钟，加番茄及白豆煮 8 分钟。', 'Cook garlic in oil 1 minute, add tomatoes and beans, simmer 8 minutes.', 'Sofría el ajo 1 minuto, añada tomate y alubias, cocine 8 minutos.', "Faites revenir l'ail 1 minute, ajoutez tomates et haricots, mijotez 8 minutes.", "Soffrigga l'aglio 1 minuto, aggiunga pomodori e fagioli, cuocia 8 minuti.") },
      { t: L('拌入意粉，灑上芝士和羅勒。', '拌入意面，撒上奶酪和罗勒。', 'Toss with pasta, top with cheese and basil.', 'Mezcle con la pasta y ponga queso y albahaca.', 'Mélangez aux pâtes, ajoutez fromage et basilic.', 'Unisca la pasta, aggiunga formaggio e basilico.'), bp: L('拌入意粉，灑上 1 湯匙芝士、檸檬皮和羅勒，不加鹽。', '拌入意面，撒上 1 汤匙奶酪、柠檬皮和罗勒，不加盐。', 'Toss with pasta; top with 1 tbsp cheese, lemon zest and basil. No salt.', 'Mezcle con la pasta; 1 cda de queso, ralladura de limón y albahaca. Sin sal.', 'Mélangez ; 1 c. à soupe de fromage, zeste de citron et basilic. Sans sel.', 'Unisca la pasta; 1 cucchiaio di formaggio, scorza di limone e basilico. Senza sale.') },
    ],
  },
  {
    id: 'herb-chicken', cuisine: 'french', icon: 'food-drumstick', servings: 2, minutes: 35,
    name: L('香草烤雞配四季豆', '香草烤鸡配四季豆', 'Herb roast chicken with green beans', 'Pollo al horno con hierbas y ejotes', 'Poulet aux herbes de Provence et haricots verts', 'Pollo alle erbe con fagiolini'),
    allergens: null,
    ingredients: [
      { t: L('去骨雞髀肉 2 塊（每塊約 4 安士／115 克）', '去骨鸡腿肉 2 块（每块约 4 盎司／115 克）', '2 boneless chicken thighs (about 4 oz / 115 g each)', '2 muslos de pollo deshuesados (unos 115 g cada uno)', '2 hauts de cuisse de poulet désossés (environ 115 g chacun)', '2 sovracosce di pollo disossate (circa 115 g ciascuna)') },
      { t: L('法式香草（herbes de Provence）1 茶匙、蒜 2 瓣', '法式香草（herbes de Provence）1 茶匙、蒜 2 瓣', '1 tsp herbes de Provence and 2 garlic cloves', '1 cdta de hierbas provenzales y 2 dientes de ajo', "1 c. à café d'herbes de Provence et 2 gousses d'ail", "1 cucchiaino di erbe di Provenza e 2 spicchi d'aglio") },
      { t: L('鹽 ½ 茶匙', '盐 ½ 茶匙', '½ tsp salt', '½ cdta de sal', '½ c. à café de sel', '½ cucchiaino di sale'), bp: L('不加鹽；改用檸檬 1 個（汁及皮）', '不加盐；改用柠檬 1 个（汁及皮）', 'No added salt; use 1 lemon (juice and zest) instead', 'Sin sal añadida; use 1 limón (jugo y ralladura)', 'Sans sel ajouté ; utilisez 1 citron (jus et zeste)', 'Senza sale; usi 1 limone (succo e scorza)') },
      { t: L('四季豆 2 杯', '四季豆 2 杯', '2 cups green beans', '2 tazas de ejotes', '2 tasses de haricots verts', '2 tazze di fagiolini') },
      { t: L('小薯仔 4 個（切半）', '小土豆 4 个（切半）', '4 small potatoes, halved', '4 papas pequeñas en mitades', '4 petites pommes de terre coupées en deux', '4 patate piccole tagliate a metà'), dm: L('小薯仔 2 個（每人 1 個），另加四季豆 1 杯', '小土豆 2 个（每人 1 个），另加四季豆 1 杯', '2 small potatoes (1 per person) plus 1 extra cup green beans', '2 papas pequeñas (1 por persona) y 1 taza extra de ejotes', '2 petites pommes de terre (1 par personne) et 1 tasse de haricots verts en plus', '2 patate piccole (1 a persona) e 1 tazza in più di fagiolini') },
      { t: L('橄欖油 1 湯匙', '橄榄油 1 汤匙', '1 tbsp olive oil', "1 cda de aceite de oliva", "1 c. à soupe d'huile d'olive", "1 cucchiaio d'olio d'oliva") },
    ],
    steps: [
      { t: L('焗爐預熱至 425°F／220°C。', '烤箱预热至 425°F／220°C。', 'Heat the oven to 425°F / 220°C.', 'Precaliente el horno a 425°F / 220°C.', 'Préchauffez le four à 220 °C / 425 °F.', 'Preriscaldi il forno a 220 °C / 425 °F.') },
      { t: L('雞肉、薯仔和菜用油、香草、蒜和鹽拌勻，平鋪在焗盤。', '鸡肉、土豆和菜用油、香草、蒜和盐拌匀，平铺在烤盘。', 'Toss chicken, potatoes and beans with oil, herbs, garlic and salt. Spread on a tray.', 'Mezcle pollo, papas y ejotes con aceite, hierbas, ajo y sal. Extienda en una bandeja.', "Mélangez poulet, pommes de terre et haricots avec huile, herbes, ail et sel. Étalez sur une plaque.", "Condisca pollo, patate e fagiolini con olio, erbe, aglio e sale. Disponga su una teglia."), bp: L('雞肉、薯仔和菜用油、香草、蒜和檸檬皮拌勻，不加鹽。', '鸡肉、土豆和菜用油、香草、蒜和柠檬皮拌匀，不加盐。', 'Toss everything with oil, herbs, garlic and lemon zest. No salt.', 'Mezcle todo con aceite, hierbas, ajo y ralladura de limón. Sin sal.', "Mélangez le tout avec huile, herbes, ail et zeste de citron. Sans sel.", "Condisca tutto con olio, erbe, aglio e scorza di limone. Senza sale.") },
      { t: L('焗 25 至 30 分鐘，至雞肉中心達 165°F／74°C。', '烤 25 至 30 分钟，至鸡肉中心达 165°F／74°C。', 'Roast 25 to 30 minutes, until the chicken reaches 165°F / 74°C inside.', 'Hornee de 25 a 30 minutos, hasta que el pollo llegue a 165°F / 74°C por dentro.', "Rôtissez 25 à 30 minutes, jusqu'à 74 °C / 165 °F à cœur.", 'Cuocia 25-30 minuti, finché il pollo raggiunge 74 °C / 165 °F al centro.') },
      { t: L('擠上檸檬汁後食用。', '挤上柠檬汁后食用。', 'Squeeze lemon juice over and serve.', 'Exprima limón por encima y sirva.', 'Arrosez de jus de citron et servez.', 'Spremi il limone e servi.'), add: 'bp' },
      { t: L('碟中一半放四季豆，薯仔每人 1 個。', '碟中一半放四季豆，土豆每人 1 个。', 'Fill half the plate with green beans; 1 potato per person.', 'Llene medio plato con ejotes; 1 papa por persona.', "Remplissez la moitié de l'assiette de haricots ; 1 pomme de terre par personne.", 'Riempia metà piatto di fagiolini; 1 patata a persona.'), add: 'dm' },
    ],
  },
];

export function getRecipe(id: string | undefined) {
  return recipes.find((r) => r.id === id);
}
