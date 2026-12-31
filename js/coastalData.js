/**
 * VÙNG BIỂN BẮC — Kho Dữ Liệu Tập Trung (Pure Vanilla JS)
 * Đội thi chỉ cần thay đường dẫn ảnh trong thư mục images/ hoặc chỉnh nội dung tại đây.
 */
window.COASTAL_DATA = (function () {
  const PROVINCES = [
    {
      id: 'quang-ninh',
      order: '01',
      name: 'Quảng Ninh',
      shortName: 'Quảng Ninh',
      mergerBadge: 'Giữ nguyên địa giới',
      tierId: 'bien-dao',
      tagline: 'Kỳ quan vịnh đá vôi giao hòa cùng ký ức thương cảng cổ Vân Đồn',
      heroImage: 'images/quangninh_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa tạo bởi AI (Vùng Biển Bắc)',
      beaches: [
        { name: 'Trà Cổ (Móng Cái)', location: 'Địa đầu Đông Bắc', vibe: 'Trữ tình & Nguyên sơ', highlight: 'Bãi cát mịn dài hơn 15km uốn lượn bên rặng phi lao và đình Trà Cổ cổ kính.' },
        { name: 'Bãi Cháy – Tuần Châu', location: 'TP. Hạ Long', vibe: 'Hạ tầng hiện đại', highlight: 'Cảng tàu quốc tế, bãi tắm rộng và tâm điểm lễ hội biển quanh năm.' },
        { name: 'Quan Lạn – Minh Châu', location: 'Huyện Vân Đồn', vibe: 'Biển đảo cát trắng', highlight: 'Nước trong vắt, cát trắng mịn và dấu tích thương cảng cổ Vân Đồn.' },
        { name: 'Đảo Cô Tô', location: 'Huyện đảo Cô Tô', vibe: 'Đảo xanh Đông Bắc', highlight: 'Bãi đá Cầu Mỵ hùng vĩ, bãi Hồng Vàn êm ả và hải đăng nhìn trọn biển trời.' }
      ],
      culture: [
        { title: 'Lễ hội Đình Trà Cổ', timing: '30/5 – 3/6 Âm lịch', description: 'Nghi thức rước thần và hội thi "Ông Voi" độc đáo tôn vinh tiền nhân khai phá vùng biển địa đầu.' },
        { title: 'Lễ hội Vân Đồn (Quan Lạn)', timing: 'Tháng 6 Âm lịch', description: 'Tưởng nhớ chiến công lịch sử thời Trần với giải đua thuyền chải sôi động trên sóng biển.' },
        { title: 'Văn hóa làng chài trên vịnh', timing: 'Quanh năm', description: 'Đời sống gắn liền thủy triều, hát giao duyên trên vịnh và nghề đánh bắt đảo xa truyền đời.' }
      ],
      food: [
        { name: 'Chả mực Hạ Long', note: 'Giã tay thủ công từ mực mai tươi, vàng ruộm và giòn sần sật.' },
        { name: 'Sá sùng Quan Lạn', note: 'Đặc sản quý vùng bãi triều Vân Đồn, nướng giòn hoặc nấu nước dùng ngọt thanh.' },
        { name: 'Ngán biển & Bề bề', note: 'Ngán nướng mỡ hành, cháo ngán và bề bề hấp sả đậm vị mặn mòi.' },
        { name: 'Cầu gai (Nhum) Cô Tô', note: 'Nướng mỡ hành đậu phộng hoặc tái chanh béo bùi tan ngay đầu lưỡi.' }
      ],
      cost: {
        rangeLabel: '2.000.000 – 3.500.000đ / người',
        duration: '2N1Đ – 3N2Đ',
        transport: 'Tàu cao tốc Ao Tiên – Cô Tô 300–350k/lượt (+50k cảng); Quan Lạn 150–250k/lượt.',
        stay: 'Khách sạn / Homestay đảo 500k – 1,2tr/đêm.',
        food: 'Hải sản tươi sống 180k – 250k/người/bữa; thuê xe máy 150–200k/ngày.'
      }
    },
    {
      id: 'hai-phong',
      order: '02',
      name: 'TP. Hải Phòng',
      shortName: 'Hải Phòng',
      mergerBadge: 'Hợp nhất Hải Phòng + Hải Dương',
      tierId: 'bien-dao',
      tagline: 'Hào khí đất Cảng hòa quyện cùng di sản vịnh Lan Hạ và đảo ngọc Cát Bà',
      heroImage: 'images/haiphong_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa tạo bởi AI (Vùng Biển Bắc)',
      beaches: [
        { name: 'Bãi biển Đồ Sơn', location: 'Cách trung tâm TP ~20km', vibe: 'Hạ tầng lớn & Lịch sử', highlight: 'Bán đảo thông xanh, biệt thự cổ thời Pháp và cung đường ven biển dễ đi cuối tuần.' },
        { name: 'Quần đảo Cát Bà (Cát Cò 1, 2, 3)', location: 'Huyện Cát Hải — Vịnh Lan Hạ', vibe: 'Biển đảo sinh quyển', highlight: 'Chuỗi bãi tắm hình cánh cung ôm vách đá vôi, kết nối phà và cáp treo vượt biển.' }
      ],
      culture: [
        { title: 'Lễ hội Chọi trâu Đồ Sơn', timing: 'Ngày 9/8 Âm lịch', description: 'Di sản văn hóa phi vật thể quốc gia tôn vinh tinh thần thượng võ và tín ngưỡng thờ thủy thần.' },
        { title: 'Đền Bà Đế & Bến tàu không số K15', timing: 'Di tích quanh năm', description: 'Điểm tựa tâm linh tựa núi nhìn biển và dấu son huyền thoại Đường Hồ Chí Minh trên biển.' },
        { title: 'Làng chài cổ Cái Bèo (Cát Bà)', timing: 'Quanh năm', description: 'Một trong những làng chài nổi lâu đời nhất Việt Nam với nhà bè nuôi cá giữa làn nước xanh.' }
      ],
      food: [
        { name: 'Bánh đa cua', note: 'Sợi bánh đa đỏ dai mềm hòa nước dùng gạch cua đồng đậm đà đặc trưng đất Cảng.' },
        { name: 'Nem cua bể', note: 'Gói vuông vàng giòn, nhân đầy ắp thịt cua bể tươi và nấm hương thơm lừng.' },
        { name: 'Nộm giá biển', note: 'Món đặc sản giòn sần sật, chua ngọt thanh mát hiếm nơi nào có được.' },
        { name: 'Tu hài nướng & Sam biển', note: 'Tu hài nướng mỡ hành và ẩm thực sam 7 món trứ danh vùng Đồ Sơn – Cát Bà.' }
      ],
      cost: {
        rangeLabel: '1.500.000 – 2.800.000đ / người',
        duration: '2N1Đ – 3N2Đ',
        transport: 'Phà Đồng Bài – Cái Viềng 14k/người; cáp treo từ 70k/chiều; tàu cao tốc 90–250k/lượt.',
        stay: 'Nhà nghỉ 300–450k; khách sạn 3 sao 600k–1tr/đêm; resort 1,5–4tr/đêm.',
        food: 'Ẩm thực đất Cảng & hải sản 150k – 230k/người/bữa.'
      }
    },
    {
      id: 'hung-yen',
      order: '03',
      name: 'Hưng Yên',
      shortName: 'Hưng Yên',
      mergerBadge: 'Hợp nhất Thái Bình + Hưng Yên',
      tierId: 'sinh-thai',
      tagline: 'Biển vô cực chòi canh ngao và hơi thở rừng ngập mặn châu thổ sông Hồng',
      heroImage: 'images/hungyen_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa tạo bởi AI (Vùng Biển Bắc)',
      beaches: [
        { name: 'Bãi biển Đồng Châu', location: 'Vùng biển Tiền Hải (nay thuộc Hưng Yên)', vibe: 'Biển vô cực bình minh', highlight: 'Hàng trăm chòi canh ngao dựng trên bãi triều phẳng lặng như gương lúc rạng đông.' },
        { name: 'Khu sinh thái Cồn Vành', location: 'Cửa sông Ba Lạt', vibe: 'Rừng ngập mặn & Bình dân', highlight: 'Thuộc Khu dự trữ sinh quyển châu thổ sông Hồng, bãi cát rộng, hải sản tươi giá mềm.' },
        { name: 'Biển Cồn Đen', location: 'Vùng ven biển Thái Thụy (nay thuộc Hưng Yên)', vibe: 'Sinh thái hoang sơ', highlight: 'Cây cầu tre uốn lượn xuyên qua rừng phi lao và rừng ngập mặn xanh mướt.' }
      ],
      culture: [
        { title: 'Văn hóa vùng bãi ngang – cửa sông', timing: 'Đời sống thường nhật', description: 'Cộng đồng cư dân gắn bó với dòng phù sa sông Hồng đổ ra biển, cần cù và phóng khoáng.' },
        { title: 'Nghề nuôi ngao trên chòi canh biển', timing: 'Theo con nước thủy triều', description: 'Những chòi gỗ cao vút giữa biển tạo nên biểu tượng lao động và nhiếp ảnh độc đáo bậc nhất miền Bắc.' },
        { title: 'Tín ngưỡng thờ Mẫu & Thần biển', timing: 'Mùa lễ hội đầu xuân', description: 'Hệ thống đền phủ ven biển gửi gắm ước vọng sóng yên biển lặng, mùa màng bội thu.' }
      ],
      food: [
        { name: 'Nộm sứa', note: 'Sứa biển sơ chế giòn sần sật, trộn rau thơm, đậu phộng rang mát lành.' },
        { name: 'Ngao hấp / nướng mỡ hành', note: 'Ngao thu hoạch trực tiếp tại bãi triều Đồng Châu, thịt dày ngọt lịm.' },
        { name: 'Gỏi nhệch', note: 'Đặc sản trứ danh vùng cửa sông, ăn kèm nước chẻo đậm vị và lá sung.' },
        { name: 'Canh cá khoai', note: 'Thịt cá mềm tan nấu cà chua, thì là chua thanh ấm bụng ngày gió biển.' }
      ],
      cost: {
        rangeLabel: '500.000 – 1.200.000đ / người',
        duration: 'Đi trong ngày – 2N1Đ',
        transport: 'Xe cá nhân hoặc xe khách địa phương (không phát sinh vé tàu cao tốc).',
        stay: 'Nhà nghỉ bình dân 200k – 400k/đêm; gửi xe & tắm tráng 10–20k/lượt.',
        food: 'Hải sản ăn theo cân tại chòi/quán ven biển 120k – 170k/người.'
      }
    },
    {
      id: 'ninh-binh',
      order: '04',
      name: 'Ninh Bình',
      shortName: 'Ninh Bình',
      mergerBadge: 'Hợp nhất Nam Định + Ninh Bình + Hà Nam',
      tierId: 'sinh-thai',
      tagline: 'Vị mặn cánh đồng muối diêm dân bên tiếng chuông nhà thờ ven sóng',
      heroImage: 'images/ninhbinh_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa tạo bởi AI (Vùng Biển Bắc)',
      beaches: [
        { name: 'Bãi biển Quất Lâm', location: 'Khu vực Giao Thủy (nay thuộc Ninh Bình)', vibe: 'Bình dân & Chợ sớm', highlight: 'Bờ kè thoáng rộng, chợ hải sản buổi bình minh nhộn nhịp và chi phí cực dễ tiếp cận.' },
        { name: 'Hải Thịnh & Thịnh Long', location: 'Khu vực Hải Hậu (nay thuộc Ninh Bình)', vibe: 'Yên bình & Kiến trúc cổ', highlight: 'Bãi cát mịn, sóng êm, kế cận cánh đồng muối trắng và dấu ấn nhà thờ cổ ven biển.' }
      ],
      culture: [
        { title: 'Nghề làm muối truyền thống ven biển', timing: 'Mùa nắng tháng 3 – 8', description: 'Kỹ thuật phơi cát lọc nước biển thủ công của diêm dân tạo nên hạt muối trắng tinh kết tinh từ nắng gió.' },
        { title: 'Lễ hội Cầu ngư duyên hải', timing: 'Đầu xuân hàng năm', description: 'Nghi lễ truyền thống cầu cho những chuyến ra khơi bình an, tôm cá đầy khoang.' },
        { title: 'Kiến trúc nhà thờ ven biển đặc trưng', timing: 'Di sản kiến trúc', description: 'Những tháp chuông nhà thờ cổ mang dấu ấn giao thoa Á – Âu đứng sừng sững bên sóng biển.' }
      ],
      food: [
        { name: 'Nem nắm Giao Thủy', note: 'Thịt nạc, bì thái sợi trộn thính thơm, cuốn lá sung chấm nước mắm Sa Châu.' },
        { name: 'Cá nướng chợ sớm', note: 'Cá thu, cá nục tươi rói nướng than hoa ngay sát bờ kè biển.' },
        { name: 'Sứa muối', note: 'Sứa giòn mát chấm mắm tôm chanh ớt hoặc bỗng rượu đặc trưng.' },
        { name: 'Nước mắm chắt cổ truyền', note: 'Ủ chượp tự nhiên từ cá biển và muối sạch, màu cánh gián hậu vị ngọt sâu.' }
      ],
      cost: {
        rangeLabel: '600.000 – 1.300.000đ / người',
        duration: 'Đi trong ngày – 2N1Đ',
        transport: 'Xe cá nhân hoặc xe khách từ Hà Nội (~2–2,5 giờ), không tốn vé phà.',
        stay: 'Nhà nghỉ bình dân 200k – 450k/đêm; tắm tráng & gửi xe 10–20k.',
        food: 'Hải sản chợ sớm và quán ven kè 130k – 180k/người/bữa.'
      }
    },
    {
      id: 'thanh-hoa',
      order: '05',
      name: 'Thanh Hóa',
      shortName: 'Thanh Hóa',
      mergerBadge: 'Cụm biển quen thuộc gu miền Bắc',
      tierId: 'ha-tang-lon',
      tagline: 'Sóng lớn Sầm Sơn, huyền tích Độc Cước và sức sống đại lộ biển hiện đại',
      heroImage: 'images/thanhhoa_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa tạo bởi AI (Vùng Biển Bắc)',
      beaches: [
        { name: 'Bãi biển Sầm Sơn', location: 'TP. Sầm Sơn', vibe: 'Hạ tầng lớn & Sôi động', highlight: 'Sóng lớn mạnh mẽ, quảng trường biển quy mô bậc nhất và cụm di tích núi Trường Lệ.' },
        { name: 'Biển Hải Hòa & Bãi Đông', location: 'Thị xã Nghi Sơn', vibe: 'Trẻ trung & Nguyên sơ', highlight: 'Bãi đá nhấp nhô, nước xanh trong và góc săn bình minh cực đẹp cho giới trẻ.' }
      ],
      culture: [
        { title: 'Tín ngưỡng Đền Độc Cước', timing: 'Di tích quốc gia đặc biệt', description: 'Thờ vị thần tự xẻ đôi thân mình trên núi Trường Lệ để vừa đánh giặc biển khơi vừa che chở xóm làng.' },
        { title: 'Hòn Trống Mái & Chùa Cô Tiên', timing: 'Quanh năm', description: 'Biểu tượng tình yêu thủy chung giữa trời biển và không gian tâm linh thanh tịnh trên đỉnh núi.' },
        { title: 'Lễ hội Cầu phúc đầu mùa biển', timing: 'Tháng 2 & Tháng 4 Âm lịch', description: 'Rước kiệu rộn ràng mở màn mùa du lịch biển và cầu bình an cho ngư dân ra khơi.' }
      ],
      food: [
        { name: 'Nem chua Thanh Hóa', note: 'Lên men tự nhiên cùng tỏi ớt, lá đinh lăng – món quà không thể thiếu.' },
        { name: 'Chả tôm', note: 'Tôm biển giã nhuyễn bọc bánh phở nướng than hoa vàng ruộm, chấm nước mắm chua ngọt.' },
        { name: 'Gỏi cá nhệch', note: 'Trộn thính gạo rang thơm bùi, ăn kèm các loại lá thơm địa phương.' },
        { name: 'Mực nhồi thịt', note: 'Mực ống tươi nhồi thịt băm mộc nhĩ chiên vàng thơm phức.' }
      ],
      cost: {
        rangeLabel: '1.450.000 – 2.300.000đ / người',
        duration: '2N1Đ – 3N2Đ',
        transport: 'Xe khách / Limousine từ Hà Nội 150–300k/lượt; thuê xe máy 120–150k/ngày.',
        stay: 'Nhà nghỉ 250–400k; khách sạn 3 sao 500k–1tr/đêm; resort 1,5–4tr/đêm.',
        food: 'Suất ăn nhà hàng & hải sản 150k – 200k/người/bữa.'
      }
    }
  ];

  const HERO_CARDS = [
    { title: 'Vịnh Hạ Long', subtitle: 'Quảng Ninh', image: 'images/hero_bien_bac.jpg', depth: 'front', style: 'top:11%;left:5%;width:185px;height:126px;', rotate: -5, factor: 26, hideMobile: false },
    { title: 'Đồng Châu Bình Minh', subtitle: 'Hưng Yên', image: 'images/hungyen_nay.jpg', depth: 'front', style: 'top:12%;right:6%;width:176px;height:122px;', rotate: 6, factor: -22, hideMobile: false },
    { title: 'Ký ức Đồ Sơn 1920', subtitle: 'TP. Hải Phòng', image: 'images/haiphong_xua.jpg', depth: 'back', style: 'top:22%;left:26%;width:142px;height:96px;', rotate: 4, factor: 12, hideMobile: true },
    { title: 'Đảo Cát Bà', subtitle: 'TP. Hải Phòng', image: 'images/haiphong_nay.jpg', depth: 'mid', style: 'bottom:16%;left:7%;width:184px;height:124px;', rotate: -4, factor: -18, hideMobile: false },
    { title: 'Cánh đồng muối xưa', subtitle: 'Ninh Bình', image: 'images/ninhbinh_xua.jpg', depth: 'back', style: 'bottom:22%;right:25%;width:146px;height:96px;', rotate: -6, factor: 10, hideMobile: true },
    { title: 'Quảng trường Sầm Sơn', subtitle: 'Thanh Hóa', image: 'images/thanhhoa_nay.jpg', depth: 'front', style: 'bottom:15%;right:6%;width:186px;height:126px;', rotate: 5, factor: 24, hideMobile: false },
    { title: 'Cát trắng Quan Lạn', subtitle: 'Quảng Ninh', image: 'images/quangninh_nay.jpg', depth: 'back', style: 'top:16%;right:28%;width:132px;height:86px;', rotate: -3, factor: -11, hideMobile: true },
    { title: 'Thịnh Long buổi sớm', subtitle: 'Ninh Bình', image: 'images/ninhbinh_nay.jpg', depth: 'mid', style: 'bottom:12%;left:31%;width:148px;height:96px;', rotate: 3, factor: 15, hideMobile: true }
  ];

  const RING_CARDS = [
    { title: 'Bình minh Vịnh Bắc Bộ', region: 'Quảng Ninh', tag: 'Biển đảo', image: 'images/hero_bien_bac.jpg' },
    { title: 'Cát trắng Quan Lạn – Cô Tô', region: 'Quảng Ninh', tag: 'Đảo ngọc', image: 'images/quangninh_nay.jpg' },
    { title: 'Làng chài buồm nâu 1920', region: 'Quảng Ninh', tag: 'Tư liệu xưa', image: 'images/quangninh_xua.jpg' },
    { title: 'Cáp treo & Vịnh Lan Hạ', region: 'TP. Hải Phòng', tag: 'Di sản', image: 'images/haiphong_nay.jpg' },
    { title: 'Biệt thự cổ Đồ Sơn', region: 'TP. Hải Phòng', tag: 'Tư liệu xưa', image: 'images/haiphong_xua.jpg' },
    { title: 'Chòi canh ngao Đồng Châu', region: 'Hưng Yên', tag: 'Sinh thái', image: 'images/hungyen_nay.jpg' },
    { title: 'Rừng ngập mặn cửa sông', region: 'Hưng Yên', tag: 'Tư liệu xưa', image: 'images/hungyen_xua.jpg' },
    { title: 'Bờ biển Thịnh Long & Nhà thờ', region: 'Ninh Bình', tag: 'Duyên hải', image: 'images/ninhbinh_nay.jpg' },
    { title: 'Diêm dân cánh đồng muối', region: 'Ninh Bình', tag: 'Nghề cổ', image: 'images/ninhbinh_xua.jpg' },
    { title: 'Quảng trường biển Sầm Sơn', region: 'Thanh Hóa', tag: 'Hạ tầng lớn', image: 'images/thanhhoa_nay.jpg' }
  ];

  const HERITAGE_FAN = [
    { title: 'Lễ hội Đình Trà Cổ & Vân Đồn', province: 'Quảng Ninh', period: 'Tháng 5–6 ÂL', story: 'Đua thuyền chải trên sóng và nghi lễ rước thần nơi địa đầu Đông Bắc.', image: 'images/quangninh_xua.jpg' },
    { title: 'Lễ hội Chọi trâu & Bến K15', province: 'TP. Hải Phòng', period: 'Ngày 9/8 ÂL', story: 'Hào khí thượng võ Đồ Sơn và dấu ấn Đường Hồ Chí Minh trên biển.', image: 'images/haiphong_nay.jpg' },
    { title: 'Văn hóa Chòi canh ngao bãi ngang', province: 'Hưng Yên', period: 'Nhịp thủy triều', story: 'Ký ức lao động bình dị giữa biển vô cực và tín ngưỡng thờ Mẫu cửa sông.', image: 'images/hungyen_nay.jpg' },
    { title: 'Nghề làm muối & Nhà thờ ven biển', province: 'Ninh Bình', period: 'Mùa nắng biển', story: 'Hạt muối trắng kết tinh từ nắng gió bên tiếng chuông nhà thờ cổ kính.', image: 'images/ninhbinh_xua.jpg' },
    { title: 'Đền Độc Cước & Lễ Cầu phúc', province: 'Thanh Hóa', period: 'Đầu mùa biển', story: 'Huyền tích vị thần xẻ đôi thân mình che chở ngư dân giữa sóng lớn Sầm Sơn.', image: 'images/thanhhoa_xua.jpg' }
  ];

  const COMPARISON_SPOTS = [
    {
      id: 'do-son',
      label: 'Đồ Sơn',
      province: 'TP. Hải Phòng',
      oldEraBadge: 'Thập niên 1920 – Tư liệu Đồ Sơn',
      newEraBadge: 'Đất Cảng & Cát Bà 2026',
      oldImage: 'images/haiphong_xua.jpg',
      newImage: 'images/haiphong_nay.jpg',
      oldCredit: 'Ảnh minh họa tái hiện tư liệu 1920 tạo bởi AI (Vùng Biển Bắc)',
      newCredit: 'Ảnh minh họa hiện đại tạo bởi AI (Vùng Biển Bắc)',
      localStory: 'Từ những biệt thự nghỉ dưỡng thời Pháp trên triền đồi thông và phà gỗ sang Cát Bà, vùng biển Hải Phòng nay chuyển mình với tuyến cáp treo vượt biển và du thuyền vịnh Lan Hạ.'
    },
    {
      id: 'sam-son',
      label: 'Sầm Sơn',
      province: 'Thanh Hóa',
      oldEraBadge: 'Thập niên 1930 – Tư liệu Sầm Sơn',
      newEraBadge: 'Quảng trường biển 2026',
      oldImage: 'images/thanhhoa_xua.jpg',
      newImage: 'images/thanhhoa_nay.jpg',
      oldCredit: 'Ảnh minh họa tái hiện tư liệu 1930 tạo bởi AI (Vùng Biển Bắc)',
      newCredit: 'Ảnh minh họa hiện đại tạo bởi AI (Vùng Biển Bắc)',
      localStory: 'Dải cát hoang sơ nơi ngư dân kéo lưới bằng thuyền thúng dưới bóng núi Trường Lệ nay trở thành đại lộ ven biển và quảng trường sự kiện sôi động bậc nhất phía Bắc.'
    },
    {
      id: 'ha-long',
      label: 'Hạ Long',
      province: 'Quảng Ninh',
      oldEraBadge: 'Thập niên 1920 – Làng chài buồm nâu',
      newEraBadge: 'Biển đảo di sản 2026',
      oldImage: 'images/quangninh_xua.jpg',
      newImage: 'images/quangninh_nay.jpg',
      oldCredit: 'Ảnh minh họa tái hiện bưu thiếp Đông Dương tạo bởi AI',
      newCredit: 'Ảnh minh họa biển đảo Quảng Ninh hiện đại tạo bởi AI',
      localStory: 'Những bến đò gỗ và thuyền buồm cánh dơi nâu xưa kia đã nhường bước cho cảng tàu quốc tế hiện đại, nhưng vị mặn làng chài và kỳ quan vịnh xanh vẫn vẹn nguyên.'
    },
    {
      id: 'dong-chau',
      label: 'Đồng Châu',
      province: 'Hưng Yên',
      oldEraBadge: 'Bãi bồi nguyên sơ cửa sông',
      newEraBadge: 'Biển vô cực 2026',
      oldImage: 'images/hungyen_xua.jpg',
      newImage: 'images/hungyen_nay.jpg',
      oldCredit: 'Ảnh minh họa tái hiện bãi bồi xưa tạo bởi AI',
      newCredit: 'Ảnh minh họa chòi canh ngao Đồng Châu tạo bởi AI',
      localStory: 'Vùng bãi bồi hoang sơ ven rừng ngập mặn nay là điểm hẹn săn bình minh nổi tiếng với hàng trăm chòi canh ngao soi bóng xuống mặt biển phẳng như gương.'
    },
    {
      id: 'quat-lam',
      label: 'Quất Lâm',
      province: 'Ninh Bình',
      oldEraBadge: 'Cánh đồng muối & thuyền nan xưa',
      newEraBadge: 'Duyên hải Thịnh Long – Quất Lâm 2026',
      oldImage: 'images/ninhbinh_xua.jpg',
      newImage: 'images/ninhbinh_nay.jpg',
      oldCredit: 'Ảnh minh họa tái hiện cánh đồng muối xưa tạo bởi AI',
      newCredit: 'Ảnh minh họa duyên hải Ninh Bình hiện đại tạo bởi AI',
      localStory: 'Bên cạnh cánh đồng muối trắng và kiến trúc nhà thờ ven biển, bờ kè khang trang và chợ hải sản sáng sớm biến Quất Lâm – Thịnh Long thành điểm nghỉ cuối tuần gần gũi.'
    }
  ];

  const MOOD_SWATCHES = [
    { id: 'nang-som', label: 'Nắng sớm', subtitle: 'Bình minh vàng nhạt 5:30', color: '#F59E0B', aura: 'radial-gradient(circle at 20% 20%, rgba(251,191,36,0.32), transparent 60%)', tint: 'rgba(251,191,36,0.08)' },
    { id: 'bien-trua', label: 'Biển trưa', subtitle: 'Xanh ngọc trong trẻo 11:00', color: '#0EA5E9', aura: 'radial-gradient(circle at 50% 15%, rgba(14,165,233,0.34), transparent 62%)', tint: 'rgba(14,165,233,0.07)' },
    { id: 'hoang-hon', label: 'Hoàng hôn', subtitle: 'Chiều tà rực đỏ 17:45', color: '#F97316', aura: 'radial-gradient(circle at 80% 30%, rgba(249,115,22,0.34), transparent 62%)', tint: 'rgba(249,115,22,0.10)' },
    { id: 'dem-vinh', label: 'Đêm vịnh', subtitle: 'Tĩnh lặng sâu thẳm 21:00', color: '#334155', aura: 'radial-gradient(circle at 50% 80%, rgba(99,102,241,0.28), transparent 65%)', tint: 'rgba(15,23,42,0.22)' }
  ];

  const PLAYGROUND_ARTWORKS = [
    { title: 'Bình minh Vịnh Bắc Bộ', location: 'Quảng Ninh', caption: 'Thuyền buồm nâu lướt qua làn sương sớm giữa núi đá vôi.', image: 'images/hero_bien_bac.jpg', credit: 'Ảnh minh họa tạo bởi AI' },
    { title: 'Biển Vô Cực Chòi Ngao', location: 'Đồng Châu • Hưng Yên', caption: 'Mặt nước thủy triều phản chiếu bầu trời rạng đông không đường chân trời.', image: 'images/hungyen_nay.jpg', credit: 'Ảnh minh họa tạo bởi AI' },
    { title: 'Đảo Ngọc Vịnh Lan Hạ', location: 'Cát Bà • TP. Hải Phòng', caption: 'Bãi cát hình cánh cung ôm lấy làn nước xanh lục bảo.', image: 'images/haiphong_nay.jpg', credit: 'Ảnh minh họa tạo bởi AI' },
    { title: 'Đại lộ Biển Sầm Sơn', location: 'Thanh Hóa', caption: 'Nhịp sống hiện đại bên những con sóng mạnh mẽ đặc trưng Bắc Trung Bộ.', image: 'images/thanhhoa_nay.jpg', credit: 'Ảnh minh họa tạo bởi AI' }
  ];

  const COST_TIERS = [
    {
      id: 'sinh-thai',
      badge: 'Tiết kiệm',
      title: 'Biển Sinh Thái & Bình Dân',
      destinations: 'Đồng Châu, Cồn Vành, Quất Lâm, Thịnh Long',
      priceRange: '500k – 1,2tr',
      unitLabel: '/ người (1N – 2N1Đ)',
      description: 'Lý tưởng cho chuyến đi cuối tuần gần Hà Nội, săn bình minh chòi canh ngao, trải nghiệm cánh đồng muối và thưởng thức hải sản chợ sớm giá mềm.',
      highlights: [
        'Đi xe cá nhân hoặc xe khách địa phương, không tốn vé tàu cao tốc',
        'Gửi xe & tắm tráng nước ngọt chỉ 10.000 – 20.000đ/lượt',
        'Nhà nghỉ bình dân ven biển 200.000 – 400.000đ/đêm',
        'Hải sản ăn theo cân tại chòi/quán ven kè cực kỳ tiết kiệm'
      ],
      baseDailyPerPerson: 260000,
      transportPerPerson: 180000,
      stayPerNightPerPerson: 175000,
      featured: false
    },
    {
      id: 'ha-tang-lon',
      badge: 'Phổ biến',
      title: 'Biển Đất Liền Hạ Tầng Lớn',
      destinations: 'Đồ Sơn, Sầm Sơn, Bãi Cháy, Bãi Đông',
      priceRange: '1,45tr – 2,3tr',
      unitLabel: '/ người (2N1Đ – 3N2Đ)',
      description: 'Cân bằng giữa tiện nghi nghỉ dưỡng, quảng trường lễ hội, ẩm thực đa dạng và kết nối cao tốc thuận tiện cho gia đình lẫn nhóm bạn.',
      highlights: [
        'Xe khách / Limousine từ Hà Nội 150.000 – 300.000đ/lượt',
        'Khách sạn tầm trung 500k – 1tr/đêm (hoặc resort 1,5 – 4tr/đêm)',
        'Suất ăn nhà hàng & hải sản 150.000 – 200.000đ/người/bữa',
        'Thuê xe máy khám phá di tích ven biển 120.000 – 150.000đ/ngày'
      ],
      baseDailyPerPerson: 420000,
      transportPerPerson: 450000,
      stayPerNightPerPerson: 420000,
      featured: true
    },
    {
      id: 'bien-dao',
      badge: 'Trải nghiệm đảo',
      title: 'Biển Đảo Cao Cấp',
      destinations: 'Cô Tô, Quan Lạn, Minh Châu, Cát Bà',
      priceRange: '2,0tr – 3,5tr',
      unitLabel: '/ người (2N1Đ – 3N2Đ)',
      description: 'Hành trình vượt sóng ra đảo cát trắng nước trong, kết hợp trải nghiệm tàu cao tốc, cáp treo vượt biển, lặn ngắm vịnh và hải sản đảo xa.',
      highlights: [
        'Tàu cao tốc Ao Tiên – Cô Tô 300–350k/lượt (+50k phí cảng)',
        'Ra Cát Bà: phà 14k/người, cáp treo từ 70k/chiều hoặc tàu cao tốc',
        'Khách sạn / Homestay đảo 500.000 – 1.200.000đ/đêm',
        'Hải sản đặc sản đảo 180.000 – 250.000đ/người/bữa + tour vịnh'
      ],
      baseDailyPerPerson: 560000,
      transportPerPerson: 720000,
      stayPerNightPerPerson: 520000,
      featured: false
    }
  ];

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function generateAIResponse(query) {
    const q = normalizeText(query);

    if (q.includes('co to') || q.includes('quan lan') || q.includes('quang ninh') || q.includes('3n2d')) {
      const p = PROVINCES[0];
      return {
        reply:
          'Lịch trình Cô Tô 3N2Đ (Quảng Ninh) dự kiến 2.500.000 – 3.500.000đ/người:\n• Di chuyển: Tàu cao tốc Ao Tiên – Cô Tô 300–350k/lượt (+50k phí cảng).\n• Điểm đến: Bãi đá Cầu Mỵ, bãi Hồng Vàn, bãi Vàn Chảy, Hải đăng Cô Tô.\n• Đặc sản nên thử: Cầu gai nướng mỡ hành, chả mực Hạ Long, sá sùng Quan Lạn.',
        preview: {
          title: 'Hành trình Đảo Ngọc Cô Tô',
          region: p.name + ' • ' + p.mergerBadge,
          budget: '2,5tr – 3,5tr / người',
          duration: '3 Ngày 2 Đêm',
          highlights: ['Tàu cao tốc cảng Ao Tiên', 'Săn bình minh bãi đá Cầu Mỵ', 'Tắm biển Hồng Vàn – Vàn Chảy'],
          foods: ['Cầu gai Cô Tô', 'Chả mực Hạ Long', 'Sá sùng Quan Lạn'],
          heroImage: p.heroImage
        }
      };
    }

    if (q.includes('hai phong') || q.includes('cat ba') || q.includes('do son') || q.includes('dac san')) {
      const p = PROVINCES[1];
      return {
        reply:
          'Đến TP. Hải Phòng (hợp nhất Hải Phòng + Hải Dương), nhất định phải thử:\n• Bánh đa cua đỏ & Nem cua bể giòn rụm.\n• Nộm giá biển thanh mát – món độc bản của đất Cảng.\n• Tu hài nướng mỡ hành & Sam biển 7 món ở Đồ Sơn – Cát Bà.\nChi phí 2N1Đ khoảng 1,5 – 2,8 triệu/người (phà Cát Bà 14k hoặc cáp treo từ 70k).',
        preview: {
          title: 'Foodtour Đất Cảng & Cát Bà',
          region: p.name + ' • ' + p.mergerBadge,
          budget: '1,5tr – 2,8tr / người',
          duration: '2 Ngày 1 Đêm',
          highlights: ['Bánh đa cua – Nem cua bể', 'Cáp treo vượt biển Cát Bà', 'Làng chài cổ Cái Bèo & Bến K15'],
          foods: ['Bánh đa cua', 'Nem cua bể', 'Nộm giá biển', 'Tu hài nướng'],
          heroImage: p.heroImage
        }
      };
    }

    if (q.includes('gan ha noi') || q.includes('binh dan') || q.includes('re') || q.includes('dong chau') || q.includes('hung yen') || q.includes('ninh binh') || q.includes('quat lam')) {
      const p = PROVINCES[2];
      return {
        reply:
          'Gợi ý biển gần Hà Nội, giá cực kỳ bình dân (500k – 1,2tr/người):\n• Đồng Châu / Cồn Vành (Hưng Yên mới): Cách Hà Nội ~2,5 giờ, săn bình minh biển vô cực chòi canh ngao, ăn ngao hấp & gỏi nhệch.\n• Quất Lâm / Thịnh Long (Ninh Bình mới): Cánh đồng muối truyền thống, kiến trúc nhà thờ ven biển, nem nắm Giao Thủy.',
        preview: {
          title: 'Cuối tuần Biển Sinh Thái Tiết Kiệm',
          region: 'Hưng Yên & Ninh Bình (Địa giới mới)',
          budget: '500k – 1,2tr / người',
          duration: 'Đi trong ngày hoặc 2N1Đ',
          highlights: ['Bình minh chòi canh ngao Đồng Châu', 'Rừng ngập mặn Cồn Vành', 'Cánh đồng muối & Chợ sớm'],
          foods: ['Ngao hấp sả', 'Gỏi nhệch', 'Nộm sứa', 'Nem nắm Giao Thủy'],
          heroImage: p.heroImage
        }
      };
    }

    if (q.includes('le hoi') || q.includes('van hoa') || q.includes('sam son') || q.includes('thanh hoa') || q.includes('doc cuoc')) {
      const p = PROVINCES[4];
      return {
        reply:
          'Những lễ hội biển đặc sắc nhất 5 vùng duyên hải phía Bắc:\n• Quảng Ninh: Lễ hội Đình Trà Cổ (30/5–3/6 ÂL), Lễ hội Vân Đồn đua thuyền chải.\n• Hải Phòng: Lễ hội Chọi trâu Đồ Sơn (9/8 ÂL), di tích Đền Bà Đế.\n• Thanh Hóa: Lễ hội Cầu phúc Đền Độc Cước, sự tích Hòn Trống Mái – Chùa Cô Tiên.\n• Ninh Bình & Hưng Yên: Lễ hội Cầu ngư duyên hải, tín ngưỡng thờ Mẫu & Thần biển.',
        preview: {
          title: 'Hành trình Lễ hội & Tín ngưỡng Biển',
          region: '5 Tỉnh/Thành Duyên hải Bắc Bộ',
          budget: '1,45tr – 2,3tr / người',
          duration: '2 Ngày 1 Đêm',
          highlights: ['Đền Độc Cước & Hòn Trống Mái', 'Lễ hội Chọi trâu Đồ Sơn', 'Đình Trà Cổ & Lễ hội Vân Đồn'],
          foods: ['Nem chua Thanh Hóa', 'Chả tôm nướng', 'Mực nhồi thịt'],
          heroImage: p.heroImage
        }
      };
    }

    return {
      reply:
        'Mình đã tổng hợp dữ liệu đầy đủ 5 tỉnh ven biển miền Bắc sau sáp nhập (Quảng Ninh, TP. Hải Phòng, Hưng Yên, Ninh Bình và Thanh Hóa). Bạn có thể hỏi cụ thể về:\n• Chi phí đi Cô Tô / Cát Bà / Sầm Sơn / Đồng Châu\n• Đặc sản hải sản từng vùng\n• Lễ hội văn hóa truyền thống ven biển!',
      preview: {
        title: 'Tổng quan 5 Vùng Biển Miền Bắc',
        region: 'Quảng Ninh → Thanh Hóa (2026)',
        budget: '500k – 3,5tr / người',
        duration: '1N – 3N2Đ linh hoạt',
        highlights: ['5 vùng biển theo địa giới mới', 'Ký ức Xưa & Nay đối chiếu', 'Dự toán chi phí 2026 minh bạch'],
        foods: ['Chả mực Hạ Long', 'Bánh đa cua', 'Gỏi nhệch', 'Nem nắm Giao Thủy'],
        heroImage: 'images/hero_bien_bac.jpg'
      }
    };
  }

  return {
    PROVINCES,
    HERO_CARDS,
    RING_CARDS,
    HERITAGE_FAN,
    COMPARISON_SPOTS,
    MOOD_SWATCHES,
    PLAYGROUND_ARTWORKS,
    COST_TIERS,
    generateAIResponse
  };
})();
