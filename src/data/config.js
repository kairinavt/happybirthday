// Birthday Memory Book Configuration File
// Cấu hình thông tin cá nhân hóa (Section 15 & 16 in rule.md)
// Bạn có thể dễ dàng chỉnh sửa tên, ngày, ảnh, lời chúc tại đây!

export const config = {
  // Thông tin chung
  partnerName: "Hồng My",
  myName: "Văn Khải",
  birthdayDate: "12/09/2003",

  // Nhạc nền (Romantic / Lofi soft background music)
  musicUrl: "https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3",

  // Page 1 - Trang Bìa
  cover: {
    title: "♡CÂU CHUYỆN CỦA CHÚNG MÌNH♡",
    subtitle: "Cuốn sách nhỏ lưu giữ yêu thương",
    buttonText: "Mở ra câu chuyện của chúng ta♡"
  },

  // Page 2 - Chương 01: Nơi Bắt Đầu
  beginning: {
    chapter: "Chương 01",
    title: "Nơi Tình Yêu Bắt Đầu",
    date: "17/01/2026",
    description: "Nơi mọi thứ bắt đầu... Một khoảnh khắc thật bình dị nhưng đã mở ra một chương thật đẹp trong cuộc đời anh. Cảm ơn vì câu chuyện của chúng mình đã bắt đầu từ đó.",
    photo: "/src/images/QC.jpeg",
    caption: "Vẻ đẹp làm việc của QC tôi yêu=))) ♡"
  },

  // Page 3 - Những Kỷ Niệm Đáng Nhớ (Scrapbook items)
  memories: [
    {
      id: 1,
      date: "[THÁNG 23/03/2026]",
      title: "Cái nắm tay đầu tiên",
      description: "Cái nắm tay ngại ngùng hị hị ><",
      photo: "/src/images/SYc7ZvEg.jpeg",
      rotation: -3,
    },
    {
      id: 2,
      date: "[THÁNG 17/1/2026]",
      title: "Buổi hẹn hò đầu tiên",
      description: "Anh phân vân chọn quán ăn thì em kiu ăn bún chả. Em ngại chụp nên không chụp được=))",
      photo: "/src/images/mqHtz8qU.jpeg",
      rotation: 4,
    },
    {
      id: 3,
      date: "[THÁNG 11/04/2026]",
      title: "Nơi ở mới việc làm mới",
      description: "Dọn nhà nhưng là nhà ai người nấy ở nghen =))))",
      photo: "/src/images/donha.jpeg",
      rotation: -2,
    }
  ],

  // Page 4 - Album Ảnh Kỷ Niệm (Interactive Lightbox Modal)
  photoAlbum: [
    {
      id: 1,
      url: "/src/images/cuoituoi.jpeg",
      caption: "Nụ cười tỏa nắng làm anh ngẩn ngơ ♡",
      date: "[NGÀY KỶ NIỆM 1]"
    },
    {
      id: 2,
      url: "/src/images/namdau.jpeg",
      caption: "Ẻm nắm đầu tui nè siêu cấp bạo lực gia đình=)))",
      date: "[NGÀY KỶ NIỆM 2]"
    },
    {
      id: 3,
      url: "/src/images/cafe.jpeg",
      caption: "Mỗi ngày trôi qua đều là một món quà",
      date: "[NGÀY KỶ NIỆM 3]"
    },
    {
      id: 4,
      url: "/src/images/ngoixom.jpeg",
      caption: "Bà này mà lùn lùn chắc cute lắm =)))",
      date: "[NGÀY KỶ NIỆM 4]"
    }
  ],

  // Page 5 - Những Điều Nho Nhỏ Anh Yêu Ở Em
  thingsILove: [
    "Nụ cười rạng rỡ làm bừng sáng cả ngày dài mệt mỏi của anh.",
    "Cách em chăm chú và say sưa khi kể về những điều em thích.",
    "Ánh mắt ấm áp và sự dịu dàng êm ái em dành cho anh.",
    "Những thói quen nho nhỏ vô cùng đáng yêu của em.",
    "Cách em biến những ngày bình thường nhất trở nên thật đặc biệt."
  ],

  // Page 6 - Hành Trình Yêu Thương
  timeline: [
    { year: "2025", date: "[THÁNG 11]", title: "Lần đầu chạm mắt", description: "Ánh mắt đầu tiên ngập ngừng trao nhau." },
    { year: "2026", date: "[THÁNG 01]", title: "Buổi hẹn hò đầu tiên", description: "Chở em về nhà dưới trời đêm" },
    { year: "2026", date: "[THÁNG 04]", title: "Chuyển nhà mới", description: "Chúc em có một nơi làm việc mới nhiều may mắn" },
    { year: "2026", date: "[THÁNG 03]", title: "Thêm nhiều kỷ niệm đẹp", description: "Cùng nắm tay vượt qua những thử thách nhỏ." },
    { year: "2026", date: "[12/09]", title: "Sinh nhật em yêu", description: "Chúc mừng sinh nhật thiên thần nhỏ của anh ♡" }
  ],

  // Page 7 & 8 - Phong Thư & Bức Thư Tay
  letter: {
    envelopeTitle: "Bức thư tình gửi em 💌",
    envelopeButton: "Mở thư ra nha ♡",
    salutation: "Gửi công chúa của anh,",
    photo: "/src/images/child.jpeg", // Đường dẫn ảnh chèn vào lá thư
    paragraphs: [
      "Hôm nay là một ngày vô cùng đặc biệt — ngày em đến với thế giới này và mang theo biết bao điều tuyệt vời.",
      "Cảm ơn em vì đã xuất hiện trong cuộc đời anh, vì đã cùng anh chia sẻ những niềm vui, những nỗi buồn, và cùng nhau tạo nên những ký ức vô giá.",
      "Anh mong rằng tuổi mới sẽ mang đến cho em thật nhiều nụ cười, sự bình yên trong tâm hồn, và luôn có anh bên cạnh nâng niu từng giấc mơ của em.",
      "Khi em gặp khó khăn hay vấp ngã hãy nhớ luôn có anh ở đây , anh luôn là điểm tựa cho em",
      "Chúc mừng sinh nhật tình yêu của anh! ♡"
    ],
    closing: "Thương yêu em thật nhiều,",
    signature: "Any siêu phiền của em"
  },

  // Page 9 - Món Quà Bất Ngờ
  surprise: {
    teaser: "Khoan đã nào...",
    subTeaser: "Vẫn còn một món quà bất ngờ nữa nè...",
    title: "CHÚC MỪNG SINH NHẬT!",
    message: "♡ ANH YÊU EM NHIỀU LẮM NHIỀU NHIỀU ĐẾN MỨC KHÔNG THỂ TẢ♡",
    wishes: "Chúc em tuổi mới luôn rạng rỡ, xinh đẹp, hạnh phúc và gặp thật nhiều may mắn trong công việc."
  },

  // Save The Date Page
  saveTheDate: {
    chapter: "Đặc Biệt",
    title: "SAVE THE DATE ♡",
    subtitle: "Một ngày vô cùng đặc biệt không thể nào quên",
    day: "12",
    month: "Tháng 09",
    year: "2026",
    fullDate: "12 / 09 / 2026",
    time: "18:30 — Tối Ngày 12/09/2026",
    location: "ROM Pizza 🍕",
    address: "ROM Pizza — Mở bản đồ để xem vị trí 📍",
    mapUrl: "https://www.google.com/maps/place/ROM+Pizza/@10.9020201,106.7068626,3a,75y/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgIC71cOyCQ!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgrass-cs%2FACvplmNFBIzSwPuYHa5rOwdzwPX9D5NKPlndekp8u2wbyQGuUYx63QleFQmR2s2Hi1YQRRKB4u91QR1LPYt4OwYoXFYyjEctjD13dJuFLjIij6AHHU7THsQeeN7SOn6iUb5TGqzinMeW%3Dk-no!7i2252!8i4000!4m8!3m7!1s0x3174d7007a0b8bf5:0xc3427920c71e8429!8m2!3d10.9020201!4d106.7068626!9m1!1b1!16s%2Fg%2F11vz8gkv58?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D",
    note: "Ngày sinh nhật của cô gái đáng yêu nhất trên đời! Đã khoanh tròn mốc đỏ ngọt ngào trong tim anh ♡",
    photo: "/src/images/ROM.jpg"
  },


  // Page 10 - Trang Kết
  final: {
    quote: "Và đây chưa phải là hồi kết cho câu chuyện của hai ta...",
    subQuote: "Đó chỉ là một trang mới thật đẹp vừa được mở ra.",
    comingNext: "Chương tiếp theo... Sẽ sớm thôi ♡",
    replayButton: "Đọc lại câu chuyện của chúng mình ♡"
  }
};
