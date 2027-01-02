/**
 * VĂN HOÁ & DU LỊCH BIỂN VIỆT NAM (BẮC – TRUNG – NAM)
 * Hồ sơ tổng hợp chia 3 Phần lớn: Miền Bắc (15 bãi), Miền Trung (24 bãi / 3 tiểu vùng), Miền Nam (7 bãi)
 * Mỗi bãi biển có đầy đủ: Nét đẹp • Văn hóa truyền thống • Ẩm thực đặc sản • Ký ức Xưa & Nay • Chi phí dịch vụ 2025–2026
 */
window.SONG_BAC_DATA = (function () {
  const REGIONS_3_PARTS = [
    /* =========================================================================
       PHẦN I: BIỂN MIỀN BẮC (5 TỈNH/THÀNH • 15 BÃI BIỂN & CỤM ĐẢO)
       ========================================================================= */
    {
      id: 'mien-bac',
      partLabel: 'PHẦN I • BIỂN MIỀN BẮC',
      title: 'Biển Miền Bắc',
      subtitle: '5 tỉnh/thành theo địa giới mới sau sáp nhập • 15 bãi biển & cụm đảo',
      intro:
        'Hành trình từ địa đầu Đông Bắc Trà Cổ – Vịnh Hạ Long, qua quần đảo Cát Bà – Đồ Sơn, vùng bãi bồi cửa sông Đồng Châu – Cồn Vành – Cồn Đen, chứng tích biển xâm thực Hải Thịnh – Thịnh Long đến cụm biển quen thuộc Sầm Sơn – Hải Hòa – Bãi Đông.',
      heroImage: 'images/hero_halong_cover.jpg',
      accent: '#0284C7',
      groups: [
        {
          id: 'bac-quang-ninh',
          title: '1. Quảng Ninh (giữ nguyên)',
          badge: '4 cụm biển đảo • Cực Đông Bắc',
          summary: 'Thủ phủ di sản biển đảo miền Bắc với hơn 2.000 hòn đảo đá vôi, mũi Sa Vĩ địa đầu Tổ quốc và hệ thống đảo sinh thái nước trong.',
          beaches: [
            {
              id: 'tra-co',
              name: 'Trà Cổ (Móng Cái)',
              province: 'Quảng Ninh',
              shortTag: 'Bãi cát dài 17 km, phẳng mịn',
              image: 'images/quangninh_nay.jpg',
              beauty:
                'Bãi cát trắng mịn uốn cong dài hơn 17 km từ Mũi Gót đến Mũi Ngọc, phẳng và nông, chạy dọc rặng phi lao xanh ngát bên Mũi Sa Vĩ – nơi đặt nét bút đầu tiên vẽ nên hình chữ S Việt Nam.',
              culture:
                'Lễ hội Đình Trà Cổ (30/5–6/6 ÂL – Di sản văn hóa phi vật thể quốc gia) với tục thi "Ông Voi" và câu truyền khẩu "Người Trà Cổ, tổ Đồ Sơn"; Nhà thờ Trà Cổ cổ kính hơn 100 năm tuổi.',
              cuisine:
                'Cù kỳ hấp bia/bún cù kỳ, sam biển 7 món, sá sùng khô rang giòn, ghẹ xanh Trà Cổ, vịt quay Bắc Kinh giao thoa vùng biên.',
              historyCompare: {
                oldEra: 'Thập niên 1980–1990',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/quangninh_nay.jpg',
                oldNote: 'Bãi cát hoang sơ ven biên giới với rặng phi lao chắn gió, làng chài mộc mạc và thuyền gỗ đánh cá gần bờ.',
                newNote: 'Cao tốc Vân Đồn – Móng Cái kết nối thông suốt, Cụm thông tin cổ động biên giới Sa Vĩ và khu du lịch sinh thái khang trang.'
              },
              budgetRange: '1.800.000 – 3.000.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Di chuyển cao tốc Hà Nội – Móng Cái: 250.000 – 350.000đ/lượt (~3,5–4 giờ)',
                'Lưu trú nhà nghỉ/khách sạn Trà Cổ – Móng Cái: 350.000 – 900.000đ/đêm',
                'Hải sản tươi sống tại bãi (cù kỳ, ghẹ, sam): 200.000 – 350.000đ/người/bữa',
                'Tắm nước ngọt & ghế dù ven biển: 20.000 – 50.000đ/lượt; tham quan Mũi Sa Vĩ: miễn phí'
              ]
            },
            {
              id: 'bai-chay-tuan-chau',
              name: 'Bãi Cháy / Tuần Châu (Hạ Long)',
              province: 'Quảng Ninh',
              shortTag: 'Bãi tắm du lịch trung tâm, nhiều dịch vụ',
              image: 'images/hero_halong_cover.jpg',
              beauty:
                'Bãi tắm nhân tạo rộng lớn dài hơn 1.000 m với cát trắng mịn hướng thẳng ra Vịnh Hạ Long kỳ vĩ; đảo Tuần Châu sở hữu cảng du thuyền quốc tế và bãi tắm thoai thoải sạch đẹp.',
              culture:
                'Di sản Thiên nhiên Thế giới UNESCO Vịnh Hạ Long, Carnaval Hạ Long rực rỡ mỗi dịp 30/4–1/5, Bảo tàng Quảng Ninh kiến trúc gương đen và làng chài Cửa Vạn.',
              cuisine:
                'Chả mực giã tay Hạ Long ăn cùng bánh cuốn nóng, bún bề bề, con ngán nướng/rượu ngán, sữa chua trân châu Hạ Long.',
              historyCompare: {
                oldEra: '1991 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/hero_halong_cover.jpg',
                oldNote: 'Bến phà Hòn Gai – Bãi Cháy tấp nập, nhà thấp tầng men triền đồi và thuyền buồm gỗ nâu xuôi ngược vịnh.',
                newNote: 'Cầu Bãi Cháy dây văng, Cảng tàu khách quốc tế, Sun World Ha Long, cáp treo Nữ Hoàng và đội du thuyền 5 sao.'
              },
              budgetRange: '1.900.000 – 5.900.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe limousine Hà Nội – Hạ Long: 220.000 – 280.000đ/lượt (2,5 giờ)',
                'Vé tham quan Vịnh Hạ Long Tuyến 2 (Sửng Sốt – Ti Tốp): 290.000đ + tàu ghép 150.000 – 250.000đ',
                'Vé Sun World Ha Long / Cáp treo Nữ Hoàng: 250.000 – 360.000đ/lượt',
                'Lưu trú khách sạn 3–4★ Bãi Cháy: 600.000 – 1.800.000đ/đêm; du thuyền ngủ đêm: 2.800.000 – 6.000.000đ/người'
              ]
            },
            {
              id: 'quan-lan-minh-chau',
              name: 'Quan Lạn, Minh Châu, Ngọc Vừng (đặc khu Vân Đồn)',
              province: 'Quảng Ninh',
              shortTag: 'Nước trong, thiên nhiên còn thoáng',
              image: 'images/quangninh_nay.jpg',
              beauty:
                'Cụm đảo cát trắng "kêu dưới chân" nổi tiếng tại Bãi Minh Châu, Bãi Sơn Hào, Bãi Robinson và đảo Ngọc Vừng yên bình; nước biển xanh ngọc bích, không gian rộng thoáng ít xô bồ.',
              culture:
                'Thương cảng cổ Vân Đồn (thành lập năm 1149 thời Lý), Đình Quan Lạn 200 năm tuổi và Lễ hội Đình Quan Lạn (10–20/6 ÂL) tưởng nhớ chiến công Trần Khánh Dư với đua thuyền chèo truyền thống.',
              cuisine:
                'Sá sùng Quan Lạn (tươi xào su hào hoặc khô nướng), cù kỳ, cầu gai nướng mỡ hành, mực ống tươi câu đêm.',
              historyCompare: {
                oldEra: '1990s vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/quangninh_nay.jpg',
                oldNote: 'Tàu gỗ chạy mất 2–3 giờ từ cảng Cái Rồng, đường đảo cát trắng đi xe tuk-tuk mộc mạc.',
                newNote: 'Cảng quốc tế Ao Tiên hiện đại, tàu cao tốc chỉ 45 phút, xe điện du lịch và resort sinh thái ven rừng trâm.'
              },
              budgetRange: '2.000.000 – 3.800.000 VNĐ / người (2N1Đ–3N2Đ)',
              serviceCosts: [
                'Tàu cao tốc Ao Tiên – Quan Lạn / Minh Châu: 200.000 – 250.000đ/lượt',
                'Thuê xe điện trọn gói trên đảo: 400.000 – 700.000đ/chuyến; thuê xe máy: 150.000 – 200.000đ/ngày',
                'Homestay/Khách sạn gần bãi Minh Châu: 500.000 – 1.200.000đ/đêm (resort 1,8–3,5tr)',
                'Bữa ăn hải sản đặc sản đảo: 180.000 – 350.000đ/người'
              ]
            },
            {
              id: 'co-to',
              name: 'Cô Tô (đặc khu Cô Tô)',
              province: 'Quảng Ninh',
              shortTag: 'Cụm bãi tắm đảo hoang sơ tuyệt đẹp',
              image: 'images/quangninh_nay.jpg',
              beauty:
                'Sở hữu bãi Hồng Vàn êm ả, bãi Vàn Chảy sóng lớn đón hoàng hôn, bãi đá trầm tích Cầu Mỵ triệu năm, rừng chõi nguyên sinh và đảo Cô Tô Con nước trong nhìn thấu đáy.',
              culture:
                'Khu di tích Chủ tịch Hồ Chí Minh trên đảo Cô Tô (tượng đài duy nhất được Bác đồng ý dựng khi còn sống năm 1968), Hải đăng Cô Tô xây dựng từ cuối thế kỷ XIX.',
              cuisine:
                'Mực một nắng Cô Tô, cầu gai (nhum biển) nướng trứng, ốc móng tay xào bơ tỏi, bề bề rang muối, hải sâm.',
              historyCompare: {
                oldEra: '1994 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/quangninh_nay.jpg',
                oldNote: 'Huyện đảo thành lập năm 1994 trong cảnh thiếu điện, thắp đèn dầu, nhà dân đơn sơ bên đường cát.',
                newNote: 'Có điện lưới quốc gia (2013), cảng Ao Tiên – tàu cao tốc 60–90 phút và điểm đến sinh thái "không rác thải nhựa".'
              },
              budgetRange: '2.200.000 – 4.200.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Tàu cao tốc Ao Tiên – Cô Tô: 300.000 – 350.000đ/lượt (phí cảng 40.000đ)',
                'Tàu đò sang đảo Cô Tô Con: 700.000 – 900.000đ/chuyến (chia đoàn 10–12 người)',
                'Thuê xe máy khám phá đảo: 150.000 – 200.000đ/ngày; khách sạn/homestay: 500.000 – 1.400.000đ/đêm',
                'Tiệc BBQ hải sản bãi biển: 350.000 – 500.000đ/người'
              ]
            }
          ]
        },
        {
          id: 'bac-hai-phong',
          title: '2. TP. Hải Phòng (hợp nhất Hải Phòng + Hải Dương)',
          badge: '2 cụm lớn • Di sản đảo & bán đảo',
          summary: 'Trung tâm kinh tế biển lớn nhất miền Bắc kết hợp bản sắc đất Cảng và chiều sâu di sản văn hóa vùng hợp nhất.',
          beaches: [
            {
              id: 'do-son',
              name: 'Đồ Sơn',
              province: 'TP. Hải Phòng',
              shortTag: 'Gần Hà Nội, dễ đi trong ngày hoặc cuối tuần',
              image: 'images/haiphong_nay.jpg',
              beauty:
                'Bán đảo vươn ra biển tựa hình rồng 9 ngọn với các bãi tắm Khu 1, Khu 2, Khu 3, bãi tắm nhân tạo nước trong xanh tại Khu du lịch quốc tế Đồi Rồng và đảo Hòn Dấu có rừng nguyên sinh.',
              culture:
                'Lễ hội Chọi trâu Đồ Sơn (9/8 ÂL – Di sản phi vật thể quốc gia), Bến tàu không số K15 (điểm khởi đầu đường Hồ Chí Minh trên biển), Đền Bà Đế, Dinh Bảo Đại và Hải đăng Hòn Dấu.',
              cuisine:
                'Bánh đa cua Hải Phòng, nem cua bể vuông, nộm sứa đỏ chấm bỗng rượu, bề bề rang me, bánh mì que cay.',
              historyCompare: {
                oldEra: 'Hơn 100 năm trước vs 2026',
                oldImage: 'images/haiphong_xua.jpg',
                newImage: 'images/haiphong_nay.jpg',
                oldNote: 'Khu nghỉ mát thời Pháp với biệt thự cổ trên đồi thông, xóm chài Bến Thốc và thuyền nan mộc mạc.',
                newNote: 'Cao tốc Hà Nội – Hải Phòng chỉ 1,5 giờ, tổ hợp Đồi Rồng Dragon Ocean, công viên nước Thủy Tinh và sân golf trên biển.'
              },
              budgetRange: '900.000 – 2.400.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe khách/Limousine Hà Nội – Hải Phòng: 120.000 – 250.000đ/lượt',
                'Vé bãi tắm Đồi Rồng / Công viên nước: 150.000 – 350.000đ/người; tàu ra Hòn Dấu: 100.000 – 150.000đ khứ hồi',
                'Khách sạn Đồ Sơn: 400.000 – 1.200.000đ/đêm (resort 5★ từ 2,2tr/đêm)',
                'Hải sản chợ Bến Nghiêng / nhà hàng: 180.000 – 350.000đ/người'
              ]
            },
            {
              id: 'cat-ba',
              name: 'Cát Bà (Cát Cò 1, 2, 3...)',
              province: 'TP. Hải Phòng',
              shortTag: 'Cụm bãi tắm quen thuộc trên đảo ngọc',
              image: 'images/haiphong_nay.jpg',
              beauty:
                'Chuỗi bãi tắm Cát Cò 1, 2, 3 nối nhau bằng cầu gỗ men vách đá vôi hướng ra Vịnh Lan Hạ đẹp top đầu thế giới, kết hợp Vườn quốc gia Cát Bà – Khu dự trữ sinh quyển UNESCO.',
              culture:
                'Di chỉ khảo cổ Văn hóa Cái Bèo (niên đại 6.000–7.000 năm – làng chài cổ nhất Việt Nam), Lễ hội Làng Cá Cát Bà (31/3–1/4), Hang Quân Y lịch sử.',
              cuisine:
                'Tu hài nướng mỡ hành, cá song (cá mú) hấp xì dầu, sam biển, rắn biển, nước mắm Cát Hải truyền thống.',
              historyCompare: {
                oldEra: 'Thập niên 1990 vs 2026',
                oldImage: 'images/haiphong_xua.jpg',
                newImage: 'images/haiphong_nay.jpg',
                oldNote: 'Cầu cảng nhỏ, phà gỗ chậm qua Lạch Huyện và làng chài nhà bè đơn sơ quanh vịnh Cái Bèo.',
                newNote: 'Tuyến cáp treo Cát Hải – Phù Long vượt biển kỷ lục thế giới, bến phà Đồng Bài mới và loạt khách sạn 5★ hướng vịnh.'
              },
              budgetRange: '2.200.000 – 4.500.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Vé cáp treo Cát Bà (Sun World): 70.000đ/lượt (140.000đ khứ hồi) hoặc tàu cao tốc Bến Bính 200.000 – 250.000đ',
                'Tour thuyền tham quan Vịnh Lan Hạ + chèo kayak (1 ngày): 450.000 – 650.000đ/người',
                'Vé Vườn quốc gia Cát Bà / Pháo đài Thần Công: 80.000 – 120.000đ/người',
                'Khách sạn trung tâm Cát Bà: 550.000 – 1.500.000đ/đêm (resort biển 2,5–4,5tr/đêm)'
              ]
            }
          ]
        },
        {
          id: 'bac-hung-yen',
          title: '3. Hưng Yên (hợp nhất Thái Bình + Hưng Yên)',
          badge: '3 bãi sinh thái • Bãi bồi cửa sông',
          summary: 'Vùng biển bãi ngang – cửa sông giàu phù sa châu thổ sông Hồng, nổi tiếng săn bình minh "biển vô cực" và rừng ngập mặn.',
          beaches: [
            {
              id: 'dong-chau',
              name: 'Đồng Châu',
              province: 'Hưng Yên',
              shortTag: 'Bãi bồi ven biển, hợp ngắm bình minh & ăn hải sản',
              image: 'images/hungyen_nay.jpg',
              beauty:
                'Dài 5 km với hàng trăm chòi canh ngao mọc giữa bãi bồi khi thủy triều rút, tạo khung cảnh soi gương mặt trời mọc đẹp huyền ảo (liền kề "biển vô cực" Quang Lang).',
              culture:
                'Văn hóa nuôi ngao bãi bồi truyền thống, Lễ hội Đền Đồng Bằng (20–26/8 ÂL thờ Vua Cha Bát Hải Động Đình), Nhà thờ Bác Trạch kiến trúc Gothic tháp chuông 61 m, nghệ thuật Hát Chèo & múa rối nước.',
              cuisine:
                'Ngao Đồng Châu hấp sả/nướng mỡ hành, nộm sứa muối, gỏi cá nhệch Diêm Điền, canh cá Quỳnh Côi, bánh cáy, nhãn lồng Hưng Yên.',
              historyCompare: {
                oldEra: 'Thập niên 1980 vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/hungyen_nay.jpg',
                oldNote: 'Bãi triều mộc mạc chỉ có ngư dân cào ngao sáng sớm và nhà tre lá đơn sơ chắn gió biển.',
                newNote: 'Điểm săn bình minh nổi tiếng toàn quốc, hệ thống kè biển, cầu nối ra Cồn Thủ – Cồn Vành và dãy quán hải sản sạch đẹp.'
              },
              budgetRange: '1.000.000 – 1.800.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe khách từ Hà Nội: 100.000 – 150.000đ/lượt (~2,5 giờ)',
                'Lưu trú nhà nghỉ/khách sạn Tiền Hải – Đồng Châu: 300.000 – 650.000đ/đêm',
                'Bữa hải sản (ngao, bề bề, nộm sứa, cá khoai): 150.000 – 250.000đ/người',
                'Thuê ủng đi bãi bồi săn bình minh: 20.000 – 30.000đ/đôi; gửi xe 10.000đ'
              ]
            },
            {
              id: 'con-vanh',
              name: 'Cồn Vành',
              province: 'Hưng Yên',
              shortTag: 'Bãi hoang sơ vùng cửa sông/rừng ngập mặn',
              image: 'images/hungyen_nay.jpg',
              beauty:
                'Nằm trong Khu dự trữ sinh quyển châu thổ sông Hồng với bãi cát rộng 6 km, thủy triều lên xuống rõ rệt, rừng sú vẹt bạt ngàn và ngọn hải đăng Ba Lạt hướng ra cửa sông Hồng.',
              culture:
                'Đời sống sinh thái cửa sông Ba Lạt, làng nghề đan lát – đánh bắt thủy sản ven rừng ngập mặn và tín ngưỡng thờ Mẫu miền duyên hải.',
              cuisine:
                'Ngao Cồn Vành to ngọt thịt, cua biển hấp, cá vược nướng, sam biển, tôm sú tự nhiên đầm nước lợ.',
              historyCompare: {
                oldEra: 'Trước 2005 vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/hungyen_nay.jpg',
                oldNote: 'Cồn cát hoang vu tách biệt bởi lạch nước, phải đi đò máy qua cửa sông để tiếp cận.',
                newNote: 'Đường giao thông chạy thẳng ra bãi tắm Cồn Vành, khu du lịch sinh thái ven rừng ngập mặn đón khách cuối tuần.'
              },
              budgetRange: '900.000 – 1.600.000 VNĐ / người (1–2 ngày)',
              serviceCosts: [
                'Vé vào khu sinh thái Cồn Vành: 20.000 – 30.000đ/người',
                'Thuê chòi nghỉ/ghế võng ven biển: 50.000 – 150.000đ/chòi',
                'Hải sản ăn tại lán ven biển: 150.000 – 280.000đ/người',
                'Nhà nghỉ bình dân gần bãi hoặc thị trấn Tiền Hải: 300.000 – 550.000đ/đêm'
              ]
            },
            {
              id: 'con-den',
              name: 'Cồn Đen',
              province: 'Hưng Yên',
              shortTag: 'Khu sinh thái ven biển, không gian rộng mở',
              image: 'images/hungyen_nay.jpg',
              beauty:
                'Cồn cát sinh thái nguyên sơ nổi tiếng với cây cầu tre dài xuyên rừng ngập mặn sú vẹt, rặng phi lao xanh mát và bãi cát bằng phẳng cực kỳ yên bình.',
              culture:
                'Không gian giáo dục sinh thái rừng ngập mặn, trải nghiệm bắt còng, câu cá đầm lầy và giao lưu văn hóa vùng biển Thái Thụy xưa.',
              cuisine:
                'Nộm sứa Thái Thụy giòn mát, cá khoai nấu ngót, ngao hấp, mực trứng hấp lá ổi, gỏi nhệch.',
              historyCompare: {
                oldEra: 'Trước 2010 vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/hungyen_nay.jpg',
                oldNote: 'Cồn cát tự nhiên nằm cách đất liền 3 km, còn hoàn toàn nguyên sơ chưa có cầu kết nối.',
                newNote: 'Có cầu vượt biển nối thẳng vào Khu du lịch sinh thái Cồn Đen với bungalow gỗ, cầu tre check-in và bãi cắm trại.'
              },
              budgetRange: '1.000.000 – 1.900.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Vé vào cổng KDL sinh thái Cồn Đen (gồm xe điện/tham quan cầu tre): 60.000đ/người',
                'Bungalow/Khách sạn trong khu sinh thái: 550.000 – 1.100.000đ/đêm',
                'Ăn hải sản tại nhà hàng sinh thái: 180.000 – 300.000đ/người',
                'Dịch vụ chèo thuyền, câu cá, cắm trại: 100.000 – 250.000đ/nhóm'
              ]
            }
          ]
        },
        {
          id: 'bac-ninh-binh',
          title: '4. Ninh Bình (hợp nhất Nam Định + Ninh Bình + Hà Nam)',
          badge: '3 bãi biển • Xứ đạo & nghề muối cổ',
          summary: 'Cửa biển mới của Ninh Bình kết nối di sản Tràng An – Đền Trần với không gian xứ đạo ven biển, cánh đồng muối và chợ cá bình minh.',
          beaches: [
            {
              id: 'quat-lam',
              name: 'Quất Lâm',
              province: 'Ninh Bình',
              shortTag: 'Bãi biển cũ Nam Định nay thuộc địa giới Ninh Bình',
              image: 'images/ninhbinh_nay.jpg',
              beauty:
                'Bãi biển phẳng rộng liền kề Vườn quốc gia Xuân Thủy (khu Ramsar đầu tiên Đông Nam Á), cát sẫm màu giàu phù sa, lộng gió và nhộn nhịp chợ hải sản sáng sớm.',
              culture:
                'Làng nghề làm nước mắm Sa Châu – Giao Hải, hệ thống nhà thờ công giáo cổ kính ven biển, kết nối hành trình tâm linh Đền Trần – Phủ Dầy – Tràng An.',
              cuisine:
                'Nem nắm Giao Thủy lá sung chấm nước mắm chắt, mực tươi hấp, ghẹ xanh, bề bề, phở bò Nam Định, cơm cháy thịt dê.',
              historyCompare: {
                oldEra: 'Thập niên 1990 vs 2026',
                oldImage: 'images/ninhbinh_xua.jpg',
                newImage: 'images/ninhbinh_nay.jpg',
                oldNote: 'Cụm ki-ốt cấp 4 tự phát sát mép đê biển và bãi cát hoang sơ đón dân quanh vùng.',
                newNote: 'Quy hoạch lại tuyến kè ven biển sạch đẹp, thông thoáng, định hướng du lịch sinh thái kết hợp VQG Xuân Thủy.'
              },
              budgetRange: '900.000 – 1.600.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe khách Hà Nội – Giao Thủy / Quất Lâm: 100.000 – 140.000đ/lượt',
                'Nhà nghỉ/Khách sạn ven biển: 300.000 – 600.000đ/đêm',
                'Chợ hải sản sáng Quất Lâm (công chế biến 30–50k/kg): ăn no chỉ 150.000 – 250.000đ/người',
                'Thuê thuyền tham quan VQG Xuân Thủy (tùy chọn): 600.000 – 900.000đ/chuyến đoàn'
              ]
            },
            {
              id: 'hai-thinh',
              name: 'Hải Thịnh (gắn với Nhà thờ đổ Hải Lý)',
              province: 'Ninh Bình',
              shortTag: 'Bãi tắm địa phương, dấu ấn biển xâm thực',
              image: 'images/ninhbinh_nay.jpg',
              beauty:
                'Vùng biển mộc mạc lưu giữ chứng tích Nhà thờ đổ Hải Lý đứng sừng sững sát mép sóng cùng những cánh đồng muối Bạch Long trắng xóa dưới nắng sớm.',
              culture:
                'Nhà thờ đổ Hải Lý (Giáo xứ Xương Điền 1797, dài 47 m, tháp chuông 27 m – "trạm gác thời gian" sau 3 lần di dời vì biển lấn), nghề làm muối phơi cát truyền thống hàng trăm năm.',
              cuisine:
                'Cá khoai, nộm sứa muối giòn, cá đối nướng than, bánh cuốn làng Kênh, gỏi cá nhệch Kim Sơn.',
              historyCompare: {
                oldEra: '1797–1996 vs 2026',
                oldImage: 'images/ninhbinh_xua.jpg',
                newImage: 'images/ninhbinh_nay.jpg',
                oldNote: 'Quần thể nhà thờ Xương Điền từng nằm sâu trong đất liền, xung quanh là làng chài và đồng muối sầm uất.',
                newNote: 'Biển xâm thực sâu hơn 1 km để lại khung tháp chuông rêu phong ngay mép sóng – biểu tượng nhiếp ảnh Bắc Bộ.'
              },
              budgetRange: '1.000.000 – 1.700.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Tham quan Nhà thờ đổ Hải Lý & đồng muối: miễn phí (gửi xe 10.000đ)',
                'Xe khách từ Hà Nội: 110.000 – 150.000đ/lượt',
                'Lưu trú nhà nghỉ/homestay Hải Hậu – Hải Thịnh: 300.000 – 650.000đ/đêm',
                'Hải sản mua trực tiếp thuyền kéo lưới sáng: 150.000 – 250.000đ/người'
              ]
            },
            {
              id: 'thinh-long',
              name: 'Thịnh Long',
              province: 'Ninh Bình',
              shortTag: 'Bãi biển nghỉ dưỡng ngắn ngày, sóng nhẹ',
              image: 'images/ninhbinh_nay.jpg',
              beauty:
                'Gồm 3 bãi tắm thoải dài, cát mịn không bùn lầy, độ mặn vừa phải và sóng êm, rất an toàn cho gia đình có trẻ nhỏ và người lớn tuổi nghỉ dưỡng cuối tuần.',
              culture:
                'Lễ hội cầu ngư ngư dân cửa biển Ninh Cơ, làng nghề đóng tàu gỗ truyền thống và văn hóa xứ đạo Hải Hậu hiếu khách.',
              cuisine:
                'Tôm he, mực tươi hấp bia, cá bớp nấu chua, nem nắm, bánh nhãn Hải Hậu làm quà.',
              historyCompare: {
                oldEra: '1997 vs 2026',
                oldImage: 'images/ninhbinh_xua.jpg',
                newImage: 'images/ninhbinh_nay.jpg',
                oldNote: 'Khu du lịch biển mới khai mở cuối thập niên 1990 với vài dãy nhà nghỉ công đoàn nhỏ ven rừng phi lao.',
                newNote: 'Kè chắn sóng vững chắc, tuyến đường ven biển mới mở rộng và hệ thống khách sạn 2–3★ giá mềm.'
              },
              budgetRange: '1.000.000 – 1.800.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe khách Hà Nội – Thịnh Long: 110.000 – 160.000đ/lượt',
                'Khách sạn gần bãi 1 & bãi 2 Thịnh Long: 350.000 – 750.000đ/đêm',
                'Ghế ngồi + tắm tráng bãi biển: 20.000 – 40.000đ/người',
                'Ăn hải sản bình dân: 160.000 – 280.000đ/người/bữa'
              ]
            }
          ]
        },
        {
          id: 'bac-thanh-hoa',
          title: '5. Thanh Hóa (giữ nguyên – nhóm biển "gu miền Bắc")',
          badge: '3 bãi lớn • Đa sắc thái từ sôi động đến hoang sơ',
          summary: 'Kết nối cao tốc chỉ hơn 2 giờ từ Hà Nội, quy tụ đầy đủ từ siêu đô thị biển Sầm Sơn đến bãi nghỉ dưỡng yên tĩnh Hải Hòa và bán đảo Bãi Đông.',
          beaches: [
            {
              id: 'sam-son-bac',
              name: 'Sầm Sơn',
              province: 'Thanh Hóa',
              shortTag: 'Quy mô lớn, hạ tầng du lịch mạnh nhất Bắc Trung Bộ',
              image: 'images/thanhhoa_nay.jpg',
              beauty:
                'Bãi cát hình trăng khuyết dài 6 km từ chân núi Trường Lệ đến cửa Lạch Hới, sóng khỏe sảng khoái cùng Quảng trường biển 15 ha và đại lộ nhạc nước hiện đại.',
              culture:
                'Lễ hội Bánh chưng – Bánh giầy Đền Độc Cước (12/5 ÂL), Hòn Trống Mái, Chùa Cô Tiên, Đền Tô Hiến Thành và phiên Chợ Vồ kéo lưới lúc bình minh tại làng chài Vinh Sơn.',
              cuisine:
                'Nem chua Thanh Hóa, chả tôm nướng than hoa, mực nhồi thịt Sầm Sơn, gỏi cá nhệch Nga Sơn, bánh cuốn tôm.',
              historyCompare: {
                oldEra: '1906 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/thanhhoa_nay.jpg',
                oldNote: 'Người Pháp quy hoạch khu nghỉ mát Mũi Gầm năm 1906; ngư dân đi bè mảng tre mộc mạc dưới chân núi Trường Lệ.',
                newNote: 'Quảng trường biển 15 ha, Công viên nước Sun World Sầm Sơn, quần thể FLC và cao tốc Hà Nội – Thanh Hóa chỉ 2,5 giờ.'
              },
              budgetRange: '1.500.000 – 3.500.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe limousine Hà Nội – Sầm Sơn: 180.000 – 250.000đ/lượt',
                'Vé Sun World Sầm Sơn: 250.000 – 350.000đ/người; xe điện đi quanh bãi: 20.000 – 30.000đ/lượt',
                'Khách sạn Sầm Sơn: 450.000 – 1.400.000đ/đêm (FLC Resort từ 1,8–3,8tr/đêm)',
                'Hải sản niêm yết giá công khai: 180.000 – 350.000đ/người/bữa'
              ]
            },
            {
              id: 'hai-hoa',
              name: 'Hải Hòa (Nghi Sơn)',
              province: 'Thanh Hóa',
              shortTag: 'Tương đối yên tĩnh hơn Sầm Sơn',
              image: 'images/thanhhoa_nay.jpg',
              beauty:
                'Bãi cát vàng mịn dài hơn 4 km, sóng êm dịu, nước trong, nổi bật với mỏm Bãi đá Rồng đón bình minh và không khí nghỉ dưỡng gia đình thư thái, ít ồn ào.',
              culture:
                'Làng nghề làm nước mắm Ba Làng nổi tiếng hàng trăm năm, Đền Quang Trung tại Lạch Bạng và sinh hoạt kéo lưới rùng sáng sớm của ngư dân địa phương.',
              cuisine:
                'Gỏi sứa chấm sốt nóng, mực tươi hấp lá ổi, cá trích nướng than, nước mắm cốt Ba Làng.',
              historyCompare: {
                oldEra: 'Trước 2010 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/thanhhoa_nay.jpg',
                oldNote: 'Bãi biển làng chài ít người biết với rặng phi lao rậm rạp và vài quán lá nhỏ ven cát.',
                newNote: 'Hệ thống khách sạn 3–4★ khang trang ngay sát biển, đường ven biển kết nối thẳng cao tốc Bắc – Nam.'
              },
              budgetRange: '1.250.000 – 2.300.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe khách Hà Nội – Tĩnh Gia / Hải Hòa: 180.000 – 250.000đ/lượt',
                'Khách sạn sát biển Hải Hòa: 500.000 – 1.100.000đ/đêm',
                'Hải sản tươi sống giá bình dân: 160.000 – 280.000đ/người/bữa',
                'Tham quan Bãi đá Rồng & chợ cá sáng: miễn phí'
              ]
            },
            {
              id: 'bai-dong-bac',
              name: 'Bãi Đông (Bán đảo Nghi Sơn)',
              province: 'Thanh Hóa',
              shortTag: 'Cảnh đẹp, có ghềnh đá cần chú ý khi xuống nước',
              image: 'images/thanhhoa_nay.jpg',
              beauty:
                'Nằm trên bán đảo Nghi Sơn với nước biển xanh trong, rừng thông vi vu, bãi đá ong sống ảo tuyệt đẹp, hướng tầm mắt ra Hải đăng Biển Sơn và cụm đảo Hòn Mê.',
              warning: 'Lưu ý an toàn: Bãi Đông có nhiều đoạn ghềnh đá ngầm sắc và sóng xoáy gần mỏm đá — du khách chỉ nên tắm trong vùng phao giới hạn và mang dép đi biển.',
              culture:
                'Đời sống ngư dân bán đảo Nghi Sơn, di tích Giếng Ngọc – Đền thờ công chúa Mỵ Châu gần khu vực và trải nghiệm câu mực đêm cùng tàu cá địa phương.',
              cuisine:
                'Mực ống câu đêm nướng mọi, ghẹ hấp, hàu nướng mỡ hành, cá dìa nướng muối ớt.',
              historyCompare: {
                oldEra: 'Trước 2018 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/thanhhoa_nay.jpg',
                oldNote: 'Bãi biển hoang sơ nằm lọt trong vùng bán đảo kín gió, hầu như chưa có cơ sở lưu trú.',
                newNote: 'Phát triển khu sinh thái Nghi Sơn Eco Island, bungalow ven đồi thông và điểm check-in cuối tuần cực hot của giới trẻ miền Bắc.'
              },
              budgetRange: '1.300.000 – 2.500.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Vé vào khu bãi tắm Bãi Đông: 30.000đ/người (đã gồm tắm tráng/chụp ảnh)',
                'Lưu trú Eco Island / Khách sạn Nghi Sơn: 550.000 – 1.400.000đ/đêm',
                'Tour câu mực đêm trên biển Nghi Sơn: 300.000 – 400.000đ/người',
                'Ăn hải sản tại bãi hoặc làng chài: 180.000 – 320.000đ/người'
              ]
            }
          ]
        }
      ]
    },

    /* =========================================================================
       PHẦN II: BIỂN MIỀN TRUNG (3 TIỂU VÙNG • 24 BÃI BIỂN, VỊNH & ĐẢO)
       ========================================================================= */
    {
      id: 'mien-trung',
      partLabel: 'PHẦN II • BIỂN MIỀN TRUNG',
      title: 'Biển Miền Trung',
      subtitle: 'Chia 3 tiểu vùng: Bắc Trung Bộ (6) • Duyên hải Trung Bộ (7) • Nam Trung Bộ (11)',
      intro:
        'Dải biển rực rỡ nhất dải đất hình chữ S với 24 bãi biển, vịnh và đảo danh tiếng — nơi hội tụ hang động, cố đô, phố cổ Hội An, di sản Chăm Pa, đảo núi lửa Lý Sơn và những vịnh nước xanh trong vắt.',
      heroImage: 'images/danang_mykhe.jpg',
      accent: '#0E7490',
      groups: [
        {
          id: 'trung-bac-trung-bo',
          title: 'II.1. Bắc Trung Bộ (Thanh Hóa – Nghệ An – Hà Tĩnh – Quảng Bình)',
          badge: '6 bãi biển • Nắng gió & kỳ quan hang động',
          summary: 'Tuyến biển mở đầu miền Trung nổi bật với những bãi tắm rộng thoai thoải, làn nước trong vắt và sự giao hòa giữa biển xanh với di sản Phong Nha – Kẻ Bàng.',
          beaches: [
            {
              id: 'mt-sam-son',
              name: 'Biển Sầm Sơn (Thanh Hóa)',
              province: 'Thanh Hóa • Bắc Trung Bộ',
              shortTag: 'Bãi tắm lâu đời, dịch vụ & hải sản nhộn nhịp',
              image: 'images/thanhhoa_nay.jpg',
              beauty: 'Bờ biển dài 6 km cát vàng, sóng lớn tràn đầy năng lượng, gắn liền dãy núi Trường Lệ và đại lộ lễ hội biển sôi động nhất khu vực Bắc Trung Bộ.',
              culture: 'Di tích Đền Độc Cước, Hòn Trống Mái, Chùa Cô Tiên và Lễ hội Cầu phúc – Bánh chưng bánh giầy tổ chức long trọng hàng năm.',
              cuisine: 'Nem chua, chả tôm, mực nhồi thịt, ốc hương xào me, bề bề hấp sả.',
              historyCompare: {
                oldEra: '1906 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/thanhhoa_nay.jpg',
                oldNote: 'Bãi nghỉ mát thời Pháp với bè mảng tre và nhà nghỉ nhỏ men chân núi Trường Lệ.',
                newNote: 'Đô thị du lịch biển tầm cỡ với Quảng trường biển 15 ha và công viên nước Sun World.'
              },
              budgetRange: '1.500.000 – 3.500.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Lưu trú khách sạn 2–4★: 450.000 – 1.500.000đ/đêm',
                'Vé Sun World Sầm Sơn: 250.000 – 350.000đ/người',
                'Ăn hải sản tại bãi: 180.000 – 350.000đ/người; xe điện nội khu 20.000 – 30.000đ/lượt'
              ]
            },
            {
              id: 'mt-bai-dong',
              name: 'Bãi Đông (Thanh Hóa)',
              province: 'Thanh Hóa • Bắc Trung Bộ',
              shortTag: 'Gọn gàng, ghềnh đá & không khí dễ chịu',
              image: 'images/thanhhoa_nay.jpg',
              beauty: 'Bãi biển gọn gàng nằm trên bán đảo Nghi Sơn, nổi tiếng với triền đá ong tạo hình, nước biển xanh trong và không gian thư giãn hợp chuyến đi ngắn ngày.',
              warning: 'Chú ý khu vực nhiều ghềnh đá khi xuống tắm, tránh trèo mỏm đá trơn lúc sóng lớn.',
              culture: 'Văn hóa ngư dân bán đảo Nghi Sơn, câu mực đêm và di tích lịch sử vùng biển Lạch Bạng.',
              cuisine: 'Mực nhảy câu đêm, ghẹ xanh Nghi Sơn, hàu sữa nướng, gỏi cá.',
              historyCompare: {
                oldEra: 'Trước 2018 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/thanhhoa_nay.jpg',
                oldNote: 'Bãi đá tự nhiên ít dấu chân du khách nằm tách biệt phía nam Thanh Hóa.',
                newNote: 'Khu nghỉ dưỡng sinh thái ven rừng thông gọn đẹp, sạch sẽ với vé vào cửa 30.000đ.'
              },
              budgetRange: '1.300.000 – 2.500.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Vé bãi tắm & tắm tráng: 30.000đ/người',
                'Khách sạn/bungalow Bãi Đông: 550.000 – 1.400.000đ/đêm',
                'Tour câu mực đêm: 300.000 – 400.000đ/người; bữa hải sản 180.000 – 300.000đ/người'
              ]
            },
            {
              id: 'cua-lo',
              name: 'Biển Cửa Lò (Nghệ An)',
              province: 'Nghệ An • Bắc Trung Bộ',
              shortTag: 'Bãi rộng, thoai thoải, hợp nghỉ dưỡng gia đình',
              image: 'images/ocean_sky_theme.jpg',
              beauty: 'Bờ biển dài hơn 10 km cực rộng, cát trắng mịn, độ dốc thoai thoải và nước trong xanh; đối diện là Đảo Ngư và Đảo Mắt tạo bức bình phong chắn sóng tự nhiên.',
              culture: 'Lễ hội Sông nước Cửa Lò, Đền Vạn Lộc, Đền Nguyễn Sư Hồi, dân ca Ví Giặm Nghệ Tĩnh (UNESCO) và hành trình về thăm Làng Sen quê Bác (cách 25 km).',
              cuisine: 'Mực nhảy Cửa Lò (mực sống tươi rói chế biến ngay trên bè), cháo lươn Nghệ An, cá giò 7 món, mọc cua bể.',
              historyCompare: {
                oldEra: 'Thập niên 1990 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/ocean_sky_theme.jpg',
                oldNote: 'Bãi tắm với hàng trăm ki-ốt tạm sát mép cát và hàng phi lao chạy dọc đại lộ Bình Minh.',
                newNote: 'Giải tỏa toàn bộ ki-ốt che biển, mở rộng công viên ven biển thoáng đãng, có cáp treo VinWonders Cửa Hội nối ra Đảo Ngư.'
              },
              budgetRange: '1.600.000 – 3.200.000 VNĐ / người (2N1Đ–3N2Đ)',
              serviceCosts: [
                'Xe giường nằm/limousine Hà Nội – Cửa Lò: 230.000 – 350.000đ/lượt (~4,5 giờ cao tốc)',
                'Cáp treo VinWonders Cửa Hội ra Đảo Ngư: 200.000 – 350.000đ/người',
                'Khách sạn đường Bình Minh: 450.000 – 1.300.000đ/đêm; ăn mực nhảy tại bè: 250.000 – 450.000đ/người'
              ]
            },
            {
              id: 'thien-cam',
              name: 'Biển Thiên Cầm (Hà Tĩnh)',
              province: 'Hà Tĩnh • Bắc Trung Bộ',
              shortTag: 'Nước trong, cảnh yên bình, ít ồn ào',
              image: 'images/ocean_sky_theme.jpg',
              beauty: 'Được mệnh danh "cung đàn biển" hình cánh cung dài 3 km giữa núi Thiên Cầm và núi Đầu Voi, nước xanh trong nhìn rõ cát đáy, rất ít ồn ào thương mại.',
              culture: 'Chùa Cầm Sơn trên đỉnh núi Thiên Cầm (từ thế kỷ XIII), câu chuyện vua Hùng và Hồ Quý Ly đặt tên "Thiên Cầm" nghe tiếng sóng vỗ như đàn trời.',
              cuisine: 'Mực một nắng Thiên Cầm, chim cu kỳ nướng, cá mú hấp, ram bánh mướt, kẹo cu đơ Hà Tĩnh.',
              historyCompare: {
                oldEra: 'Thập niên 1990 vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/ocean_sky_theme.jpg',
                oldNote: 'Bãi tắm hoang sơ nép dưới chân núi, chủ yếu phục vụ khách nội tỉnh và các đoàn nghỉ dưỡng nhỏ.',
                newNote: 'Giữ trọn nét thanh bình nguyên bản, nâng cấp hệ thống khách sạn 3–4★ và đường ven biển kết nối cao tốc Bắc – Nam.'
              },
              budgetRange: '1.500.000 – 2.800.000 VNĐ / người (2N1Đ–3N2Đ)',
              serviceCosts: [
                'Xe khách Hà Nội – Hà Tĩnh – Thiên Cầm: 250.000 – 350.000đ/lượt',
                'Khách sạn sát biển Thiên Cầm: 450.000 – 1.100.000đ/đêm',
                'Thuê thuyền ra đảo Hòn Bớc: 400.000 – 600.000đ/chuyến; hải sản 180.000 – 300.000đ/người'
              ]
            },
            {
              id: 'nhat-le',
              name: 'Biển Nhật Lệ (Quảng Bình / Quảng Trị mới)',
              province: 'Quảng Trị mới (Quảng Bình cũ)',
              shortTag: 'Cát mịn ngay trung tâm Đồng Hới, tiện đi hang động',
              image: 'images/danang_mykhe.jpg',
              beauty: 'Nằm ngay cửa sông Nhật Lệ giữa lòng Đồng Hới, cát trắng mịn tinh khôi, sóng nhẹ lăn tăn, sát cồn cát Quang Phú và cực kỳ thuận tiện kết hợp khám phá Phong Nha – Kẻ Bàng.',
              culture: 'Tượng đài Mẹ Suốt bên sông Nhật Lệ, Quảng Bình Quan, Thành cổ Đồng Hới và điệu hò khoan Lệ Thủy (Di sản phi vật thể quốc gia).',
              cuisine: 'Cháo canh cá lóc, bánh bột lọc lá chuối, đẻn biển (rắn biển) nấu sả ớt, khoai deo, mực khô nướng.',
              historyCompare: {
                oldEra: 'Sau 1975 vs 2026',
                oldImage: 'images/ninhbinh_xua.jpg',
                newImage: 'images/danang_mykhe.jpg',
                oldNote: 'Bến đò sông Nhật Lệ gắn liền ký ức chiến tranh và bờ cát hoang sơ ít công trình ven biển.',
                newNote: 'Đại lộ Trương Pháp tuyệt đẹp chạy dọc biển, khu nghỉ dưỡng Bảo Ninh 5★ và cửa ngõ du lịch mạo hiểm hàng đầu châu Á.'
              },
              budgetRange: '2.200.000 – 4.200.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Tàu hỏa / Xe giường nằm từ Hà Nội: 350.000 – 650.000đ/lượt (máy bay 1,2–2,2tr khứ hồi)',
                'Khách sạn ven biển Nhật Lệ / Bảo Ninh: 500.000 – 1.500.000đ/đêm',
                'Vé Động Phong Nha / Động Thiên Đường kết hợp: 150.000 – 250.000đ/người; trượt cát Quang Phú 30.000đ'
              ]
            },
            {
              id: 'da-nhay',
              name: 'Bãi Đá Nhảy (Quảng Bình / Quảng Trị mới)',
              province: 'Quảng Trị mới (Quảng Bình cũ)',
              shortTag: 'Cụm đá bị sóng bào mòn nhiều hình thù kỳ thú',
              image: 'images/phuyen_ghenhdadia.jpg',
              beauty: 'Nằm dưới chân đèo Lý Hòa, nổi bật với quần thể khối đá trầm tích bị sóng biển bào mòn hàng triệu năm tạo thành hang cóc, tượng sư tử, kỳ lân nhô ra mặt biển xanh biếc.',
              culture: 'Dấu tích Giếng Cóc thiên tạo nơi ngư dân lấy nước ngọt dâng cúng Đền thờ Nam Hải Đại Vương cầu bình an trước mỗi chuyến ra khơi.',
              cuisine: 'Gỏi cá trích, mực nhảy hấp gừng, sò điệp nướng mỡ hành, cháo hàu Quán Hàu.',
              historyCompare: {
                oldEra: 'Thập niên 1980 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/phuyen_ghenhdadia.jpg',
                oldNote: 'Điểm dừng chân hoang sơ dọc Quốc lộ 1A xưa với các khối đá tự nhiên gần như chưa có dịch vụ.',
                newNote: 'Điểm check-in nhiếp ảnh nổi tiếng của cung đường di sản Bắc Trung Bộ, giữ nguyên vẻ nguyên sơ tự nhiên.'
              },
              budgetRange: '1.800.000 – 3.200.000 VNĐ / người (kết hợp Đồng Hới)',
              serviceCosts: [
                'Tham quan & tắm biển Bãi Đá Nhảy: miễn phí (gửi xe 10.000 – 20.000đ)',
                'Thuê xe máy từ Đồng Hới chạy 25 km: 130.000 – 150.000đ/ngày',
                'Ăn hải sản tại nhà hàng ven bãi Đá Nhảy: 180.000 – 300.000đ/người'
              ]
            }
          ]
        },
        {
          id: 'trung-duyen-hai',
          title: 'II.2. Duyên hải Trung Bộ (Huế – Đà Nẵng – Quảng Nam – Quảng Ngãi)',
          badge: '7 bãi biển & đảo • Con đường Di sản Thế giới',
          summary: 'Tâm điểm du lịch biển văn hóa Việt Nam: nối liền Cố đô Huế, đèo Hải Vân, Mỹ Khê, Phố cổ Hội An, đảo sinh quyển Cù Lao Chàm và đảo núi lửa Lý Sơn.',
          beaches: [
            {
              id: 'thuan-an',
              name: 'Biển Thuận An (TP. Huế)',
              province: 'TP. Huế',
              shortTag: 'Bãi dài, sóng êm, hợp nghỉ ngơi nhẹ nhàng',
              image: 'images/ocean_sky_theme.jpg',
              beauty: 'Cách trung tâm Cố đô Huế chỉ 15 km, bờ biển dài 12 km với cát trắng, sóng dịu và không gian bình yên giao thoa giữa phá Tam Giang với biển Đông.',
              culture: 'Miếu Thai Dương Phu Nhân (lễ hội cầu ngư 3 năm một lần), Trấn Hải Đài xây từ thời vua Gia Long và văn hóa đầm phá Tam Giang mộc mạc.',
              cuisine: 'Bánh ép Huế, nghêu hấp sả, cá kình nướng, cháo hải sản, bún bò Huế và chè cung đình.',
              historyCompare: {
                oldEra: 'Thời Nguyễn vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/ocean_sky_theme.jpg',
                oldNote: 'Vua Thiệu Trị từng xếp cửa biển Thuận An là một trong 20 thắng cảnh đẹp nhất đất Thần Kinh ("Thần Kinh nhị thập cảnh").',
                newNote: 'Cầu vượt cửa biển Thuận An hiện đại cùng khu nghỉ dưỡng biển và tuyến đường ven biển mới.'
              },
              budgetRange: '2.200.000 – 3.800.000 VNĐ / người (3N2Đ kết hợp Huế)',
              serviceCosts: [
                'Di chuyển từ trung tâm Huế ra bãi (taxi/xe máy): 150.000đ/ngày thuê xe máy',
                'Resort/Khách sạn ven biển Thuận An: 600.000 – 2.200.000đ/đêm',
                'Thuê chòi/ghế bãi biển: 40.000 – 100.000đ; ăn hải sản phá Tam Giang: 150.000 – 280.000đ/người'
              ]
            },
            {
              id: 'lang-co',
              name: 'Vịnh Lăng Cô (TP. Huế)',
              province: 'TP. Huế',
              shortTag: 'Vịnh biển giữa đèo Hải Vân & đầm Lập An, nhiều resort',
              image: 'images/danang_mykhe.jpg',
              beauty: 'Thành viên Câu lạc bộ Các vịnh đẹp nhất thế giới (Worldbays), nổi bật với dải cát trắng dài 10 km kẹp giữa biển xanh ngọc, đầm Lập An phẳng như gương và đèo Hải Vân hùng vĩ.',
              culture: 'Di tích Hải Vân Quan (được trùng tu rực rỡ), làng chài Lăng Cô hơn 250 năm tuổi và chuyến Tàu hỏa Di sản Huế – Đà Nẵng chạy men sườn núi sát biển.',
              cuisine: 'Hàu sữa đầm Lập An nướng mỡ hành/cháo hàu, tôm hùm, mắm sò Lăng Cô, bánh canh cua rời.',
              historyCompare: {
                oldEra: 'Thập niên 1920 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/danang_mykhe.jpg',
                oldNote: 'Vua Khải Định năm 1916 ca ngợi là chốn "bồng lai" và dựng hành cung Tĩnh Viêm nghỉ mát bên vịnh.',
                newNote: 'Hầm đường bộ Hải Vân, quần thể resort 5★ Banyan Tree / Angsana Lăng Cô và du lịch tàu hỏa di sản.'
              },
              budgetRange: '2.800.000 – 5.500.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Vé Tàu hỏa Di sản Huế – Đà Nẵng (ngắm vịnh Lăng Cô): 150.000 – 210.000đ/lượt',
                'Khách sạn/Resort Lăng Cô: 700.000 – 3.500.000đ/đêm',
                'Ăn hàu & hải sản nhà nổi đầm Lập An: 180.000 – 320.000đ/người'
              ]
            },
            {
              id: 'my-khe',
              name: 'Biển Mỹ Khê (TP. Đà Nẵng)',
              province: 'TP. Đà Nẵng',
              shortTag: 'Cát trắng mịn, hạ tầng & thể thao biển rất mạnh',
              image: 'images/danang_mykhe.jpg',
              beauty: 'Được tạp chí Forbes bình chọn là một trong những bãi biển quyến rũ nhất hành tinh: bãi cát trắng mịn rộng thoáng, sóng vừa vặn, hàng dừa xanh sát đại lộ Võ Nguyên Giáp và tầm nhìn ra Bán đảo Sơn Trà.',
              culture: 'Chùa Linh Ứng Bãi Bụt trên bán đảo Sơn Trà, Lễ hội Pháo hoa Quốc tế Đà Nẵng (DIFF), Lễ hội Cầu ngư và cây Cầu Rồng phun lửa cuối tuần.',
              cuisine: 'Gỏi cá Nam Ô, mì Quảng, bánh tráng cuốn thịt heo 2 đầu da, bún chả cá, hải sản đường Võ Nguyên Giáp.',
              historyCompare: {
                oldEra: 'Thập niên 1970–1990 vs 2026',
                oldImage: 'images/haiphong_xua.jpg',
                newImage: 'images/danang_mykhe.jpg',
                oldNote: 'Bờ biển hoang vắng tách biệt khỏi trung tâm thành phố do chưa có các cây cầu hiện đại bắc qua sông Hàn.',
                newNote: 'Đô thị biển đáng sống bậc nhất Việt Nam với hàng loạt khách sạn 4–5★, phố biển không ngủ và thể thao dù lượn, mô tô nước.'
              },
              budgetRange: '3.200.000 – 6.200.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Vé máy bay khứ hồi Hà Nội/TP.HCM – Đà Nẵng: 1.500.000 – 2.800.000đ',
                'Khách sạn 3–4★ gần Mỹ Khê: 550.000 – 1.500.000đ/đêm (resort 5★ từ 2,8tr)',
                'Dù lượn Sơn Trà / Mô tô nước Mỹ Khê: 500.000 – 1.500.000đ/lượt; tắm biển công cộng miễn phí'
              ]
            },
            {
              id: 'an-bang',
              name: 'Biển An Bàng (Quảng Nam / Đà Nẵng mới)',
              province: 'TP. Đà Nẵng (Quảng Nam cũ)',
              shortTag: 'Vibe thư giãn, quán ven biển đẹp, gần Phố cổ Hội An',
              image: 'images/danang_mykhe.jpg',
              beauty: 'Lọt top bãi biển đẹp nhất châu Á (TripAdvisor), giữ trọn vẻ tự nhiên phóng khoáng với cát trắng mịn, sóng nhẹ và dãy beach club mộc mạc đậm chất nghệ thuật chỉ cách Phố cổ Hội An 4 km.',
              culture: 'Đêm rằm hoa đăng Phố cổ Hội An (Di sản UNESCO), Làng rau Trà Quế ngay cạnh biển và nghệ thuật Bài Chòi xứ Quảng.',
              cuisine: 'Cao lầu Hội An, cơm gà Bà Buội, bánh mì Phượng, bánh vạc hoa hồng trắng, hải sản nướng ven biển.',
              historyCompare: {
                oldEra: 'Trước 2010 vs 2026',
                oldImage: 'images/ninhbinh_xua.jpg',
                newImage: 'images/danang_mykhe.jpg',
                oldNote: 'Bãi biển địa phương vắng vẻ nơi người dân Hội An ra tắm sáng sớm và kéo lưới thúng.',
                newNote: 'Thiên đường "slow travel" của khách quốc tế với hàng loạt homestay boutique, quán nhạc acoustic và ẩm thực sáng tạo ven biển.'
              },
              budgetRange: '3.000.000 – 5.800.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Thuê xe đạp từ Hội An ra An Bàng: 30.000 – 50.000đ/ngày',
                'Ghế nằm/dù tại beach club: miễn phí khi gọi đồ uống (60.000 – 120.000đ)',
                'Villa/Homestay An Bàng – Hội An: 500.000 – 1.600.000đ/đêm; vé tham quan Phố cổ: 80.000đ (nội địa)'
              ]
            },
            {
              id: 'cua-dai',
              name: 'Biển Cửa Đại (Quảng Nam / Đà Nẵng mới)',
              province: 'TP. Đà Nẵng (Quảng Nam cũ)',
              shortTag: 'Cửa sông – biển đặc trưng, nhiều khu nghỉ dưỡng',
              image: 'images/danang_mykhe.jpg',
              beauty: 'Nơi hợp lưu 3 dòng sông Thu Bồn – Trường Giang – Đế Võng đổ ra biển Đông, sở hữu hàng dừa cao vút, tầm nhìn hướng thẳng đảo Cù Lao Chàm và chuỗi resort sang trọng.',
              culture: 'Di sản thương cảng cổ Đại Chiêm Hải Khẩu sầm uất thế kỷ XVI–XVIII và trải nghiệm chèo thuyền thúng Rừng dừa Bảy Mẫu Cẩm Thanh.',
              cuisine: 'Bánh đập hến xào Cẩm Nam, cá đuối nướng nghệ, mực cơm hấp mắm gừng, chè bắp Cẩm Nam.',
              historyCompare: {
                oldEra: 'Thế kỷ XVII & 2015 vs 2026',
                oldImage: 'images/ninhbinh_xua.jpg',
                newImage: 'images/danang_mykhe.jpg',
                oldNote: 'Cửa biển thương cảng cổ sầm uất; từng chịu xói lở bờ biển nặng giai đoạn 2014–2018.',
                newNote: 'Dự án đê ngầm giảm sóng và nuôi bãi nhân tạo đã hồi sinh bãi cát trắng rộng đẹp cùng chuỗi resort ven biển.'
              },
              budgetRange: '3.200.000 – 6.000.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Resort/Khách sạn Cửa Đại: 800.000 – 2.800.000đ/đêm',
                'Vé thuyền thúng Rừng dừa Bảy Mẫu: 150.000 – 200.000đ/thuyền (2 người)',
                'Hải sản ven biển Cửa Đại: 200.000 – 380.000đ/người'
              ]
            },
            {
              id: 'cu-lao-cham',
              name: 'Cù Lao Chàm (Quảng Nam / Đà Nẵng mới)',
              province: 'TP. Đà Nẵng (Quảng Nam cũ)',
              shortTag: 'Cụm đảo đi trong ngày, lặn ngắm san hô tuyệt đẹp',
              image: 'images/quynhon_kyco.jpg',
              beauty: 'Khu dự trữ sinh quyển thế giới UNESCO gồm 8 hòn đảo nhỏ cách cảng Cửa Đại 15 km; nổi tiếng Bãi Ông, Bãi Chồng, Bãi Hương nước trong vắt và rạn san hô rực rỡ.',
              culture: 'Giếng cổ Chăm hơn 200 năm tuổi, Chùa Hải Tạng xây năm 1758, Âu Thuyền tránh bão và phong trào cộng đồng "Nói không với túi ni-lông" tiên phong cả nước.',
              cuisine: 'Cua đá Cù Lao Chàm, ốc vú nàng nướng, rau rừng chấm mắm nêm, mực một nắng, bánh ít lá gai.',
              historyCompare: {
                oldEra: 'Trước 2009 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/quynhon_kyco.jpg',
                oldNote: 'Cụm đảo quân sự – ngư nghiệp khép kín, người dân đi tàu gỗ hơn 1,5 giờ ra đất liền.',
                newNote: 'Cano cao tốc từ Cửa Đại chỉ 15–20 phút, mô hình du lịch sinh thái biển xanh kiểu mẫu UNESCO.'
              },
              budgetRange: '600.000 – 1.200.000 VNĐ / người (Tour 1 ngày)',
              serviceCosts: [
                'Tour cano ghép 1 ngày từ Cửa Đại (gồm vé đảo 70k, lặn ngắm san hô, ăn trưa): 550.000 – 750.000đ/người',
                'Dịch vụ đi bộ dưới đáy biển (Seatrek): 950.000 – 1.200.000đ/người',
                'Homestay ở lại qua đêm tại Bãi Làng / Bãi Hương: 300.000 – 550.000đ/đêm'
              ]
            },
            {
              id: 'ly-son',
              name: 'Đảo Lý Sơn (Quảng Ngãi)',
              province: 'Quảng Ngãi',
              shortTag: 'Biển xanh ngọc gắn với địa chất núi lửa & Đảo Bé',
              image: 'images/quynhon_kyco.jpg',
              beauty: 'Vương quốc tỏi kiến tạo từ 5 miệng núi lửa triệu năm với Cổng Tò Vò bằng nham thạch, vách đá Hang Câu, Đỉnh Thới Lới và Đảo Bé (An Bình) có làn nước xanh pha lê.',
              culture: 'Lễ Khao lề thế lính Hoàng Sa (Tháng 3 ÂL – Di sản văn hóa phi vật thể quốc gia), Nhà trưng bày Hải đội Hoàng Sa kiêm quản Bắc Hải, Chùa Đục và Chùa Hang.',
              cuisine: 'Gỏi tỏi Lý Sơn, cua huỳnh đế, cua dẹt, ốc cừ, gỏi rong biển, chè xoa xoa hạt lựu.',
              historyCompare: {
                oldEra: 'Trước 2014 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/quynhon_kyco.jpg',
                oldNote: 'Huyện đảo chạy máy phát điện diesel theo giờ, đường đất đỏ ven ruộng tỏi và tàu gỗ ra cảng Sa Kỳ.',
                newNote: 'Cáp điện ngầm vượt biển (2014), siêu tàu cao tốc Sa Kỳ – Lý Sơn chỉ 35 phút và hạ tầng du lịch địa chất nổi tiếng.'
              },
              budgetRange: '2.600.000 – 4.200.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Tàu cao tốc cảng Sa Kỳ – Lý Sơn: 180.000 – 220.000đ/lượt',
                'Cano sang Đảo Bé (An Bình): 120.000 – 150.000đ khứ hồi + thuyền thúng lặn san hô 100.000đ',
                'Thuê xe máy trên đảo: 120.000 – 150.000đ/ngày; khách sạn/homestay: 350.000 – 900.000đ/đêm'
              ]
            }
          ]
        },
        {
          id: 'trung-nam-trung-bo',
          title: 'II.3. Nam Trung Bộ (Bình Định – Phú Yên – Khánh Hòa – Ninh Thuận – Bình Thuận)',
          badge: '11 bãi biển, vịnh & đảo • Thiên đường nắng gió',
          summary: 'Cung đường biển đẹp mê hồn dọc Nam Trung Bộ: nước biển 2 màu Kỳ Co, đá bazan Ghềnh Đá Đĩa, vịnh Nha Trang – Vĩnh Hy trong vắt và đồi cát nắng gió Phan Thiết.',
          beaches: [
            {
              id: 'ky-co',
              name: 'Biển Kỳ Co (Bình Định / Gia Lai mới)',
              province: 'Gia Lai mới (Bình Định cũ)',
              shortTag: 'Nước xanh mát, nông, thường đi kèm Eo Gió',
              image: 'images/quynhon_kyco.jpg',
              beauty: 'Được ví như "Maldives Việt Nam" với dải cát vàng uốn cong ôm lấy làn nước xanh ngọc 2 màu trong vắt, sóng nông êm ả và liền kề cung đường ven vách đá Eo Gió.',
              culture: 'Di sản Tháp Chăm Đôi – Tháp Bánh Ít, Võ cổ truyền Bình Định, nghệ thuật Hát Bội – Bài Chòi và Tịnh xá Ngọc Hòa có tượng Phật đôi cao nhất Việt Nam.',
              cuisine: 'Bánh xèo tôm nhảy, bánh hỏi cháo lòng, bún chả cá Quy Nhơn, nhum nướng, cua huỳnh đế, rượu Bàu Đá.',
              historyCompare: {
                oldEra: 'Trước 2016 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/quynhon_kyco.jpg',
                oldNote: 'Bãi biển hoang vu dưới chân núi Phương Mai, chỉ tiếp cận được bằng ghe nhỏ của ngư dân Nhơn Lý.',
                newNote: 'Cầu Thị Nại vượt đầm, cầu gỗ check-in, tour cano Kỳ Co – Bãi Dứa lặn san hô chuyên nghiệp và phố du lịch Nhơn Lý sạch đẹp.'
              },
              budgetRange: '2.800.000 – 4.800.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Tour cano Kỳ Co – Bãi Dứa lặn san hô + bữa hải sản 7 món: 450.000 – 650.000đ/người',
                'Vé tham quan Eo Gió: 25.000đ/người; vé đường bộ Kỳ Co + xe trung chuyển: 170.000đ',
                'Khách sạn trung tâm Quy Nhơn: 450.000 – 1.300.000đ/đêm'
              ]
            },
            {
              id: 'tuy-hoa',
              name: 'Biển Tuy Hòa (Phú Yên / Đắk Lắk mới)',
              province: 'Đắk Lắk mới (Phú Yên cũ)',
              shortTag: 'Bờ cát dài ngay sát phố, thoáng & ít chen chúc',
              image: 'images/phuyen_ghenhdadia.jpg',
              beauty: 'Bờ cát vàng dài hơn 10 km trải dọc phố biển Tuy Hòa yên ả, có Quảng trường Tháp Nghinh Phong lấy cảm hứng từ Ghềnh Đá Đĩa và cực kỳ thoáng đãng, không chen chúc.',
              culture: 'Tháp Nhạn Chăm Pa trên núi Nhạn soi bóng sông Đà Rằng, câu chuyện "Hoa vàng trên cỏ xanh" và văn hóa đánh bắt cá ngừ đại dương.',
              cuisine: 'Mắt cá ngừ đại dương hầm thuốc bắc, bánh canh hẹ chả cá, cơm gà Phú Yên, sò huyết đầm Ô Loan.',
              historyCompare: {
                oldEra: 'Trước 2015 vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/phuyen_ghenhdadia.jpg',
                oldNote: 'Phố biển hiền hòa ít xuất hiện trên bản đồ du lịch lớn, bờ cát còn nhiều rặng phi lao tự nhiên.',
                newNote: 'Tháp Nghinh Phong đoạt giải thưởng kiến trúc cảnh quan thế giới (ATA 2023), hệ thống resort và khách sạn 4–5★ dọc đường Độc Lập.'
              },
              budgetRange: '2.500.000 – 4.500.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Khách sạn Tuy Hòa gần biển: 400.000 – 1.100.000đ/đêm (giá rất mềm)',
                'Thuê xe máy khám phá Phú Yên: 120.000 – 150.000đ/ngày',
                'Ẩm thực địa phương bình dân: 35.000 – 70.000đ/món; hải sản đầm Ô Loan 180.000 – 300.000đ/người'
              ]
            },
            {
              id: 'ghenh-da-dia',
              name: 'Ghềnh Đá Đĩa (Phú Yên / Đắk Lắk mới)',
              province: 'Đắk Lắk mới (Phú Yên cũ)',
              shortTag: 'Thắng cảnh đá bazan hình lục giác độc nhất Việt Nam',
              image: 'images/phuyen_ghenhdadia.jpg',
              beauty: 'Kỳ quan địa chất quốc gia đặc biệt tạo nên từ dung nham núi lửa gặp nước biển lạnh đông cứng thành hàng chục nghìn cột đá bazan ngũ giác, lục giác xếp chồng như tổ ong khổng lồ bên biển xanh.',
              culture: 'Di tích Quốc gia đặc biệt, gần Nhà thờ Mằng Lăng (nơi lưu giữ cuốn sách chữ Quốc ngữ đầu tiên năm 1651) và Lễ hội đua thuyền Đầm Ô Loan (mùng 7 Tết).',
              cuisine: 'Sò huyết đầm Ô Loan nướng mọi, ghẹ hấp, bánh tráng Hòa Đa cuốn thịt luộc, cháo hàu.',
              historyCompare: {
                oldEra: 'Trước 2010 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/phuyen_ghenhdadia.jpg',
                oldNote: 'Đường đất quanh co qua làng An Ninh Đông dẫn tới ghềnh đá tự nhiên hoang vắng.',
                newNote: 'Khu di tích được quy hoạch bài bản với đường nhựa rộng, bãi xe, xe điện trung chuyển và lối đi bảo tồn địa chất.'
              },
              budgetRange: 'Tham quan kết hợp trong chuyến Tuy Hòa (1 ngày)',
              serviceCosts: [
                'Vé tham quan Ghềnh Đá Đĩa: 40.000đ/người lớn (xe điện trung chuyển 10.000đ/lượt)',
                'Bữa trưa sò huyết & hải sản đầm Ô Loan (cách 10 km): 180.000 – 320.000đ/người',
                'Thuê ô tô 4–7 chỗ đi tour Bắc Phú Yên (Mằng Lăng – Ô Loan – Ghềnh Đá Đĩa): 800.000 – 1.200.000đ/ngày'
              ]
            },
            {
              id: 'vung-ro',
              name: 'Vịnh Vũng Rô (Phú Yên / Đắk Lắk mới)',
              province: 'Đắk Lắk mới (Phú Yên cũ)',
              shortTag: 'Vịnh kín gió, hợp khám phá & ăn hải sản bè nổi',
              image: 'images/phuyen_ghenhdadia.jpg',
              beauty: 'Vịnh biển kín gió tuyệt đẹp được bao bọc bởi dãy Đèo Cả, Đá Bia và Hòn Bà, gồm 12 bãi nhỏ hoang sơ (Bãi Môn, Bãi Chùa, Bãi Lách) kế bên Hải đăng Mũi Điện – nơi đón ánh bình minh sớm đất liền.',
              culture: 'Di tích lịch sử Quốc gia Tàu Không Số Vũng Rô (1964–1965), ngọn Hải đăng Đại Lãnh (Mũi Điện) do người Pháp xây từ năm 1890.',
              cuisine: 'Tôm hùm bông nuôi lồng bè Vũng Rô, cá bớp nướng, mực lá hấp, ốc hương tươi vớt tại bè.',
              historyCompare: {
                oldEra: '1964–1965 vs 2026',
                oldImage: 'images/haiphong_xua.jpg',
                newImage: 'images/phuyen_ghenhdadia.jpg',
                oldNote: 'Bến tiếp nhận vũ khí bí mật của những con tàu không số huyền thoại trong lịch sử dân tộc.',
                newNote: 'Cung đường ven biển Phước Tân – Bãi Ngà tuyệt mỹ, du lịch nhà bè hải sản và cano ra Hòn Nưa lặn san hô.'
              },
              budgetRange: '500.000 – 1.200.000 VNĐ / người (Tour 1 ngày từ Tuy Hòa)',
              serviceCosts: [
                'Vé tham quan Mũi Điện – Bãi Môn: 20.000đ/người; gửi xe 10.000đ',
                'Đi đò/cano ra bè nổi Vũng Rô ăn hải sản: miễn phí tàu khi ăn tại bè (bữa ăn 250.000 – 600.000đ/người)',
                'Cano ra đảo Hòn Nưa lặn san hô: 150.000 – 250.000đ/người'
              ]
            },
            {
              id: 'bai-dai-khanh-hoa',
              name: 'Bãi Dài (Cam Lâm – Khánh Hòa)',
              province: 'Khánh Hòa',
              shortTag: 'Trải dài 16 km, nhiều resort, gần sân bay Cam Ranh',
              image: 'images/nhatrang_vinhhy.jpg',
              beauty: 'Dải cát trắng mịn phẳng lì dài hơn 16 km với làn nước xanh màu ngọc lam, chỉ cách sân bay quốc tế Cam Ranh 10–15 phút di chuyển – thủ phủ nghỉ dưỡng 5★ của Khánh Hòa.',
              culture: 'Vùng đất Cam Ranh gắn với lịch sử hàng hải vịnh nước sâu tự nhiên hàng đầu thế giới, gần Chùa Ốc Từ Vân độc đáo làm từ san hô và vỏ sò.',
              cuisine: 'Bánh hỏi lòng heo, bánh căn hải sản Cam Ranh, tôm hùm Bình Ba, sò huyết Thủy Triều, xoài cát Cam Lâm.',
              historyCompare: {
                oldEra: 'Trước 2010 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/nhatrang_vinhhy.jpg',
                oldNote: 'Cồn cát trắng hoang sơ dài hun hút bên tuyến đại lộ Nguyễn Tất Thành vừa mở, chỉ có vài lán hải sản mái lá.',
                newNote: 'Quần thể hơn 30 resort cao cấp quốc tế (Alma, Radisson Blu, Mövenpick, The Anam...) dọc bờ biển.'
              },
              budgetRange: '3.800.000 – 7.500.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Taxi từ sân bay Cam Ranh về resort Bãi Dài: 120.000 – 220.000đ/chuyến',
                'Resort 4–5★ Bãi Dài: 1.600.000 – 4.500.000đ/đêm (nhà nghỉ khu bãi tắm công cộng 400–800k)',
                'Chèo SUP / mô tô nước / dù bay: 300.000 – 900.000đ/lượt; ăn hải sản 220.000 – 450.000đ/người'
              ]
            },
            {
              id: 'doc-let',
              name: 'Dốc Lết (Ninh Hòa – Khánh Hòa)',
              province: 'Khánh Hòa',
              shortTag: 'Bãi nông, cát trắng mịn, hợp tắm biển nhẹ nhàng',
              image: 'images/nhatrang_vinhhy.jpg',
              beauty: 'Sở hữu bãi cát trắng tinh khôi trải dài, mực nước rất nông (lội ra xa 100 m nước vẫn chỉ ngang ngực) và sóng cực êm, phù hợp tuyệt đối cho gia đình và trẻ nhỏ.',
              culture: 'Liền kề cánh đồng muối Hòn Khói lớn bậc nhất miền Trung – nơi diêm dân gánh muối giữa biển gương trắng xóa mỗi sáng hè.',
              cuisine: 'Nem nướng Ninh Hòa chính gốc, bún cá Ninh Hòa, ghẹ hấp, ốc hương, mực lá nướng muối ớt.',
              historyCompare: {
                oldEra: 'Thập niên 1990 vs 2026',
                oldImage: 'images/ninhbinh_xua.jpg',
                newImage: 'images/nhatrang_vinhhy.jpg',
                oldNote: 'Những đồi cát trắng cao chắn gió khiến du khách xưa phải "lết" qua dốc cát mới chạm được tới biển.',
                newNote: 'Đường nhựa phẳng lì nối thẳng từ Quốc lộ 1A (cách Nha Trang 49 km), có khu du lịch và resort sinh thái ven phi lao.'
              },
              budgetRange: '2.400.000 – 4.200.000 VNĐ / người (2N1Đ–3N2Đ)',
              serviceCosts: [
                'Vé vào bãi tắm KDL Dốc Lết: 50.000 – 100.000đ/người (gồm ghế/tắm nước ngọt)',
                'Lưu trú resort/khách sạn Dốc Lết: 600.000 – 1.800.000đ/đêm',
                'Hải sản chợ Dốc Lết cực rẻ: 150.000 – 280.000đ/người; tham quan đồng muối Hòn Khói miễn phí'
              ]
            },
            {
              id: 'hon-tam',
              name: 'Hòn Tằm (Vịnh Nha Trang – Khánh Hòa)',
              province: 'Khánh Hòa',
              shortTag: 'Đảo nghỉ dưỡng & tắm bùn trên đảo trong vịnh Nha Trang',
              image: 'images/nhatrang_vinhhy.jpg',
              beauty: 'Hòn đảo xanh rộng 110 ha nằm êm ả giữa Vịnh Nha Trang (Top 29 vịnh đẹp nhất thế giới), nổi tiếng với bờ biển cát trắng dài 1 km, cầu gỗ săn ảnh và tổ hợp tắm bùn khoáng trên đảo lớn nhất Việt Nam.',
              culture: 'Giao hòa với không gian văn hóa Nha Trang: Tháp Bà Ponagar (Lễ hội 20–23/3 ÂL), Viện Hải dương học, nghề khai thác yến sào Khánh Hòa truyền thống.',
              cuisine: 'Bún sứa – bún chả cá Nha Trang, bánh căn mực, nem nướng, yến sào và buffet hải sản trên đảo.',
              historyCompare: {
                oldEra: 'Trước 2000 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/nhatrang_vinhhy.jpg',
                oldNote: 'Đảo xanh mang dáng con tằm giữa vịnh, chủ yếu có ngư dân đánh bắt gần bờ và rừng nhiệt đới nguyên sinh.',
                newNote: 'Khu nghỉ dưỡng 5★ MerPerle Hon Tam Resort, khu tắm bùn khoáng nhìn ra vịnh và tour cano 7 phút từ cảng.'
              },
              budgetRange: '3.500.000 – 6.800.000 VNĐ / người (3N2Đ Nha Trang)',
              serviceCosts: [
                'Gói tham quan Hòn Tằm 1 ngày (cano 2 chiều + tắm bùn + bãi biển + ăn trưa): 750.000 – 950.000đ/người',
                'Tour 3 đảo vịnh Nha Trang kết hợp Hòn Tằm: 600.000 – 850.000đ/người',
                'Lưu trú bungalow/villa ngay trên đảo Hòn Tằm: 2.500.000 – 6.000.000đ/đêm'
              ]
            },
            {
              id: 'ninh-chu',
              name: 'Biển Ninh Chữ (Ninh Thuận / Khánh Hòa mới)',
              province: 'Khánh Hòa mới (Ninh Thuận cũ)',
              shortTag: 'Nắng nhiều, gió đều, hợp nghỉ dưỡng & thể thao nước',
              image: 'images/nhatrang_vinhhy.jpg',
              beauty: 'Bãi biển hình vòng cung dài 10 km nước trong xanh, nắng chan hòa trên 300 ngày/năm, sóng êm vào buổi sáng và gió biển đều rất lý tưởng cho lướt ván buồm, lướt ván diều.',
              culture: 'Cái nôi văn hóa Chăm Pa đặc sắc với Tháp Po Klong Garai, Lễ hội Katê (tháng 7 lịch Chăm), Làng gốm Bàu Trúc cổ nhất Đông Nam Á và Làng dệt Mỹ Nghiệp.',
              cuisine: 'Bánh căn – bánh xèo hải sản Ninh Chữ, bún cá dầm, thịt cừu nướng, nho tươi và rượu nho Phan Rang.',
              historyCompare: {
                oldEra: 'Trước 2010 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/nhatrang_vinhhy.jpg',
                oldNote: 'Vùng biển nắng gió mộc mạc với bãi cát rộng và các vườn nho, đầm nuôi thủy sản truyền thống.',
                newNote: 'Trung tâm thể thao biển quốc tế (lướt ván diều Mỹ Hòa – Ninh Chữ), chuỗi resort ven biển và tuyến đường ven biển đẹp nhất Việt Nam.'
              },
              budgetRange: '2.800.000 – 4.800.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Khách sạn/Resort Ninh Chữ: 550.000 – 1.800.000đ/đêm',
                'Vé Tháp Po Klong Garai: 20.000đ/người; tham quan vườn nho Thái An miễn phí',
                'Trải nghiệm lướt ván diều / chèo SUP: 250.000 – 1.200.000đ; hải sản chợ Nại 180.000 – 320.000đ/người'
              ]
            },
            {
              id: 'vinh-hy',
              name: 'Vịnh Vĩnh Hy (Ninh Thuận / Khánh Hòa mới)',
              province: 'Khánh Hòa mới (Ninh Thuận cũ)',
              shortTag: 'Vịnh đẹp hoang sơ, gần VQG Núi Chúa & Hang Rái',
              image: 'images/nhatrang_vinhhy.jpg',
              beauty: 'Một trong 4 vịnh biển đẹp và nguyên sơ nhất Việt Nam, bao bọc bởi Vườn quốc gia Núi Chúa (Khu dự trữ sinh quyển thế giới) và thắng cảnh san hô cổ hóa thạch Hang Rái kỳ ảo.',
              culture: 'Đời sống ngư dân làng chài Vĩnh Hy hiền hòa, hệ sinh thái rừng khô hạn ven biển độc nhất Đông Nam Á và tuyến đường đèo DT702 uốn lượn sát biển.',
              cuisine: 'Tôm hùm xanh Vĩnh Hy, ốc mặt trăng, nhum nướng mỡ hành, cá mú đỏ hấp, bánh canh chả cá.',
              historyCompare: {
                oldEra: 'Trước 2012 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/nhatrang_vinhhy.jpg',
                oldNote: 'Làng chài nhỏ ẩn sâu sau dãy núi đá vôi khô hạn, đường vào hẹp và hầu như chưa có điện sáng đường.',
                newNote: 'Cung đường ven biển Vĩnh Hy – Bình Tiên mệnh danh đẹp nhất Việt Nam, tàu đáy kính ngắm san hô và siêu resort Amanoi.'
              },
              budgetRange: '3.000.000 – 5.500.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Tàu đáy kính ngắm san hô Vịnh Vĩnh Hy: 100.000 – 150.000đ/người (cano riêng 600–800k)',
                'Vé tham quan Hang Rái (VQG Núi Chúa): 40.000đ/người (gồm xe điện)',
                'Homestay/Khách sạn làng chài Vĩnh Hy: 450.000 – 1.200.000đ/đêm; hải sản bè nổi 250.000 – 450.000đ/người'
              ]
            },
            {
              id: 'bai-rang',
              name: 'Bãi Rạng (Mũi Né – Phan Thiết / Lâm Đồng mới)',
              province: 'Lâm Đồng mới (Bình Thuận cũ)',
              shortTag: 'Kết hợp dừa, đá & bãi tắm đẹp nhất khu Mũi Né',
              image: 'images/muine_honrom.jpg',
              beauty: 'Được mệnh danh là bãi tắm đẹp nhất thành phố Phan Thiết (cách trung tâm 15 km) với rặng dừa nghiêng soi bóng nước xanh, xen kẽ những rạn san hô chết và bãi đá tự nhiên tuyệt đẹp.',
              culture: 'Văn hóa làng chài Mũi Né, Tháp Chăm Pô Sah Inư, Lễ hội Nghinh Ông Quan Thánh Đế Quân và nghề làm nước mắm nhĩ Phan Thiết truyền thống 300 năm.',
              cuisine: 'Cá chuồn xanh nướng, lẩu thả Phan Thiết, bánh căn nước cá kho, gỏi cá mai, răng mực nướng.',
              historyCompare: {
                oldEra: '1995 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/muine_honrom.jpg',
                oldNote: 'Sự kiện Nhật thực toàn phần ngày 24/10/1995 đưa bãi dừa hoang sơ Mũi Né – Bãi Rạng tỏa sáng trên bản đồ du lịch thế giới.',
                newNote: 'Cao tốc Dầu Giây – Phan Thiết rút ngắn chỉ còn 2,5 giờ từ TP.HCM, "Thủ đô resort" chạy dọc con đường Nguyễn Đình Chiểu.'
              },
              budgetRange: '2.200.000 – 4.500.000 VNĐ / người (2N1Đ–3N2Đ)',
              serviceCosts: [
                'Xe limousine TP.HCM – Mũi Né (qua cao tốc): 220.000 – 320.000đ/lượt',
                'Resort/Khách sạn khu Bãi Rạng – Nguyễn Đình Chiểu: 650.000 – 2.200.000đ/đêm',
                'Ăn hải sản bờ kè Nguyễn Đình Chiểu / lẩu thả: 200.000 – 380.000đ/người'
              ]
            },
            {
              id: 'hon-rom',
              name: 'Biển Hòn Rơm (Mũi Né / Lâm Đồng mới)',
              province: 'Lâm Đồng mới (Bình Thuận cũ)',
              shortTag: 'Gắn với Đồi cát bay, cắm trại & ngắm hoàng hôn',
              image: 'images/muine_honrom.jpg',
              beauty: 'Cụm bãi tắm Thùy Trang, Hòn Rơm 1 & 2 uốn quanh ngọn núi nhỏ ven biển, nước trong không đá ngầm, sát Đồi Cát Bay Đỏ và cung đường trắng Bàu Trắng – lý tưởng cắm trại và đón hoàng hôn.',
              culture: 'Trải nghiệm xe Jeep địa hình chinh phục sa mạc cát Bàu Trắng, Suối Tiên cát đỏ – trắng kỳ ảo và đời sống kéo lưới làng chài Mũi Né lúc 5h30 sáng.',
              cuisine: 'Gỏi ốc giác, mực một nắng Phan Thiết, dông nướng muối ớt, bánh quai vạc, thanh long ruột đỏ.',
              historyCompare: {
                oldEra: 'Thập niên 1990 vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/muine_honrom.jpg',
                oldNote: 'Ngọn đồi phủ cỏ khô vàng rực như đống rơm khổng lồ vào mùa nắng, xung quanh toàn cát trắng hoang sơ.',
                newNote: 'Điểm glamping/cắm trại biển cực hot, tour xe Jeep bình minh/hoàng hôn và khu vui chơi thể thao cát sôi động.'
              },
              budgetRange: '2.000.000 – 3.800.000 VNĐ / người (2N1Đ–3N2Đ)',
              serviceCosts: [
                'Tour xe Jeep 4 điểm (Bàu Trắng – Đồi Cát Đỏ – Suối Tiên – Làng Chài): 550.000 – 650.000đ/xe (4–6 người)',
                'Thuê mô tô địa hình (ATV) leo đồi cát Bàu Trắng: 300.000 – 600.000đ/20 phút; trượt ván cát 30.000đ',
                'Khu cắm trại / resort ven biển Hòn Rơm: 450.000 – 1.400.000đ/đêm'
              ]
            }
          ]
        }
      ]
    },

    /* =========================================================================
       PHẦN III: BIỂN MIỀN NAM (7 BÃI BIỂN LỚN & NỔI TIẾNG NHẤT)
       ========================================================================= */
    {
      id: 'mien-nam',
      partLabel: 'PHẦN III • BIỂN MIỀN NAM',
      title: 'Biển Miền Nam',
      subtitle: '7 bãi biển lớn & nổi tiếng nhất khu vực Nam Bộ & giáp ranh Nam Trung Bộ',
      intro:
        'Tuyển chọn 7 bãi biển trứ danh nhất phương Nam — từ thiên đường nắng gió Mũi Né, đảo ngọc Phú Quốc (Bãi Trường, Bãi Dài), đô thị biển Vũng Tàu (Bãi Sau – Bãi Trước), rừng biển Hồ Tràm – Hồ Cốc, đảo huyền thoại Đầm Trầu (Côn Đảo) đến biển Ba Động đậm sắc thái Tây Nam Bộ.',
      heroImage: 'images/phuquoc_condao.jpg',
      accent: '#0369A1',
      groups: [
        {
          id: 'nam-7-bai-lon',
          title: 'Tổng hợp 7 bãi biển lớn & nổi tiếng nhất Miền Nam',
          badge: '7 biểu tượng biển phương Nam • Quanh năm nắng ấm',
          summary: 'Tập trung tại khu vực Nam Bộ và dải biển giáp ranh quen thuộc với du khách phương Nam: biển ấm quanh năm, hải sản trù phú và tín ngưỡng Nghinh Ông đặc sắc.',
          beaches: [
            {
              id: 'mn-mui-ne',
              name: 'Mũi Né (Lâm Đồng mới / giáp ranh Nam Bộ)',
              province: 'Lâm Đồng mới (Bình Thuận cũ)',
              shortTag: 'Thủ đô resort, đồi cát bay & lướt ván diều',
              image: 'images/muine_honrom.jpg',
              beauty: 'Điểm hẹn biển số 1 từ TP.HCM chỉ 2,5 giờ qua cao tốc: bãi biển dài ôm trọn hàng dừa xanh, đồi cát vàng rực như tiểu sa mạc và gió biển lý tưởng cho thể thao lướt ván diều quốc tế.',
              culture: 'Làng chài Mũi Né rực rỡ hàng trăm thuyền thúng mỗi sáng, Tháp Chăm Pô Sah Inư, Bảo tàng Làng Chài Xưa tái hiện 300 năm nghề nước mắm Phan Thiết.',
              cuisine: 'Lẩu thả Mũi Né, gỏi cá mai, bánh căn, bánh rế, hải sản tươi sống bờ kè Nguyễn Đình Chiểu.',
              historyCompare: {
                oldEra: '1995 vs 2026',
                oldImage: 'images/thanhhoa_xua.jpg',
                newImage: 'images/muine_honrom.jpg',
                oldNote: 'Làng chài hẻo lánh bên mũi đất tránh bão, chỉ nổi lên sau kỳ Nhật thực toàn phần năm 1995.',
                newNote: 'Khu du lịch quốc gia Mũi Né đẳng cấp quốc tế với cao tốc thông suốt và hàng trăm resort sát bãi biển.'
              },
              budgetRange: '2.200.000 – 4.500.000 VNĐ / người (2N1Đ–3N2Đ)',
              serviceCosts: [
                'Xe limousine TP.HCM – Mũi Né: 220.000 – 320.000đ/lượt',
                'Resort ven biển Mũi Né: 700.000 – 2.500.000đ/đêm',
                'Tour xe Jeep đồi cát – Suối Tiên: 550.000 – 650.000đ/xe; Vé Bảo tàng Làng Chài Xưa: 100.000đ'
              ]
            },
            {
              id: 'bai-truong-phu-quoc',
              name: 'Bãi Trường (Phú Quốc – An Giang mới)',
              province: 'An Giang mới (Kiên Giang cũ)',
              shortTag: 'Bãi biển dài nhất đảo ngọc (~20 km), ngắm hoàng hôn cực phẩm',
              image: 'images/phuquoc_condao.jpg',
              beauty: 'Trải dài gần 20 km dọc bờ Tây đảo Phú Quốc từ Dinh Cậu đến Khóe Tàu Rũ, cát vàng mịn lấp lánh dưới nắng chiều – nơi ngắm hoàng hôn đỏ rực trên vịnh Thái Lan đẹp bậc nhất Việt Nam.',
              culture: 'Dinh Cậu linh thiêng (Lễ hội Dinh Cậu 15–16/10 ÂL), Đình Thần Nguyễn Trung Trực và nghề làm nước mắm nhà thùng Phú Quốc hơn 200 năm (Di sản phi vật thể quốc gia).',
              cuisine: 'Gỏi cá trích cuốn rau rừng chấm mắm nhĩ, bún quậy Kiến Xây, bún kèn, ghẹ Hàm Ninh, nhum biển nướng.',
              historyCompare: {
                oldEra: 'Thập niên 1990 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/phuquoc_condao.jpg',
                oldNote: 'Dải cát vàng dài hun hút chỉ có vài nhà nghỉ mái lá, đường đất đỏ và bãi đậu thuyền câu mực truyền thống.',
                newNote: 'Đại lộ tỷ đô tập trung chuỗi resort 5★ quốc tế (InterContinental, Regent, Pullman), Sunset Sanato và chợ đêm sôi động.'
              },
              budgetRange: '4.500.000 – 8.500.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Vé máy bay khứ hồi TP.HCM/Hà Nội – Phú Quốc: 1.800.000 – 3.500.000đ (tàu cao tốc Rạch Giá 330k/lượt)',
                'Khách sạn/Resort Bãi Trường: 700.000 – 3.500.000đ/đêm',
                'Vé cáp treo Hòn Thơm + Công viên nước Aquatopia (kết hợp Nam đảo): 650.000đ/người; tour 3 đảo 550.000 – 750.000đ'
              ]
            },
            {
              id: 'bai-dai-phu-quoc',
              name: 'Bãi Dài (Phú Quốc – An Giang mới)',
              province: 'An Giang mới (Kiên Giang cũ)',
              shortTag: 'Bờ cát vàng nguyên sơ phía Bắc đảo, kết nối tổ hợp giải trí',
              image: 'images/phuquoc_condao.jpg',
              beauty: 'Nằm ở phía Tây Bắc đảo Phú Quốc, từng được BBC và ABC News vinh danh top bãi biển hoang sơ đẹp nhất hành tinh với 15 km cát vàng óng, rặng dương xanh mát và hướng nhìn ra Hòn Đồi Mồi.',
              culture: 'Mũi Gành Dầu nhìn sang hải phận nước bạn, Đền thờ Anh hùng dân tộc Nguyễn Trung Trực và không gian diễn xướng Tinh hoa Việt Nam tại Bắc đảo.',
              cuisine: 'Gỏi cá trích, còi biên mai nướng muối ớt, cá sòng nướng, nấm tràm Phú Quốc và hồ tiêu chín đỏ.',
              historyCompare: {
                oldEra: 'Trước 2014 vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/phuquoc_condao.jpg',
                oldNote: 'Cung đường đất đỏ xuyên rừng nguyên sinh dẫn tới bãi biển vắng lặng không bóng người ở Bắc đảo.',
                newNote: 'Tổ hợp Phú Quốc United Center (Grand World, VinWonders, Vinpearl Safari) bên bờ biển xanh trong sạch đẹp.'
              },
              budgetRange: '4.800.000 – 9.000.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Xe buýt điện VinBus miễn phí nối sân bay – Dương Đông – Bãi Dài Bắc đảo',
                'Vé Vinpearl Safari (650.000đ) / VinWonders (950.000đ) / Combo 1.350.000đ/người',
                'Resort 5★ Bãi Dài: 2.000.000 – 5.000.000đ/đêm; homestay/mini hotel Grand World: 600.000 – 1.200.000đ/đêm'
              ]
            },
            {
              id: 'vung-tau',
              name: 'Bãi Sau – Bãi Trước (Vũng Tàu – TP.HCM mới)',
              province: 'TP. Hồ Chí Minh (Bà Rịa - Vũng Tàu cũ)',
              shortTag: 'Cụm bãi biển biểu tượng gần TP.HCM nhất, sôi động ngày đêm',
              image: 'images/vungtau_hotram.jpg',
              beauty: 'Bãi Sau (Thùy Vân) dài gần 8 km sóng êm, cát mịn lý tưởng tắm biển; Bãi Trước (Tầm Dương) uốn lượn ôm lấy Núi Lớn – Núi Nhỏ là nơi ngắm hoàng hôn và ánh đèn phố biển lung linh.',
              culture: 'Lễ hội Nghinh Ông Thắng Tam (16–18/8 ÂL – Di sản phi vật thể quốc gia), Tượng Chúa Kitô Vua dang tay trên đỉnh Núi Nhỏ, Hải đăng Vũng Tàu (1862) và Bạch Dinh cổ kính.',
              cuisine: 'Bánh khọt Gốc Vú Sữa, lẩu cá đuối Hoàng Minh, bánh bông lan trứng muối, hải sản chợ Xóm Lưới.',
              historyCompare: {
                oldEra: 'Đầu thế kỷ XX vs 2026',
                oldImage: 'images/haiphong_xua.jpg',
                newImage: 'images/vungtau_hotram.jpg',
                oldNote: 'Bãi nghỉ mát Cap Saint-Jacques thời Pháp với Bạch Dinh trên sườn núi và bãi dừa tự nhiên ven vịnh.',
                newNote: 'Đại dự án chỉnh trang công viên Bãi Sau Thùy Vân hiện đại bậc nhất, tàu cao tốc từ Bến Bạch Đằng và cao tốc Biên Hòa – Vũng Tàu.'
              },
              budgetRange: '1.200.000 – 2.600.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe limousine TP.HCM – Vũng Tàu: 160.000 – 220.000đ/lượt (~2 giờ); tàu cao tốc Greenlines: 320.000đ/lượt',
                'Khách sạn gần Bãi Sau: 450.000 – 1.400.000đ/đêm (cuối tuần tăng ~30%)',
                'Hải sản chợ Xóm Lưới + công chế biến: 200.000 – 350.000đ/người; tham quan Tượng Chúa & Hải đăng: miễn phí'
              ]
            },
            {
              id: 'ho-tram-ho-coc',
              name: 'Hồ Tràm – Hồ Cốc (TP.HCM mới)',
              province: 'TP. Hồ Chí Minh (Bà Rịa - Vũng Tàu cũ)',
              shortTag: 'Rừng nguyên sinh nối liền biển xanh, thủ phủ nghỉ dưỡng cao cấp',
              image: 'images/vungtau_hotram.jpg',
              beauty: 'Dải biển nguyên sơ dài hơn 30 km nằm giữa Long Hải và Bình Châu, một bên là rừng nguyên sinh Bình Châu – Phước Bửu 11.000 ha, một bên là biển xanh trong, cát mịn và cầu ngắm biển Hamptons Pier dài 270 m.',
              culture: 'Văn hóa ngư dân ven biển Xuyên Mộc, suối khoáng nóng thiên nhiên Bình Châu và nhịp sống nghỉ dưỡng xanh bền vững gần đô thị lớn.',
              cuisine: 'Hàu sống Long Sơn, mực một nắng Hồ Tràm, bạch tuộc nướng sa tế, ghẹ hấp tại chợ lưới Bến Cát.',
              historyCompare: {
                oldEra: 'Trước 2010 vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/vungtau_hotram.jpg',
                oldNote: 'Dải biển hoang sơ rợp rừng tràm và phi lao, đường ven biển nhỏ chủ yếu dành cho dân phượt cắm trại.',
                newNote: 'Thủ phủ resort 5★ (The Grand Ho Tram, Melia, InterContinental), cầu đi bộ ra biển Hamptons Pier và sân golf top thế giới.'
              },
              budgetRange: '2.000.000 – 5.200.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe đưa đón resort / limousine từ TP.HCM: 180.000 – 280.000đ/lượt (~2,5 giờ)',
                'Resort 4–5★ Hồ Tràm: 1.800.000 – 4.500.000đ/đêm (homestay/glamping Hồ Cốc: 600.000 – 1.200.000đ)',
                'Tắm khoáng nóng Minera Bình Châu: 250.000 – 500.000đ/người; tham quan cầu Hamptons Pier: miễn phí'
              ]
            },
            {
              id: 'dam-trau-con-dao',
              name: 'Bãi Đầm Trầu (Côn Đảo – TP.HCM mới)',
              province: 'TP. Hồ Chí Minh (Côn Đảo)',
              shortTag: 'Bãi cát vàng cánh cung, ngắm máy bay hạ cánh sát đầu',
              image: 'images/phuquoc_condao.jpg',
              beauty: 'Được tạp chí Travel + Leisure xếp vào top 25 bãi biển đẹp nhất thế giới: bờ cát vàng mịn hình cánh cung ôm lấy nước biển xanh ngọc bích, sát đường băng sân bay Cỏ Ống tạo trải nghiệm ngắm máy bay sà thấp qua đầu cực ấn tượng.',
              culture: 'Vùng đất thiêng lịch sử với Hệ thống Nhà tù Côn Đảo, Nghĩa trang Hàng Dương (viếng mộ Cô Sáu), Miếu Bà Phi Yến, Miếu Hoàng Tử Cải và tour bảo tồn rùa biển đẻ trứng tại Hòn Bảy Cạnh.',
              cuisine: 'Ốc vú nàng, cua mặt trăng, cá mú đỏ, cháo hàu Côn Đảo và mứt hạt bàng đặc sản làm quà.',
              historyCompare: {
                oldEra: 'Trước 1975 vs 2026',
                oldImage: 'images/quangninh_xua.jpg',
                newImage: 'images/phuquoc_condao.jpg',
                oldNote: 'Hòn đảo biệt lập giữa trùng khơi mang ký ức bi tráng của lịch sử đấu tranh giành độc lập dân tộc.',
                newNote: 'Thiên đường du lịch sinh thái – tâm linh hàng đầu châu Á với hệ sinh thái biển bảo tồn nghiêm ngặt và đường bay/tàu cao tốc thuận tiện.'
              },
              budgetRange: '4.500.000 – 8.000.000 VNĐ / người (3N2Đ)',
              serviceCosts: [
                'Tàu cao tốc Trần Đề (Cần Thơ/Sóc Trăng) – Côn Đảo: 390.000 – 450.000đ/lượt (~2,5 giờ); máy bay khứ hồi: 2,8–4,5tr',
                'Khách sạn/Homestay Côn Đảo: 600.000 – 1.800.000đ/đêm (resort 5★ từ 4tr)',
                'Cano ra Hòn Bảy Cạnh xem rùa đẻ trứng (T4–T10): 700.000 – 1.200.000đ/người; thuê xe máy 150.000đ/ngày'
              ]
            },
            {
              id: 'ba-dong',
              name: 'Biển Ba Động (Vĩnh Long mới / Trà Vinh cũ)',
              province: 'Vĩnh Long mới (Trà Vinh cũ)',
              shortTag: 'Bãi biển đặc trưng ĐBSCL, hàng phi lao & cánh đồng điện gió',
              image: 'images/vungtau_hotram.jpg',
              beauty: 'Một trong số ít bãi biển có bãi cát dài hơn 10 km của vùng Đồng bằng sông Cửu Long, nổi bật với những động cát tự nhiên đổi hình theo gió, rừng phi lao xanh rì và hàng trụ điện gió khổng lồ vươn ra biển Đông.',
              culture: 'Giao thoa văn hóa đặc sắc Khmer – Kinh – Hoa với hệ thống hơn 140 ngôi chùa Khmer cổ kính, Lễ hội Ok Om Bok (đua ghe ngo) và di tích Bến tiếp nhận vũ khí Cồn Tàu lịch sử.',
              cuisine: 'Nghêu biển Ba Động hấp sả, chù ụ rang me (đặc sản độc nhất vùng bãi bồi), bún nước lèo Trà Vinh, bánh tét Trà Cuôn, dừa sáp Cầu Kè.',
              historyCompare: {
                oldEra: 'Đầu thế kỷ XX vs 2026',
                oldImage: 'images/hungyen_xua.jpg',
                newImage: 'images/vungtau_hotram.jpg',
                oldNote: 'Người Pháp từng xây dựng khu nghỉ dưỡng ven 3 động cát tự nhiên ("Ba Động") giữa rừng phi lao ven cửa Định An.',
                newNote: 'Cánh đồng điện gió ngoài khơi Đông Hải – Duyên Hải hiện đại tạo khung cảnh check-in độc đáo bậc nhất miền Tây.'
              },
              budgetRange: '1.100.000 – 2.000.000 VNĐ / người (2N1Đ)',
              serviceCosts: [
                'Xe khách TP.HCM – Trà Vinh – Duyên Hải: 150.000 – 220.000đ/lượt',
                'Nhà nghỉ/Khách sạn Khu du lịch Biển Ba Động: 300.000 – 700.000đ/đêm',
                'Hải sản tươi sống (chù ụ, nghêu, tôm tít) giá cực bình dân: 150.000 – 260.000đ/người; chụp ảnh điện gió miễn phí'
              ]
            }
          ]
        }
      ]
    }
  ];

  // Helper: flatten all 46 beaches for quick lookup & chatbot
  const ALL_BEACHES = [];
  REGIONS_3_PARTS.forEach((reg) => {
    reg.groups.forEach((grp) => {
      grp.beaches.forEach((b) => {
        ALL_BEACHES.push(
          Object.assign({}, b, {
            regionId: reg.id,
            regionTitle: reg.title,
            groupTitle: grp.title
          })
        );
      });
    });
  });

  // 8 Câu chuyện "Dấu Ấn Xưa & Nay" tiêu biểu trải dài cả 3 miền Bắc – Trung – Nam
  const BEFORE_AFTER_STORIES = [
    {
      id: 'ha-long-1991',
      province: 'Quảng Ninh • Miền Bắc',
      shortTitle: 'Hạ Long – Bãi Cháy',
      eraTag: '1991 vs 2026',
      oldLabel: 'XƯA (1991)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/quangninh_xua.jpg',
      newImage: 'images/hero_halong_cover.jpg',
      oldSummary: 'Năm 1991, bến phà Hòn Gai – Bãi Cháy tấp nập, nhà thấp tầng men triền đồi và thuyền buồm gỗ nâu xuôi ngược vịnh.',
      newSummary: 'Năm 2026, cầu Bãi Cháy dây văng, cảng tàu khách quốc tế, tổ hợp Sun World và đội du thuyền 5 sao phủ sóng di sản UNESCO.',
      credit: 'Ảnh minh họa AI & ảnh bìa tư liệu nhóm • Tham khảo: Báo Quảng Ninh & VnExpress',
      sourceUrl: 'https://baoquangninh.vn/vinh-ha-long-xua-va-nay-3193205.html',
      sourceText: 'Xem bài tư liệu Vịnh Hạ Long xưa & nay'
    },
    {
      id: 'do-son-100',
      province: 'TP. Hải Phòng • Miền Bắc',
      shortTitle: 'Đồ Sơn – Cát Bà',
      eraTag: '>100 năm vs 2026',
      oldLabel: 'XƯA (>100 NĂM)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/haiphong_xua.jpg',
      newImage: 'images/haiphong_nay.jpg',
      oldSummary: 'Đầu thế kỷ XX, Đồ Sơn là khu nghỉ mát thời Pháp với biệt thự cổ trên đồi thông và xóm chài Bến Thốc; Cát Bà còn đò gỗ nhỏ.',
      newSummary: 'Hôm nay là tổ hợp Đồi Rồng Dragon Ocean, cao tốc Hà Nội – Hải Phòng 1,5 giờ và cáp treo vượt biển nối thẳng ra đảo ngọc Cát Bà.',
      credit: 'Ảnh minh họa AI • Tham khảo: Báo Hải Phòng & VnExpress',
      sourceUrl: 'https://vnexpress.net/do-son-xua-va-nay-3766452.html',
      sourceText: 'Xem tư liệu Đồ Sơn hơn 100 năm trước'
    },
    {
      id: 'hai-ly-1797',
      province: 'Ninh Bình • Miền Bắc',
      shortTitle: 'Nhà thờ đổ Hải Lý',
      eraTag: '1797 vs 2026',
      oldLabel: 'XƯA (1797)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/ninhbinh_xua.jpg',
      newImage: 'images/ninhbinh_nay.jpg',
      oldSummary: 'Giáo xứ Xương Điền lập năm 1797 nằm sâu trong đất liền, xung quanh là làng chài trù phú và cánh đồng muối trải dài.',
      newSummary: 'Sau 3 lần di dời vì biển xâm thực, khung tháp chuông 27 m đứng sừng sững sát mép sóng trở thành "trạm gác thời gian" độc bản.',
      credit: 'Ảnh minh họa AI • Tham khảo: Báo Dân Việt & Báo Nhân Dân',
      sourceUrl: 'https://danviet.vn/nha-tho-do-hai-ly-tram-gac-thoi-gian-ben-bo-bien-nam-dinh-20230415101122345.htm',
      sourceText: 'Xem tư liệu Nhà thờ đổ Hải Lý'
    },
    {
      id: 'sam-son-1906',
      province: 'Thanh Hóa • Bắc Trung Bộ',
      shortTitle: 'Sầm Sơn – Cửa Lò',
      eraTag: '1906 vs 2026',
      oldLabel: 'XƯA (1906)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/thanhhoa_xua.jpg',
      newImage: 'images/thanhhoa_nay.jpg',
      oldSummary: 'Năm 1906, người Pháp khai mở khu nghỉ mát Mũi Gầm; ngư dân ra khơi bằng bè mảng tre dưới chân núi Trường Lệ.',
      newSummary: 'Năm 2026 bừng sáng với Quảng trường biển 15 ha, công viên nước Sun World Sầm Sơn và bãi biển Cửa Lò giải tỏa thoáng sạch.',
      credit: 'Ảnh minh họa AI • Tham khảo: Báo Thanh Hóa & Wikimedia Commons',
      sourceUrl: 'https://baothanhhoa.vn/sam-son-xua-va-nay-161824.htm',
      sourceText: 'Xem tư liệu Sầm Sơn xưa & nay'
    },
    {
      id: 'my-khe-hoi-an',
      province: 'TP. Đà Nẵng • Miền Trung',
      shortTitle: 'Mỹ Khê – An Bàng',
      eraTag: '1980s vs 2026',
      oldLabel: 'XƯA (1980s)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/haiphong_xua.jpg',
      newImage: 'images/danang_mykhe.jpg',
      oldSummary: 'Bờ biển Đà Nẵng – Hội An xưa còn hoang vắng, ngăn cách bởi sông Hàn chưa có cầu và chủ yếu là thuyền thúng đánh cá gần bờ.',
      newSummary: 'Biển Mỹ Khê lọt top quyến rũ nhất hành tinh (Forbes), kết nối Phố cổ Hội An – An Bàng – Cù Lao Chàm thành dải đô thị biển hàng đầu.',
      credit: 'Ảnh minh họa AI • Tham khảo: Cục Du lịch QG & Forbes',
      sourceUrl: 'https://vietnamtourism.gov.vn/',
      sourceText: 'Xem tư liệu Cục Du lịch Quốc gia Việt Nam'
    },
    {
      id: 'ky-co-ghenh-da-dia',
      province: 'Gia Lai – Đắk Lắk • Nam Trung Bộ',
      shortTitle: 'Kỳ Co – Ghềnh Đá Đĩa',
      eraTag: 'Trước 2015 vs 2026',
      oldLabel: 'XƯA (<2015)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/quangninh_xua.jpg',
      newImage: 'images/phuyen_ghenhdadia.jpg',
      oldSummary: 'Kỳ Co và Ghềnh Đá Đĩa từng là những thắng cảnh hoang sơ nằm cuối con đường đất đỏ, ít người ngoài địa phương đặt chân tới.',
      newSummary: 'Trở thành bộ đôi biểu tượng du lịch Nam Trung Bộ cùng cầu Thị Nại, Tháp Nghinh Phong và tour cano lặn san hô chuyên nghiệp.',
      credit: 'Ảnh minh họa AI • Tham khảo: Báo Lao Động & VnExpress',
      sourceUrl: 'https://vietnamtourism.gov.vn/',
      sourceText: 'Xem tư liệu Du lịch Nam Trung Bộ'
    },
    {
      id: 'mui-ne-1995',
      province: 'Lâm Đồng mới • Nam Trung Bộ / Nam',
      shortTitle: 'Mũi Né – Bãi Rạng',
      eraTag: '1995 vs 2026',
      oldLabel: 'XƯA (1995)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/thanhhoa_xua.jpg',
      newImage: 'images/muine_honrom.jpg',
      oldSummary: 'Trước năm 1995, Mũi Né – Bãi Rạng là làng chài hẻo lánh bên đồi cát trắng, chỉ thực sự thức giấc sau kỳ Nhật thực toàn phần 24/10/1995.',
      newSummary: 'Năm 2026 trở thành "Thủ đô resort" và trung tâm lướt ván diều quốc tế, kết nối cao tốc chỉ 2,5 giờ từ TP.HCM.',
      credit: 'Ảnh minh họa AI • Tham khảo: Cổng thông tin Du lịch Việt Nam',
      sourceUrl: 'https://vietnamtourism.gov.vn/',
      sourceText: 'Xem tư liệu 30 năm du lịch Mũi Né'
    },
    {
      id: 'vung-tau-phu-quoc',
      province: 'TP.HCM & An Giang mới • Miền Nam',
      shortTitle: 'Vũng Tàu – Phú Quốc – Côn Đảo',
      eraTag: '1990s vs 2026',
      oldLabel: 'XƯA (1990s)',
      newLabel: 'NAY (2026)',
      oldImage: 'images/hungyen_xua.jpg',
      newImage: 'images/phuquoc_condao.jpg',
      oldSummary: 'Bãi Trường, Bãi Dài Phú Quốc xưa là đường đất đỏ xuyên rừng; Hồ Tràm rợp rừng tràm hoang sơ và Côn Đảo biệt lập ngoài trùng khơi.',
      newSummary: 'Năm 2026 bứt phá với cáp treo Hòn Thơm, công viên Bãi Sau Vũng Tàu, cầu biển Hamptons Hồ Tràm và du lịch sinh thái Côn Đảo.',
      credit: 'Ảnh minh họa AI • Tham khảo: Báo Tuổi Trẻ & VnExpress',
      sourceUrl: 'https://vietnamtourism.gov.vn/',
      sourceText: 'Xem tư liệu Du lịch Biển Phương Nam'
    }
  ];

  // 8 Thẻ Văn hóa, Lễ hội & Ẩm thực Bắc – Trung – Nam (Bento Grid & Fan)
  const CULTURE_BENTO_ITEMS = [
    {
      id: 'bento-tra-co-quan-lan',
      category: 'le-hoi',
      categoryLabel: 'Lễ hội Di sản',
      province: 'Quảng Ninh • Miền Bắc',
      title: 'Lễ hội Đình Trà Cổ & Thương cảng cổ Vân Đồn',
      timing: 'Tháng 5–6 Âm lịch',
      shortDesc: 'Di sản phi vật thể quốc gia gắn với tục thi "Ông Voi" và đua thuyền tưởng nhớ Trần Khánh Dư.',
      fullStory: 'Đình Trà Cổ lưu giữ lời truyền khẩu "Người Trà Cổ, tổ Đồ Sơn", còn Đình Quan Lạn tái hiện chiến thắng Vân Đồn trên bến thương cảng quốc tế cổ nhất Đại Việt (1149).',
      tip: 'Thưởng thức chả mực Hạ Long, sá sùng Quan Lạn và cù kỳ hấp ngay tại đảo.',
      image: 'images/quangninh_nay.jpg',
      credit: 'Ảnh minh họa AI • Tư liệu: Báo Quảng Ninh'
    },
    {
      id: 'bento-choi-trau-cai-beo',
      category: 'le-hoi',
      categoryLabel: 'Lễ hội Di sản',
      province: 'TP. Hải Phòng • Miền Bắc',
      title: 'Lễ hội Chọi trâu Đồ Sơn & Làng chài Cái Bèo',
      timing: '9/8 Âm lịch',
      shortDesc: 'Nghi lễ cầu ngư thượng võ vùng biển đất Cảng kết nối di chỉ khảo cổ Cái Bèo 6.000–7.000 năm.',
      fullStory: 'Gồm nghi lễ rước nước tại Đền Nghè, lễ tế thần Điểm Tước và vòng đấu trang trọng; liền kề ngoài đảo là Vịnh Lan Hạ và di chỉ Văn hóa Cái Bèo cổ xưa nhất biển đảo Việt Nam.',
      tip: 'Kết hợp thăm Bến K15, Đền Bà Đế và thưởng thức bánh đa cua, nem cua bể, tu hài nướng.',
      image: 'images/haiphong_nay.jpg',
      credit: 'Ảnh minh họa AI • Tư liệu: Báo Hải Phòng'
    },
    {
      id: 'bento-hai-ly-bac-trach',
      category: 'di-tich',
      categoryLabel: 'Di tích Kiến trúc',
      province: 'Hưng Yên & Ninh Bình • Miền Bắc',
      title: 'Nhà thờ đổ Hải Lý (1797) & Nhà thờ Bác Trạch 61 m',
      timing: 'Quanh năm',
      shortDesc: 'Hai công trình kiến trúc ven biển độc nhất miền Bắc bên chòi canh ngao Đồng Châu và đồng muối.',
      fullStory: 'Nhà thờ đổ Hải Lý sau 3 lần di dời vì biển xâm thực trở thành "trạm gác thời gian" sát mép sóng; phía Bắc là Nhà thờ Bác Trạch (Hưng Yên) kiến trúc Gothic tháp chuông 61 m.',
      tip: 'Săn bình minh 5h30 tại Đồng Châu hoặc Hải Lý rồi thưởng thức ngao hấp và nem nắm Giao Thủy.',
      image: 'images/ninhbinh_nay.jpg',
      credit: 'Ảnh minh họa AI • Tư liệu: Báo Dân Việt'
    },
    {
      id: 'bento-hoang-sa-ly-son',
      category: 'le-hoi',
      categoryLabel: 'Lễ hội Di sản',
      province: 'Quảng Ngãi • Miền Trung',
      title: 'Lễ Khao lề thế lính Hoàng Sa trên đảo Lý Sơn',
      timing: 'Tháng 3 Âm lịch',
      shortDesc: 'Nghi lễ thiêng liêng tri ân đội hùng binh Hoàng Sa vượt sóng giữ chủ quyền biển đảo.',
      fullStory: 'Di sản văn hóa phi vật thể quốc gia tổ chức tại Đình làng An Vĩnh, An Hải với nghi thức thả thuyền câu mô hình mang theo lễ vật ra biển Đông, gợi nhớ lịch sử chủ quyền từ thế kỷ XVII.',
      tip: 'Kết hợp thăm Cổng Tò Vò, lặn san hô Đảo Bé và thưởng thức gỏi tỏi Lý Sơn – cua huỳnh đế.',
      image: 'images/quynhon_kyco.jpg',
      credit: 'Ảnh minh họa AI • Tư liệu: Di sản Văn hóa QG'
    },
    {
      id: 'bento-hoi-an-ponagar',
      category: 'di-tich',
      categoryLabel: 'Di tích Kiến trúc',
      province: 'Đà Nẵng – Khánh Hòa • Miền Trung',
      title: 'Phố cổ Hội An, Ghềnh Đá Đĩa & Tháp Bà Ponagar',
      timing: 'Quanh năm & Tháng 3 ÂL',
      shortDesc: 'Giao thoa văn hóa biển Chăm Pa – Đại Việt từ Hội An, Cù Lao Chàm đến Nha Trang – Ninh Chữ.',
      fullStory: 'Miền Trung lưu giữ trầm tích văn hóa biển lộng lẫy: Phố cổ Hội An đêm rằm hoa đăng, Ghềnh Đá Đĩa bazan Phú Yên, Tháp Bà Ponagar – Po Klong Garai cùng Lễ hội Katê.',
      tip: 'Trải nghiệm Tàu hỏa Di sản Huế – Đà Nẵng qua vịnh Lăng Cô và thưởng thức mì Quảng, cao lầu, bún sứa.',
      image: 'images/danang_mykhe.jpg',
      credit: 'Ảnh minh họa AI • Tư liệu: UNESCO & Cục Du lịch QG'
    },
    {
      id: 'bento-nghinh-ong-nam',
      category: 'le-hoi',
      categoryLabel: 'Lễ hội Di sản',
      province: 'TP.HCM – Phú Quốc – Ba Động • Miền Nam',
      title: 'Lễ hội Nghinh Ông Thắng Tam & Đình Nguyễn Trung Trực',
      timing: 'Tháng 8 & Tháng 10 ÂL',
      shortDesc: 'Tín ngưỡng thờ cá Ông Nam Hải rực rỡ cờ hoa từ Vũng Tàu, Côn Đảo, Phú Quốc đến biển Ba Động.',
      fullStory: 'Lễ hội Nghinh Ông Thắng Tam (16–18/8 ÂL) quy tụ hàng trăm tàu cá rước Ông trên biển; tại Phú Quốc còn có Lễ hội Dinh Cậu, Đình Nguyễn Trung Trực và nghề nước mắm nhà thùng 200 năm.',
      tip: 'Kết hợp viếng Nghĩa trang Hàng Dương Côn Đảo hoặc thăm chùa Khmer & điện gió biển Ba Động.',
      image: 'images/vungtau_hotram.jpg',
      credit: 'Ảnh minh họa AI • Tư liệu: Di sản Văn hóa QG'
    },
    {
      id: 'bento-am-thuc-bac-trung',
      category: 'am-thuc',
      categoryLabel: 'Ẩm thực Đặc sản',
      province: 'Miền Bắc & Miền Trung',
      title: 'Chả mực Hạ Long, Mực nhảy Cửa Lò & Lẩu thả Mũi Né',
      timing: '40k – 350k / suất',
      shortDesc: 'Vị giác dọc miền Bắc – Trung: sá sùng, bánh đa cua, bánh xèo tôm nhảy Quy Nhơn, mắt cá ngừ Phú Yên.',
      fullStory: 'Mỗi dải biển mang hương vị bản địa không trùng lặp: Miền Bắc thanh ngọt với chả mực giã tay, ngao Đồng Châu; Miền Trung đậm đà với mực nhảy Cửa Lò, sò huyết Ô Loan, bún sứa Nha Trang và lẩu thả Mũi Né.',
      tip: 'Ăn hải sản tại chợ sớm làng chài (Chợ Vồ Sầm Sơn, Nhơn Lý, Mũi Né) để có đồ tươi và giá mềm nhất.',
      image: 'images/muine_honrom.jpg',
      credit: 'Ảnh minh họa AI • Bản đồ Ẩm thực Biển Việt Nam'
    },
    {
      id: 'bento-am-thuc-nam',
      category: 'am-thuc',
      categoryLabel: 'Ẩm thực Đặc sản',
      province: 'Miền Nam',
      title: 'Gỏi cá trích Phú Quốc, Bánh khọt Vũng Tàu & Chù ụ Ba Động',
      timing: '50k – 450k / suất',
      shortDesc: 'Hương vị phóng khoáng phương Nam: bún quậy Kiến Xây, lẩu cá đuối, ốc vú nàng Côn Đảo và nghêu Ba Động.',
      fullStory: 'Biển phương Nam trù phú quanh năm tạo nên thực đơn nức tiếng: gỏi cá trích cuốn rau rừng chấm mắm nhĩ Phú Quốc, bánh khọt giòn rụm Vũng Tàu, cua mặt trăng Côn Đảo và chù ụ rang me Ba Động.',
      tip: 'Mua nước mắm nhà thùng Phú Quốc, tiêu chín đỏ hoặc mứt hạt bàng Côn Đảo làm quà chuẩn vị.',
      image: 'images/phuquoc_condao.jpg',
      credit: 'Ảnh minh họa AI • Ẩm thực Biển Phương Nam'
    }
  ];

  // 12 Thẻ ảnh Bắc – Trung – Nam cho Vòng xoay 3D & Lưới Isometric trên Trang Chủ
  const RING_GALLERY = [
    { title: 'Vịnh Hạ Long – Bãi Cháy', region: 'Quảng Ninh (Bắc)', tag: 'Miền Bắc', image: 'images/hero_halong_cover.jpg' },
    { title: 'Trà Cổ 17 km & Đảo Cô Tô', region: 'Quảng Ninh (Bắc)', tag: 'Miền Bắc', image: 'images/quangninh_nay.jpg' },
    { title: 'Đồ Sơn & Đảo Cát Bà', region: 'Hải Phòng (Bắc)', tag: 'Miền Bắc', image: 'images/haiphong_nay.jpg' },
    { title: 'Đồng Châu – Cồn Vành – Cồn Đen', region: 'Hưng Yên (Bắc)', tag: 'Miền Bắc', image: 'images/hungyen_nay.jpg' },
    { title: 'Quất Lâm – Hải Thịnh – Thịnh Long', region: 'Ninh Bình (Bắc)', tag: 'Miền Bắc', image: 'images/ninhbinh_nay.jpg' },
    { title: 'Sầm Sơn – Hải Hòa – Bãi Đông', region: 'Thanh Hóa (Bắc)', tag: 'Miền Bắc', image: 'images/thanhhoa_nay.jpg' },
    { title: 'Mỹ Khê – An Bàng – Lăng Cô', region: 'Huế – Đà Nẵng (Trung)', tag: 'Miền Trung', image: 'images/danang_mykhe.jpg' },
    { title: 'Đảo Lý Sơn & Kỳ Co – Eo Gió', region: 'Quảng Ngãi – Gia Lai (Trung)', tag: 'Miền Trung', image: 'images/quynhon_kyco.jpg' },
    { title: 'Ghềnh Đá Đĩa – Vũng Rô', region: 'Phú Yên / Đắk Lắk (Trung)', tag: 'Miền Trung', image: 'images/phuyen_ghenhdadia.jpg' },
    { title: 'Bãi Dài – Hòn Tằm – Vĩnh Hy', region: 'Khánh Hòa (Trung)', tag: 'Miền Trung', image: 'images/nhatrang_vinhhy.jpg' },
    { title: 'Mũi Né – Bãi Rạng – Hòn Rơm', region: 'Lâm Đồng mới (Trung–Nam)', tag: 'Miền Nam', image: 'images/muine_honrom.jpg' },
    { title: 'Vũng Tàu – Hồ Tràm – Ba Động', region: 'TP.HCM – Vĩnh Long (Nam)', tag: 'Miền Nam', image: 'images/vungtau_hotram.jpg' },
    { title: 'Bãi Trường – Bãi Dài – Đầm Trầu', region: 'Phú Quốc – Côn Đảo (Nam)', tag: 'Miền Nam', image: 'images/phuquoc_condao.jpg' }
  ].slice(0, 12);

  // 5 Màu nền Studio đồng bộ tông xanh biển
  const STUDIO_COLORS = [
    { id: 'azure', label: 'Xanh trời biển', hex: '#0284C7', accent: '#E0F2FE' },
    { id: 'navy', label: 'Xanh đại dương', hex: '#0B3C5D', accent: '#BAE6FD' },
    { id: 'teal', label: 'Ngọc vịnh Hạ Long', hex: '#0E7490', accent: '#CFFAFE' },
    { id: 'amber', label: 'Nắng phương Nam', hex: '#B45309', accent: '#FEF3C7' },
    { id: 'crimson', label: 'Đỏ lễ hội', hex: '#B91C1C', accent: '#FEE2E2' }
  ];

  // 3 Cột Ngân sách Chuẩn hóa 3 Miền Bắc – Trung – Nam (2025–2026)
  const PRICING_COLUMNS = [
    {
      id: 'tiet-kiem',
      eyebrow: 'Miền Bắc & Gần đô thị',
      title: 'Biển Sinh Thái & Đất Liền',
      price: '900k – 2,5tr',
      sub: '2N1Đ / người (Đồ Sơn, Đồng Châu, Thịnh Long, Sầm Sơn, Vũng Tàu, Ba Động)',
      points: [
        'Di chuyển đường bộ / cao tốc tiết kiệm: 120k – 320k/lượt',
        'Nhà nghỉ / KS 2–3 sao ven biển: 300k – 750k/đêm',
        'Hải sản chợ sớm & đặc sản địa phương: 150k – 280k/bữa',
        'Phù hợp đi cuối tuần 2N1Đ không cần vé máy bay'
      ],
      cta: 'Tính ngân sách Tiết kiệm →',
      darkBtn: false
    },
    {
      id: 'trung-binh',
      eyebrow: 'Miền Trung & Đảo gần',
      title: 'Thiên Đường Biển Đảo',
      price: '2,8tr – 5,8tr',
      sub: '3N2Đ / người (Cô Tô, Cát Bà, Cửa Lò – Nhật Lệ, Huế – Đà Nẵng, Kỳ Co, Nha Trang – Vĩnh Hy, Mũi Né)',
      points: [
        'Tàu cao tốc đảo 180k–350k hoặc vé máy bay săn sale khứ hồi',
        'Tour cano đảo / lặn san hô (Kỳ Co, Cù Lao Chàm, Hòn Tằm): 450k–850k',
        'Khách sạn 3–4 sao sát biển: 550k – 1,5tr/đêm',
        'Cân bằng hoàn hảo giữa nghỉ dưỡng, di sản và ẩm thực'
      ],
      cta: 'Tính ngân sách Trung bình →',
      darkBtn: false
    },
    {
      id: 'cao-cap',
      eyebrow: 'Đảo Ngọc & Nghỉ Dưỡng 5★',
      title: 'Phú Quốc, Côn Đảo & Resort 5★',
      price: '4,8tr – 9,5tr+',
      sub: '3N2Đ / người (Bãi Trường – Bãi Dài Phú Quốc, Đầm Trầu Côn Đảo, Hồ Tràm 5★, Du thuyền Hạ Long)',
      points: [
        'Vé máy bay khứ hồi hoặc tàu cao tốc VIP + đưa đón sân bay',
        'Resort 4–5 sao bãi biển riêng hoặc du thuyền ngủ đêm trên vịnh',
        'Cáp treo Hòn Thơm (650k), VinWonders, tiệc BBQ hải sản tươi sống',
        'Trải nghiệm độc bản: xem rùa biển Côn Đảo, tắm bùn Hòn Tằm'
      ],
      cta: 'Mở bộ tính chi tiết ngay →',
      darkBtn: true
    }
  ];

  // 12 Tuyến điểm đến chi tiết trải dài 3 miền cho Smart Budget Calculator 2026
  const CALCULATOR_ROUTES = [
    { id: 'ha-long-co-to', label: '[Miền Bắc] Quảng Ninh – Trà Cổ / Hạ Long / Cô Tô / Quan Lạn', transportBase: 580000, stayPerNight: { 'tiet-kiem': 380000, 'trung-binh': 850000, 'cao-cap': 2500000 }, foodPerDay: { 'tiet-kiem': 320000, 'trung-binh': 550000, 'cao-cap': 1050000 }, defaultAddons: ['ha-long-bay'] },
    { id: 'cat-ba-do-son', label: '[Miền Bắc] TP. Hải Phòng – Đồ Sơn & Đảo Cát Bà', transportBase: 400000, stayPerNight: { 'tiet-kiem': 350000, 'trung-binh': 850000, 'cao-cap': 2300000 }, foodPerDay: { 'tiet-kiem': 300000, 'trung-binh': 520000, 'cao-cap': 980000 }, defaultAddons: ['cap-treo-cat-ba'] },
    { id: 'hung-yen-ninh-binh', label: '[Miền Bắc] Hưng Yên (Đồng Châu, Cồn Đen) & Ninh Bình (Quất Lâm, Thịnh Long)', transportBase: 280000, stayPerNight: { 'tiet-kiem': 250000, 'trung-binh': 500000, 'cao-cap': 1100000 }, foodPerDay: { 'tiet-kiem': 240000, 'trung-binh': 400000, 'cao-cap': 720000 }, defaultAddons: ['con-den'] },
    { id: 'sam-son-bai-dong', label: '[Miền Bắc / BTB] Thanh Hóa – Sầm Sơn, Hải Hòa & Bãi Đông', transportBase: 380000, stayPerNight: { 'tiet-kiem': 300000, 'trung-binh': 720000, 'cao-cap': 2000000 }, foodPerDay: { 'tiet-kiem': 270000, 'trung-binh': 460000, 'cao-cap': 900000 }, defaultAddons: ['sunworld-samson'] },
    { id: 'cua-lo-nhat-le', label: '[Bắc Trung Bộ] Cửa Lò – Thiên Cầm – Nhật Lệ – Bãi Đá Nhảy', transportBase: 650000, stayPerNight: { 'tiet-kiem': 350000, 'trung-binh': 700000, 'cao-cap': 1850000 }, foodPerDay: { 'tiet-kiem': 280000, 'trung-binh': 460000, 'cao-cap': 850000 }, defaultAddons: [] },
    { id: 'hue-da-nang-hoi-an', label: '[Duyên hải TB] Thuận An, Lăng Cô – Mỹ Khê, An Bàng, Cửa Đại, Cù Lao Chàm', transportBase: 1800000, stayPerNight: { 'tiet-kiem': 400000, 'trung-binh': 900000, 'cao-cap': 2600000 }, foodPerDay: { 'tiet-kiem': 300000, 'trung-binh': 520000, 'cao-cap': 1050000 }, defaultAddons: ['tour-cu-lao-cham'] },
    { id: 'ly-son-ky-co', label: '[Miền Trung] Đảo Lý Sơn (Quảng Ngãi) & Kỳ Co – Eo Gió (Quy Nhơn)', transportBase: 1650000, stayPerNight: { 'tiet-kiem': 350000, 'trung-binh': 750000, 'cao-cap': 2100000 }, foodPerDay: { 'tiet-kiem': 280000, 'trung-binh': 460000, 'cao-cap': 900000 }, defaultAddons: ['tour-ky-co'] },
    { id: 'phu-yen-nha-trang-vinh-hy', label: '[Nam Trung Bộ] Tuy Hòa, Ghềnh Đá Đĩa, Vũng Rô – Bãi Dài, Dốc Lết, Hòn Tằm, Ninh Chữ, Vĩnh Hy', transportBase: 1950000, stayPerNight: { 'tiet-kiem': 400000, 'trung-binh': 900000, 'cao-cap': 2700000 }, foodPerDay: { 'tiet-kiem': 300000, 'trung-binh': 540000, 'cao-cap': 1100000 }, defaultAddons: ['tour-hon-tam'] },
    { id: 'mui-ne-bai-rang', label: '[Nam TB / Miền Nam] Mũi Né – Bãi Rạng – Hòn Rơm', transportBase: 520000, stayPerNight: { 'tiet-kiem': 380000, 'trung-binh': 850000, 'cao-cap': 2400000 }, foodPerDay: { 'tiet-kiem': 300000, 'trung-binh': 500000, 'cao-cap': 950000 }, defaultAddons: ['jeep-mui-ne'] },
    { id: 'vung-tau-ho-tram', label: '[Miền Nam] Vũng Tàu (Bãi Sau – Bãi Trước) & Hồ Tràm – Hồ Cốc', transportBase: 380000, stayPerNight: { 'tiet-kiem': 380000, 'trung-binh': 900000, 'cao-cap': 2800000 }, foodPerDay: { 'tiet-kiem': 300000, 'trung-binh': 520000, 'cao-cap': 1050000 }, defaultAddons: [] },
    { id: 'con-dao-phu-quoc', label: '[Miền Nam] Phú Quốc (Bãi Trường – Bãi Dài) & Côn Đảo (Bãi Đầm Trầu)', transportBase: 2400000, stayPerNight: { 'tiet-kiem': 450000, 'trung-binh': 1050000, 'cao-cap': 3200000 }, foodPerDay: { 'tiet-kiem': 340000, 'trung-binh': 600000, 'cao-cap': 1250000 }, defaultAddons: ['cap-treo-hon-thom'] },
    { id: 'ba-dong', label: '[Miền Nam] Biển Ba Động (Vĩnh Long mới / Trà Vinh cũ)', transportBase: 360000, stayPerNight: { 'tiet-kiem': 260000, 'trung-binh': 480000, 'cao-cap': 950000 }, foodPerDay: { 'tiet-kiem': 240000, 'trung-binh': 380000, 'cao-cap': 650000 }, defaultAddons: [] }
  ];

  // 10 Hạng mục vé tàu / cáp treo / tour tiêu biểu 3 miền 2025–2026
  const CALCULATOR_ADDONS = [
    { id: 'ha-long-bay', label: 'Vé tham quan Vịnh Hạ Long Tuyến 2 (290.000đ)', pricePerPerson: 290000, group: 'activity' },
    { id: 'cap-treo-cat-ba', label: 'Cáp treo Cát Bà khứ hồi (140.000đ)', pricePerPerson: 140000, group: 'transport' },
    { id: 'con-den', label: 'Vé KDL Cồn Đen / Bãi Đông (60.000đ)', pricePerPerson: 60000, group: 'activity' },
    { id: 'sunworld-samson', label: 'Sun World Sầm Sơn (250.000đ)', pricePerPerson: 250000, group: 'activity' },
    { id: 'tour-cu-lao-cham', label: 'Tour cano Cù Lao Chàm & lặn san hô (650.000đ)', pricePerPerson: 650000, group: 'activity' },
    { id: 'tour-ky-co', label: 'Tour cano Kỳ Co – Eo Gió – Bãi Dứa (550.000đ)', pricePerPerson: 550000, group: 'activity' },
    { id: 'tour-hon-tam', label: 'Gói Hòn Tằm cano + tắm bùn + ăn trưa (800.000đ)', pricePerPerson: 800000, group: 'activity' },
    { id: 'jeep-mui-ne', label: 'Tour xe Jeep Đồi cát Bàu Trắng – Mũi Né (200.000đ/khách)', pricePerPerson: 200000, group: 'activity' },
    { id: 'tau-con-dao', label: 'Tàu cao tốc Trần Đề – Côn Đảo khứ hồi (780.000đ)', pricePerPerson: 780000, group: 'transport' },
    { id: 'cap-treo-hon-thom', label: 'Cáp treo Hòn Thơm Phú Quốc + Aquatopia (650.000đ)', pricePerPerson: 650000, group: 'activity' }
  ];

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function generateBotReply(query) {
    const q = normalizeText(query);

    // 1. Direct match against any of the 46 detailed beaches!
    for (let i = 0; i < ALL_BEACHES.length; i++) {
      const b = ALL_BEACHES[i];
      const baseName = normalizeText(b.name.split('(')[0].replace(/^bien |^vinh |^dao |^bai /g, '').trim());
      if (baseName.length >= 4 && q.includes(baseName)) {
        return (
          `${b.name} (${b.province} • ${b.regionTitle}):\n` +
          `• Nét đẹp: ${b.beauty}\n` +
          `• Văn hóa: ${b.culture}\n` +
          `• Đặc sản: ${b.cuisine}\n` +
          `• Chi phí tham khảo: ${b.budgetRange} (${b.serviceCosts[0]}).`
        );
      }
    }

    if (q.includes('mien bac') || q.includes('quang ninh') || q.includes('hai phong') || q.includes('hung yen') || q.includes('ninh binh') || q.includes('thanh hoa')) {
      return (
        'PHẦN I — Biển Miền Bắc gồm 5 tỉnh/thành (15 bãi biển/đảo):\n' +
        '• Quảng Ninh: Trà Cổ, Bãi Cháy/Tuần Châu, Quan Lạn – Minh Châu – Ngọc Vừng, Cô Tô.\n' +
        '• TP. Hải Phòng: Đồ Sơn, Cát Bà (Cát Cò 1, 2, 3).\n' +
        '• Hưng Yên: Đồng Châu, Cồn Vành, Cồn Đen.\n' +
        '• Ninh Bình: Quất Lâm, Hải Thịnh (Nhà thờ đổ Hải Lý), Thịnh Long.\n' +
        '• Thanh Hóa: Sầm Sơn, Hải Hòa, Bãi Đông (Nghi Sơn).'
      );
    }

    if (q.includes('mien trung') || q.includes('bac trung bo') || q.includes('nam trung bo') || q.includes('da nang') || q.includes('hue') || q.includes('phu yen') || q.includes('khanh hoa') || q.includes('quy nhon')) {
      return (
        'PHẦN II — Biển Miền Trung gồm 3 tiểu vùng (24 bãi biển/vịnh/đảo):\n' +
        '• Bắc Trung Bộ (6): Sầm Sơn, Bãi Đông, Cửa Lò, Thiên Cầm, Nhật Lệ, Bãi Đá Nhảy.\n' +
        '• Duyên hải Trung Bộ (7): Thuận An, Vịnh Lăng Cô, Mỹ Khê, An Bàng, Cửa Đại, Cù Lao Chàm, Đảo Lý Sơn.\n' +
        '• Nam Trung Bộ (11): Kỳ Co, Tuy Hòa, Ghềnh Đá Đĩa, Vũng Rô, Bãi Dài, Dốc Lết, Hòn Tằm, Ninh Chữ, Vĩnh Hy, Bãi Rạng, Hòn Rơm.'
      );
    }

    if (q.includes('mien nam') || q.includes('phu quoc') || q.includes('vung tau') || q.includes('con dao') || q.includes('ho tram') || q.includes('ba dong') || q.includes('mui ne')) {
      return (
        'PHẦN III — Biển Miền Nam gồm 7 bãi biển lớn nổi tiếng:\n' +
        '• Mũi Né (2,2–4,5tr) • Bãi Trường & Bãi Dài Phú Quốc (4,5–9tr)\n' +
        '• Bãi Sau – Bãi Trước Vũng Tàu (1,2–2,6tr) • Hồ Tràm – Hồ Cốc (2–5,2tr)\n' +
        '• Bãi Đầm Trầu Côn Đảo (4,5–8tr) • Biển Ba Động (1,1–2tr).\n' +
        'Hãy gõ tên bãi biển cụ thể (VD: "Bãi Trường", "Đầm Trầu", "Ba Động") để xem chi tiết!'
      );
    }

    if (q.includes('chi phi') || q.includes('gia') || q.includes('bao nhieu') || q.includes('ngan sach')) {
      return (
        'Mặt bằng chi phí đi biển Việt Nam 2025–2026:\n' +
        '• Tiết kiệm (2N1Đ): 900k – 2,5tr (Đồ Sơn, Đồng Châu, Thịnh Long, Sầm Sơn, Vũng Tàu, Ba Động).\n' +
        '• Trung bình (3N2Đ): 2,8tr – 5,8tr (Cô Tô, Cát Bà, Cửa Lò – Nhật Lệ, Huế – Đà Nẵng, Kỳ Co, Nha Trang – Vĩnh Hy, Mũi Né).\n' +
        '• Cao cấp / Đảo xa (3N2Đ): 4,8tr – 9,5tr+ (Phú Quốc, Côn Đảo, Hồ Tràm 5★, Du thuyền Hạ Long).\n' +
        'Bạn có thể vào mục "Chi phí 2026" trên thanh menu để tự tính theo số người!'
      );
    }

    return (
      'Xin chào! Mình là Trợ lý AI Biển Việt Nam 🌊.\n' +
      'Mình có dữ liệu chi tiết của toàn bộ 46 bãi biển chia thành 3 phần lớn (Miền Bắc • Miền Trung • Miền Nam).\n' +
      'Bạn có thể gõ tên bất kỳ bãi biển nào (VD: "Trà Cổ", "Cồn Đen", "Cửa Lò", "Lý Sơn", "Ghềnh Đá Đĩa", "Vĩnh Hy", "Bãi Trường", "Đầm Trầu", "Ba Động") để xem nét đẹp, lễ hội, ẩm thực và giá dịch vụ 2026!'
    );
  }

  return {
    REGIONS_3_PARTS,
    ALL_BEACHES,
    BEFORE_AFTER_STORIES,
    CULTURE_BENTO_ITEMS,
    RING_GALLERY,
    STUDIO_COLORS,
    PRICING_COLUMNS,
    CALCULATOR_ROUTES,
    CALCULATOR_ADDONS,
    generateBotReply
  };
})();
