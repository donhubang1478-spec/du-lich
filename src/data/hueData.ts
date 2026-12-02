export type Scene3DId =
  | 'dai-noi'
  | 'chua-thien-mu'
  | 'song-huong'
  | 'lang-khai-dinh'
  | 'thuy-xuan'
  | 'bun-bo'
  | 'banh-beo'
  | 'com-hen'
  | 'che-hue'
  | 'banh-ep';

export interface LandmarkItem {
  id: string;
  filterKey: string;
  name: string;
  subtitle: string;
  district: string;
  era: string;
  highlights: string[];
  mustTryFood: string;
  mustTryFoodId: string;
  shortDesc: string;
  image?: string;
  illustrationKey?: 'thuy-xuan';
  scene3dId: Scene3DId;
  scene3dTitle: string;
  scene3dCaption: string;
  historyCulture: string[];
  architectureNote: string;
  travelTips: string[];
  bestTime: string;
  ticketInfo: string;
}

export interface LocalEatery {
  name: string;
  address: string;
  priceRange: string;
  openHours: string;
}

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  originNote: string;
  shortDesc: string;
  image?: string;
  illustrationKey?: 'com-hen' | 'che-hue' | 'banh-ep';
  scene3dId: Scene3DId;
  scene3dTitle: string;
  scene3dCaption: string;
  flavorProfile: string;
  simpleRecipe: {
    prepTime: string;
    ingredients: string[];
    steps: string[];
  };
  howToEnjoy: string;
  travelTips: string[];
  localSpots: LocalEatery[];
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const LANDMARKS: LandmarkItem[] = [
  {
    id: 'dai-noi',
    filterKey: 'dai-noi',
    name: 'Đại Nội Huế (Hoàng Thành)',
    subtitle: 'Trái tim kinh kỳ triều Nguyễn',
    district: 'Phường Thuận Hòa, TP. Huế',
    era: 'Khởi công năm 1804 · Di sản UNESCO',
    highlights: [
      'Cửa Ngọ Môn uy nghi năm cửa vòm',
      'Điện Thái Hòa lợp ngói hoàng lưu ly',
      'Thái Bình Lâu và vườn ngự uyển Cơ Hạ',
    ],
    mustTryFood: 'Bún bò Huế chuẩn vị cố đô',
    mustTryFoodId: 'bun-bo-hue',
    shortDesc:
      'Quần thể kiến trúc cung đình đồ sộ gồm Hoàng Thành và Tử Cấm Thành, lưu giữ dấu ấn vàng son của 13 vị vua triều Nguyễn bên dòng sông Hương.',
    image: '/src/assets/images/hero_hue_imperial_city_1796195442698.jpg',
    scene3dId: 'dai-noi',
    scene3dTitle: 'Mô hình 3D Ngọ Môn & Hào Thành',
    scene3dCaption:
      'Quan sát cấu trúc 3 tầng đài thành bằng đá thanh, năm lối đi vòm và lầu Ngũ Phụng hai tầng mái cong đặc trưng.',
    historyCulture: [
      'Đại Nội Huế được vua Gia Long khởi công xây dựng năm 1804 và hoàn thiện dưới thời vua Minh Mạng năm 1833. Toàn bộ kinh thành được quy hoạch theo triết lý phong thủy Á Đông, lấy núi Ngự Bình làm tiền án và sông Hương làm minh đường.',
      'Điểm nhấn biểu tượng là Ngọ Môn với đài thành kiên cố hình chữ U ôm lấy sân chầu, phía trên là lầu Ngũ Phụng rực rỡ sắc vàng – đỏ son. Đây từng là nơi diễn ra lễ truyền lô đọc tên tiến sĩ và lễ thoái vị lịch sử năm 1945.',
    ],
    architectureNote:
      'Hệ thống cột gỗ lim sơn son thếp vàng kết hợp mái ngói âm dương tráng men thanh lưu ly và hoàng lưu ly giúp công trình bền vững qua hàng trăm mùa mưa nắng miền Trung.',
    travelTips: [
      'Nên đi từ 7:00 – 9:30 sáng hoặc sau 15:30 chiều để tránh nắng gắt và đón ánh nắng xiên đẹp nhất khi chụp ảnh tại Ngọ Môn.',
      'Trang phục lịch sự, kín đáo; mang giày thể thao hoặc dép êm vì khuôn viên rất rộng (chu vi Hoàng Thành hơn 2,4 km).',
      'Học sinh, sinh viên nhớ mang thẻ để được áp dụng chính sách giảm giá vé tham quan di tích cố đô.',
    ],
    bestTime: '07:00 – 10:00 hoặc 15:30 – 17:30',
    ticketInfo: 'Giảm giá cho học sinh, sinh viên khi xuất trình thẻ',
  },
  {
    id: 'chua-thien-mu',
    filterKey: 'chua-thien-mu',
    name: 'Chùa Thiên Mụ',
    subtitle: 'Đệ nhất cổ tự bên đồi Hà Khê',
    district: 'Đồi Hà Khê, phường Kim Long',
    era: 'Xây dựng năm 1601 · Chúa Nguyễn Hoàng',
    highlights: [
      'Tháp Phước Duyên 7 tầng hình bát giác',
      'Đại Hồng Chung nặng hơn 2 tấn đúc năm 1710',
      'Vườn thông cổ thụ soi bóng sông Hương',
    ],
    mustTryFood: 'Bánh bèo chén & Bánh nậm Kim Long',
    mustTryFoodId: 'banh-beo-nam-loc',
    shortDesc:
      'Ngôi chùa cổ linh thiêng hơn 400 năm tuổi với ngọn tháp Phước Duyên bảy tầng soi bóng xuống dòng Hương Giang thơ mộng.',
    image: '/src/assets/images/landmark_thien_mu_pagoda_1796195442068.jpg',
    scene3dId: 'chua-thien-mu',
    scene3dTitle: 'Mô hình 3D Tháp Phước Duyên 7 tầng',
    scene3dCaption:
      'Xoay 360° chiêm ngưỡng dáng tháp bát giác thuôn dần lên đỉnh bầu hồ lô mạ vàng bên bờ sông Hương.',
    historyCulture: [
      'Năm 1601, khi chúa Nguyễn Hoàng đặt chân đến Thuận Hóa, nghe người dân kể truyền thuyết về bà tiên áo đỏ mặc quần lục ngồi trên đồi Hà Khê báo tin chân chúa sẽ đến dựng chùa tụ linh khí, ngài bèn cho xây chùa đặt tên là Thiên Mụ (Bà Mụ Trời).',
      'Tháp Phước Duyên cao 21 mét, gồm 7 tầng hình bát giác được vua Thiệu Trị cho xây năm 1844. Mỗi tầng đều có cửa vòm hướng về sông Hương và cầu thang xoắn ốc bên trong.',
    ],
    architectureNote:
      'Cụm kiến trúc hài hòa giữa gạch mộc cổ kính, mái ngói rêu phong và khuôn viên vườn cảnh tĩnh lặng đậm chất thiền môn xứ Huế.',
    travelTips: [
      'Từ trung tâm thành phố, bạn có thể đạp xe dọc đường Kim Long rợp bóng cây xanh để đến chùa chỉ trong 15 phút.',
      'Giữ trật tự, ăn mặc trang nghiêm khi bước vào khu vực chính điện và khu vườn phía sau.',
      'Đừng quên ghé các quán bánh bèo, bánh lọc dân dã ngay dọc con đường Kim Long trên đường về.',
    ],
    bestTime: '06:30 – 08:30 hoặc 16:30 – 18:00 (ngắm hoàng hôn)',
    ticketInfo: 'Miễn phí vé vào cổng',
  },
  {
    id: 'song-huong',
    filterKey: 'song-huong',
    name: 'Sông Hương & Cầu Trường Tiền',
    subtitle: 'Dải lụa mềm vắt ngang lòng phố Huế',
    district: 'Trung tâm TP. Huế',
    era: 'Khánh thành cầu năm 1899 · 6 vài 12 nhịp',
    highlights: [
      'Cầu Trường Tiền 6 nhịp vòm thép mềm mại',
      'Trải nghiệm nghe Ca Huế trên thuyền rồng',
      'Phố đi bộ Nguyễn Đình Chiểu & cầu gỗ lim',
    ],
    mustTryFood: 'Cơm hến cay nồng Cồn Hến',
    mustTryFoodId: 'com-hen',
    shortDesc:
      'Biểu tượng lãng mạn gắn liền với bao vần thơ xứ Huế, nơi nhịp cầu thép trăm tuổi soi bóng xuống làn nước xanh biếc êm đềm.',
    image: '/src/assets/images/landmark_truong_tien_bridge_1796195442390.jpg',
    scene3dId: 'song-huong',
    scene3dTitle: 'Mô hình 3D Cầu Trường Tiền & Thuyền Rồng',
    scene3dCaption:
      'Quan sát 6 nhịp vòm giàn thép hình lược uốn cong mềm mại cùng chiếc thuyền rồng lướt nhẹ trên sóng Hương Giang.',
    historyCulture: [
      'Sông Hương bắt nguồn từ dãy Trường Sơn, chảy qua các cánh rừng thạch xương bồ thơm ngát nên nước sông quanh năm trong xanh và mang hương thơm dịu mát trong truyền thuyết dân gian.',
      'Cầu Trường Tiền dài hơn 402 mét với 6 nhịp giàn thép hình vành lược được khởi công cuối thế kỷ XIX. Qua nhiều biến cố lịch sử, cầu vẫn sừng sững nối hai bờ Nam – Bắc, đi vào câu ca dao quen thuộc: "Cầu Trường Tiền sáu vài mười hai nhịp…"',
    ],
    architectureNote:
      'Kết cấu vòm thép thanh mảnh kiểu Eiffel với sáu nhịp cong đều đặn tạo nên đường nét duyên dáng hiếm có giữa lòng đô thị di sản.',
    travelTips: [
      'Khoảng 17:30 – 20:00 là thời điểm đẹp nhất để dạo cầu gỗ lim ven sông, ngắm cầu Trường Tiền lên đèn đổi sắc tím, vàng.',
      'Có thể mua vé ghép đoàn nghe Ca Huế trên thuyền rồng vào buổi tối (khoảng 19:00 và 20:00) tại bến Tòa Khâm.',
      'Buổi sáng sớm dạo bộ qua cầu sang chợ Đông Ba hoặc đạp xe ra Cồn Hến thưởng thức cơm hến rất thú vị.',
    ],
    bestTime: '17:00 – 21:00 mỗi ngày',
    ticketInfo: 'Tham quan tự do (vé thuyền Ca Huế tham khảo tại bến Tòa Khâm)',
  },
  {
    id: 'lang-khai-dinh',
    filterKey: 'lang-khai-dinh',
    name: 'Lăng Khải Định (Ứng Lăng)',
    subtitle: 'Kiệt tác giao thoa kiến trúc Á – Âu',
    district: 'Xã Thủy Bằng, TP. Huế',
    era: '1920 – 1931 · Núi Châu Chữ',
    highlights: [
      '127 bậc tam cấp với tượng rồng uốn lượn',
      'Cung Thiên Định khảm sành sứ, thủy tinh tinh xảo',
      'Bức tranh "Cửu Long ẩn vân" trên trần cung',
    ],
    mustTryFood: 'Chè Huế ngũ sắc cung đình',
    mustTryFoodId: 'che-hue',
    shortDesc:
      'Lăng tẩm có kiến trúc độc đáo bậc nhất triều Nguyễn, kết hợp tinh hoa mỹ thuật truyền thống Việt Nam với nét chạm khắc Gothic và Baroque.',
    image: '/src/assets/images/landmark_khai_dinh_tomb_1796195443016.jpg',
    scene3dId: 'lang-khai-dinh',
    scene3dTitle: 'Mô hình 3D Điện Khải Thành & Tam Cấp Rồng',
    scene3dCaption:
      'Khám phá bố cục bậc thang dốc đứng tựa núi Châu Chữ với hai trụ biểu uy nghi và cung Thiên Định ở tầng cao nhất.',
    historyCulture: [
      'Lăng Khải Định được khởi công năm 1920 và mất 11 năm hoàn thiện. Dù có diện tích khiêm tốn hơn các lăng vua trước, công trình lại đòi hỏi kỹ thuật chế tác vô cùng công phu.',
      'Bên trong cung Thiên Định, từng mảng tường, cột trụ đều được ghép nổi bằng hàng vạn mảnh sành sứ, chai thủy tinh màu nhập từ nhiều nơi, tạo nên những bức phù điêu Tứ Quý, Bát Bửu sống động bền màu qua cả thế kỷ.',
    ],
    architectureNote:
      'Chất liệu bê tông cốt thép kết hợp nghệ thuật ghép mảnh sành sứ truyền thống Huế tạo nên vẻ uy nghiêm, cổ kính và sắc sảo đến từng chi tiết nhỏ.',
    travelTips: [
      'Lăng có nhiều bậc thang dốc, học sinh và du khách nên mang giày đế bám tốt và chuẩn bị nước uống.',
      'Chú ý quan sát trần Cung Thiên Định để chiêm ngưỡng tác phẩm "Cửu Long ẩn vân" nổi tiếng của nghệ nhân Phan Văn Tánh.',
      'Có thể kết hợp tuyến tham quan Lăng Khải Định – Đồi Vọng Cảnh – Làng hương Thủy Xuân trong cùng một buổi sáng.',
    ],
    bestTime: '08:00 – 10:30 hoặc 14:30 – 16:30',
    ticketInfo: 'Áp dụng vé tham quan di tích Huế (có ưu đãi học sinh/sinh viên)',
  },
  {
    id: 'thuy-xuan',
    filterKey: 'thuy-xuan',
    name: 'Làng Hương Thủy Xuân & Phá Tam Giang',
    subtitle: 'Sắc màu thủ công và đầm phá mênh mông',
    district: 'Đường Huyền Trân Công Chúa & Đầm Chuồn',
    era: 'Làng nghề hơn 700 năm · Hệ đầm phá lớn nhất Đông Nam Á',
    highlights: [
      'Những xòe hương ngũ sắc đỏ, tím, vàng rực rỡ',
      'Trải nghiệm se hương trầm thủ công cùng nghệ nhân',
      'Đón bình minh trên nhà chồ Đầm Chuồn – Phá Tam Giang',
    ],
    mustTryFood: 'Bánh ép Huế & Hải sản Đầm Chuồn',
    mustTryFoodId: 'banh-ep',
    shortDesc:
      'Hai gam màu tương phản đầy sức sống của Huế: làng nghề làm hương truyền thống rực rỡ dưới chân đồi Vọng Cảnh và vùng đầm phá Tam Giang bình yên.',
    illustrationKey: 'thuy-xuan',
    scene3dId: 'thuy-xuan',
    scene3dTitle: 'Mô hình 3D Cụm Hương Ngũ Sắc & Nhà Chồ Tam Giang',
    scene3dCaption:
      'Xoay để xem những bó chân hương nhuộm phẩm sắc tự nhiên xòe tròn như đóa hoa bên khung cảnh nhà chồ mặt nước.',
    historyCulture: [
      'Làng hương Thủy Xuân nằm trên đường dẫn lên đồi Vọng Cảnh và lăng Tự Đức, tồn tại hàng trăm năm. Chân hương được vót từ tre nứa, nhuộm màu đỏ, vàng, tím, xanh tạo thành những bó hoa khổng lồ phơi nắng dọc con đường làng.',
      'Cách trung tâm khoảng 12 km về phía đông là Đầm Chuồn thuộc hệ Phá Tam Giang rộng lớn. Những căn nhà chồ dựng bằng tre nứa giữa mặt nước là nơi ngư dân đánh bắt thủy sản và đón những buổi bình minh tím biếc đặc trưng xứ Huế.',
    ],
    architectureNote:
      'Sự sắp đặt tự nhiên của các bó hương xòe tròn 360 độ kết hợp nét mộc mạc của kiến trúc nhà chồ gỗ tre tạo nên không gian văn hóa giàu tính tạo hình.',
    travelTips: [
      'Ghé Làng hương Thủy Xuân vào buổi sáng có nắng để màu sắc hương lên rực rỡ nhất và trò chuyện cùng cô chú nghệ nhân.',
      'Nếu đi Đầm Chuồn (Phá Tam Giang), nên đi lúc 5:30 sáng đón bình minh hoặc 16:30 chiều đón hoàng hôn.',
      'Hãy hỏi phép nghệ nhân trước khi chụp ảnh cùng các xòe hương và có thể mua vài bó hương trầm làm quà lưu niệm.',
    ],
    bestTime: '08:00 – 10:00 (Thủy Xuân) · 16:30 – 18:00 (Tam Giang)',
    ticketInfo: 'Làng hương vào tự do · Thuê thuyền Đầm Chuồn theo nhóm nhỏ',
  },
];

export const FOODS: FoodItem[] = [
  {
    id: 'bun-bo-hue',
    name: 'Bún Bò Huế',
    category: 'Món nước trứ danh',
    originNote: 'Tinh hoa ẩm thực kinh kỳ · Phổ biến khắp 3 miền',
    shortDesc:
      'Nước dùng ninh từ xương bò ngọt thanh hòa quyện hương sả thơm nồng, chút mắm ruốc Huế đậm đà và ớt sa tế cay ấm.',
    image: '/src/assets/images/food_bun_bo_hue_1796195443666.jpg',
    scene3dId: 'bun-bo',
    scene3dTitle: 'Mô hình 3D Tô Bún Bò Huế Gốm Bát Tràng',
    scene3dCaption:
      'Quan sát tô gốm men hỏa biến với sợi bún tròn, thịt bắp bò, chả cua và đôi đũa gỗ sơn mài.',
    flavorProfile:
      'Vị ngọt sâu từ xương ống bò ninh nhiều giờ, mùi sả cây và mắm ruốc Huế đặc trưng không thể nhầm lẫn, điểm xuyết vị béo mềm của bắp bò hoa, giò heo và cái cay nồng ấm bụng của ớt màu.',
    simpleRecipe: {
      prepTime: '45 phút (phiên bản gia đình nhanh gọn)',
      ingredients: [
        '500g bắp bò, 300g xương ống (hoặc nước hầm xương)',
        '500g bún sợi to, 200g chả cua hoặc chả lụa Huế',
        '4 cây sả đập dập, 2 muỗng canh mắm ruốc Huế pha loãng',
        'Hành tây, hành lá, hoa chuối bào, rau thơm, chanh ớt',
      ],
      steps: [
        'Chần sơ bắp bò và xương qua nước sôi với gừng, sau đó hầm mềm cùng sả đập dập khoảng 35–40 phút.',
        'Hòa tan 2 muỗng mắm ruốc với nước lạnh, gạn lấy phần nước trong cho vào nồi nước dùng cùng chút đường phèn và muối.',
        'Phi thơm sả băm, tỏi và ớt bột với dầu điều tạo màu đỏ cam hấp dẫn rồi rưới vào nồi nước lèo.',
        'Trụng bún sợi to cho vào tô, xếp thịt bò thái mỏng, chả cua, hành ngò, chan nước dùng nóng hổi và ăn kèm rau sống.',
      ],
    },
    howToEnjoy:
      'Người Huế thường vắt thêm một lát chanh tươi, thả chút ớt sa tế vừa sức ăn, gắp hoa chuối bào sợi và rau húng quế ăn kèm. Khi ăn đừng quên húp một thìa nước dùng đầu tiên để cảm nhận rõ mùi thơm mắm ruốc quyện sả.',
    travelTips: [
      'Ở Huế, người dân thường gọi món này đơn giản là "Bún bò" và tô bún chuẩn gốc Huế thường nhỏ gọn vừa ăn chứ không quá khổng lồ.',
      'Sợi bún truyền thống ở Huế có khi dùng sợi nhỏ hơn so với phiên bản ở TP.HCM hay Hà Nội – cả hai đều rất ngon!',
    ],
    localSpots: [
      {
        name: 'Bún bò Mệ Kéo',
        address: '20 Bạch Đằng, phường Gia Hội, TP. Huế',
        priceRange: '30.000 – 45.000 đ',
        openHours: '06:00 – 10:00',
      },
      {
        name: 'Bún bò Bà Tuyết',
        address: '47 Nguyễn Công Trứ, TP. Huế',
        priceRange: '35.000 – 50.000 đ',
        openHours: '06:30 – 21:00',
      },
    ],
  },
  {
    id: 'banh-beo-nam-loc',
    name: 'Bánh Bèo - Nậm - Lọc',
    category: 'Tam thức bánh Huế',
    originNote: 'Món bánh truyền thống từ cung đình đến dân gian',
    shortDesc:
      'Những chén bánh bèo trắng ngần rắc tôm chấy vàng ruộm, da heo chiên giòn cùng bánh nậm mềm mịn và bánh lọc trong veo.',
    image: '/src/assets/images/food_banh_beo_hue_1796195443881.jpg',
    scene3dId: 'banh-beo',
    scene3dTitle: 'Mô hình 3D Mẹt Tre Bánh Bèo Chén & Bánh Nậm',
    scene3dCaption:
      'Xem chi tiết khay tre với từng chén sứ nhỏ xinh, chén nước mắm ớt tỏi và những gói bánh lá chuối xanh.',
    flavorProfile:
      'Bánh bèo mềm mượt tan nhẹ nơi đầu lưỡi, quyện vị ngọt bùi của tôm chấy, giòn rụm của tóp mỡ chiên và thơm dịu của mỡ hành. Nước mắm pha ngọt thanh kiểu Huế làm tròn vị cả khay bánh.',
    simpleRecipe: {
      prepTime: '35 phút (bánh bèo chén tại nhà)',
      ingredients: [
        '200g bột gạo tẻ + 20g bột năng',
        '150g tôm tươi làm tôm chấy, 50g da heo hoặc bánh mì chiên giòn',
        'Hành lá cắt nhỏ, dầu ăn làm mỡ hành',
        'Nước mắm ngon, đường, tỏi, ớt pha loãng vị ngọt dịu',
      ],
      steps: [
        'Khuấy đều bột gạo và bột năng với 450ml nước lọc, thêm xíu muối rồi để bột nghỉ 15 phút.',
        'Luộc tôm bóc vỏ, giã nhuyễn rồi rang trên chảo lửa nhỏ đến khi tơi bông vàng đều (tôm chấy).',
        'Thoa dầu mỏng vào các chén nhỏ, làm nóng chén trong xửng hấp rồi rót bột vào hấp khoảng 6–7 phút đến khi bánh chín đục.',
        'Rưới mỡ hành, rắc tôm chấy và tóp mỡ giòn lên mặt mỗi chén bánh, dùng kèm nước mắm pha ngọt cay nhẹ.',
      ],
    },
    howToEnjoy:
      'Dùng thìa tre nhỏ hoặc muỗng inox chan một ít nước mắm vào trực tiếp từng chén bánh bèo rồi xắn gọn thưởng thức trọn vẹn cả bánh lẫn nhân trong một lần.',
    travelTips: [
      'Nên gọi một phần "thập cẩm" gồm 10 chén bánh bèo kèm thêm 2 bánh nậm, 2 bánh lọc để thử đủ hương vị mà vẫn rất tiết kiệm cho học sinh.',
      'Chiều tầm 15:00 – 18:00 là khung giờ vàng để ăn vặt các món bánh Huế.',
    ],
    localSpots: [
      {
        name: 'Quán Bánh Bà Đỏ',
        address: '08 Nguyễn Bỉnh Khiêm, TP. Huế',
        priceRange: '25.000 – 50.000 đ',
        openHours: '08:00 – 21:00',
      },
      {
        name: 'Hàng Me Mẹ',
        address: '12 Võ Thị Sáu, TP. Huế',
        priceRange: '25.000 – 45.000 đ',
        openHours: '10:00 – 21:30',
      },
    ],
  },
  {
    id: 'com-hen',
    name: 'Cơm Hến Cồn Hến',
    category: 'Đặc sản bình dân',
    originNote: 'Gắn liền với cư dân Cồn Hến trên sông Hương',
    shortDesc:
      'Sự kết hợp kỳ diệu của cơm nguội, hến xào đậm đà, tóp mỡ giòn tan, khế chua, bắp chuối bào và nước hến luộc nóng hổi.',
    illustrationKey: 'com-hen',
    scene3dId: 'com-hen',
    scene3dTitle: 'Mô hình 3D Tô Cơm Hến Đa Sắc Vị',
    scene3dCaption:
      'Tô cơm dân dã với đầy đủ tầng màu: trắng cơm, xanh rau thơm, vàng đậu phộng và chén nước hến thanh ngọt.',
    flavorProfile:
      'Hội tụ đủ ngũ vị: ngọt thanh của thịt hến sông Hương, bùi béo của đậu phộng rang và tóp mỡ, chua dịu từ khế, chát nhẹ của dọc mùng – hoa chuối và cái cay xé lưỡi trứ danh của ớt chưng Huế.',
    simpleRecipe: {
      prepTime: '25 phút',
      ingredients: [
        '1 chén cơm nguội (hạt cơm tơi ráo), 200g thịt hến làm sạch',
        '50g đậu phộng rang, tóp mỡ giòn, mè rang',
        'Rau răm, khế chua thái lát mỏng, bắp chuối bào, dọc mùng',
        '1 muỗng nhỏ mắm ruốc Huế, gừng băm, ớt sa tế',
      ],
      steps: [
        'Phi thơm hành tỏi và gừng băm, cho thịt hến vào xào nhanh tay với chút nước mắm và tiêu.',
        'Giữ lại nước luộc hến, thêm lát gừng đập dập và nêm nhạt làm chén nước dùng ăn kèm.',
        'Cho cơm nguội vào tô, lần lượt xếp rau thơm, bắp chuối, khế chua, hến xào, tóp mỡ và đậu phộng rang lên trên.',
        'Thêm chút mắm ruốc và ớt chưng theo khẩu vị, trộn đều trước khi ăn và húp kèm nước hến nóng.',
      ],
    },
    howToEnjoy:
      'Bí quyết ăn cơm hến ngon là trộn thật đều mọi nguyên liệu với cơm nguội để giữ độ giòn của tóp mỡ và đậu phộng, sau đó vừa ăn vừa nhấp từng ngụm nước hến luộc thơm mùi gừng.',
    travelTips: [
      'Hãy dặn người bán "ít cay" hoặc để ớt riêng nếu bạn chưa quen với độ cay đặc trưng của ẩm thực Huế.',
      'Giá một tô cơm hến ở Huế cực kỳ thân thiện với học sinh, sinh viên, chỉ khoảng 15.000 – 25.000 đ.',
    ],
    localSpots: [
      {
        name: 'Cơm hến Hoa Đông',
        address: '64/7 Ưng Bình, Cồn Hến, TP. Huế',
        priceRange: '15.000 – 25.000 đ',
        openHours: '07:00 – 20:00',
      },
      {
        name: 'Cơm hến Đập Đá',
        address: '01 Hàn Mặc Tử, Vỹ Dạ, TP. Huế',
        priceRange: '15.000 – 30.000 đ',
        openHours: '06:30 – 21:00',
      },
    ],
  },
  {
    id: 'che-hue',
    name: 'Chè Huế (Chè Bột Lọc Heo Quay)',
    category: 'Thế giới chè cố đô',
    originNote: 'Hơn 20 món chè truyền thống · Giao thoa mặn ngọt độc đáo',
    shortDesc:
      'Từ chè hạt sen thanh tao cung đình đến món chè bột lọc bọc nhân thịt heo quay mặn ngọt lạ miệng khiến ai thử cũng nhớ mãi.',
    illustrationKey: 'che-hue',
    scene3dId: 'che-hue',
    scene3dTitle: 'Mô hình 3D Chén Chè Bột Lọc & Hạt Sen',
    scene3dCaption:
      'Chiêm ngưỡng những viên bột lọc trong veo ẩn nhân vàng ươm trong chén nước đường gừng ấm áp.',
    flavorProfile:
      'Chè bột lọc heo quay gây bất ngờ với lớp vỏ bột năng dẻo dai bọc lấy nhân thịt quay mặn thơm mùi ngũ vị hương, ngập trong nước đường phèn gừng thơm ấm. Chè hạt sen lại thanh mát, bùi bở nhẹ nhàng.',
    simpleRecipe: {
      prepTime: '30 phút (Chè hạt sen nhãn nhục dễ làm)',
      ingredients: [
        '150g hạt sen tươi (hoặc hạt sen khô ngâm mềm)',
        '100g nhãn nhục (hoặc long nhãn tươi)',
        '120g đường phèn, 2 lá dứa tươi',
        '800ml nước lọc',
      ],
      steps: [
        'Thông tâm sen (nếu dùng sen tươi) rồi luộc hạt sen với nước lọc và lá dứa đến khi sen chín bở nhưng vẫn nguyên hạt.',
        'Cho đường phèn vào nồi nấu tan dịu, vặn lửa nhỏ thêm 5 phút để hạt sen thấm vị ngọt thanh.',
        'Thả nhãn nhục vào nấu thêm 2 phút rồi tắt bếp, giữ lại độ giòn thơm của cùi nhãn.',
        'Thưởng thức nóng vào buổi tối se lạnh hoặc thêm đá bào mát rượi vào mùa hè.',
      ],
    },
    howToEnjoy:
      'Nếu lần đầu ăn chè Huế, bạn nên gọi một ly "chè thập cẩm" hoặc thử riêng 1 ly chè bột lọc heo quay kèm 1 ly chè hạt sen để cảm nhận hai thái cực vị giác: độc đáo và thanh tao.',
    travelTips: [
      'Những gánh chè hẻm ở Huế thường bày hơn 15–20 nồi chè đủ sắc màu cực kỳ bắt mắt.',
      'Chỉ khoảng 15.000 đ là bạn đã có một ly chè mát lạnh sau buổi chiều dạo bộ quanh Đại Nội.',
    ],
    localSpots: [
      {
        name: 'Chè Hẻm Hùng Vương',
        address: 'Kiệt 29 Hùng Vương, TP. Huế',
        priceRange: '15.000 – 25.000 đ',
        openHours: '10:00 – 22:00',
      },
      {
        name: 'Chè Mợ Tôn Đích',
        address: 'Trước cổng Công viên Thương Bạc, Trần Hưng Đạo',
        priceRange: '15.000 – 20.000 đ',
        openHours: '17:30 – 22:30',
      },
    ],
  },
  {
    id: 'banh-ep',
    name: 'Bánh Ép Huế',
    category: 'Ăn vặt học đường',
    originNote: 'Món quà chiều gắn bó với bao thế hệ học sinh xứ Huế',
    shortDesc:
      'Bột lọc ép mỏng trên khuôn gang nóng hổi cùng trứng, thịt, pate, cuộn tròn cùng rau răm, dưa leo và đồ chua chấm mắm ớt.',
    illustrationKey: 'banh-ep',
    scene3dId: 'banh-ep',
    scene3dTitle: 'Mô hình 3D Đĩa Bánh Ép Giòn Rụm & Đồ Chua',
    scene3dCaption:
      'Xem những chiếc bánh ép dẻo giòn xếp lớp trên đĩa kèm chén mắm nêm/mắm ớt đặc trưng.',
    flavorProfile:
      'Vỏ bánh làm từ bột lọc dẻo dai, viền bánh xém giòn thơm nức mùi trứng gà và hành lá, quyện với độ béo ngậy của pate – thịt băm, ăn cùng rau răm và đu đủ bào chua ngọt không hề bị ngấy.',
    simpleRecipe: {
      prepTime: '20 phút (làm bằng chảo chống dính)',
      ingredients: [
        '150g bột năng, 2 muỗng dầu ăn, xíu muối',
        '2 quả trứng gà, 100g thịt băm xào chín, hành lá',
        'Rau răm, dưa leo thái dài, cà rốt – đu đủ ngâm chua',
        'Nước mắm chua ngọt (hoặc mắm nêm pha thơm)',
      ],
      steps: [
        'Nhào bột năng với nước ấm tạo thành khối bột dẻo mịn không dính tay, chia thành viên tròn nhỏ.',
        'Làm nóng chảo chống dính, đặt viên bột vào và dùng muôi phẳng ấn dẹt thật mỏng cho đến khi bột trong lại.',
        'Phết một lớp trứng đánh tan, hành lá và thịt băm lên mặt, lật úp 30 giây cho vàng thơm hai mặt.',
        'Lấy bánh ra đĩa, đặt rau răm, dưa leo và đồ chua vào giữa, cuộn tròn lại rồi chấm nước mắm ớt.',
      ],
    },
    howToEnjoy:
      'Mỗi phần thường gồm 1 đĩa 5–10 cái nóng hổi. Dùng tay cuộn chiếc bánh với vài cọng rau răm, miếng dưa leo, ít đồ chua rồi chấm ngập vào chén mắm tỏi ớt ngọt cay.',
    travelTips: [
      'Bánh ép có hai loại: bánh ép dẻo (ăn nóng tại quán) và bánh ép khô (giòn rụm như bánh tráng, có thể mua mang về làm quà).',
      'Khu vực đường Nguyễn Du, Nhật Lệ và Thuận An tập trung nhiều quán bánh ép ngon chuẩn vị học sinh.',
    ],
    localSpots: [
      {
        name: 'Bánh ép Chị Huệ',
        address: '116 Lê Ngô Cát, TP. Huế',
        priceRange: '20.000 – 35.000 đ/đĩa',
        openHours: '14:00 – 21:30',
      },
      {
        name: 'Bánh ép Gia Di',
        address: '52 Bà Triệu, TP. Huế',
        priceRange: '25.000 – 45.000 đ/đĩa',
        openHours: '14:30 – 22:00',
      },
    ],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topic: 'Kiến trúc Di sản',
    question:
      'Cổng chính đồ sộ phía Nam của Hoàng Thành Huế, nơi có lầu Ngũ Phụng rực rỡ phía trên, mang tên là gì?',
    options: ['Cửa Hiển Nhơn', 'Cửa Ngọ Môn', 'Cửa Hòa Bình', 'Cửa Chương Đức'],
    correctIndex: 1,
    explanation:
      'Ngọ Môn là cổng chính lớn nhất trong 4 cổng của Hoàng Thành Huế, được xây dựng năm 1833 dưới triều vua Minh Mạng.',
  },
  {
    id: 2,
    topic: 'Danh thắng Cố đô',
    question:
      'Ngọn tháp biểu tượng cao 7 tầng nằm trong khuôn viên Chùa Thiên Mụ bên bờ sông Hương có tên gọi là gì?',
    options: [
      'Tháp Bảo Nghiêm',
      'Tháp Linh Mụ',
      'Tháp Phước Duyên',
      'Tháp Phổ Minh',
    ],
    correctIndex: 2,
    explanation:
      'Tháp Phước Duyên cao 21 mét, gồm 7 tầng hình bát giác, được vua Thiệu Trị cho xây dựng vào năm 1844.',
  },
  {
    id: 3,
    topic: 'Ẩm thực Đặc sản',
    question:
      'Gia vị cốt lõi nào tạo nên hương thơm nồng nàn đặc trưng không thể thiếu trong nồi nước dùng Bún bò Huế chuẩn vị?',
    options: [
      'Sả cây và mắm ruốc Huế',
      'Thì là và nghệ tươi',
      'Mắm tôm và giấm bỗng',
      'Hoa hồi và thảo quả',
    ],
    correctIndex: 0,
    explanation:
      'Sả cây đập dập hòa quyện cùng mắm ruốc Huế gạn trong chính là linh hồn làm nên hương vị đặc trưng của tô Bún bò Huế.',
  },
  {
    id: 4,
    topic: 'Văn hóa Địa phương',
    question:
      'Câu ca dao "Sáu vài mười hai nhịp" nhắc đến công trình cầu thép nổi tiếng nào bắc qua dòng sông Hương?',
    options: ['Cầu Dã Viên', 'Cầu Phú Xuân', 'Cầu Trường Tiền', 'Cầu Bạch Hổ'],
    correctIndex: 2,
    explanation:
      'Cầu Trường Tiền gồm 6 nhịp dầm thép hình lược (mỗi nhịp có 2 vài nối nhau thành 12 nhịp) vắt ngang qua trung tâm sông Hương.',
  },
  {
    id: 5,
    topic: 'Tinh hoa Chè Huế',
    question:
      'Món chè độc đáo nào của xứ Huế kết hợp vị mặn béo của thịt heo quay bên trong viên bột lọc với nước đường gừng ngọt thanh?',
    options: [
      'Chè hạt sen nhãn nhục',
      'Chè bột lọc heo quay',
      'Chè đậu ngự cung đình',
      'Chè bắp Cồn Hến',
    ],
    correctIndex: 1,
    explanation:
      'Chè bột lọc heo quay là sáng tạo ẩm thực có một không hai của người Huế, cân bằng hài hòa giữa nhân mặn đậm đà và nước đường gừng ấm.',
  },
];
