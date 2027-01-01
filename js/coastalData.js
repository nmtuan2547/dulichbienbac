/**
 * SÓNG BẮC — VĂN HÓA & DU LỊCH VÙNG BIỂN BẮC
 * Tệp dữ liệu tập trung (EAUT Web Creative Challenge 2027 — Chủ đề 04)
 * Nhóm có thể thay ảnh cục bộ trong thư mục images/ hoặc chỉnh nội dung ngay tại đây.
 */
window.SONG_BAC_DATA = (function () {
  const PROVINCES = [
    {
      id: 'quang-ninh',
      order: '01',
      name: 'Quảng Ninh',
      shortName: 'Quảng Ninh',
      mergerNote: 'Giữ nguyên địa giới',
      badgeEn: 'Unchanged Province',
      tagline: 'Cực Đông Bắc Trà Cổ, kỳ quan Vịnh Hạ Long & dấu ấn thương cảng cổ Vân Đồn',
      heroImage: 'images/quangninh_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa AI / Tư liệu tham khảo: Báo Quảng Ninh, Wikimedia Commons',
      beaches: [
        {
          name: 'Trà Cổ (Móng Cái)',
          meta: 'Dài ~17 km • Mũi Sa Vĩ • Cực Đông Bắc',
          desc: 'Được mệnh danh là "bãi biển trữ tình nhất Việt Nam" với dải cát mịn bằng phẳng, nước nông, hàng phi lao xanh và Mũi Sa Vĩ – nét bút đầu tiên của bản đồ hình chữ S.'
        },
        {
          name: 'Bãi Cháy & Tuần Châu (Hạ Long)',
          meta: 'Bên bờ Di sản Vịnh Hạ Long (~2.000 đảo)',
          desc: 'Bãi tắm nhân tạo rộng lớn đối diện Hòn Gai qua cầu Bãi Cháy; đảo Tuần Châu sở hữu cảng tàu khách quốc tế và tổ hợp giải trí hiện đại.'
        },
        {
          name: 'Quan Lạn – Minh Châu – Ngọc Vừng',
          meta: 'Đặc khu Vân Đồn • Vịnh Bái Tử Long',
          desc: 'Thiên nhiên khoáng đạt, nước trong nhìn thấy đáy; Minh Châu cát trắng mịn như phấn không dính chân; đảo Ngọc Vừng yên bình với bãi cát 3 km và đồi thông xanh.'
        },
        {
          name: 'Đặc khu Cô Tô',
          meta: 'Hơn 50 đảo • Tiên phong không rác thải nhựa',
          desc: 'Bãi Hồng Vàn phía Đông nước lặng như hồ, Vàn Chảy phía Tây sóng lớn cát mịn, cùng bãi đá Cầu Mỵ với đá trầm tích nhiều tầng sắc màu.'
        }
      ],
      culture: [
        {
          title: 'Lễ hội Đình Trà Cổ (30/5 – 6/6 ÂL)',
          badge: 'Di sản phi vật thể QG (2020)',
          desc: 'Gắn với câu truyền miệng "Người Trà Cổ, tổ Đồ Sơn". Nổi bật với kiến trúc gỗ thế kỷ XVI–XVII, tục thi "Ông Voi" (lợn nuôi công phu cả năm), lễ rước thần miếu Đôi, hát nhà tơ và Nhà thờ Trà Cổ Gothic.'
        },
        {
          title: 'Thương cảng cổ Vân Đồn (1149) & Lễ hội Đình Quan Lạn (10–20/6 ÂL)',
          badge: 'Di sản phi vật thể QG (2019)',
          desc: 'Tưởng nhớ chiến thắng Vân Đồn (1288) của Trần Khánh Dư: Lễ Khóa Làng (10/6), Nghinh Thần (16/6), chính hội 18/6 (15h00) đua thuyền rồng 5–6 tấn giữa phe Đông Nam Văn và Đoài Bắc Võ.'
        },
        {
          title: 'Tượng đài Bác Hồ trên đảo Cô Tô & Carnaval Hạ Long',
          badge: 'Di tích 1961–1968 • Lễ hội 30/4–1/5',
          desc: 'Ngày 9/5/1961 Bác Hồ ra thăm đảo Cô Tô – nơi duy nhất Bác đồng ý dựng tượng đài khi còn sống (khánh thành 22/5/1968). Kết hợp hát đúm làng chài và Carnaval Hạ Long sôi động.'
        }
      ],
      cuisine: [
        { name: 'Chả mực giã tay Hạ Long', desc: 'Giã tay thủ công từ mực nang tươi, giòn sần sật, ăn kèm xôi trắng hoặc bánh cuốn nóng (40–60k/suất).' },
        { name: 'Sá sùng Quan Lạn', desc: 'Hải sản quý vùng bãi triều Vân Đồn; sá sùng tươi xào cần tỏi hoặc sá sùng khô nướng chấm tương ớt.' },
        { name: 'Sam biển & Con ngán', desc: 'Sam 7 món (gỏi, chân sam xào chua ngọt, trứng nướng) và con ngán hấp, nướng mỡ hành, nấu cháo.' },
        { name: 'Cù kỳ, Bún bề bề & Sữa chua trân châu', desc: 'Cù kỳ chắc thịt, bún bề bề đậm vị biển, bánh gật gù Tiên Yên và sữa chua trân châu Hạ Long.' }
      ],
      costGuide: {
        summary: '1,9 – 4,2 triệu VNĐ / người (2N1Đ Tiết kiệm – Trung bình)',
        items: [
          'Limousine Hà Nội – Hạ Long: 250.000 – 350.000đ/lượt.',
          'Tàu cao tốc Ao Tiên → Cô Tô: 300.000 – 350.000đ/lượt (tàu gỗ ~95k); Ao Tiên → Quan Lạn: 250.000đ/lượt.',
          'Vé tham quan Vịnh Hạ Long Tuyến 2: 290.000đ; Bảo tàng Quảng Ninh: 30.000đ; Sun World 200–400k/khu.',
          'Lưu trú đảo 500k–1,2tr/đêm; đất liền 300k–1,2tr/đêm; hải sản bình dân 150k–300k/người.'
        ]
      }
    },
    {
      id: 'hai-phong',
      order: '02',
      name: 'TP. Hải Phòng',
      shortName: 'Hải Phòng',
      mergerNote: 'Hợp nhất Hải Phòng + Hải Dương',
      badgeEn: 'Hai Phong + Hai Duong',
      tagline: 'Bán đảo Đồ Sơn chín ngọn núi Rồng & Đảo ngọc Cát Bà – Vịnh Lan Hạ di sản thế giới',
      heroImage: 'images/haiphong_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa AI / Tư liệu tham khảo: VnExpress, Bảo tàng Hải Phòng, Wikimedia',
      beaches: [
        {
          name: 'Bán đảo Đồ Sơn (Khu 1, 2, 3 & Đồi Rồng)',
          meta: 'Dãy núi Rồng (Cửu Long) 9 ngọn • Gần Hà Nội',
          desc: 'Cảnh quan núi ôm biển phủ xanh rừng thông, thuận tiện đi trong ngày hoặc cuối tuần; nay có thêm bãi biển nhân tạo lọc nước trong xanh tại Khu du lịch quốc tế Đồi Rồng.'
        },
        {
          name: 'Quần đảo Cát Bà (Cát Cò 1, 2, 3 & Vịnh Lan Hạ)',
          meta: 'Di sản thiên nhiên thế giới & Sinh quyển TG',
          desc: 'Các bãi Cát Cò nép dưới chân núi đá vôi, nước xanh ngọc, nối nhau bằng con đường gỗ men sườn núi; kết nối Vịnh Lan Hạ êm đềm và Vườn quốc gia Cát Bà.'
        }
      ],
      culture: [
        {
          title: 'Lễ hội Chọi trâu Đồ Sơn (9/8 ÂL)',
          badge: 'Di sản văn hóa phi vật thể QG',
          desc: 'Gắn với tín ngưỡng thờ Thủy thần (thần Điểm Tước) cầu mưa thuận gió hòa, Đền Bà Đế và anh hùng Nguyễn Hữu Cầu; gồm tế thần, rước nước, rước "ông trâu" và các kháp đấu kịch tính.'
        },
        {
          title: 'Lễ hội Làng Cá Cát Bà (31/3 – 1/4 DL)',
          badge: 'Kỷ niệm Bác Hồ thăm 1959',
          desc: 'Lễ hội khai mạc mùa du lịch biển Hải Phòng với nghi lễ rước trên biển và hội đua thuyền rồng truyền thống rực rỡ sắc màu.'
        },
        {
          title: 'Di chỉ Văn hóa Cái Bèo (6.000–7.000 năm) & Bến K15',
          badge: 'Di tích lịch sử – khảo cổ',
          desc: 'Quần thể di tích dày đặc: Văn hóa khảo cổ Cái Bèo, Bến tàu không số K15 (khởi đầu đường Hồ Chí Minh trên biển), Dinh Bảo Đại, Đền Bà Đế, Pháo đài Thần Công và Hang Quân Y.'
        }
      ],
      cuisine: [
        { name: 'Bánh đa cua & Nem cua bể vuông', desc: 'Sợi bánh đa đỏ dai mềm hòa gạch cua đậm đà, ăn kèm nem cua bể vuông giòn rụm đặc trưng đất Cảng.' },
        { name: 'Bánh mì cay (bánh mì que)', desc: 'Bánh mì giòn rụm nhân pate thơm béo chấm tương ớt chí chương cay nồng trứ danh.' },
        { name: 'Tu hài nướng mỡ hành & Cá song', desc: 'Hải sản tươi sống Cát Bà – Đồ Sơn, cá song (cá mú) hấp xì dầu hoặc nấu lẩu chua cay.' },
        { name: 'Nộm sứa đỏ & Nước mắm Cát Hải', desc: 'Sứa đỏ ăn kèm đậu phụ nướng, lá kinh giới; đặc sản quà tặng nước mắm Cát Hải và chả chìa Hạ Lũng.' }
      ],
      costGuide: {
        summary: '900k – 1,5tr (Đồ Sơn) • 2,2 – 4,5tr (Cát Bà 2N1Đ)',
        items: [
          'Cáp treo Cát Bà (Cát Hải – Phù Long dài 3.955 m): 70.000đ/lượt (2026); Combo Bus HN + Cáp treo 320–350k/chiều.',
          'Tour Vịnh Lan Hạ trong ngày: 500.000 – 1.200.000đ/người (chèo kayak lẻ 50–100k).',
          'Công viên nước Đồi Rồng: 200.000 – 400.000đ/khu.',
          'Đồ Sơn 2N1Đ Tiết kiệm chỉ 900k – 1,5tr/người; Cát Bà từ ~2,2tr/người.'
        ]
      }
    },
    {
      id: 'hung-yen',
      order: '03',
      name: 'Tỉnh Hưng Yên',
      shortName: 'Hưng Yên',
      mergerNote: 'Hợp nhất Thái Bình + Hưng Yên',
      badgeEn: 'Thai Binh + Hung Yen',
      tagline: 'Chòi canh ngao Đồng Châu đón bình minh, sinh quyển Cồn Vành & cầu tre rừng sú vẹt Cồn Đen',
      heroImage: 'images/hungyen_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa AI / Tư liệu tham khảo: Vietnam Airlines, VnExpress, Reatimes',
      beaches: [
        {
          name: 'Biển Đồng Châu (Tiền Hải)',
          meta: 'Dài ~5 km • Xã Đông Minh • Gần "biển vô cực" Quang Lang',
          desc: 'Bãi biển phù sa êm như mặt hồ, tạo nên khung cảnh bình minh rực rỡ cùng hàng trăm chòi gỗ canh ngao mọc giữa biển – điểm săn ảnh nổi tiếng miền Bắc.'
        },
        {
          name: 'Cồn Vành (Tiền Hải)',
          meta: 'Cách Đồng Châu 7 km • Khu dự trữ sinh quyển sông Hồng',
          desc: 'Nổi bật với dải cát vàng mịn, rừng phi lao chắn gió, hệ sinh thái rừng ngập mặn phong phú và thủy triều lên xuống rất rõ rệt.'
        },
        {
          name: 'Khu sinh thái Cồn Đen (Thái Thụy)',
          meta: 'Dài >3 km • Cầu tre xuyên rừng sú vẹt',
          desc: 'Được ví như "viên ngọc thô" giữa biển, không gian nguyên sơ thoáng đãng bao quanh bởi rừng ngập mặn và cây cầu tre dài đặc trưng.'
        }
      ],
      culture: [
        {
          title: 'Lễ hội Đền Đồng Bằng (20–26/8 ÂL)',
          badge: 'Di sản văn hóa phi vật thể QG',
          desc: 'Thờ Vua Cha Bát Hải Động Đình – vị thủy thần cai quản vùng sông biển ("Tháng tám giỗ Cha, tháng ba giỗ Mẹ"), đặc sắc với nghi lễ hầu bóng hát văn.'
        },
        {
          title: 'Nhà thờ Bác Trạch (Tiền Hải)',
          badge: 'Kiến trúc Gothic • Tháp chuông 61 m',
          desc: 'Cách Đồng Châu 14–25 km, nổi bật với hai tháp chuông cao 61 m, mái vòm uốn cong, cửa kính màu và hàng trăm phù điêu tinh xảo phong cách châu Âu.'
        },
        {
          title: 'Văn hóa nuôi ngao bãi bồi, Hát Chèo & Múa rối nước',
          badge: 'Di sản đồng bằng cửa sông',
          desc: 'Gắn liền nghề cào ngao, làm muối cửa sông Hồng – Trà Lý, kết nối nghệ thuật hát Chèo, múa rối nước làng Nguyễn và Lễ hội Chùa Keo.'
        }
      ],
      cuisine: [
        { name: 'Ngao Đồng Châu / Cồn Vành', desc: 'Ngao bãi bồi hấp sả hoặc nướng mỡ hành thịt dày ngọt lịm, ăn tươi ngay tại chòi ven biển.' },
        { name: 'Nộm sứa Thái Thụy & Gỏi cá nhệch', desc: 'Nộm sứa giòn mát; gỏi cá nhệch trộn thính thơm ăn kèm lá sung và nước chẻo đậm vị.' },
        { name: 'Canh cá Quỳnh Côi & Bánh cáy làng Nguyễn', desc: 'Món ăn biểu tượng Thái Bình cũ cùng bánh cáy bùi béo thơm hương gừng làm quà.' },
        { name: 'Nhãn lồng Hưng Yên & Tương Bần', desc: 'Đặc sản vùng hợp nhất cùng ổi Bo và chả gà Tiểu Quan thơm ngon khó quên.' }
      ],
      costGuide: {
        summary: '1,0 – 2,0 triệu VNĐ / người (2N1Đ Tiết kiệm – Trung bình)',
        items: [
          'Xe khách / Limousine Hà Nội – Hưng Yên: 100.000 – 200.000đ/lượt (~2–2,5 giờ).',
          'Vé KDL Sinh thái Cồn Đen: 60.000đ/vé (thường có đợt ưu đãi dịp lễ).',
          'Nhà nghỉ / KS bình dân 300k–600k/đêm; không tốn vé tàu cao tốc.',
          'Hải sản bãi bồi ăn theo cân tại quán ven biển rất mềm (150k–250k/người).'
        ]
      }
    },
    {
      id: 'ninh-binh',
      order: '04',
      name: 'Tỉnh Ninh Bình',
      shortName: 'Ninh Bình',
      mergerNote: 'Hợp nhất Nam Định + Ninh Bình + Hà Nam',
      badgeEn: 'Nam Dinh + Ninh Binh + Ha Nam',
      tagline: 'Chứng tích Nhà thờ đổ Hải Lý 1797, 3 bãi tắm Thịnh Long & Di sản Tràng An – Phủ Dầy',
      heroImage: 'images/ninhbinh_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa AI / Tư liệu tham khảo: Báo Dân Việt (2026), VnExpress, Lao Động',
      beaches: [
        {
          name: 'Biển Quất Lâm (Xã Giao Ninh)',
          meta: 'KDL Giao Ninh • Gần VQG Xuân Thủy (Khu Ramsar đầu tiên VN)',
          desc: 'Bãi biển dài bằng phẳng; tỉnh Ninh Bình đang chỉnh trang hạ tầng để hồi sinh thương hiệu du lịch biển Quất Lâm xanh – sạch hơn.'
        },
        {
          name: 'Biển Thịnh Long (Xã Hải Thịnh)',
          meta: '3 bãi tắm riêng biệt • Cứu hộ 24/7',
          desc: 'Bãi 1 yên bình đón bình minh, Bãi 2 sôi động, Bãi 3 hoang sơ rộng rãi. Nước độ mặn thấp, sóng nhẹ, không bùn lầy, rất an toàn cho gia đình.'
        },
        {
          name: 'Hải Thịnh – Hải Lý (Xã Hải Tiến)',
          meta: 'Dấu ấn biển xâm thực • Nhà thờ đổ Hải Lý',
          desc: 'Đường bờ thay đổi qua nhiều thập kỷ tạo nên dấu tích kiến trúc gạch cổ sát mép sóng; du khách chủ yếu tham quan, chụp ảnh và tắm tại khu cấp phép an toàn.'
        }
      ],
      culture: [
        {
          title: 'Chứng tích Nhà thờ đổ Hải Lý (Giáo xứ Xương Điền 1797)',
          badge: 'Dài 47 m • Tháp chuông 27 m',
          desc: 'Nhà thờ họ Trái tim Chúa mang phong cách châu Âu tinh xảo. Sau 3 lần di dời vào sâu vì biển xâm thực, phần gạch cổ đứng vững như "trạm gác thời gian" sát mép sóng.'
        },
        {
          title: 'Cánh đồng muối truyền thống & Văn hóa xứ đạo ven biển',
          badge: 'Cách Nhà thờ đổ ~1 km',
          desc: 'Làng chài kéo lưới sáng sớm bên cánh đồng muối trắng lấp lánh, gần Vương cung Thánh đường Phú Nhai và Nhà thờ Hưng Nghĩa.'
        },
        {
          title: 'Kết nối Di sản Tràng An – Đền Trần – Phủ Dầy',
          badge: 'Di sản liên vùng hợp nhất',
          desc: 'Tạo nên hành trình duyên hải – di sản liền mạch từ biển tới Cố đô Hoa Lư, Đền Trần, tín ngưỡng thờ Mẫu Tam Phủ (Phủ Dầy) và hát Chầu văn.'
        }
      ],
      cuisine: [
        { name: 'Nem nắm Giao Thủy', desc: 'Thịt nạc, bì thái mỏng trộn thính gạo thơm, cuốn lá sung chấm nước mắm cốt đậm đà.' },
        { name: 'Gỏi cá nhệch Kim Sơn & Hải sản chợ sớm', desc: 'Cá khoai, tôm he, mực trứng, ghẹ xanh đánh bắt trong ngày cùng gỏi nhệch trứ danh.' },
        { name: 'Phở bò Nam Định & Bánh gai Bà Thi', desc: 'Tinh hoa ẩm thực vùng đồng bằng duyên hải, lý tưởng dừng chân trên hành trình.' },
        { name: 'Cơm cháy thịt dê & Cá kho làng Vũ Đại', desc: 'Hội tụ tinh hoa ẩm thực 3 tỉnh cũ Nam Định – Ninh Bình – Hà Nam.' }
      ],
      costGuide: {
        summary: '1,0 – 2,0 triệu VNĐ / người (2N1Đ • ~2,5 giờ từ Hà Nội)',
        items: [
          'Xe khách / Limousine Hà Nội – Ninh Bình (Thịnh Long/Quất Lâm): 100.000 – 200.000đ/lượt.',
          'Nhà nghỉ / KS 2–3 sao ven biển: 300.000 – 1.200.000đ/đêm.',
          'Tham quan Nhà thờ đổ Hải Lý, cánh đồng muối & bãi tắm công cộng miễn phí.',
          'Bữa hải sản chợ sớm bình dân chỉ từ 150.000 – 300.000đ/người.'
        ]
      }
    },
    {
      id: 'thanh-hoa',
      order: '05',
      name: 'Tỉnh Thanh Hóa',
      shortName: 'Thanh Hóa',
      mergerNote: 'Giữ nguyên • Nhóm biển "gu miền Bắc"',
      badgeEn: 'Northern Coastal Favorite',
      tagline: 'Sầm Sơn cát trăng khuyết 6 km, Bãi đá Rồng Hải Hòa & Bãi Đông – Đảo Hòn Mê Nghi Sơn',
      heroImage: 'images/thanhhoa_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
      credit: 'Ảnh minh họa AI / Tư liệu tham khảo: VnExpress, Báo Thanh Hóa (2026), ThanhHoa Travel',
      beaches: [
        {
          name: 'Biển Sầm Sơn',
          meta: 'Bãi cát ~6 km • Núi Trường Lệ • Hòn Trống Mái',
          desc: 'Cách Hà Nội 176 km, hạ tầng mạnh bậc nhất với Quảng trường biển >15 ha, Sun World Sầm Sơn và Di tích quốc gia đặc biệt (2019) Đền Độc Cước – Đền Cô Tiên.'
        },
        {
          name: 'Biển Hải Hòa (Nghi Sơn)',
          meta: 'Cách Sầm Sơn 34 km • Bãi đá Rồng',
          desc: 'Yên tĩnh, nguyên sơ với cát vàng phẳng mịn, sóng hiền hòa, rặng phi lao cổ thụ và Bãi đá Rồng uốn lượn tuyệt đẹp lúc hoàng hôn.'
        },
        {
          name: 'Bãi Đông (Bán đảo Nghi Sơn)',
          meta: 'Rừng thông • Hải đăng Biển Sơn • Đảo Hòn Mê',
          desc: 'Cảnh quan rừng thông lá kim, bãi đá ong hoang sơ, cây cô đơn và tàu ~30 phút ra đảo Hòn Mê (10 km).',
          warning: 'Lưu ý an toàn: Khu vực Bãi Đông có nhiều đoạn ghềnh đá và đá ong sắc ven bờ, du khách cần cẩn trọng khi xuống nước và chỉ tắm trong phạm vi có phao cảnh báo.'
        }
      ],
      culture: [
        {
          title: 'Lễ hội Bánh chưng – Bánh giầy Đền Độc Cước (12/5 ÂL)',
          badge: 'Đền cổ TK XIII–XIV trên hòn Cổ Giải',
          desc: 'Tưởng nhớ thần Độc Cước xẻ đôi thân mình bảo vệ ngư dân; nổi bật lễ rước kiệu, dâng văn tế cầu biển lặng và hội thi gói bánh chưng, giã bánh giầy rộn ràng trống hội.'
        },
        {
          title: 'Làng chài Vinh Sơn & Phiên Chợ Vồ bình minh',
          badge: 'Tri thức ngư dân làng Núi xưa',
          desc: 'Lưu giữ kinh nghiệm xem con nước, đoán luồng cá và phiên Chợ Vồ họp ngay trên bãi cát Sầm Sơn lúc bình minh khi thuyền vừa kéo lưới về.'
        },
        {
          title: 'Đền Cô Tiên, Đền Quang Trung & Nghề nước mắm Ba Làng',
          badge: 'Di sản xứ Thanh',
          desc: 'Kết nối Đền Cô Tiên (núi Trường Lệ), Đền Quang Trung (Hải Thanh), Pháo đài Tĩnh Hải và làng nghề nước mắm truyền thống Ba Làng nổi tiếng.'
        }
      ],
      cuisine: [
        { name: 'Nem chua Thanh Hóa & Chả tôm', desc: 'Nem chua lên men lá đinh lăng và chả tôm nướng than hoa vàng ruộm chấm nước mắm chua ngọt.' },
        { name: 'Gỏi cá nhệch Nga Sơn', desc: 'Đặc sản xứ Thanh trộn thính gạo thơm bùi, ăn kèm lá thơm và nước chẻo sánh mịn.' },
        { name: 'Mực nhồi thịt Sầm Sơn & Mực câu đêm Bãi Đông', desc: 'Mực nhồi thịt chiên vàng; trải nghiệm câu mực đêm (~350k) chế biến tươi ngay trên thuyền.' },
        { name: 'Nước mắm Ba Làng & Hải sản tươi', desc: 'Cá thu nướng, ghẹ, bề bề, ốc hương và nước mắm Ba Làng (Nghi Sơn) đậm đà mang về làm quà.' }
      ],
      costGuide: {
        summary: '1,25 – 1,66tr (Hải Hòa/Bãi Đông) • 1,5 – 3,5tr (Sầm Sơn 2N1Đ)',
        items: [
          'Xe khách / Limousine Hà Nội – Thanh Hóa / Nghi Sơn: 100.000 – 250.000đ/lượt.',
          'Công viên nước Sun World Sầm Sơn: 150.000 – 250.000đ/người.',
          'Vé bãi tắm Bãi Đông (Nghi Sơn Eco Island): 30.000đ (dân địa phương 10.000đ); Hải đăng: 10.000đ.',
          'Câu mực đêm Bãi Đông: ~350.000đ; Tàu ra đảo Hòn Mê: 300.000đ.'
        ]
      }
    }
  ];

  // 5 Câu chuyện Xưa & Nay đúng theo yêu cầu Section 4
  const BEFORE_AFTER_STORIES = [
    {
      id: 'ha-long-1991',
      shortTitle: 'Hạ Long – Bãi Cháy',
      eraTag: '1991 vs Nay',
      province: 'Quảng Ninh',
      oldLabel: 'XƯA (1991)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/quangninh_xua.jpg',
      newImage: 'images/quangninh_nay.jpg',
      fallbackOld: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
      fallbackNew: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1200&q=80',
      oldSummary: 'Thập niên 1980–1990, trung tâm là thị xã Hòn Gai; sang Bãi Cháy phải đi phà mất ~30 phút. Bãi biển sơ khai, tàu cá và tàu gỗ đậu chung bến.',
      newSummary: 'Cầu Bãi Cháy sừng sững, cao tốc Hạ Long – Vân Đồn – Móng Cái, bãi tắm nhân tạo rộng hàng km, cảng tàu khách quốc tế, Sun World và du thuyền 5–6 sao.',
      credit: 'Ảnh tư liệu đối chiếu / Nguồn: Báo Quảng Ninh (1991), VietNamNet, Wikimedia Commons (Minh họa trực quan tạo bởi AI)',
      sourceUrl: 'https://baoquangninh.vn/anh-hiem-ve-ha-long-bai-chay-nam-1991-post2247615.html',
      sourceText: 'Mở bài ảnh tư liệu Hạ Long 1991 (Báo Quảng Ninh)'
    },
    {
      id: 'do-son-100',
      shortTitle: 'Đồ Sơn – Hải Phòng',
      eraTag: '>100 năm trước vs Nay',
      province: 'TP. Hải Phòng',
      oldLabel: 'XƯA (Đầu TK XX)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/haiphong_xua.jpg',
      newImage: 'images/haiphong_nay.jpg',
      fallbackOld: 'https://images.unsplash.com/photo-1468581264429-2548ef9eb732?auto=format&fit=crop&w=1200&q=80',
      fallbackNew: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1200&q=80',
      oldSummary: 'Khu nghỉ mát cao cấp bậc nhất xứ Bắc Kỳ thời Pháp với khách sạn Grand, Dinh Bảo Đại, Casino Đồ Sơn và xóm chài Bến Thốc mộc mạc.',
      newSummary: 'Đường ven biển mở rộng khang trang, Bến Thốc thành bãi tắm du lịch; hạ tầng bứt phá cùng siêu tổ hợp Đồi Rồng, đảo Hoa Phượng và cáp treo Cát Bà 3.955 m.',
      credit: 'Ảnh tư liệu đối chiếu / Nguồn: VnExpress, Bảo tàng Hải Phòng, Wikimedia Commons (Minh họa trực quan tạo bởi AI)',
      sourceUrl: 'https://vnexpress.net/khu-du-lich-do-son-sau-100-nam-4093467.html',
      sourceText: 'Mở bộ ảnh lật Đồ Sơn sau 100 năm (VnExpress)'
    },
    {
      id: 'co-to-1994',
      shortTitle: 'Đảo Cô Tô – Quảng Ninh',
      eraTag: '1994 vs Nay',
      province: 'Quảng Ninh',
      oldLabel: 'XƯA (1960–1994)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/hungyen_xua.jpg',
      newImage: 'images/hero_bien_bac.jpg',
      fallbackOld: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80',
      fallbackNew: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
      oldSummary: 'Giai đoạn 1960–1994 chưa có điện lưới quốc gia, học sinh học dưới ánh đèn dầu, đi lại trên đường cát trắng và ra đảo bằng thuyền gỗ mất nhiều giờ.',
      newSummary: 'Điện lưới quốc gia phủ khắp đảo, đường nhựa rộng rãi, tàu cao tốc từ cảng Ao Tiên rút ngắn thời gian ra đảo còn 60–90 phút cùng chiến dịch "Cô Tô không rác thải nhựa".',
      credit: 'Ảnh tư liệu đối chiếu / Nguồn: Báo Quảng Ninh (1994), Báo Nhân Dân (1961–1968) (Minh họa trực quan tạo bởi AI)',
      sourceUrl: 'https://baoquangninh.vn/co-to-nhung-ngay-xua-ay-post3359221.html',
      sourceText: 'Mở bài ảnh Cô Tô những ngày xưa ấy (Báo Quảng Ninh)'
    },
    {
      id: 'hai-ly-ninh-binh',
      shortTitle: 'Nhà thờ đổ Hải Lý',
      eraTag: 'Xương Điền 1797 vs Nay',
      province: 'Ninh Bình',
      oldLabel: 'XƯA (Sâu trong đất liền)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/ninhbinh_xua.jpg',
      newImage: 'images/ninhbinh_nay.jpg',
      fallbackOld: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80',
      fallbackNew: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
      oldSummary: 'Bờ biển Xương Điền xưa từng là quần thể nhiều nhà thờ nằm sâu trong đất liền cùng cánh đồng muối và hàng quán ki-ốt tự phát ven bãi cát.',
      newSummary: 'Biển xâm thực khiến giáo dân 3 lần di dời nhà thờ, để lại chứng tích gạch cổ "trạm gác thời gian" sát mép sóng nay có rào chắn bảo vệ; Thịnh Long dẹp hàng quán tạm, cứu hộ 24/7.',
      credit: 'Ảnh tư liệu đối chiếu / Nguồn: Báo Dân Việt (2026), VnExpress, Báo Lao Động (Minh họa trực quan tạo bởi AI)',
      sourceUrl: 'https://danviet.vn/kham-pha-nha-tho-do-hai-ly-doc-nhat-vo-nhi-o-viet-nam-d1445444.html',
      sourceText: 'Mở chùm ảnh Nhà thờ đổ Hải Lý 2026 (Báo Dân Việt)'
    },
    {
      id: 'sam-son-1906',
      shortTitle: 'Sầm Sơn – Thanh Hóa',
      eraTag: '1906 vs Nay',
      province: 'Thanh Hóa',
      oldLabel: 'XƯA (1906 • Mũi Gầm)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/thanhhoa_xua.jpg',
      newImage: 'images/thanhhoa_nay.jpg',
      fallbackOld: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1200&q=80',
      fallbackNew: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
      oldSummary: 'Sầm Sơn xưa mang tên Mũi Gầm; ngư dân làng Núi đánh bắt bằng bè mảng tre luồng, đồi Hòn Trống Mái trơ sỏi đá, người Pháp lập khu nghỉ mát từ năm 1906.',
      newSummary: 'Đô thị biển hơn 111.000 dân, đồi thông Trường Lệ phủ xanh, Quảng trường biển hơn 15 ha (sức chứa >10.000 người), Sun World Sầm Sơn, FLC và Vạn Chài Resort.',
      credit: 'Ảnh tư liệu đối chiếu / Nguồn: VnExpress (Sầm Sơn 100 năm), Wikimedia Commons (Minh họa trực quan tạo bởi AI)',
      sourceUrl: 'https://vnexpress.net/sam-son-100-nam-truoc-4747438.html',
      sourceText: 'Mở bộ ảnh lật Sầm Sơn 100 năm trước (VnExpress)'
    }
  ];

  // Bento Grid: Văn Hóa, Lễ Hội, Ẩm Thực & Di Tích Kiến Trúc (có Modal kể chuyện sâu)
  const CULTURE_BENTO_ITEMS = [
    {
      id: 'bento-tra-co',
      category: 'le-hoi',
      categoryLabel: 'Lễ hội Di sản',
      province: 'Quảng Ninh',
      title: 'Lễ hội Đình Trà Cổ & Tục thi "Ông Voi"',
      timing: '30/5 – 6/6 Âm lịch',
      shortDesc: 'Di sản văn hóa phi vật thể quốc gia nơi cực Đông Bắc Tổ quốc với tục rước "Ông Voi" độc đáo.',
      fullStory: 'Khởi nguồn từ quá trình di dân mở cõi của cư dân Đồ Sơn ("Người Trà Cổ, tổ Đồ Sơn"), đình Trà Cổ được dựng từ thế kỷ XVI–XVII với 12 bức chạm khắc gỗ tinh xảo. Điểm nhấn đặc biệt nhất là tục thi "Ông Voi" – những chú lợn được 12 ông cai đám nuôi công phu suốt một năm rồi rước ra đình chấm giải cùng lễ rước thần miếu Đôi và hát nhà tơ.',
      tip: 'Nên kết hợp check-in Mũi Sa Vĩ và Nhà thờ Trà Cổ kiến trúc Gothic xây dựng cuối thế kỷ XIX.',
      image: 'images/quangninh_xua.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80',
      credit: 'Ảnh minh họa AI • Tư liệu: Báo Dân Việt',
      spanClass: 'bento-span-2'
    },
    {
      id: 'bento-quan-lan',
      category: 'le-hoi',
      categoryLabel: 'Lễ hội Di sản',
      province: 'Quảng Ninh',
      title: 'Lễ hội Đình Quan Lạn – Chiến thắng Vân Đồn 1288',
      timing: '10/6 – 20/6 Âm lịch',
      shortDesc: 'Lễ Khóa Làng (10/6), Nghinh Thần (16/6) và màn đua thuyền rồng 5–6 tấn ngày 18/6 tưởng nhớ Trần Khánh Dư.',
      fullStory: 'Được công nhận Di sản văn hóa phi vật thể quốc gia ngày 20/12/2019, Lễ hội Đình Quan Lạn tái hiện hào khí thương cảng cổ Vân Đồn (lập năm 1149) và chiến công đánh tan đoàn thuyền lương quân Nguyên – Mông năm 1288. Vào 15h00 ngày 18/6 ÂL, hai phe Đông Nam Văn (áo trắng quần xanh) và Đoài Bắc Võ (sắc phục xám/đen) giao quân, tế lễ rồi đua thuyền trên sóng biển.',
      tip: 'Đi tàu cao tốc từ Cảng quốc tế Ao Tiên chỉ ~60 phút (250.000đ/lượt) để hòa mình vào ngày chính hội 18/6 ÂL.',
      image: 'images/quangninh_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=80',
      credit: 'Ảnh minh họa AI • Tư liệu: Cục Du lịch Quốc gia',
      spanClass: ''
    },
    {
      id: 'bento-choi-trau',
      category: 'le-hoi',
      categoryLabel: 'Lễ hội Di sản',
      province: 'TP. Hải Phòng',
      title: 'Lễ hội Chọi trâu Đồ Sơn & Di chỉ Cái Bèo',
      timing: '9/8 Âm lịch',
      shortDesc: 'Tín ngưỡng thờ Thủy thần Điểm Tước của cư dân vạn chài và dấu tích khảo cổ 6.000–7.000 năm tại Cát Bà.',
      fullStory: 'Lễ hội Chọi trâu Đồ Sơn là Di sản văn hóa phi vật thể quốc gia tôn vinh tinh thần thượng võ vùng đất Cảng, gắn liền với Đền Bà Đế và người anh hùng Nguyễn Hữu Cầu. Nối dài mạch di sản Hải Phòng là Di chỉ Văn hóa Cái Bèo tại Cát Bà có niên đại 6.000–7.000 năm và Bến tàu không số K15 huyền thoại.',
      tip: 'Tháng 3–4 dương lịch còn có Lễ hội Làng Cá Cát Bà (31/3–1/4) với lễ rước trên biển và đua thuyền rồng.',
      image: 'images/haiphong_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80',
      credit: 'Ảnh minh họa AI • Tư liệu: Báo Hải Phòng',
      spanClass: ''
    },
    {
      id: 'bento-hai-ly',
      category: 'di-tich',
      categoryLabel: 'Di tích Kiến trúc',
      province: 'Ninh Bình',
      title: 'Nhà thờ đổ Hải Lý – "Trạm gác thời gian" 1797',
      timing: 'Tham quan quanh năm',
      shortDesc: 'Công trình gạch cổ dài 47 m, tháp chuông 27 m của giáo xứ Xương Điền đứng sừng sững sát mép sóng.',
      fullStory: 'Nhà thờ họ Trái tim Chúa thuộc giáo xứ Xương Điền (thành lập năm 1797) mang vẻ đẹp châu Âu với cửa vòm uyển chuyển. Do hiện tượng biển xâm thực mạnh, giáo dân từng phải 3 lần di dời nhà thờ vào sâu bên trong, để lại phần tháp chuông và bức tường cổ tạo nên khung cảnh độc nhất vô nhị tại Việt Nam.',
      tip: 'Đến lúc 5h30 sáng để đón bình minh cùng ngư dân kéo lưới và ghé cánh đồng muối cách đó ~1 km.',
      image: 'images/ninhbinh_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=80',
      credit: 'Ảnh minh họa AI • Tư liệu: Báo Dân Việt (2026)',
      spanClass: 'bento-span-2'
    },
    {
      id: 'bento-bac-trach',
      category: 'di-tich',
      categoryLabel: 'Di tích Kiến trúc',
      province: 'Hưng Yên',
      title: 'Nhà thờ Bác Trạch 61 m & Lễ hội Đền Đồng Bằng',
      timing: '20–26/8 Âm lịch',
      shortDesc: 'Kiệt tác kiến trúc Gothic hai tháp chuông cao 61 m bên cạnh tín ngưỡng thờ Vua Cha Bát Hải Động Đình.',
      fullStory: 'Cách biển Đồng Châu 14–25 km, Nhà thờ Bác Trạch (Tiền Hải) gây choáng ngợp bởi mái vòm uốn cong, cửa kính màu và hàng trăm phù điêu tinh xảo. Cùng vùng đất hợp nhất này còn có Lễ hội Đền Đồng Bằng (Di sản phi vật thể quốc gia) với nghi lễ hầu bóng hát văn truyền thống.',
      tip: 'Kết hợp sáng săn bình minh chòi canh ngao Đồng Châu, trưa ăn ngao – canh cá Quỳnh Côi, chiều thăm Nhà thờ Bác Trạch.',
      image: 'images/hungyen_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
      credit: 'Ảnh minh họa AI • Tư liệu: Vietnam Airlines',
      spanClass: ''
    },
    {
      id: 'bento-doc-cuoc',
      category: 'le-hoi',
      categoryLabel: 'Lễ hội Di sản',
      province: 'Thanh Hóa',
      title: 'Lễ hội Bánh chưng – Bánh giầy Đền Độc Cước & Chợ Vồ',
      timing: '12/5 Âm lịch',
      shortDesc: 'Tưởng nhớ thần Độc Cước trên núi Trường Lệ cùng phiên Chợ Vồ họp ngay trên bãi cát Sầm Sơn lúc bình minh.',
      fullStory: 'Đền Độc Cước xây dựng từ thế kỷ XIII–XIV trên hòn Cổ Giải, thờ vị thần tự xẻ đôi thân mình: một nửa đánh giặc biển khơi, một nửa bảo vệ xóm làng. Ngày 12/5 ÂL hằng năm diễn ra lễ rước kiệu và cuộc thi gói bánh chưng, giã bánh giầy tưng bừng giữa các tổ dân phố, nối tiếp mạch sống làng chài Vinh Sơn và Chợ Vồ.',
      tip: 'Ghé Chợ Vồ lúc 5h30–6h30 sáng để mua mực, ghẹ tươi rói vừa kéo lưới ngay trên cát.',
      image: 'images/thanhhoa_xua.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=80',
      credit: 'Ảnh minh họa AI • Tư liệu: Báo Thanh Hóa (2026)',
      spanClass: ''
    },
    {
      id: 'bento-am-thuc-qn-hp',
      category: 'am-thuc',
      categoryLabel: 'Ẩm thực Đặc sản',
      province: 'Quảng Ninh • Hải Phòng',
      title: 'Chả mực giã tay, Sá sùng & Bánh đa cua đất Cảng',
      timing: '40k – 300k / suất',
      shortDesc: 'Bản giao hưởng vị biển Đông Bắc: chả mực Hạ Long, sá sùng Quan Lạn, nem cua bể vuông và bánh mì cay.',
      fullStory: 'Ẩm thực vịnh Bắc Bộ chinh phục thực khách nhờ nguồn hải sản nước sâu đậm vị: chả mực nang giã tay ăn kèm bánh cuốn nóng, sá sùng khô ninh nước dùng ngọt thanh, tu hài nướng mỡ hành Cát Bà, cùng bộ ba đất Cảng (bánh đa cua đỏ, nem cua bể vuông, bánh mì que chấm chí chương).',
      tip: 'Món đặc sản bình dân chỉ 40.000 – 60.000đ/suất; mua làm quà nên chọn chả mực hút chân không, sá sùng khô hoặc nước mắm Cát Hải.',
      image: 'images/hero_bien_bac.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80',
      credit: 'Ảnh minh họa AI • Ẩm thực Duyên hải Bắc Bộ',
      spanClass: ''
    },
    {
      id: 'bento-am-thuc-nam',
      category: 'am-thuc',
      categoryLabel: 'Ẩm thực Đặc sản',
      province: 'Hưng Yên • Ninh Bình • Thanh Hóa',
      title: 'Nem nắm Giao Thủy, Ngao Đồng Châu & Mực câu đêm Bãi Đông',
      timing: '150k – 350k / bữa',
      shortDesc: 'Từ gỏi cá nhệch cửa sông, nem nắm lá sung, nem chua – chả tôm đến nước mắm truyền thống Ba Làng.',
      fullStory: 'Dải duyên hải đồng bằng và Bắc Trung Bộ mang hương vị mộc mạc đầy lôi cuốn: ngao Đồng Châu hấp sả ngọt lịm, canh cá Quỳnh Côi, nem nắm Giao Thủy trộn thính thơm, cơm cháy dê núi Ninh Bình, gỏi cá nhệch Nga Sơn và trải nghiệm câu mực đêm (~350k) chế biến nóng hổi ngay trên thuyền ở Bãi Đông.',
      tip: 'Quà mang về cực chuẩn: bánh cáy làng Nguyễn, nhãn lồng Hưng Yên, nem chua Thanh Hóa và nước mắm Ba Làng.',
      image: 'images/thanhhoa_nay.jpg',
      fallbackImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
      credit: 'Ảnh minh họa AI • Đặc sản Duyên hải Bắc Bộ',
      spanClass: ''
    }
  ];

  // 7 Tuyến điểm đến cho Smart Budget Calculator 2026
  const CALCULATOR_ROUTES = [
    {
      id: 'ha-long',
      label: 'Quảng Ninh – Hạ Long (Bãi Cháy / Tuần Châu)',
      transportBase: 600000,
      stayPerNight: { 'tiet-kiem': 350000, 'trung-binh': 850000, 'cao-cap': 2600000 },
      foodPerDay: { 'tiet-kiem': 320000, 'trung-binh': 550000, 'cao-cap': 1100000 },
      defaultAddons: ['ha-long-bay']
    },
    {
      id: 'co-to-quan-lan',
      label: 'Quảng Ninh – Đảo Cô Tô / Quan Lạn',
      transportBase: 550000,
      stayPerNight: { 'tiet-kiem': 400000, 'trung-binh': 850000, 'cao-cap': 2200000 },
      foodPerDay: { 'tiet-kiem': 320000, 'trung-binh': 520000, 'cao-cap': 950000 },
      defaultAddons: ['tau-coto']
    },
    {
      id: 'cat-ba',
      label: 'TP. Hải Phòng – Đảo Cát Bà & Vịnh Lan Hạ',
      transportBase: 450000,
      stayPerNight: { 'tiet-kiem': 400000, 'trung-binh': 900000, 'cao-cap': 2400000 },
      foodPerDay: { 'tiet-kiem': 320000, 'trung-binh': 540000, 'cao-cap': 1000000 },
      defaultAddons: ['cap-treo-cat-ba']
    },
    {
      id: 'do-son',
      label: 'TP. Hải Phòng – Bán đảo Đồ Sơn',
      transportBase: 320000,
      stayPerNight: { 'tiet-kiem': 280000, 'trung-binh': 650000, 'cao-cap': 1800000 },
      foodPerDay: { 'tiet-kiem': 260000, 'trung-binh': 450000, 'cao-cap': 850000 },
      defaultAddons: []
    },
    {
      id: 'hung-yen-ninh-binh',
      label: 'Hưng Yên (Đồng Châu, Cồn Đen) / Ninh Bình (Quất Lâm, Thịnh Long)',
      transportBase: 300000,
      stayPerNight: { 'tiet-kiem': 250000, 'trung-binh': 500000, 'cao-cap': 1100000 },
      foodPerDay: { 'tiet-kiem': 250000, 'trung-binh': 400000, 'cao-cap': 700000 },
      defaultAddons: ['con-den']
    },
    {
      id: 'sam-son',
      label: 'Thanh Hóa – Biển Sầm Sơn',
      transportBase: 360000,
      stayPerNight: { 'tiet-kiem': 320000, 'trung-binh': 750000, 'cao-cap': 2200000 },
      foodPerDay: { 'tiet-kiem': 280000, 'trung-binh': 480000, 'cao-cap': 950000 },
      defaultAddons: ['sunworld-samson']
    },
    {
      id: 'hai-hoa-bai-dong',
      label: 'Thanh Hóa – Hải Hòa / Bãi Đông (Nghi Sơn)',
      transportBase: 400000,
      stayPerNight: { 'tiet-kiem': 300000, 'trung-binh': 680000, 'cao-cap': 1700000 },
      foodPerDay: { 'tiet-kiem': 260000, 'trung-binh': 450000, 'cao-cap': 850000 },
      defaultAddons: ['ve-bai-dong']
    }
  ];

  // Đúng 8 tùy chọn cộng thêm theo bảng giá 2025–2026
  const CALCULATOR_ADDONS = [
    { id: 'cap-treo-cat-ba', label: 'Vé cáp treo Cát Bà (70.000đ/lượt • khứ hồi 140k)', pricePerPerson: 140000, group: 'transport' },
    { id: 'tau-coto', label: 'Tàu cao tốc Ao Tiên – Cô Tô (350.000đ/lượt • khứ hồi 700k)', pricePerPerson: 700000, group: 'transport' },
    { id: 'tau-quan-lan', label: 'Tàu cao tốc Ao Tiên – Quan Lạn (250.000đ/lượt • khứ hồi 500k)', pricePerPerson: 500000, group: 'transport' },
    { id: 'ha-long-bay', label: 'Vé tham quan Vịnh Hạ Long Tuyến 2 (290.000đ)', pricePerPerson: 290000, group: 'activity' },
    { id: 'sunworld-samson', label: 'Công viên nước Sun World Sầm Sơn (250.000đ)', pricePerPerson: 250000, group: 'activity' },
    { id: 'con-den', label: 'Vé KDL Sinh thái Cồn Đen – Hưng Yên (60.000đ)', pricePerPerson: 60000, group: 'activity' },
    { id: 've-bai-dong', label: 'Vé bãi tắm Bãi Đông – Nghi Sơn (30.000đ)', pricePerPerson: 30000, group: 'activity' },
    { id: 'cau-muc-dem', label: 'Trải nghiệm câu mực đêm Bãi Đông (350.000đ)', pricePerPerson: 350000, group: 'activity' }
  ];

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  /**
   * Bộ xử lý trả lời thông minh chạy 100% client-side dựa trên SONG_BAC_DATA
   * (Đảm bảo ổn định tuyệt đối khi thuyết trình trực tiếp).
   */
  function generateBotReply(query) {
    const q = normalizeText(query);

    if (q.includes('cat ba') || (q.includes('3 trieu') && q.includes('2n1d'))) {
      return (
        'Gợi ý lịch trình 2N1Đ Cát Bà dưới 3 triệu/người (~2,4 – 2,8 triệu):\n' +
        '• Di chuyển: Combo xe bus Hà Nội + Cáp treo Cát Hải – Phù Long (70k/lượt, trọn gói ~320–350k/chiều).\n' +
        '• Ngày 1: Tắm bãi Cát Cò 1–2–3, đi bộ đường gỗ ven núi, thăm Pháo đài Thần Công ngắm hoàng hôn, tối ăn tu hài nướng & cá song.\n' +
        '• Ngày 2: Tour Vịnh Lan Hạ nửa ngày/trong ngày (~500–800k gồm chèo kayak), thăm làng chài cổ Cái Bèo, mua nước mắm Cát Hải về làm quà.'
      );
    }

    if (q.includes('quan lan') || q.includes('le hoi')) {
      return (
        'Lễ hội Đình Quan Lạn (Đặc khu Vân Đồn, Quảng Ninh) diễn ra từ ngày 10/6 đến 20/6 Âm lịch hằng năm (Di sản văn hóa phi vật thể quốc gia 2019):\n' +
        '• 10/6 ÂL: Lễ Khóa Làng (người dân tụ họp chuẩn bị hội).\n' +
        '• 16/6 ÂL: Lễ Nghinh Thần rước bài vị danh tướng Trần Khánh Dư.\n' +
        '• 18/6 ÂL (15h00 – Chính hội): Giao quân giữa phe Đông Nam Văn và Đoài Bắc Võ, đua thuyền rồng trọng tải 5–6 tấn trên sóng biển.\n' +
        '• 19/6 ÂL: Lễ Xe Giá Hoàn Cung.'
      );
    }

    if (q.includes('dong chau') || q.includes('bai dong') || q.includes('chup anh')) {
      return (
        'Cả Đồng Châu và Bãi Đông đều cực kỳ ăn ảnh nhưng mang 2 phong cách khác biệt:\n' +
        '• Đồng Châu (Hưng Yên mới): Hợp săn ảnh bình minh nghệ thuật kiểu "biển vô cực" với hàng trăm chòi gỗ canh ngao phản chiếu trên mặt nước phẳng như gương. Chi phí 2N1Đ rất mềm (~1,0 – 1,5tr/người).\n' +
        '• Bãi Đông (Nghi Sơn, Thanh Hóa): Hợp ảnh xanh trong – trẻ trung với cung đường rừng thông lá kim, bãi đá ong hoang sơ, cây cô đơn và Hải đăng Biển Sơn (vé 30k + hải đăng 10k). Lưu ý cẩn thận khu vực ghềnh đá khi tắm nhé!'
      );
    }

    if (q.includes('quang ninh') || q.includes('lam qua') || q.includes('dac san')) {
      return (
        'Top đặc sản Quảng Ninh nhất định nên mua làm quà:\n' +
        '1. Chả mực giã tay Hạ Long (mực nang tươi giã tay, đóng gói hút chân không).\n' +
        '2. Sá sùng khô Quan Lạn – Minh Châu (nướng chấm tương ớt hoặc ninh nước phở siêu ngọt).\n' +
        '3. Bánh gật gù Tiên Yên, ruốc tôm bề bề và các loại mực khô Cô Tô.\n' +
        '👉 Khi ăn tại chỗ đừng bỏ qua bún bề bề, con ngán nướng mỡ hành, cù kỳ và sữa chua trân châu Hạ Long!'
      );
    }

    if (q.includes('ninh binh') || q.includes('hai ly') || q.includes('nha tho do') || q.includes('thinh long') || q.includes('quat lam')) {
      return (
        'Biển Ninh Bình mới (hợp nhất Nam Định + Ninh Bình + Hà Nam) cách Hà Nội ~2,5 giờ (xe 100–200k/lượt):\n' +
        '• Nhà thờ đổ Hải Lý (1797, dài 47 m, tháp chuông 27 m): Check-in bình minh cùng cánh đồng muối cách ~1 km.\n' +
        '• Thịnh Long (3 bãi tắm, sóng nhẹ, cứu hộ 24/7) & Quất Lâm (KDL Giao Ninh gần VQG Xuân Thủy).\n' +
        '• Đặc sản: Nem nắm Giao Thủy, gỏi nhệch Kim Sơn, phở bò Nam Định, cơm cháy thịt dê.'
      );
    }

    if (q.includes('sam son') || q.includes('thanh hoa') || q.includes('doc cuoc') || q.includes('hai hoa')) {
      return (
        'Du lịch biển Thanh Hóa (Sầm Sơn – Hải Hòa – Bãi Đông):\n' +
        '• Sầm Sơn: Cát vàng 6 km, Quảng trường biển >15 ha, Sun World (150–250k), Lễ hội Bánh chưng – Bánh giầy (12/5 ÂL tại Đền Độc Cước) & Chợ Vồ bình minh.\n' +
        '• Hải Hòa: Yên tĩnh với Bãi đá Rồng tuyệt đẹp lúc hoàng hôn.\n' +
        '• Ngân sách 2N1Đ: Hải Hòa/Bãi Đông 1,25–1,66tr | Sầm Sơn 1,5–2,2tr (Tiết kiệm).'
      );
    }

    if (q.includes('do son') || q.includes('hai phong') || q.includes('choi trau')) {
      return (
        'TP. Hải Phòng (hợp nhất Hải Phòng + Hải Dương) nổi bật với Đồ Sơn & Cát Bà:\n' +
        '• Đồ Sơn: Dãy núi Rồng 9 ngọn, bãi tắm Đồi Rồng, Lễ hội Chọi trâu (9/8 ÂL), Đền Bà Đế, Bến K15. Ngân sách 2N1Đ tiết kiệm chỉ 900k – 1,5tr/người.\n' +
        '• Đặc sản đất Cảng: Bánh đa cua, nem cua bể vuông, bánh mì cay, nộm sứa đỏ, nước mắm Cát Hải.'
      );
    }

    return (
      'Chào bạn! Mình là Trợ lý Văn Hóa Biển Bắc AI của Sóng Bắc 🌊.\n' +
      'Bạn có thể hỏi mình về 5 vùng biển sau sáp nhập (Quảng Ninh, TP. Hải Phòng, Hưng Yên, Ninh Bình, Thanh Hóa), lịch lễ hội di sản, đặc sản làm quà, hoặc bấm vào mục "Dự Toán Chi Phí 2026" để tự tính ngân sách cho nhóm 1–20 người nhé!'
    );
  }

  // 5 Màu nền Studio đồng bộ tông xanh biển (theo 1.docx & video tham chiếu)
  const STUDIO_COLORS = [
    { id: 'azure', label: 'Xanh trời biển', hex: '#0284C7', accent: '#E0F2FE' },
    { id: 'navy', label: 'Xanh đại dương', hex: '#0B3C5D', accent: '#BAE6FD' },
    { id: 'teal', label: 'Ngọc vịnh Hạ Long', hex: '#0E7490', accent: '#CFFAFE' },
    { id: 'amber', label: 'Cánh buồm Hạ Long', hex: '#B45309', accent: '#FEF3C7' },
    { id: 'crimson', label: 'Đỏ lễ hội', hex: '#B91C1C', accent: '#FEE2E2' }
  ];

  // 12 Thẻ ảnh cho Vòng xoay 3D & Lưới chéo Isometric (cảnh 00:02–00:06)
  const RING_GALLERY = [
    { title: 'Vịnh Hạ Long • 2.000 đảo', region: 'Quảng Ninh', tag: 'Di sản TG', image: 'images/hero_bien_bac.jpg' },
    { title: 'Trà Cổ 17 km & Mũi Sa Vĩ', region: 'Quảng Ninh', tag: 'Cực Đông Bắc', image: 'images/quangninh_nay.jpg' },
    { title: 'Hạ Long – Bãi Cháy 1991', region: 'Quảng Ninh', tag: 'Tư liệu xưa', image: 'images/quangninh_xua.jpg' },
    { title: 'Cáp treo Cát Bà 3.955 m', region: 'TP. Hải Phòng', tag: 'Vịnh Lan Hạ', image: 'images/haiphong_nay.jpg' },
    { title: 'Đồ Sơn thời Pháp thuộc', region: 'TP. Hải Phòng', tag: '100 năm xưa', image: 'images/haiphong_xua.jpg' },
    { title: 'Chòi canh ngao Đồng Châu', region: 'Hưng Yên', tag: 'Biển vô cực', image: 'images/hungyen_nay.jpg' },
    { title: 'Cồn Vành & Cầu tre Cồn Đen', region: 'Hưng Yên', tag: 'Sinh quyển', image: 'images/hungyen_xua.jpg' },
    { title: 'Nhà thờ đổ Hải Lý 1797', region: 'Ninh Bình', tag: 'Trạm gác TG', image: 'images/ninhbinh_nay.jpg' },
    { title: 'Cánh đồng muối & Thịnh Long', region: 'Ninh Bình', tag: 'Duyên hải', image: 'images/ninhbinh_xua.jpg' },
    { title: 'Quảng trường Sầm Sơn 15 ha', region: 'Thanh Hóa', tag: 'Xứ Thanh', image: 'images/thanhhoa_nay.jpg' },
    { title: 'Mũi Gầm Sầm Sơn 1906', region: 'Thanh Hóa', tag: 'Tư liệu xưa', image: 'images/thanhhoa_xua.jpg' },
    { title: 'Bãi Đông & Đảo Hòn Mê', region: 'Thanh Hóa', tag: 'Nghi Sơn', image: 'images/quangninh_nay.jpg' }
  ];

  // 3 Cột Chi phí Kiến trúc (theo cảnh 00:39–00:40 trong video)
  const PRICING_COLUMNS = [
    {
      id: 'tiet-kiem',
      eyebrow: 'Tiết kiệm',
      title: 'Khám phá gần & Sinh thái',
      price: '900k – 1,66tr',
      sub: 'Chuyến đi 2N1Đ / người (Đồ Sơn, Đồng Châu, Thịnh Long, Hải Hòa)',
      points: [
        'Xe khách / Limousine HN: 100k – 250k/lượt',
        'Nhà nghỉ / KS 2 sao đất liền 300k – 500k/đêm',
        'Món đặc sản 40–60k; hải sản bình dân 150–300k',
        'Vé Cồn Đen 60k; vé bãi tắm Bãi Đông 30k'
      ],
      cta: 'Dự toán mức Tiết kiệm →',
      darkBtn: false
    },
    {
      id: 'trung-binh',
      eyebrow: 'Trung bình',
      title: 'Biển đảo & Đô thị hiện đại',
      price: '2,0tr – 4,5tr',
      sub: 'Chuyến đi 2N1Đ / người (Sầm Sơn, Cát Bà, Cô Tô, Quan Lạn, Hạ Long)',
      points: [
        'Tàu cao tốc Ao Tiên→Cô Tô 350k; Cáp treo Cát Bà 70k',
        'Vé Vịnh Hạ Long Tuyến 2: 290k; Tour Lan Hạ 500k–1,2tr',
        'Khách sạn 3 sao / Homestay đảo 500k – 1,2tr/đêm',
        'Sun World Sầm Sơn 150–250k; Đồi Rồng 200–400k'
      ],
      cta: 'Dự toán mức Trung bình →',
      darkBtn: false
    },
    {
      id: 'cao-cap',
      eyebrow: 'Cao cấp',
      title: 'Resort 4–5 sao & Du thuyền',
      price: '3,5tr – 7,0tr+',
      sub: 'Nghỉ dưỡng trọn gói (FLC, Đồi Rồng, Vạn Chài, Du thuyền 5–6 sao)',
      points: [
        'Resort ven biển 1,5–4tr+/đêm; Resort đảo 1,8–5tr+/đêm',
        'Limousine VIP đưa đón & Combo nhiều khu Sun World',
        'Nhà hàng hải sản tươi sống / BBQ bãi biển 350–600k+',
        'Câu mực đêm Bãi Đông ~350k; tàu ra đảo Hòn Mê 300k'
      ],
      cta: 'Bắt đầu dự toán ngay →',
      darkBtn: true
    }
  ];

  return {
    PROVINCES,
    BEFORE_AFTER_STORIES,
    CULTURE_BENTO_ITEMS,
    CALCULATOR_ROUTES,
    CALCULATOR_ADDONS,
    STUDIO_COLORS,
    RING_GALLERY,
    PRICING_COLUMNS,
    generateBotReply
  };
})();
