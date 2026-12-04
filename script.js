(() => {
  let currentLang = 'vi';
  let activeCategory = 'all';
  let activeSkill = null;
  let searchQuery = '';
  let currentTopic = 'k65';
  let currentPlatform = 'facebook';
  let currentIntent = 'interview';
  let currentCaseIndex = 0;
  let lastTriggerEl = null;

  // Mario Game State
  let score = 0;
  let coins = 0;
  let sfxEnabled = false;
  let audioCtx = null;
  let playerX = 42;
  let isJumping = false;
  const openedBlocks = new Set();

  const caseOrder = ['ftu-business', 'loreal-brandstorm', 'digital-mkt-project', 'ftu-ieib'];

  const blockFacts = {
    vi: [
      '★ BLOCK 1: GPA tích lũy 8.5/10 — Chuyên ngành Digital Marketing (FTU).',
      '★ BLOCK 2: IELTS 7.0 (viết tiếng Anh tự nhiên) + Tiếng Hàn sơ cấp.',
      '★ BLOCK 3: Thành thạo Canva, Google Workspace & Đồng bộ Copy × Visual.',
    ],
    en: [
      '★ BLOCK 1: 8.5/10 Cumulative GPA — Digital Marketing (FTU).',
      '★ BLOCK 2: IELTS 7.0 (natural English copy) + Elementary Korean.',
      '★ BLOCK 3: Canva, Google Workspace & Copy × Visual alignment.',
    ],
  };

  const i18n = {
    vi: {
      skip: 'Chuyển đến nội dung chính',
      'nav.about': 'World 1-1',
      'nav.works': 'World 1-2',
      'nav.angles': 'World 1-3',
      'nav.background': 'Checkpoints',
      'nav.contact': 'Goal Flag',
      'nav.sfxOff': 'SFX: Tắt',
      'nav.sfxOn': 'SFX: Bật',
      'nav.print': 'Xuất PDF',
      'hero.eyebrow': 'CONTENT MARKETING INTERN • FTU',
      'hero.subHeadline': 'Level up thương hiệu bằng Insight & Storytelling',
      'hero.lead':
        'Sinh viên <strong>Digital Marketing</strong> tại <strong>Đại học Ngoại thương (FTU)</strong> (<strong>GPA 8.5/10</strong>, <strong>IELTS 7.0</strong>). Thu thập kinh nghiệm thực tế từ fanpage chính thức, hội thảo doanh nghiệp đến cuộc thi L\'Oréal Brandstorm.',
      'hero.ctaWorks': 'Bắt đầu: Xem Dự án',
      'hero.ctaEmail': 'Sao chép Email',
      'hero.metric1Label': 'GPA FTU',
      'hero.metric2Label': 'Tiếng Anh',
      'hero.metric3Label': 'Tiếng Hàn',
      'hero.metric3Value': 'Sơ cấp',
      'game.hint': 'NHẤN KHỐI [?] HOẶC DÙNG PHÍM MŨI TÊN + SPACE',
      'game.jump': 'NHẢY (SPACE)',
      'game.defaultReadout': 'Chạm vào 3 khối [?] để mở khóa chỉ số nổi bật!',
      'about.kicker': 'WORLD 1-1 // POWER-UPS',
      'about.title': 'Ba vật phẩm nâng cấp năng lực Content',
      'about.desc':
        'Nền tảng Digital Marketing tại FTU kết hợp kinh nghiệm biên tập nội dung thực chiến cho fanpage, hội thảo và cuộc thi.',
      'about.p1Title': 'Phân tích Insight & Hành vi',
      'about.p1Text':
        'Vận dụng Hành vi Khách hàng và Thống kê & Phân tích dữ liệu tại FTU để tìm góc tiếp cận chạm đúng nhu cầu độc giả.',
      'about.p2Title': 'Đồng bộ Copy & Visual',
      'about.p2Text':
        'Phối hợp nhịp nhàng cùng đội thiết kế hoặc tự dựng ấn phẩm Canva để câu chữ và hình ảnh kể chung một câu chuyện.',
      'about.p3Title': 'Ngoại ngữ & Xu hướng',
      'about.p3Text':
        'Với IELTS 7.0 và tiếng Hàn sơ cấp, mình chủ động đọc tài liệu marketing quốc tế, viết tiếng Anh tự nhiên và bắt nhịp xu hướng trẻ.',
      'works.kicker': 'WORLD 1-2 // QUEST LOG',
      'works.title': 'Các màn chơi & Dự án đã chinh phục',
      'works.searchPlaceholder': 'Tìm màn chơi (Canva, K65, PR...)',
      'works.filterAll': 'Tất cả',
      'works.filterSocial': 'Social & Fanpage',
      'works.filterCampaign': 'Chiến dịch & Cuộc thi',
      'works.filterEvent': 'Sự kiện & PR',
      'works.tagSocial': 'Fanpage & Branding',
      'works.tagCampaign': 'Cuộc thi chuyên môn',
      'works.tagProject': 'Dự án học phần',
      'works.tagEvent': 'PR & Sự kiện',
      'works.c1Role': 'Cộng tác viên Truyền thông • Trường Kinh doanh (FTU)',
      'works.c1Title': 'Tuyến bài Fanpage & Chào tân sinh viên K65',
      'works.c1Summary':
        'Lên content angle, biên tập bài quảng bá sự kiện học thuật – hướng nghiệp, viết series chào đón K65 và phối hợp đồng bộ copy – visual.',
      'works.c2Role': "Thành viên đội FITYMI • L'Oréal Brandstorm 2026",
      'works.c2Title': 'Nghiên cứu thị trường & Chiến dịch Gen Z',
      'works.c2Summary':
        'Phân tích thị trường, khai thác insight khách hàng trẻ và đề xuất ý tưởng chiến dịch truyền thông tiếp cận khách hàng mục tiêu.',
      'works.c3Role': 'Content & Visual Creator • Chương trình Marketing số',
      'works.c3Title': 'Dự án Truyền thông Chương trình Marketing số',
      'works.c3Summary':
        'Trực tiếp lên concept nội dung tổng thể và tự thiết kế hệ thống ấn phẩm truyền thông trên các nền tảng mạng xã hội bằng Canva.',
      'works.c4Role': 'Cộng tác viên • Viện Kinh tế & Kinh doanh Quốc tế (FTU)',
      'works.c4Title': 'Biên tập PR Hội thảo & Điều phối sự kiện',
      'works.c4Summary':
        'Soạn thông cáo, bài giới thiệu và tổng kết hội thảo chuyên môn; đồng thời điều phối hậu cần và đón tiếp diễn giả doanh nghiệp.',
      'works.viewDetail': 'Vào màn chơi →',
      'works.empty': 'Không có màn chơi khớp từ khóa hiện tại. Thử xóa bộ lọc để xem toàn bộ.',
      'angles.kicker': 'WORLD 1-3 // WARP PIPE SIMULATOR',
      'angles.title': 'Chọn Chủ đề & Nền tảng để xem chiến thuật Content',
      'angles.desc':
        'Thử kết hợp từng chủ đề thực tế với từng ống dẫn nền tảng để xem Hook mở đầu, cấu trúc bài và định hướng hình ảnh.',
      'angles.topicLabel': '1. Chọn nhiệm vụ (Chủ đề)',
      'angles.platformLabel': '2. Chọn ống Warp (Nền tảng)',
      'angles.t1': 'Chào tân K65 (FTU)',
      'angles.t2': 'Chiến dịch Gen Z (Brandstorm)',
      'angles.t3': 'Hội thảo & Doanh nghiệp',
      'bg.kicker': 'CHECKPOINTS // STATS & INVENTORY',
      'bg.title': 'Hành trình Học vấn & Kho Kỹ năng',
      'bg.eduTitle': 'Checkpoint Học vấn',
      'bg.present': 'Hiện tại',
      'bg.ftuName': 'Trường Đại học Ngoại thương (FTU)',
      'bg.ftuMajor': 'Digital Marketing (Chương trình Marketing số) • GPA: 8.5/10',
      'bg.ftuCourses':
        'Môn học liên quan: Quản trị Marketing, Quản trị Dịch vụ, Hành vi Khách hàng, Thống kê & Phân tích dữ liệu.',
      'bg.hsName': 'Trường THPT Chuyên Trần Phú',
      'bg.hsClass': 'Lớp Chuyên Hóa',
      'bg.hsDetail': 'Rèn luyện tư duy logic, phân tích hệ thống và khả năng chịu áp lực học tập cường độ cao.',
      'bg.expTitle': 'Hoạt động truyền thông',
      'bg.exp1Title': 'Cộng tác viên Truyền thông — Trường Kinh doanh (FTU)',
      'bg.exp1Desc':
        'Lên content angle, viết bài quảng bá sự kiện học thuật/hướng nghiệp, biên tập nội dung chào tân sinh viên K65 và phối hợp đồng bộ copy – visual.',
      'bg.exp2Title': 'Cộng tác viên — Viện Kinh tế và Kinh doanh Quốc tế (FTU)',
      'bg.exp2Desc':
        'Soạn thảo thông cáo, bài giới thiệu hội thảo, bài tổng kết chuyên môn; điều phối hậu cần, đón tiếp diễn giả và hỗ trợ sự kiện kết nối doanh nghiệp.',
      'bg.skillsTitle': 'Kho Trang bị Kỹ năng',
      'bg.s1': 'Lên kế hoạch nội dung (Content Plan) theo mục tiêu từng chiến dịch',
      'bg.s2': 'Viết bài Social Media đa nền tảng (Facebook, Instagram, TikTok)',
      'bg.s3': 'Storytelling & điều chỉnh văn phong phù hợp từng nhận diện thương hiệu',
      'bg.s4': 'Nghiên cứu chân dung & khai thác insight khách hàng mục tiêu',
      'bg.toolsHead': 'Kỹ năng tương tác (Nhấn để đánh dấu dự án liên quan)',
      'bg.skillHint': 'Chọn một kỹ năng phía trên để làm nổi bật các màn chơi đã sử dụng kỹ năng đó.',
      'bg.langHead': 'Ngoại ngữ',
      'bg.enTitle': 'Tiếng Anh',
      'bg.enDesc': 'Đọc hiểu tài liệu marketing quốc tế, dịch thuật và viết nội dung tiếng Anh tự nhiên.',
      'bg.koTitle': 'Tiếng Hàn',
      'bg.koLevel': 'Sơ cấp',
      'bg.koDesc': 'Giao tiếp cơ bản và nắm bắt nhanh xu hướng văn hóa, truyền thông Hàn Quốc.',
      'contact.kicker': 'GOAL FLAG // EMAIL CONNECT',
      'contact.title': 'Về đích — Gửi lời mời thực tập qua Email',
      'contact.desc':
        'Chọn chủ đề trao đổi và thêm ghi chú ngắn để tạo ngay email gửi trực tiếp tới Hồng Ngọc.',
      'contact.copy': 'Sao chép Email',
      'contact.intentLabel': 'Chọn nhiệm vụ liên hệ',
      'contact.i1': 'Mời phỏng vấn',
      'contact.i2': 'Gửi bài test Content',
      'contact.i3': 'Trao đổi dự án',
      'contact.noteLabel': 'Tên công ty / Ghi chú nhanh (tùy chọn)',
      'contact.notePlaceholder': 'Ví dụ: Đội ngũ Marketing tại ... muốn mời bạn trao đổi vị trí Content Marketing Intern.',
      'contact.sendBtn': 'Mở ứng dụng Email soạn sẵn',
      'contact.copyDraft': 'Sao chép nội dung thư',
      'footer.top': 'Quay lại World 1-1 ↑',
      'modal.prev': '← Màn trước',
      'modal.next': 'Màn tiếp →',
    },
    en: {
      skip: 'Skip to main content',
      'nav.about': 'World 1-1',
      'nav.works': 'World 1-2',
      'nav.angles': 'World 1-3',
      'nav.background': 'Checkpoints',
      'nav.contact': 'Goal Flag',
      'nav.sfxOff': 'SFX: Off',
      'nav.sfxOn': 'SFX: On',
      'nav.print': 'Export PDF',
      'hero.eyebrow': 'CONTENT MARKETING INTERN • FTU',
      'hero.subHeadline': 'Leveling up brands with Insight & Storytelling',
      'hero.lead':
        '<strong>Digital Marketing</strong> student at <strong>Foreign Trade University (FTU)</strong> (<strong>8.5/10 GPA</strong>, <strong>IELTS 7.0</strong>). Hands-on experience from official fanpages and corporate seminars to L\'Oréal Brandstorm.',
      'hero.ctaWorks': 'Start: View Projects',
      'hero.ctaEmail': 'Copy Email',
      'hero.metric1Label': 'FTU GPA',
      'hero.metric2Label': 'English',
      'hero.metric3Label': 'Korean',
      'hero.metric3Value': 'Elementary',
      'game.hint': 'HIT [?] BLOCKS OR USE ARROWS + SPACE',
      'game.jump': 'JUMP (SPACE)',
      'game.defaultReadout': 'Hit all 3 [?] blocks to unlock key profile stats!',
      'about.kicker': 'WORLD 1-1 // POWER-UPS',
      'about.title': 'Three Power-Ups Behind My Content',
      'about.desc':
        'Formal Digital Marketing training at FTU combined with practical content production across fanpages, seminars, and competitions.',
      'about.p1Title': 'Insight & Behavior Analysis',
      'about.p1Text':
        'Applying Consumer Behavior and Statistics & Data Analysis from FTU to choose angles aligned with reader needs.',
      'about.p2Title': 'Copy & Visual Alignment',
      'about.p2Text':
        'Partnering closely with designers or building Canva assets so headlines and visuals tell one cohesive story.',
      'about.p3Title': 'Languages & Trend Fluency',
      'about.p3Text':
        'With IELTS 7.0 and elementary Korean, I research global marketing references, write natural English copy, and track youth trends.',
      'works.kicker': 'WORLD 1-2 // QUEST LOG',
      'works.title': 'Cleared Stages & Marketing Projects',
      'works.searchPlaceholder': 'Search stage (Canva, K65, PR...)',
      'works.filterAll': 'All',
      'works.filterSocial': 'Social & Fanpage',
      'works.filterCampaign': 'Campaigns & Contests',
      'works.filterEvent': 'Events & PR',
      'works.tagSocial': 'Fanpage & Branding',
      'works.tagCampaign': 'Marketing Contest',
      'works.tagProject': 'Academic Project',
      'works.tagEvent': 'PR & Events',
      'works.c1Role': 'Communications Collaborator • FTU School of Business',
      'works.c1Title': 'Fanpage Editorial Series & K65 Freshmen Welcome',
      'works.c1Summary':
        'Developed content angles, edited promotional posts for academic and career events, wrote the K65 welcome series, and synced copy with visuals.',
      'works.c2Role': "Team Member (FITYMI) • L'Oréal Brandstorm 2026",
      'works.c2Title': 'Market Research & Gen Z Campaign Concept',
      'works.c2Summary':
        'Analyzed market context, uncovered youth consumer insights, and proposed communication ideas to engage target audiences.',
      'works.c3Role': 'Content & Visual Creator • Digital Marketing Program',
      'works.c3Title': 'Digital Marketing Program Communications Project',
      'works.c3Summary':
        'Built the overall content concept and designed a cohesive set of social media graphics in Canva across platforms.',
      'works.c4Role': 'Collaborator • Institute of Economics & International Business (FTU)',
      'works.c4Title': 'Seminar PR Writing & Event Coordination',
      'works.c4Summary':
        'Drafted seminar announcements, press notes, and event recaps while supporting logistics and speaker reception for corporate programs.',
      'works.viewDetail': 'Enter Stage →',
      'works.empty': 'No stages match your search or filter. Clear filters to view all.',
      'angles.kicker': 'WORLD 1-3 // WARP PIPE SIMULATOR',
      'angles.title': 'Pick Topic & Platform for Content Strategy',
      'angles.desc':
        'Combine a real project topic with a platform pipe to inspect the opening hook, body structure, and visual cue.',
      'angles.topicLabel': '1. Select Quest (Topic)',
      'angles.platformLabel': '2. Select Warp Pipe (Platform)',
      'angles.t1': 'K65 Welcome (FTU)',
      'angles.t2': 'Gen Z Campaign (Brandstorm)',
      'angles.t3': 'Seminars & Corporate',
      'bg.kicker': 'CHECKPOINTS // STATS & INVENTORY',
      'bg.title': 'Education Journey & Skill Inventory',
      'bg.eduTitle': 'Education Checkpoints',
      'bg.present': 'Present',
      'bg.ftuName': 'Foreign Trade University (FTU)',
      'bg.ftuMajor': 'Digital Marketing • Cumulative GPA: 8.5/10',
      'bg.ftuCourses':
        'Relevant coursework: Marketing Management, Service Management, Consumer Behavior, Statistics & Data Analysis.',
      'bg.hsName': 'Tran Phu High School for the Gifted',
      'bg.hsClass': 'Chemistry Specialized Class',
      'bg.hsDetail': 'Built structured analytical thinking and discipline under intensive academic standards.',
      'bg.expTitle': 'Communications Experience',
      'bg.exp1Title': 'Communications Collaborator — School of Business (FTU)',
      'bg.exp1Desc':
        'Crafted content angles, wrote academic/career event copy, edited K65 welcome posts, and coordinated copy-visual alignment.',
      'bg.exp2Title': 'Collaborator — Institute of Economics & International Business (FTU)',
      'bg.exp2Desc':
        'Prepared press notes, seminar previews, and event recap series; coordinated logistics, speaker reception, and corporate connection events.',
      'bg.skillsTitle': 'Skill Inventory',
      'bg.s1': 'Content planning aligned with campaign objectives',
      'bg.s2': 'Multi-platform social copywriting (Facebook, Instagram, TikTok)',
      'bg.s3': 'Storytelling & tone-of-voice adaptation across brand identities',
      'bg.s4': 'Target persona research & audience insight extraction',
      'bg.toolsHead': 'Interactive Skills (Click to highlight matching stages)',
      'bg.skillHint': 'Select a skill above to highlight stages where it was applied.',
      'bg.langHead': 'Languages',
      'bg.enTitle': 'English',
      'bg.enDesc': 'Read international marketing materials, translate, and write natural English copy.',
      'bg.koTitle': 'Korean',
      'bg.koLevel': 'Elementary',
      'bg.koDesc': 'Basic conversation and active awareness of Korean cultural and media trends.',
      'contact.kicker': 'GOAL FLAG // EMAIL CONNECT',
      'contact.title': 'Goal Flag — Send an Email Inquiry',
      'contact.desc':
        'Pick an inquiry topic and add a quick note to generate an email directly to Hong Ngoc.',
      'contact.copy': 'Copy Email',
      'contact.intentLabel': 'Select Contact Quest',
      'contact.i1': 'Interview Invite',
      'contact.i2': 'Content Test Brief',
      'contact.i3': 'Project Collaboration',
      'contact.noteLabel': 'Company / Quick note (optional)',
      'contact.notePlaceholder': 'e.g. Our marketing team would like to discuss a Content Marketing Intern opening.',
      'contact.sendBtn': 'Open Pre-filled Email',
      'contact.copyDraft': 'Copy Email Draft',
      'footer.top': 'Back to World 1-1 ↑',
      'modal.prev': '← Previous Stage',
      'modal.next': 'Next Stage →',
    },
  };

  const matrixData = {
    vi: {
      k65: {
        facebook: {
          badge: 'Chào tân K65 • Facebook Fanpage',
          title: 'Storytelling & Gắn kết cộng đồng sinh viên',
          desc: 'Văn phong ấm áp, gần gũi, khơi gợi cảm xúc ngày đầu nhập học để tăng bình luận và chia sẻ tự nhiên.',
          hook: '“Ngày đầu đứng trước cổng Ngoại thương, điều bạn nhớ nhất là cảm giác háo hức hay một chút bỡ ngỡ?”',
          body: 'Chia sẻ 3 cột mốc làm quen môi trường mới tại Trường Kinh doanh, đan xen lời nhắn từ các anh chị khóa trên.',
          visual: 'Key visual Canva tông nhận diện trường, chữ lớn 4–6 từ bổ trợ cho dòng mở đầu.',
        },
        instagram: {
          badge: 'Chào tân K65 • Instagram Carousel',
          title: 'Bộ thẻ “K65 Survival Guide” dạng trượt',
          desc: 'Tối ưu đọc nhanh trên điện thoại: mỗi slide 1 ý chính, giữ caption ngắn gọn dưới ảnh.',
          hook: 'Slide 1: “Checklist 5 điều tân sinh viên K65 Trường Kinh doanh cần biết tuần đầu tiên.”',
          body: 'Slide 2–5 tóm tắt lịch sự kiện học thuật, câu lạc bộ và mẹo cân bằng học tập; caption đặt câu hỏi mở để lưu bài (Save).',
          visual: 'Carousel 5 khung tỷ lệ 4:5 thiết kế trên Canva, đồng bộ grid và typography rõ nét.',
        },
        tiktok: {
          badge: 'Chào tân K65 • TikTok Short-form',
          title: 'POV / Nhịp nhanh 30 giây nhập vai tân sinh viên',
          desc: 'Tận dụng âm thanh thịnh hành và góc quay gần gũi để tạo độ nhận diện với Gen Z.',
          hook: '3 giây đầu: “K65 lần đầu bước vào giảng đường Trường Kinh doanh FTU sẽ như thế nào?”',
          body: 'Chuyển cảnh nhanh 3 khoảnh khắc: nhận thẻ, gặp bạn mới, tham gia buổi định hướng hướng nghiệp.',
          visual: 'Text-on-screen lớn ở vùng an toàn, phụ đề ngắn nhịp 1–2 giây/cụm.',
        },
      },
      loreal: {
        facebook: {
          badge: "L'Oréal Brandstorm • Facebook Post",
          title: 'Giải mã Insight Gen Z qua góc nhìn chiến dịch',
          desc: 'Kết hợp dữ liệu nghiên cứu thị trường với ngôn ngữ đời thường để truyền cảm hứng sáng tạo.',
          hook: '“Gen Z không chỉ mua sản phẩm — họ chọn thương hiệu hiểu nhịp sống và cá tính của mình.”',
          body: 'Nêu bật vấn đề hành vi người dùng trẻ, cách đội FITYMI chuyển hóa insight thành giải pháp truyền thông.',
          visual: 'Infographic 1 khung tóm tắt 3 insight cốt lõi và giải pháp đề xuất.',
        },
        instagram: {
          badge: "L'Oréal Brandstorm • Instagram Visual",
          title: 'Visual Concept “Insight → Big Idea”',
          desc: 'Trình bày mạch tư duy chiến lược theo dạng trực quan, tối giản chữ.',
          hook: 'Slide 1: “Từ một quan sát nhỏ trên mạng xã hội đến ý tưởng chiến dịch Brandstorm 2026.”',
          body: 'Đi qua 3 bước: Bối cảnh thị trường → Rào cản khách hàng trẻ → Ý tưởng tiếp cận.',
          visual: 'Layout editorial hiện đại, tương phản cao, nhấn mạnh từ khóa chiến dịch.',
        },
        tiktok: {
          badge: "L'Oréal Brandstorm • TikTok Breakdown",
          title: 'Behind-the-Idea: Kể chuyện hậu trường cuộc thi',
          desc: 'Tạo sức hút bằng câu chuyện quá trình brainstorm và giải đề thực tế của sinh viên.',
          hook: '“Cách tụi mình tìm ra insight cho bài toán khách hàng trẻ tại L’Oréal Brandstorm 2026.”',
          body: 'Chia sẻ 1 phát hiện thú vị nhất từ nghiên cứu thị trường trong 25–40 giây.',
          visual: 'Quay màn hình slide/note brainstorming xen kẽ lời dẫn ngắn gọn.',
        },
      },
      seminar: {
        facebook: {
          badge: 'Hội thảo & Doanh nghiệp • Facebook Recap',
          title: 'Bài tổng kết chuyên môn & Kết nối doanh nghiệp',
          desc: 'Giữ sự chuẩn mực học thuật nhưng vẫn dễ đọc với sinh viên qua cấu trúc gạch đầu dòng.',
          hook: '“[RECAP] 3 góc nhìn thực tế từ diễn giả doanh nghiệp tại hội thảo Viện KT & KDQT.”',
          body: 'Mở đầu 5W1H súc tích, trích 3 bài học cốt lõi từ diễn giả và lời cảm ơn đơn vị đồng hành.',
          visual: 'Album ảnh sự kiện chọn lọc (ảnh toàn cảnh, diễn giả, giao lưu hỏi đáp) kèm khung bìa đồng bộ.',
        },
        instagram: {
          badge: 'Hội thảo & Doanh nghiệp • IG Quote Cards',
          title: 'Trích dẫn đắt giá từ diễn giả khách mời',
          desc: 'Biến bài chia sẻ dài thành những câu trích dẫn dễ lưu và chia sẻ lại.',
          hook: '“Một câu nói từ hội thảo khiến sinh viên ngành Kinh doanh phải ghi chú lại ngay.”',
          body: 'Caption tóm tắt bối cảnh câu nói và thông tin sự kiện tiếp theo của Viện.',
          visual: 'Thẻ quote tối giản trên Canva với tên, chức danh diễn giả chính xác.',
        },
        tiktok: {
          badge: 'Hội thảo & Doanh nghiệp • TikTok Recap',
          title: 'Event Highlight 20 giây + 1 bài học nghề nghiệp',
          desc: 'Cô đọng không khí sự kiện kết nối doanh nghiệp thành video ngắn súc tích.',
          hook: '“Đi hội thảo kết nối doanh nghiệp tại FTU học được gì trong 20 giây?”',
          body: 'Ghép 4–5 shot hậu trường đón tiếp diễn giả và phần chia sẻ chính kèm 1 takeaway nổi bật.',
          visual: 'Chuyển cảnh theo nhịp beat nhẹ, chèn chữ tóm tắt ý chính ở giữa khung hình.',
        },
      },
    },
    en: {
      k65: {
        facebook: {
          badge: 'K65 Welcome • Facebook Fanpage',
          title: 'Storytelling & Freshmen Community Engagement',
          desc: 'Warm, relatable tone capturing first-week emotions to spark organic comments and shares.',
          hook: '“What stood out most on your very first morning walking into FTU?”',
          body: 'Highlight 3 key milestones for newcomers at the School of Business alongside warm advice from senior students.',
          visual: 'Canva key visual in brand palette with a 4–6 word headline complementing the opening hook.',
        },
        instagram: {
          badge: 'K65 Welcome • Instagram Carousel',
          title: 'Swipeable “K65 Survival Guide” Carousel',
          desc: 'Built for mobile scanning: one core takeaway per slide with a concise prompt-to-save caption.',
          hook: 'Slide 1: “5 essentials every K65 School of Business freshman should know in week one.”',
          body: 'Slides 2–5 cover academic events, student clubs, and study tips; caption invites saves and tags.',
          visual: '5-frame 4:5 Canva carousel with consistent margins and clear visual hierarchy.',
        },
        tiktok: {
          badge: 'K65 Welcome • TikTok Short-form',
          title: '30-second Freshman POV Cut',
          desc: 'Fast-paced campus moments tailored for Gen Z discovery.',
          hook: 'First 3s: “POV: Your very first day at FTU School of Business.”',
          body: 'Quick cuts of picking up student ID, meeting peers, and joining the career orientation.',
          visual: 'Large safe-zone on-screen text synced to quick 1–2s beat cuts.',
        },
      },
      loreal: {
        facebook: {
          badge: "L'Oréal Brandstorm • Facebook Post",
          title: 'Turning Youth Insight into Campaign Angle',
          desc: 'Bridging market research data with relatable everyday language.',
          hook: '“Gen Z doesn’t just buy a product—they choose brands that reflect their rhythm and identity.”',
          body: 'Outline the young consumer barrier and how Team FITYMI translated insight into an engagement solution.',
          visual: 'Single-frame summary graphic breaking down 3 insights and the proposed angle.',
        },
        instagram: {
          badge: "L'Oréal Brandstorm • Instagram Visual",
          title: '“Insight → Big Idea” Visual Breakdown',
          desc: 'Presenting strategic thinking in a clean, minimal swipe format.',
          hook: 'Slide 1: “From one social media observation to our Brandstorm 2026 campaign idea.”',
          body: 'Walk through 3 steps: Market context → Youth barrier → Engagement concept.',
          visual: 'High-contrast editorial Canva layout highlighting key campaign terms.',
        },
        tiktok: {
          badge: "L'Oréal Brandstorm • TikTok Breakdown",
          title: 'Behind-the-Idea: 30s Case Storytelling',
          desc: 'Turning the brainstorming and market research journey into engaging creator-style content.',
          hook: '“How we uncovered a Gen Z insight for L’Oréal Brandstorm 2026.”',
          body: 'Share the single sharpest finding from market research in 25–40 seconds.',
          visual: 'Screen recording of concept slides paired with concise voiceover/text.',
        },
      },
      seminar: {
        facebook: {
          badge: 'Seminars & Corporate • Facebook Recap',
          title: 'Structured Event Recap & Industry Takeaways',
          desc: 'Maintains institutional accuracy while staying scannable for students.',
          hook: '“[RECAP] 3 practical industry insights from guest speakers at FTU IEIB Seminar.”',
          body: 'Concise 5W1H lead, 3 bulleted takeaways, and appreciation for speakers and corporate partners.',
          visual: 'Curated event photo set (wide hall, speaker close-up, Q&A) with a unified cover frame.',
        },
        instagram: {
          badge: 'Seminars & Corporate • IG Quote Cards',
          title: 'Speaker Quote Highlights',
          desc: 'Distilling long seminar discussions into shareable, save-worthy quote cards.',
          hook: '“One remark from today’s corporate seminar worth writing down.”',
          body: 'Caption summarizes the context and previews upcoming Institute programs.',
          visual: 'Minimal Canva quote template with verified speaker name and title.',
        },
        tiktok: {
          badge: 'Seminars & Corporate • TikTok Recap',
          title: '20s Event Highlight + 1 Career Takeaway',
          desc: 'Condensing corporate-student networking energy into a crisp vertical recap.',
          hook: '“One career lesson from an FTU corporate connection seminar in 20 seconds.”',
          body: 'Combine 4–5 behind-the-scenes hospitality shots with the sharpest speaker takeaway.',
          visual: 'Clean beat-synced cuts with centered key-phrase captions.',
        },
      },
    },
  };

  const cases = {
    vi: {
      'ftu-business': {
        kicker: 'STAGE 1-1 • 2026–2027',
        title: 'Cộng tác viên Truyền thông — Trường Kinh doanh (FTU)',
        sub: 'Quảng bá sự kiện học thuật, hướng nghiệp & Chuỗi bài chào tân sinh viên K65',
        context:
          'Fanpage chính thức của Trường Kinh doanh (Đại học Ngoại thương) là kênh kết nối thông tin học thuật, cơ hội nghề nghiệp và đời sống sinh viên. Yêu cầu đặt ra là giữ được sự chỉn chu của đơn vị đào tạo nhưng vẫn gần gũi với sinh viên.',
        actions: [
          'Đề xuất content angle và trực tiếp viết bài truyền thông cho các sự kiện học thuật, hướng nghiệp.',
          'Biên tập tuyến nội dung chào đón tân sinh viên (K65), chú trọng giọng văn thân thiện, đúng nhận diện và khuyến khích tương tác tự nhiên.',
          'Làm việc song song với đội ngũ thiết kế để thống nhất thông điệp giữa câu chữ (copy) và hình ảnh (visual).',
        ],
        skills: ['Content Angle', 'Facebook Copywriting', 'Tone of Voice', 'Copy–Visual Alignment'],
      },
      'loreal-brandstorm': {
        kicker: 'STAGE 1-2 • 2026',
        title: "L'Oréal Brandstorm 2026 — Đội FITYMI",
        sub: 'Nghiên cứu thị trường & Xây dựng ý tưởng chiến dịch tiếp cận khách hàng trẻ',
        context:
          "L'Oréal Brandstorm là sân chơi sáng tạo marketing đòi hỏi tư duy giải quyết vấn đề kinh doanh thực tế gắn với thị hiếu khách hàng trẻ.",
        actions: [
          'Tham gia nghiên cứu thị trường, tổng hợp dữ liệu ngành hàng và hành vi người tiêu dùng trẻ.',
          'Đóng góp xây dựng ý tưởng chiến dịch truyền thông và đề xuất giải pháp tiếp cận phù hợp với tệp khách hàng mục tiêu.',
          'Rèn luyện tư duy làm việc nhóm, bảo vệ ý tưởng bằng lập luận có cơ sở dữ liệu.',
        ],
        skills: ['Market Research', 'Youth Insight', 'Campaign Ideation', 'Team Presentation'],
      },
      'digital-mkt-project': {
        kicker: 'STAGE 1-3 • 2026',
        title: 'Dự án Truyền thông Chương trình Marketing số',
        sub: 'Lên concept nội dung & Thiết kế ấn phẩm mạng xã hội',
        context:
          'Dự án thực hành thuộc chuyên ngành Digital Marketing tại FTU, yêu cầu biến kiến thức lý thuyết thành bộ sản phẩm truyền thông hoàn chỉnh trên mạng xã hội.',
        actions: [
          'Trực tiếp xây dựng concept nội dung chủ đạo, đảm bảo tính nhất quán cho chuỗi bài đăng.',
          'Tự thiết kế các ấn phẩm truyền thông trên Canva phù hợp chuẩn kích thước và thẩm mỹ mạng xã hội.',
          'Kết hợp tư duy từ khóa và cấu trúc bài viết để tối ưu khả năng tiếp cận người đọc.',
        ],
        skills: ['Content Concept', 'Canva Design', 'Social Media Publishing', 'Keyword Thinking'],
      },
      'ftu-ieib': {
        kicker: 'STAGE 1-4 • 2025–2026',
        title: 'Cộng tác viên — Viện Kinh tế và Kinh doanh Quốc tế (FTU)',
        sub: 'Biên tập thông cáo, bài tổng kết hội thảo & Điều phối kết nối doanh nghiệp',
        context:
          'Các hội thảo chuyên môn và chương trình kết nối doanh nghiệp – sinh viên đòi hỏi sự chuẩn mực trong thông tin truyền thông và chỉn chu ở khâu vận hành thực tế.',
        actions: [
          'Hỗ trợ soạn thảo thông cáo, bài viết giới thiệu hội thảo và tuyến bài tổng kết sự kiện chuyên môn của Viện.',
          'Tham gia điều phối hậu cần, đón tiếp diễn giả khách mời và hỗ trợ vận hành các hoạt động kết nối doanh nghiệp – sinh viên.',
        ],
        skills: ['PR Writing', 'Event Recap', 'Logistics Coordination', 'Speaker Hospitality'],
      },
    },
    en: {
      'ftu-business': {
        kicker: 'STAGE 1-1 • 2026–2027',
        title: 'Communications Collaborator — FTU School of Business',
        sub: 'Academic & career event promotion + K65 Freshmen Welcome series',
        context:
          'The official fanpage of the School of Business at Foreign Trade University connects students with academic initiatives, career opportunities, and campus life—requiring a balance between institutional credibility and relatable student energy.',
        actions: [
          'Generated content angles and wrote promotional copy for academic and career-oriented events.',
          'Edited the K65 freshmen welcome content series with a warm, on-brand tone designed to encourage community engagement.',
          'Collaborated closely with designers to align written copy and visual storytelling.',
        ],
        skills: ['Content Angle', 'Facebook Copywriting', 'Tone of Voice', 'Copy–Visual Alignment'],
      },
      'loreal-brandstorm': {
        kicker: 'STAGE 1-2 • 2026',
        title: "L'Oréal Brandstorm 2026 — Team FITYMI",
        sub: 'Market research & youth-focused campaign ideation',
        context:
          "L'Oréal Brandstorm challenges student teams to solve real brand and marketing briefs with sharp consumer understanding and innovative communication concepts.",
        actions: [
          'Conducted market research and synthesized insights around young consumer behavior.',
          'Co-developed the communication campaign concept and proposed engagement solutions tailored to youth audiences.',
        ],
        skills: ['Market Research', 'Youth Insight', 'Campaign Ideation', 'Team Presentation'],
      },
      'digital-mkt-project': {
        kicker: 'STAGE 1-3 • 2026',
        title: 'Digital Marketing Program Communications Project',
        sub: 'Content concepting & social media visual design',
        context:
          'A hands-on communications project within the FTU Digital Marketing curriculum focused on turning marketing theory into publish-ready social assets.',
        actions: [
          'Developed the overarching content concept to keep all posts cohesive.',
          'Designed social media visuals directly in Canva tailored for platform readability and aesthetic appeal.',
        ],
        skills: ['Content Concept', 'Canva Design', 'Social Media Assets', 'Keyword Thinking'],
      },
      'ftu-ieib': {
        kicker: 'STAGE 1-4 • 2025–2026',
        title: 'Collaborator — Institute of Economics & International Business (FTU)',
        sub: 'Seminar PR writing, event recaps & corporate connection logistics',
        context:
          'Academic seminars and business-student networking programs require accurate, polished external communication as well as reliable on-site coordination.',
        actions: [
          'Drafted press notes, seminar preview articles, and post-event recap series.',
          'Supported event logistics, speaker reception, and day-of operations for corporate-student connection programs.',
        ],
        skills: ['PR Writing', 'Event Recap', 'Logistics Coordination', 'Speaker Hospitality'],
      },
    },
  };

  // Synthesized 8-bit Retro SFX (off by default)
  function playTone(freq, duration, delay = 0, type = 'square') {
    if (!sfxEnabled) return;
    try {
      if (!audioCtx) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextClass();
      }
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(audioCtx.currentTime + delay);
      osc.stop(audioCtx.currentTime + delay + duration);
    } catch {
      // Audio unavailable
    }
  }

  function playCoinSfx() {
    playTone(987.77, 0.08, 0);
    playTone(1318.51, 0.22, 0.07);
  }

  function playJumpSfx() {
    playTone(320, 0.06, 0);
    playTone(540, 0.1, 0.05);
  }

  function playClearSfx() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.14, i * 0.09));
  }

  function updateHudScore(addScore = 0, addCoins = 0) {
    score += addScore;
    coins += addCoins;
    const hud = document.getElementById('hudScore');
    if (hud) {
      const s = String(score).padStart(6, '0');
      const c = String(coins).padStart(2, '0');
      hud.textContent = `SCORE ${s} • ×${c}`;
    }
  }

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      updateHudScore(50, 1);
      playCoinSfx();
      showToast(currentLang === 'vi' ? `Đã sao chép (+50): ${text}` : `Copied (+50): ${text}`);
    } catch {
      showToast(text);
    }
  }

  // Mario Mini-Stage Mechanics
  const stage = document.getElementById('marioStage');
  const sprite = document.getElementById('playerSprite');
  const popCoin = document.getElementById('popCoin');
  const blockReadout = document.getElementById('blockReadout');
  const stageClearBadge = document.getElementById('stageClearBadge');

  function hitMysteryBlock(idx) {
    const block = document.querySelector(`.q-block[data-block="${idx}"]`);
    if (!block) return;

    block.classList.remove('is-hit');
    void block.offsetWidth;
    block.classList.add('is-hit');

    const firstOpen = !openedBlocks.has(idx);
    if (firstOpen) {
      openedBlocks.add(idx);
      block.classList.add('is-opened');
      block.textContent = '✓';
      updateHudScore(100, 1);
      playCoinSfx();
    } else {
      updateHudScore(10, 0);
      playJumpSfx();
    }

    if (popCoin) {
      const bRect = block.getBoundingClientRect();
      const sRect = stage.getBoundingClientRect();
      popCoin.style.left = `${bRect.left - sRect.left + bRect.width / 2}px`;
      popCoin.hidden = false;
      popCoin.style.animation = 'none';
      void popCoin.offsetWidth;
      popCoin.style.animation = '';
      setTimeout(() => {
        popCoin.hidden = true;
      }, 650);
    }

    if (blockReadout) {
      blockReadout.textContent = blockFacts[currentLang][idx];
    }

    if (openedBlocks.size === 3 && stageClearBadge && stageClearBadge.hidden) {
      stageClearBadge.hidden = false;
      updateHudScore(300, 0);
      playClearSfx();
      showToast(currentLang === 'vi' ? 'STAGE CLEAR! +300 điểm ★' : 'STAGE CLEAR! +300 PTS ★');
    }
  }

  function movePlayer(dx) {
    if (!stage || !sprite) return;
    const maxW = stage.clientWidth - 110;
    playerX = Math.max(12, Math.min(maxW, playerX + dx));
    sprite.style.left = `${playerX}px`;
    sprite.classList.toggle('facing-left', dx < 0);
  }

  function jumpPlayer() {
    if (!sprite || isJumping || !stage) return;
    isJumping = true;
    playJumpSfx();
    sprite.classList.remove('is-jumping');
    void sprite.offsetWidth;
    sprite.classList.add('is-jumping');

    // Check if sprite is under any ? block
    const sRect = sprite.getBoundingClientRect();
    const spriteCenter = sRect.left + sRect.width / 2;
    document.querySelectorAll('.q-block').forEach((b) => {
      const bRect = b.getBoundingClientRect();
      const bCenter = bRect.left + bRect.width / 2;
      if (Math.abs(spriteCenter - bCenter) < 36) {
        hitMysteryBlock(Number(b.dataset.block));
      }
    });

    setTimeout(() => {
      isJumping = false;
      sprite.classList.remove('is-jumping');
    }, 430);
  }

  document.querySelectorAll('.q-block').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (stage && sprite) {
        const bRect = btn.getBoundingClientRect();
        const sRect = stage.getBoundingClientRect();
        playerX = Math.max(12, Math.min(stage.clientWidth - 110, bRect.left - sRect.left));
        sprite.style.left = `${playerX}px`;
      }
      hitMysteryBlock(Number(btn.dataset.block));
    });
  });

  document.getElementById('moveLeftBtn')?.addEventListener('click', () => movePlayer(-36));
  document.getElementById('moveRightBtn')?.addEventListener('click', () => movePlayer(36));
  document.getElementById('jumpBtn')?.addEventListener('click', jumpPlayer);

  if (stage) {
    stage.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        movePlayer(-28);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        movePlayer(28);
      } else if (e.key === ' ' || e.key === 'ArrowUp') {
        e.preventDefault();
        jumpPlayer();
      }
    });
  }

  // SFX Toggle
  const sfxToggle = document.getElementById('sfxToggle');
  function updateSfxLabel() {
    if (!sfxToggle) return;
    sfxToggle.textContent = i18n[currentLang][sfxEnabled ? 'nav.sfxOn' : 'nav.sfxOff'];
    sfxToggle.setAttribute('aria-pressed', String(sfxEnabled));
  }
  if (sfxToggle) {
    sfxToggle.addEventListener('click', () => {
      sfxEnabled = !sfxEnabled;
      updateSfxLabel();
      if (sfxEnabled) playCoinSfx();
    });
  }

  // Filter + Search + Skill Explorer
  function filterProjects() {
    const cards = document.querySelectorAll('.work-card');
    const q = searchQuery.trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const cats = (card.dataset.category || '').split(' ');
      const skills = (card.dataset.skills || '').split(',');
      const text = card.textContent.toLowerCase();

      const matchCat = activeCategory === 'all' || cats.includes(activeCategory);
      const matchSearch = !q || text.includes(q);
      const matchSkill = !activeSkill || skills.includes(activeSkill);

      const isVisible = matchCat && matchSearch;
      card.classList.toggle('is-hidden', !isVisible);
      card.classList.toggle('is-highlighted', Boolean(activeSkill && isVisible && matchSkill));

      if (isVisible) visibleCount += 1;
    });

    const countEl = document.getElementById('worksCount');
    const emptyEl = document.getElementById('emptyWorks');
    if (countEl) {
      countEl.textContent =
        currentLang === 'vi' ? `STAGES: ${visibleCount}/${cards.length}` : `STAGES: ${visibleCount}/${cards.length}`;
    }
    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      filterProjects();
    });
  });

  const searchInput = document.getElementById('projectSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      filterProjects();
    });
  }

  const skillMatchNote = document.getElementById('skillMatchNote');
  document.querySelectorAll('.skill-chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const skill = btn.dataset.skillFilter;
      activeSkill = activeSkill === skill ? null : skill;

      document.querySelectorAll('.skill-chip-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.skillFilter === activeSkill);
      });

      if (activeSkill) {
        activeCategory = 'all';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        document.querySelectorAll('.filter-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.filter === 'all');
        });
      }

      filterProjects();

      if (skillMatchNote) {
        if (!activeSkill) {
          skillMatchNote.textContent = i18n[currentLang]['bg.skillHint'];
        } else {
          const matches = document.querySelectorAll('.work-card.is-highlighted').length;
          skillMatchNote.textContent =
            currentLang === 'vi'
              ? `Đã đánh dấu ${matches} màn chơi sử dụng "${btn.textContent}" ở World 1-2.`
              : `Highlighted ${matches} stage(s) using "${btn.textContent}" in World 1-2.`;
        }
      }
    });
  });

  // Warp Pipe Content Matrix
  function renderMatrix() {
    const data = matrixData[currentLang][currentTopic]?.[currentPlatform];
    const container = document.getElementById('matrixOutput');
    if (!container || !data) return;

    const hookLabel = currentLang === 'vi' ? 'Hook mở đầu' : 'Opening Hook';
    const bodyLabel = currentLang === 'vi' ? 'Hướng triển khai nội dung' : 'Body & Angle';
    const visualLabel = currentLang === 'vi' ? 'Đồng bộ Visual / Canva' : 'Visual / Canva Direction';
    const copyBtnLabel = currentLang === 'vi' ? 'Sao chép dàn ý này' : 'Copy this outline';

    container.innerHTML = `
      <div class="matrix-grid">
        <div class="matrix-meta">
          <span class="matrix-badge">${data.badge}</span>
          <h3>${data.title}</h3>
          <p class="matrix-desc">${data.desc}</p>
          <button type="button" class="btn btn-secondary btn-sm" id="copyOutlineBtn">${copyBtnLabel}</button>
        </div>
        <div class="matrix-steps">
          <div class="structure-step">
            <strong>${hookLabel}</strong>
            <p>${data.hook}</p>
          </div>
          <div class="structure-step">
            <strong>${bodyLabel}</strong>
            <p>${data.body}</p>
          </div>
          <div class="structure-step">
            <strong>${visualLabel}</strong>
            <p>${data.visual}</p>
          </div>
        </div>
      </div>
    `;

    document.getElementById('copyOutlineBtn')?.addEventListener('click', () => {
      const outline = `${data.badge} — ${data.title}\n${hookLabel}: ${data.hook}\n${bodyLabel}: ${data.body}\n${visualLabel}: ${data.visual}`;
      copyText(outline);
    });
  }

  document.querySelectorAll('[data-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTopic = btn.dataset.topic;
      document.querySelectorAll('[data-topic]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderMatrix();
    });
  });

  document.querySelectorAll('[data-platform]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentPlatform = btn.dataset.platform;
      document.querySelectorAll('[data-platform]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderMatrix();
    });
  });

  // Case Study Modal + Prev/Next navigation
  const modal = document.getElementById('caseModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  function renderModalContent(caseKey) {
    const item = cases[currentLang][caseKey];
    if (!item || !modalBody) return;
    currentCaseIndex = caseOrder.indexOf(caseKey);

    const contextHeading = currentLang === 'vi' ? 'Bối cảnh & Mục tiêu' : 'Context & Objective';
    const actionHeading = currentLang === 'vi' ? 'Vai trò & Công việc thực hiện' : 'Role & Key Contributions';
    const skillsHeading = currentLang === 'vi' ? 'Kỹ năng áp dụng' : 'Skills Applied';

    modalBody.innerHTML = `
      <div class="modal-kicker">${item.kicker}</div>
      <h3 class="modal-title" id="modalTitle">${item.title}</h3>
      <p class="modal-sub">${item.sub}</p>

      <div class="modal-block">
        <h4>${contextHeading}</h4>
        <p>${item.context}</p>
      </div>

      <div class="modal-block">
        <h4>${actionHeading}</h4>
        <ul>
          ${item.actions.map((a) => `<li>${a}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-block">
        <h4>${skillsHeading}</h4>
        <div class="chip-wrap">
          ${item.skills.map((s) => `<span class="skill-chip">${s}</span>`).join('')}
        </div>
      </div>
    `;
  }

  function openCaseModal(caseKey, triggerEl) {
    if (!modal) return;
    lastTriggerEl = triggerEl || document.activeElement;
    renderModalContent(caseKey);
    updateHudScore(50, 1);
    playCoinSfx();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeCaseModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
      lastTriggerEl.focus();
      lastTriggerEl = null;
    }
  }

  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => openCaseModal(btn.dataset.openCase, btn));
  });

  modalPrev?.addEventListener('click', () => {
    const nextIdx = (currentCaseIndex - 1 + caseOrder.length) % caseOrder.length;
    renderModalContent(caseOrder[nextIdx]);
  });

  modalNext?.addEventListener('click', () => {
    const nextIdx = (currentCaseIndex + 1) % caseOrder.length;
    renderModalContent(caseOrder[nextIdx]);
  });

  modalClose?.addEventListener('click', closeCaseModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeCaseModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeCaseModal();
  });

  // Email Composer
  const intentTemplates = {
    vi: {
      interview: {
        subject: '[Content Marketing Intern] Thư mời trao đổi phỏng vấn — Hà Phạm Hồng Ngọc',
        body: 'Chào Hồng Ngọc,\n\nMình đã xem qua Portfolio của bạn và muốn mời bạn trao đổi thêm về cơ hội thực tập Content Marketing Intern.',
      },
      test: {
        subject: '[Content Marketing Intern] Gửi đề bài đánh giá năng lực — Hà Phạm Hồng Ngọc',
        body: 'Chào Hồng Ngọc,\n\nMình muốn gửi bạn bài test nhỏ cho vị trí Content Marketing Intern.',
      },
      collab: {
        subject: '[Content Marketing] Trao đổi hợp tác dự án — Hà Phạm Hồng Ngọc',
        body: 'Chào Hồng Ngọc,\n\nMình muốn trao đổi với bạn về một dự án sáng tạo nội dung.',
      },
    },
    en: {
      interview: {
        subject: '[Content Marketing Intern] Interview Invitation — Ha Pham Hong Ngoc',
        body: 'Hi Hong Ngoc,\n\nWe reviewed your portfolio and would like to invite you for a Content Marketing Intern interview.',
      },
      test: {
        subject: '[Content Marketing Intern] Content Assessment Brief — Ha Pham Hong Ngoc',
        body: 'Hi Hong Ngoc,\n\nWe would like to share a short content writing brief for our Content Marketing Intern role.',
      },
      collab: {
        subject: '[Content Marketing] Project Collaboration — Ha Pham Hong Ngoc',
        body: 'Hi Hong Ngoc,\n\nI would love to discuss a content collaboration with you.',
      },
    },
  };

  function buildEmailDraft() {
    const tpl = intentTemplates[currentLang][currentIntent];
    const note = (document.getElementById('inquiryNote')?.value || '').trim();
    const fullBody = note ? `${tpl.body}\n\n${note}` : tpl.body;
    return { subject: tpl.subject, body: fullBody };
  }

  function updateMailtoHref() {
    const mailtoBtn = document.getElementById('mailtoBtn');
    if (!mailtoBtn) return;
    const { subject, body } = buildEmailDraft();
    mailtoBtn.href = `mailto:lhale973@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  document.querySelectorAll('[data-intent]').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentIntent = btn.dataset.intent;
      document.querySelectorAll('[data-intent]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      updateMailtoHref();
    });
  });

  document.getElementById('inquiryNote')?.addEventListener('input', updateMailtoHref);
  document.getElementById('copyDraftBtn')?.addEventListener('click', () => {
    const { subject, body } = buildEmailDraft();
    copyText(`${subject}\n\n${body}`);
  });

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.getAttribute('data-copy')));
  });

  // Language Switcher
  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translation = i18n[lang][key];
      if (translation !== undefined) {
        el.innerHTML = translation;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      const translation = i18n[lang][key];
      if (translation !== undefined) {
        el.setAttribute('placeholder', translation);
      }
    });

    document.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.lang === lang);
    });

    updateSfxLabel();
    filterProjects();
    renderMatrix();
    updateMailtoHref();
  }

  document.getElementById('langToggle')?.addEventListener('click', () => {
    applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
  });

  document.getElementById('printBtn')?.addEventListener('click', () => window.print());

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.hidden;
      mobileDrawer.hidden = !isHidden;
      mobileMenuBtn.setAttribute('aria-expanded', String(isHidden));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.hidden = true;
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Init
  updateSfxLabel();
  filterProjects();
  renderMatrix();
  updateMailtoHref();
})();
