(() => {
  let currentLang = 'vi';
  let currentTab = 'social';

  const i18n = {
    vi: {
      'nav.about': 'Giới thiệu',
      'nav.works': 'Dự án & Kinh nghiệm',
      'nav.angles': 'Tư duy Content',
      'nav.background': 'Học vấn & Kỹ năng',
      'nav.contact': 'Liên hệ',
      'nav.print': 'Lưu PDF',
      'hero.eyebrow': 'Sẵn sàng cho vị trí Content Marketing Intern • Hà Nội',
      'hero.greeting': 'Xin chào, mình là',
      'hero.lead':
        'Sinh viên <strong>Digital Marketing</strong> tại <strong>Đại học Ngoại thương (FTU)</strong>. Mình biến insight người đọc thành những câu chuyện thương hiệu mạch lạc — kết hợp giữa câu chữ (copy), hình ảnh (visual) và tư duy đa nền tảng.',
      'hero.ctaWorks': 'Xem Dự án & Kinh nghiệm',
      'hero.ctaEmail': 'Copy Email: lhale973@gmail.com',
      'hero.metric1Label': 'GPA tích lũy (FTU)',
      'hero.metric2Label': 'Chứng chỉ tiếng Anh',
      'hero.metric3Label': 'Ngoại ngữ bổ trợ',
      'hero.metric3Value': 'Tiếng Hàn sơ cấp',
      'hero.quote': '“Content hiệu quả bắt đầu từ việc thấu hiểu người đọc trước khi đặt bút viết.”',
      'hero.location': 'Hà Nội, Việt Nam',
      'hero.roleKey': 'Định hướng',
      'hero.majorKey': 'Chuyên ngành',
      'hero.majorVal': 'Digital Marketing — FTU',
      'hero.platformKey': 'Nền tảng',
      'about.kicker': '01 / Mục tiêu & Giá trị cốt lõi',
      'about.title': 'Viết có mục đích, kể chuyện bằng insight',
      'about.desc':
        'Mình mong muốn đồng hành cùng doanh nghiệp ở vị trí Content Marketing Intern để trực tiếp tham gia sản xuất nội dung đa nền tảng, tối ưu thông điệp thương hiệu và thúc đẩy tương tác tự nhiên từ khách hàng.',
      'about.p1Title': 'Khai thác Insight & Chân dung độc giả',
      'about.p1Text':
        'Vận dụng nền tảng Hành vi Khách hàng và Thống kê & Phân tích dữ liệu tại FTU để tìm ra góc tiếp cận (content angle) chạm đúng nhu cầu từng nhóm đối tượng.',
      'about.p2Title': 'Đồng bộ Copy & Visual',
      'about.p2Text':
        'Kinh nghiệm phối hợp cùng đội ngũ thiết kế và trực tiếp thiết kế trên Canva giúp câu chữ và hình ảnh luôn kể cùng một câu chuyện, giữ đúng nhận diện thương hiệu.',
      'about.p3Title': 'Linh hoạt song ngữ & Xu hướng',
      'about.p3Text':
        'Với IELTS 7.0 và tiếng Hàn sơ cấp, mình chủ động đọc hiểu tài liệu marketing quốc tế, viết nội dung tiếng Anh tự nhiên và bắt nhịp xu hướng văn hóa trẻ.',
      'works.kicker': '02 / Dự án & Kinh nghiệm thực tế',
      'works.title': 'Case Studies & Hoạt động nổi bật',
      'works.filterAll': 'Tất cả',
      'works.filterSocial': 'Social & Fanpage',
      'works.filterCampaign': 'Chiến dịch & Cuộc thi',
      'works.filterEvent': 'Sự kiện & PR',
      'works.tagSocial': 'Fanpage & Branding',
      'works.tagCampaign': 'Cuộc thi chuyên môn',
      'works.tagProject': 'Dự án học phần',
      'works.tagEvent': 'PR & Sự kiện',
      'works.c1VisualSub': 'Tuyến bài học thuật, hướng nghiệp & Chào tân sinh viên K65',
      'works.c1Role': 'Cộng tác viên Truyền thông • Trường Kinh doanh (FTU)',
      'works.c1Title': 'Xây dựng Content Angle & Tuyến bài Fanpage chính thức',
      'works.c1Summary':
        'Lên ý tưởng chủ đề, biên tập bài viết quảng bá sự kiện học thuật – hướng nghiệp, viết series chào đón tân sinh viên K65 và phối hợp thiết kế đồng bộ copy – visual.',
      'works.c2VisualSub': 'Đội FITYMI • Chiến dịch tiếp cận khách hàng trẻ',
      'works.c2Role': "Thành viên đội FITYMI • L'Oréal Brandstorm 2026",
      'works.c2Title': 'Nghiên cứu thị trường & Đề xuất ý tưởng truyền thông Gen Z',
      'works.c2Summary':
        'Tham gia phân tích bối cảnh thị trường, khai thác insight khách hàng trẻ và xây dựng ý tưởng chiến dịch truyền thông tích hợp giải pháp tiếp cận hiệu quả.',
      'works.c3VisualSub': 'Concept nội dung & Ấn phẩm mạng xã hội',
      'works.c3Role': 'Content & Visual Creator • Chương trình Marketing số',
      'works.c3Title': 'Dự án Truyền thông Chương trình Marketing số',
      'works.c3Summary':
        'Trực tiếp lên concept nội dung tổng thể và tự tay thiết kế hệ thống ấn phẩm truyền thông đăng tải trên các nền tảng mạng xã hội.',
      'works.c4VisualSub': 'Thông cáo, bài tổng kết & Điều phối kết nối doanh nghiệp',
      'works.c4Role': 'Cộng tác viên • Viện Kinh tế và Kinh doanh Quốc tế (FTU)',
      'works.c4Title': 'Biên tập PR Hội thảo & Vận hành sự kiện Doanh nghiệp',
      'works.c4Summary':
        'Soạn thảo thông cáo, bài giới thiệu hội thảo, tuyến bài tổng kết chuyên môn; đồng thời điều phối hậu cần và đón tiếp diễn giả trong các chương trình kết nối sinh viên – doanh nghiệp.',
      'works.viewDetail': 'Xem chi tiết case study',
      'angles.kicker': '03 / Năng lực triển khai nội dung',
      'angles.title': 'Cách mình tiếp cận từng định dạng',
      'angles.desc':
        'Chọn từng tab bên dưới để xem quy trình tư duy nội dung từ mục tiêu truyền thông đến câu chữ và hình ảnh.',
      'angles.tab1': 'Social Storytelling (Facebook / IG)',
      'angles.tab2': 'Bài PR & Tổng kết Hội thảo',
      'angles.tab3': 'Concept Chiến dịch & Short-form',
      'bg.kicker': '04 / Hồ sơ năng lực',
      'bg.title': 'Học vấn, Kinh nghiệm & Bộ công cụ',
      'bg.eduTitle': 'Học vấn',
      'bg.present': 'Hiện tại',
      'bg.ftuName': 'Trường Đại học Ngoại thương (FTU)',
      'bg.ftuMajor': 'Digital Marketing (Chương trình Marketing số) • GPA: 8.5/10',
      'bg.ftuCourses':
        'Môn học tiêu biểu: Quản trị Marketing, Quản trị Dịch vụ, Hành vi Khách hàng, Thống kê & Phân tích dữ liệu.',
      'bg.hsName': 'Trường THPT Chuyên Trần Phú',
      'bg.hsClass': 'Lớp Chuyên Hóa',
      'bg.hsDetail': 'Rèn luyện tư duy logic, phân tích hệ thống và khả năng chịu áp lực học tập cường độ cao.',
      'bg.expTitle': 'Tóm tắt kinh nghiệm',
      'bg.exp1Title': 'Cộng tác viên Truyền thông — Trường Kinh doanh (FTU)',
      'bg.exp1Desc':
        'Lên content angle, viết bài quảng bá sự kiện học thuật/hướng nghiệp, biên tập nội dung chào tân sinh viên K65 và phối hợp đồng bộ copy – visual.',
      'bg.exp2Title': 'Cộng tác viên — Viện Kinh tế và Kinh doanh Quốc tế (FTU)',
      'bg.exp2Desc':
        'Soạn thảo thông cáo, bài giới thiệu hội thảo, bài tổng kết chuyên môn; điều phối hậu cần, đón tiếp diễn giả và hỗ trợ sự kiện kết nối doanh nghiệp.',
      'bg.skillsTitle': 'Kỹ năng chuyên môn',
      'bg.s1': 'Lên kế hoạch nội dung (Content Plan) theo mục tiêu từng chiến dịch',
      'bg.s2': 'Viết bài Social Media đa nền tảng (Facebook, Instagram, TikTok)',
      'bg.s3': 'Storytelling & điều chỉnh văn phong phù hợp từng nhận diện thương hiệu',
      'bg.s4': 'Nghiên cứu chân dung & khai thác insight khách hàng mục tiêu',
      'bg.toolsHead': 'Thiết kế & Công cụ',
      'bg.kwChip': 'Nghiên cứu từ khóa (cơ bản)',
      'bg.analyticsChip': 'Phân tích hiệu quả bài đăng (cơ bản)',
      'bg.langHead': 'Ngoại ngữ',
      'bg.enTitle': 'Tiếng Anh',
      'bg.enDesc': 'Đọc hiểu tài liệu marketing quốc tế, dịch thuật và viết nội dung tiếng Anh tự nhiên.',
      'bg.koTitle': 'Tiếng Hàn',
      'bg.koLevel': 'Sơ cấp',
      'bg.koDesc': 'Giao tiếp cơ bản và nắm bắt nhanh xu hướng văn hóa, truyền thông Hàn Quốc.',
      'contact.kicker': '05 / Kết nối',
      'contact.title': 'Cùng tạo nên những câu chuyện thương hiệu đáng nhớ',
      'contact.desc':
        'Mình luôn sẵn sàng trao đổi về cơ hội thực tập Content Marketing Intern hoặc các dự án sáng tạo nội dung tại Hà Nội và làm việc linh hoạt.',
      'contact.phoneLabel': 'Số điện thoại',
      'contact.locLabel': 'Địa điểm',
      'contact.locVal': 'Hà Nội, Việt Nam',
      'contact.copy': 'Sao chép',
      'footer.top': 'Về đầu trang ↑',
    },
    en: {
      'nav.about': 'About',
      'nav.works': 'Experience & Projects',
      'nav.angles': 'Content Approach',
      'nav.background': 'Education & Skills',
      'nav.contact': 'Contact',
      'nav.print': 'Save PDF',
      'hero.eyebrow': 'Open to Content Marketing Intern roles • Hanoi',
      'hero.greeting': "Hello, I'm",
      'hero.lead':
        'A <strong>Digital Marketing</strong> student at <strong>Foreign Trade University (FTU)</strong>. I turn audience insights into clear, engaging brand stories — bridging copywriting, visual direction, and multi-platform thinking.',
      'hero.ctaWorks': 'Explore Projects & Experience',
      'hero.ctaEmail': 'Copy Email: lhale973@gmail.com',
      'hero.metric1Label': 'Cumulative GPA (FTU)',
      'hero.metric2Label': 'English Proficiency',
      'hero.metric3Label': 'Additional Language',
      'hero.metric3Value': 'Elementary Korean',
      'hero.quote': '“Effective content begins with understanding the reader before writing the first line.”',
      'hero.location': 'Hanoi, Vietnam',
      'hero.roleKey': 'Target Role',
      'hero.majorKey': 'Major',
      'hero.majorVal': 'Digital Marketing — FTU',
      'hero.platformKey': 'Platforms',
      'about.kicker': '01 / Career Objective & Core Value',
      'about.title': 'Purposeful copywriting powered by audience insight',
      'about.desc':
        'I aim to join your team as a Content Marketing Intern to produce multi-platform content, refine brand messaging, and foster authentic audience engagement.',
      'about.p1Title': 'Audience & Insight Discovery',
      'about.p1Text':
        'Applying FTU coursework in Consumer Behavior and Statistics & Data Analysis to uncover sharp content angles tailored to each target persona.',
      'about.p2Title': 'Copy & Visual Alignment',
      'about.p2Text':
        'Experienced in partnering with design teams and creating social assets in Canva so every headline and visual tells one cohesive brand story.',
      'about.p3Title': 'Bilingual & Trend Fluency',
      'about.p3Text':
        'With IELTS 7.0 and elementary Korean, I research global marketing references, write natural English copy, and track youth media trends.',
      'works.kicker': '02 / Experience & Projects',
      'works.title': 'Selected Case Studies & Activities',
      'works.filterAll': 'All',
      'works.filterSocial': 'Social & Fanpage',
      'works.filterCampaign': 'Campaigns & Contests',
      'works.filterEvent': 'Events & PR',
      'works.tagSocial': 'Fanpage & Branding',
      'works.tagCampaign': 'Marketing Contest',
      'works.tagProject': 'Academic Project',
      'works.tagEvent': 'PR & Events',
      'works.c1VisualSub': 'Academic & career events + K65 Freshmen Welcome series',
      'works.c1Role': 'Communications Collaborator • FTU School of Business',
      'works.c1Title': 'Content Angles & Official Fanpage Editorial Production',
      'works.c1Summary':
        'Developed content angles, wrote promotional posts for academic and career events, edited the K65 freshmen welcome series, and synced copy with design visuals.',
      'works.c2VisualSub': 'Team FITYMI • Youth-focused campaign ideation',
      'works.c2Role': "Team Member (FITYMI) • L'Oréal Brandstorm 2026",
      'works.c2Title': 'Market Research & Gen Z Communications Concept',
      'works.c2Summary':
        'Conducted market research, uncovered youth consumer insights, and shaped campaign ideas and solutions to engage young audiences.',
      'works.c3VisualSub': 'Content concept & social media visual assets',
      'works.c3Role': 'Content & Visual Creator • Digital Marketing Program',
      'works.c3Title': 'Digital Marketing Program Communications Project',
      'works.c3Summary':
        'Independently built the overarching content concept and designed social media publication assets across platforms.',
      'works.c4VisualSub': 'Press releases, event recaps & corporate connection logistics',
      'works.c4Role': 'Collaborator • Institute of Economics & International Business (FTU)',
      'works.c4Title': 'Seminar PR Writing & Business-Student Event Coordination',
      'works.c4Summary':
        'Drafted seminar announcements, press notes, and post-event recaps while supporting logistics and speaker reception for corporate-student programs.',
      'works.viewDetail': 'View case study details',
      'angles.kicker': '03 / Content Execution Playbook',
      'angles.title': 'How I approach each content format',
      'angles.desc':
        'Switch between tabs below to see how I structure content from communication goal to copy and visual execution.',
      'angles.tab1': 'Social Storytelling (Facebook / IG)',
      'angles.tab2': 'Event PR & Recap Articles',
      'angles.tab3': 'Campaign Concept & Short-form',
      'bg.kicker': '04 / Credentials',
      'bg.title': 'Education, Experience & Toolkit',
      'bg.eduTitle': 'Education',
      'bg.present': 'Present',
      'bg.ftuName': 'Foreign Trade University (FTU)',
      'bg.ftuMajor': 'Digital Marketing • Cumulative GPA: 8.5/10',
      'bg.ftuCourses':
        'Relevant coursework: Marketing Management, Service Management, Consumer Behavior, Statistics & Data Analysis.',
      'bg.hsName': 'Tran Phu High School for the Gifted',
      'bg.hsClass': 'Chemistry Specialized Class',
      'bg.hsDetail': 'Built structured analytical thinking and discipline under intensive academic standards.',
      'bg.expTitle': 'Experience Summary',
      'bg.exp1Title': 'Communications Collaborator — School of Business (FTU)',
      'bg.exp1Desc':
        'Crafted content angles, wrote academic/career event copy, edited K65 welcome posts, and coordinated copy-visual alignment.',
      'bg.exp2Title': 'Collaborator — Institute of Economics & International Business (FTU)',
      'bg.exp2Desc':
        'Prepared press notes, seminar previews, and event recap series; coordinated logistics, speaker reception, and corporate connection events.',
      'bg.skillsTitle': 'Core Competencies',
      'bg.s1': 'Content planning aligned with campaign objectives',
      'bg.s2': 'Multi-platform social copywriting (Facebook, Instagram, TikTok)',
      'bg.s3': 'Storytelling & tone-of-voice adaptation across brand identities',
      'bg.s4': 'Target persona research & audience insight extraction',
      'bg.toolsHead': 'Design & Tools',
      'bg.kwChip': 'Keyword Research (basic)',
      'bg.analyticsChip': 'Post Performance Analysis (basic)',
      'bg.langHead': 'Languages',
      'bg.enTitle': 'English',
      'bg.enDesc': 'Read international marketing materials, translate, and write natural English copy.',
      'bg.koTitle': 'Korean',
      'bg.koLevel': 'Elementary',
      'bg.koDesc': 'Basic conversation and active awareness of Korean cultural and media trends.',
      'contact.kicker': '05 / Get in Touch',
      'contact.title': "Let's craft brand stories that resonate",
      'contact.desc':
        'Available for Content Marketing Intern opportunities or creative content projects in Hanoi and hybrid setups.',
      'contact.phoneLabel': 'Phone',
      'contact.locLabel': 'Location',
      'contact.locVal': 'Hanoi, Vietnam',
      'contact.copy': 'Copy',
      'footer.top': 'Back to top ↑',
    },
  };

  const tabData = {
    vi: {
      social: {
        badge: 'Facebook • Instagram',
        title: 'Social Storytelling & Gắn kết cộng đồng',
        desc: 'Áp dụng cho tuyến bài Chào tân sinh viên (K65) và bài quảng bá sự kiện học thuật – hướng nghiệp.',
        checklist: [
          'Xác định tâm lý người đọc (tò mò, lo lắng, háo hức) trước khi chọn hook mở đầu.',
          'Giữ văn phong gần gũi, đúng nhận diện của đơn vị đăng tải.',
          'Brief rõ ràng cho team thiết kế để headline trên ảnh bổ trợ cho caption, không lặp chữ.',
        ],
        previewPlatform: 'Cấu trúc bài Social mẫu',
        previewTag: 'Copy × Visual Sync',
        steps: [
          {
            label: '1. Hook (1–2 dòng đầu)',
            text: 'Chạm thẳng vào trải nghiệm thật của sinh viên/khách hàng trẻ để giữ nhịp dừng lướt (thumb-stop).',
          },
          {
            label: '2. Body (Khai triển insight & giá trị)',
            text: 'Chia đoạn thoáng mắt, kể câu chuyện hoặc nêu rõ lợi ích khi tham gia sự kiện/chương trình.',
          },
          {
            label: '3. CTA & Visual Cue',
            text: 'Lời kêu gọi hành động tự nhiên (bình luận, chia sẻ, đăng ký) đi kèm ấn phẩm Canva đồng bộ màu sắc.',
          },
        ],
      },
      pr: {
        badge: 'Thông cáo • Tổng kết chuyên môn',
        title: 'Bài viết PR Hội thảo & Kết nối Doanh nghiệp',
        desc: 'Kinh nghiệm đúc kết từ vai trò Cộng tác viên tại Viện Kinh tế và Kinh doanh Quốc tế (FTU).',
        checklist: [
          'Chuyển hóa nội dung chuyên môn của diễn giả thành thông điệp dễ tiếp cận với sinh viên.',
          'Đảm bảo tính chính xác về tên gọi, chức danh diễn giả, doanh nghiệp đối tác và khung giờ.',
          'Kết hợp ảnh tư liệu sự kiện để bài tổng kết vừa trang trọng vừa truyền cảm hứng.',
        ],
        previewPlatform: 'Cấu trúc bài PR / Recap',
        previewTag: 'Academic & Corporate Tone',
        steps: [
          {
            label: '1. Lead (5W1H súc tích)',
            text: 'Tóm gọn sự kiện, đơn vị tổ chức, diễn giả khách mời và giá trị cốt lõi ngay trong đoạn mở đầu.',
          },
          {
            label: '2. Key Takeaways (Điểm nhấn chuyên môn)',
            text: 'Hệ thống hóa 3–4 góc nhìn đắt giá từ hội thảo theo gạch đầu dòng mạch lạc.',
          },
          {
            label: '3. Closing & Appreciation',
            text: 'Lời cảm ơn diễn giả, doanh nghiệp đồng hành và mở hướng kết nối cho các chương trình tiếp theo.',
          },
        ],
      },
      campaign: {
        badge: "L'Oréal Brandstorm • Marketing số",
        title: 'Ý tưởng Chiến dịch & Nội dung Đa nền tảng',
        desc: 'Từ nghiên cứu thị trường đến đề xuất concept tiếp cận khách hàng trẻ (Gen Z).',
        checklist: [
          'Nghiên cứu thị trường & hành vi tiêu dùng để tìm "khoảng trống" truyền thông.',
          'Xây dựng concept xuyên suốt để triển khai linh hoạt từ bài viết Facebook đến video ngắn TikTok.',
          'Theo dõi chỉ số tương tác cơ bản và từ khóa nhằm tối ưu nội dung qua từng giai đoạn.',
        ],
        previewPlatform: 'Luồng triển khai Concept',
        previewTag: 'Insight → Idea → Asset',
        steps: [
          {
            label: '1. Research & Insight',
            text: 'Thu thập dữ liệu nền, quan sát xu hướng mạng xã hội và xác định rào cản/động lực của khách hàng trẻ.',
          },
          {
            label: '2. Big Idea & Content Pillars',
            text: 'Chốt thông điệp chủ đạo và chia 3–4 tuyến nội dung (Giáo dục, Truyền cảm hứng, Tương tác, Chuyển đổi).',
          },
          {
            label: '3. Production & Optimization',
            text: 'Thiết kế ấn phẩm trên Canva, viết kịch bản/caption đa nền tảng và đánh giá hiệu quả bài đăng.',
          },
        ],
      },
    },
    en: {
      social: {
        badge: 'Facebook • Instagram',
        title: 'Social Storytelling & Community Engagement',
        desc: 'Applied in the K65 Freshmen Welcome series and academic/career event promotions at FTU.',
        checklist: [
          'Identify reader emotions (curiosity, hesitation, excitement) before drafting the opening hook.',
          'Maintain a relatable voice that stays true to the brand identity.',
          'Align closely with visual designers so the graphic headline complements rather than repeats the caption.',
        ],
        previewPlatform: 'Social Post Blueprint',
        previewTag: 'Copy × Visual Sync',
        steps: [
          {
            label: '1. Thumb-stopping Hook',
            text: 'Open with a relatable student/youth moment or sharp question in the first two lines.',
          },
          {
            label: '2. Scannable Story & Value',
            text: 'Structure short paragraphs that clearly show why the event or topic matters to the reader.',
          },
          {
            label: '3. Natural CTA & Visual Pair',
            text: 'Prompt comments, shares, or sign-ups alongside cohesive Canva or designer-crafted visuals.',
          },
        ],
      },
      pr: {
        badge: 'Press Release • Event Recap',
        title: 'Seminar PR & Corporate Connection Writing',
        desc: 'Grounded in hands-on editorial support at FTU Institute of Economics & International Business.',
        checklist: [
          'Translate specialized academic/industry topics into clear takeaways for students.',
          'Verify speaker titles, partner names, and event details with high accuracy.',
          'Pair structured recaps with on-site event photography to convey credibility and warmth.',
        ],
        previewPlatform: 'PR / Recap Structure',
        previewTag: 'Academic & Corporate Tone',
        steps: [
          {
            label: '1. Concise 5W1H Lead',
            text: 'Summarize the event, organizers, guest speakers, and core theme in the opening paragraph.',
          },
          {
            label: '2. Key Takeaways',
            text: 'Distill 3–4 actionable insights from speakers into clean, readable bullet points.',
          },
          {
            label: '3. Closing & Appreciation',
            text: 'Acknowledge speakers and corporate partners while bridging toward upcoming initiatives.',
          },
        ],
      },
      campaign: {
        badge: "L'Oréal Brandstorm • Digital MKT",
        title: 'Campaign Ideation & Multi-platform Rollout',
        desc: 'Connecting market research with Gen Z insights and social execution.',
        checklist: [
          'Analyze market context and consumer behavior to spot relevant communication angles.',
          'Build a unified concept adaptable across Facebook posts, Instagram carousels, and TikTok shorts.',
          'Review basic keyword relevance and post metrics to refine future iterations.',
        ],
        previewPlatform: 'Campaign Workflow',
        previewTag: 'Insight → Idea → Asset',
        steps: [
          {
            label: '1. Research & Insight',
            text: 'Gather market context, observe social trends, and define target audience drivers and barriers.',
          },
          {
            label: '2. Core Concept & Pillars',
            text: 'Establish one central message and organize 3–4 content pillars across awareness and engagement.',
          },
          {
            label: '3. Asset Creation & Review',
            text: 'Design visual assets in Canva, tailor copy per platform, and track post performance.',
          },
        ],
      },
    },
  };

  const cases = {
    vi: {
      'ftu-business': {
        kicker: '2026 – 2027 • Fanpage & Branding',
        title: 'Cộng tác viên Truyền thông — Trường Kinh doanh (FTU)',
        sub: 'Quảng bá sự kiện học thuật, hướng nghiệp & Chuỗi bài chào tân sinh viên K65',
        context:
          'Fanpage chính thức của Trường Kinh doanh (Đại học Ngoại thương) là kênh kết nối thông tin học thuật, cơ hội nghề nghiệp và đời sống sinh viên. Thách thức đặt ra là giữ được sự chỉn chu của đơn vị đào tạo nhưng vẫn gần gũi với sinh viên.',
        actions: [
          'Đề xuất content angle và trực tiếp viết bài truyền thông cho các sự kiện học thuật, hướng nghiệp.',
          'Biên tập tuyến nội dung chào đón tân sinh viên (K65), chú trọng giọng văn thân thiện, đúng nhận diện và khuyến khích tương tác tự nhiên.',
          'Làm việc song song với đội ngũ thiết kế để thống nhất thông điệp giữa câu chữ (copy) và hình ảnh (visual).',
        ],
        skills: ['Content Angle', 'Facebook Copywriting', 'Tone of Voice', 'Copy–Visual Alignment'],
      },
      'loreal-brandstorm': {
        kicker: '2026 • Cuộc thi chuyên môn',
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
        kicker: '2026 • Dự án chuyên ngành',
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
        kicker: '2025 – 2026 • PR & Sự kiện',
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
        kicker: '2026 – 2027 • Fanpage & Branding',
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
        kicker: '2026 • Marketing Competition',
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
        kicker: '2026 • Academic Project',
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
        kicker: '2025 – 2026 • PR & Events',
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

  function renderShowcaseTab(tabKey) {
    currentTab = tabKey;
    const data = tabData[currentLang][tabKey];
    const panel = document.getElementById('showcasePanel');
    if (!panel || !data) return;

    panel.innerHTML = `
      <div class="angle-layout">
        <div class="angle-meta-box">
          <span class="angle-badge">${data.badge}</span>
          <h3>${data.title}</h3>
          <p style="margin:0;color:var(--ink-muted);font-size:0.93rem;">${data.desc}</p>
          <ul class="angle-checklist">
            ${data.checklist.map((item) => `<li>${item}</li>`).join('')}
          </ul>
        </div>
        <div class="angle-preview">
          <div class="angle-preview-head">
            <strong>${data.previewPlatform}</strong>
            <span>${data.previewTag}</span>
          </div>
          <div class="angle-structure">
            ${data.steps
              .map(
                (step) => `
              <div class="structure-step">
                <strong>${step.label}</strong>
                <p>${step.text}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  }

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

    document.querySelectorAll('.lang-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.lang === lang);
    });

    renderShowcaseTab(currentTab);
  }

  // Language switcher
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'vi' ? 'en' : 'vi');
    });
  }

  // Showcase tabs
  document.querySelectorAll('.showcase-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.showcase-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderShowcaseTab(tab.dataset.tab);
    });
  });

  // Portfolio filters
  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      document.querySelectorAll('.work-card').forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const visible = filter === 'all' || categories.includes(filter);
        card.classList.toggle('is-hidden', !visible);
      });
    });
  });

  // Modal logic
  const modal = document.getElementById('caseModal');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  function openCaseModal(caseKey) {
    const item = cases[currentLang][caseKey];
    if (!item || !modal || !modalBody) return;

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

    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeCaseModal() {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-case]').forEach((btn) => {
    btn.addEventListener('click', () => openCaseModal(btn.dataset.openCase));
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeCaseModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCaseModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) {
      closeCaseModal();
    }
  });

  // Copy helper & toast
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

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy');
      try {
        await navigator.clipboard.writeText(value);
        showToast(currentLang === 'vi' ? `Đã sao chép: ${value}` : `Copied: ${value}`);
      } catch {
        showToast(value);
      }
    });
  });

  // Print PDF
  const printBtn = document.getElementById('printBtn');
  if (printBtn) {
    printBtn.addEventListener('click', () => window.print());
  }

  // Mobile menu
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

  // Reveal on scroll
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  // Interactive cursor spotlight on futuristic glass cards
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  // Initial render
  renderShowcaseTab('social');
})();
