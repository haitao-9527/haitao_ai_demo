// 商品数据
export const productData = [
    // 日常消费 (Daily)
    { id: 102, name: '地铁票', price: 5, category: 'daily', image: 'images/ditiepiao.jpg', description: '早晚高峰的拥挤体验' },
    { id: 105, name: '视频年度会员', price: 248, category: 'daily', image: 'images/photo-1522869635100-9f4c5e86aa37', description: '尊贵标识，超前点播' },
    { id: 106, name: 'IMAX电影票', price: 90, category: 'daily', image: 'images/photo-1489599849927-2ee91cede3ba', description: '视觉盛宴，震撼音效' },
    { id: 108, name: 'Switch OLED版', price: 2199, category: 'daily', image: 'images/photo-1578303512597-81e6cc155b3e', description: '色彩更艳丽，屏幕更大' },
    { id: 109, name: '天选打工人', price: 50000, category: 'daily', image: 'images/photo-1486312338219-ce68d2c6f44d', description: '拥有钢铁般的意志，永不言弃的打工魂' },

    // 电子设备
    { id: 1, name: 'iPhone 16 Pro Max', price: 13999, category: 'electronics', image: 'images/photo-1695048133142-1a20484d2569', description: '1TB顶配，钛金属原色' },
    { id: 2, name: 'MacBook Pro 16 Max', price: 31999, category: 'electronics', image: 'images/photo-1611186871348-b1ce696e52c9', description: 'M3 Max芯片，128G内存，生产力怪兽' },
    { id: 3, name: '索尼A7R V套机', price: 32999, category: 'electronics', image: 'images/photo-1516035069371-29a1b244cc32', description: '6100万像素，AI对焦，大师级镜头' },
    { id: 201, name: '华为 Mate 60 Pro', price: 6999, category: 'electronics', image: 'images/photo-1516961642265-531546e84af2', description: '遥遥领先，卫星通话，昆仑玻璃' },
    { id: 202, name: '小米 14 Ultra', price: 6499, category: 'electronics', image: 'images/photo-1511707171634-5f897ff02aa9', description: '徕卡全焦段四摄，专业影像旗舰' },
    { id: 203, name: 'vivo X Fold3 Pro', price: 9999, category: 'electronics', image: 'images/photo-1616348436168-de43ad0db179', description: '超轻薄折叠屏，蔡司影像' },
    
    // 名车座驾
    { id: 4, name: '特斯拉Model S Plaid', price: 828900, category: 'cars', image: 'images/photo-1560958089-b8a1929cea89', description: '三电机全轮驱动，百公里加速2.1秒' },
    { id: 301, name: '小米 SU7 Ultra', price: 814900, category: 'cars', image: 'images/photo-1617788138017-80ad40651399', description: '纽北最速四门车，年轻人的第一台超跑' },
    { id: 302, name: '保时捷 911 Turbo S', price: 2500000, category: 'cars', image: 'images/photo-1516961642265-531546e84af2', description: '水平对置六缸，永恒的经典' },
    { id: 303, name: '法拉利 F8 Tributo', price: 3200000, category: 'cars', image: 'images/photo-1516961642265-531546e84af2', description: 'V8中置引擎，跃马图腾' },
    { id: 304, name: '劳斯莱斯 幻影', price: 9800000, category: 'cars', image: 'images/photo-1516961642265-531546e84af2', description: '移动的艺术品，极致奢华' },
    
    // 服饰
    { id: 6, name: 'Armani 定制西装', price: 35000, category: 'clothing', image: 'images/photo-1594938298603-c8148c4dae35', description: '那不勒斯剪裁，顶级面料' },
    { id: 110, name: '优衣库 基础款T恤', price: 99, category: 'clothing', image: 'images/photo-1521572163474-6864f9cf17ab', description: '舒适百搭，衣柜必备' },
    { id: 111, name: 'Levi\'s 经典牛仔裤', price: 599, category: 'clothing', image: 'images/photo-1542272454315-4c01d7abdf4a', description: '耐磨耐穿，越旧越有味' },
    { id: 112, name: 'Air Jordan 1 芝加哥', price: 1299, category: 'clothing', image: 'images/photo-1542291026-7eec264c27ff', description: '经典的红白配色，街头潮流' },
    { id: 113, name: '北面 羽绒服', price: 2499, category: 'clothing', image: 'images/photo-1516961642265-531546e84af2', description: '保暖神器，全员北面' },
    
    // 食品
    { id: 9, name: '米其林三星晚餐', price: 4500, category: 'food', image: 'images/photo-1414235077428-338989a2e8c0', description: '包含配酒，极致味蕾享受' },
    { id: 10, name: '1982年拉菲古堡', price: 68000, category: 'food', image: 'images/photo-1510812431401-41d2bd2722f3', description: '传说中的82年拉菲，酒中皇后' },
    { id: 11, name: '皮埃尔·马尔科里尼巧克力', price: 2000, category: 'food', image: 'images/photo-1548907040-4baa42d10919', description: '巧克力中的爱马仕' },
    { id: 12, name: '神户牛肉A5级', price: 5800, category: 'food', image: 'images/photo-1558030006-450675393462', description: '大理石花纹，入口即化' },
    { id: 101, name: '可口可乐', price: 3, category: 'food', image: 'images/photo-1622483767028-3f66f32aef97', description: '可口可乐 自由自在' },
    { id: 103, name: '豪华煎饼果子', price: 15, category: 'food', image: 'images/photo-1565299624946-b28f40a0ae38', description: '加三个蛋，加两根肠，再加卫龙' },
    { id: 104, name: '大杯奶茶', price: 15, category: 'food', image: 'images/naicha.png', description: '全糖去冰，快乐加倍' },
    { id: 107, name: '海底捞火锅', price: 450, category: 'food', image: 'images/photo-1596797038530-2c107229654b', description: '服务至上，舞面表演' },
    
    // 娱乐
    { id: 13, name: '拉斯维加斯豪赌之旅', price: 150000, category: 'entertainment', image: 'images/photo-1605833556294-ea5c7a74f57d', description: '总统套房，私人飞机接送' },
    { id: 14, name: '摩纳哥游艇派对', price: 300000, category: 'entertainment', image: 'images/photo-1567899378494-47b22a2ae96a', description: 'F1大奖赛期间，绝佳视野' },
    { id: 15, name: '环球旅行头等舱通票', price: 350000, category: 'entertainment', image: 'images/photo-1436491865332-7a61a109cc05', description: '星空联盟终身金卡待遇' },
    { id: 16, name: '世界杯决赛VIP包厢', price: 500000, category: 'entertainment', image: 'images/photo-1566577739112-5180d4bf9390', description: '近距离接触球星，尊享餐饮' },
    
    // 奢侈品
    { id: 5, name: 'Gucci 经典手袋', price: 22500, category: 'luxury', image: 'images/photo-1584917865442-de89df76afd3', description: '双G图案，永不过时' },
    { id: 7, name: '劳力士 绿水鬼', price: 115000, category: 'luxury', image: 'images/photo-1523170335258-f5ed11844a49', description: '潜航者系列，一表难求' },
    { id: 8, name: '香奈儿 5号香水', price: 1780, category: 'luxury', image: 'images/photo-1541643600914-78b084683601', description: '百年的经典，女性的象征' },
    { id: 17, name: '卡地亚 猎豹项链', price: 1200000, category: 'luxury', image: 'images/photo-1611591437281-460bfbe1220a', description: '满钻镶嵌，祖母绿点缀' },
    { id: 18, name: '喜马拉雅 铂金包', price: 2800000, category: 'luxury', image: 'images/photo-1584917865442-de89df76afd3', description: '鳄鱼皮制作，镶嵌钻石扣' },
    { id: 19, name: '马尔代夫 私人岛度假', price: 1500000, category: 'luxury', image: 'images/photo-1590523277543-a94d2e4eb00b', description: '包岛一周，24小时管家服务' },
    { id: 20, name: '布加迪 Chiron', price: 25000000, category: 'luxury', image: 'images/photo-1566008885218-90abf9200ddb', description: '地表最强量产车，1500匹马力' },
    
    // 房产
    { id: 21, name: '北京二环四合院', price: 180000000, category: 'property', image: 'images/siheyuan.jpg', description: '前清王府规格，闹中取静' },
    { id: 22, name: '汤臣一品 顶层复式', price: 250000000, category: 'property', image: 'images/photo-1469022563428-aa04fef9f5a2', description: '俯瞰黄浦江，魔都天际线尽收眼底' },
    { id: 23, name: '加州比弗利山庄豪宅', price: 350000000, category: 'property', image: 'images/photo-1499793983690-e29da59ef1c2', description: '好莱坞明星为邻，无边泳池' },
    { id: 24, name: '伦敦海德公园一号', price: 500000000, category: 'property', image: 'images/photo-1496568816309-51d7c20e3b21', description: '世界最贵公寓，皇家安保' },
    { id: 221, name: '学区大平层', price: 20000000, category: 'property', image: 'images/dapingceng.jpg', description: '顶级学区，带大露台的大平层' },
    
    // 体验
    { id: 25, name: '维珍银河 太空旅行', price: 3500000, category: 'experience', image: 'images/photo-1516961642265-531546e84af2', description: '体验几分钟的失重，获得宇航员之翼' },
    { id: 26, name: '攀登珠峰 VVIP服务', price: 800000, category: 'experience', image: 'images/photo-1589553416260-f586c8f1514f', description: '不仅有人抬行李，还有人抬你' },
    { id: 27, name: '邀请泰勒·斯威夫特私人演出', price: 15000000, category: 'experience', image: 'images/photo-1501281668745-f7f57925c3b4', description: '只为你一个人唱歌' },
    { id: 28, name: '泰坦尼克号残骸潜水', price: 1800000, category: 'experience', image: 'images/photo-1516961642265-531546e84af2', description: '深潜3800米，见证历史' },
    
    // 慈善
    { id: 29, name: '捐建希望小学', price: 500000, category: 'charity', image: 'images/photo-1488521787991-ed7bbaae773c', description: '以你的名字命名，造福桑梓' },
    { id: 30, name: '设立大学奖学金', price: 5000000, category: 'charity', image: 'images/photo-1523240795612-9a054b0db644', description: '资助百名贫困大学生完成学业' },
    { id: 31, name: '亚马逊雨林保护基金', price: 2000000, category: 'charity', image: 'images/photo-1542601906990-b4d3fb778b09', description: '保护地球之肺，每笔捐款保护一公顷' },
    { id: 32, name: '消除脊髓灰质炎', price: 10000000, category: 'charity', image: 'images/photo-1469571486292-0ba58a3f068b', description: '与盖茨基金会合作，消灭病毒' },
    
    // 商业
    { id: 33, name: 'SpaceX 早期股份', price: 50000000, category: 'business', image: 'images/photo-1519389950473-47ba0277781c', description: '押注人类的未来，成为马斯克的合伙人' },
    { id: 34, name: 'OpenAI 算力赞助', price: 80000000, category: 'business', image: 'images/photo-1620712943543-bcc4688e7485', description: '加速AGI的到来，获得优先体验权' },
    { id: 35, name: '曼哈顿写字楼', price: 5000000000, category: 'business', image: 'images/photo-1486406146926-c627a92ad1ab', description: '地标性建筑，租金收到手软' },
    { id: 36, name: '瑞士私人银行 门槛', price: 10000000, category: 'business', image: 'images/photo-1601597111158-2fceff292cdc', description: '开设账户的最低存款要求' },
    
    // 独特物品 (Unique)
    { id: 37, name: '月球背面土地 (100亩)', price: 50000, category: 'unique', image: 'images/photo-1522030299830-16b8d3d049fe', description: '虽然目前去不了，但产权证是真的' },
    { id: 38, name: '《哈利波特》初版签名书', price: 350000, category: 'unique', image: 'images/photo-1544947950-fa07a98d237f', description: 'J.K.罗琳亲笔签名，魔法世界的起点' },
    { id: 39, name: '以你命名的小行星', price: 200000, category: 'unique', image: 'images/photo-1462331940025-496dfbfc7564', description: '夜空中最亮的星，写着你的名字' },
    { id: 40, name: '好莱坞星光大道留名', price: 5000000, category: 'unique', image: 'images/photo-1536440136628-849c177e76a1', description: '虽然通常只给明星，但有钱也许能商量' },
    { id: 41, name: '鸟巢 冠名权 (10年)', price: 800000000, category: 'unique', image: 'images/photo-1487466365202-1afdb86c764e', description: '让国家体育场变成你的名字' },
    { id: 42, name: '巴菲特午餐', price: 30000000, category: 'unique', image: 'images/photo-1559339352-11d035aa65de', description: '听股神讲故事，顺便吃个牛排' },
    { id: 43, name: '太空葬礼', price: 500000, category: 'unique', image: 'images/photo-1451187580459-43490279c0fa', description: '化作流星，永远守护地球' },
    { id: 44, name: '太平洋私人岛屿', price: 300000000, category: 'unique', image: 'images/photo-1502085671122-2d218cd434e6', description: '建立你自己的微型国家' },

    // 稀世珍宝 (Rare/Priceless)
    { id: 201, name: '《蒙娜丽莎》真迹', price: 6000000000, category: 'rare', image: 'images/photo-1544947950-fa07a98d237f', description: '卢浮宫镇馆之宝，理论上不卖' },
    { id: 202, name: '洛杉矶湖人队', price: 40000000000, category: 'rare', image: 'images/photo-1518063319789-7217e6706b04', description: 'NBA最豪门的球队，不仅是篮球' },
    { id: 203, name: '猎鹰9号 专属发射', price: 450000000, category: 'rare', image: 'images/photo-1517976487492-5750f3195933', description: '把你的跑车送上火星轨道' },
    { id: 204, name: '收购 X (原Twitter)', price: 310000000000, category: 'rare', image: 'images/photo-1611162617474-5b21e879e113', description: '掌握全球舆论广场' },
    { id: 205, name: 'F-22 猛禽战斗机', price: 2500000000, category: 'rare', image: 'images/photo-1516961642265-531546e84af2', description: '全球最强空优战机，有钱也买不到' },
    { id: 206, name: '白金汉宫', price: 35000000000, category: 'rare', image: 'images/photo-1513635269975-59663e0ac1ad', description: '可以把它改成你的周末别墅' },
    { id: 207, name: '国际空间站', price: 100000000000, category: 'rare', image: 'images/photo-1446776811953-b23d57bd21aa', description: '在此举办全宇宙最高的派对' },
    { id: 208, name: '火星殖民计划', price: 1000000000000, category: 'rare', image: 'images/photo-1541873676-a18131494184', description: '成为火星第一任球长' },
    { id: 209, name: '复活恐龙技术', price: 200000000000, category: 'rare', image: 'images/photo-1599839575945-a9e5af0c3fa5', description: '不仅仅是公园，是生态系统' }
];

// 分类名称映射
export const categoryNames = {
    daily: '日常消费',
    electronics: '电子设备',
    clothing: '服饰',
    food: '食品',
    entertainment: '娱乐',
    luxury: '奢侈品',
    property: '房产',
    experience: '体验',
    charity: '慈善',
    business: '商业',
    cars: '名车座驾',
    unique: '独特物品',
    rare: '稀世珍宝'
};

// 初始应用状态
export const initialState = {
    currentBalance: 100000000000,
    initialBalance: 100000000000,
    transactions: [],
    isSimulationActive: false
};
