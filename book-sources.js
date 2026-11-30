window.SkinStudyBooks = {
  policy: "Tủ sách ghi nhận thư mục và bản đồ chủ đề, không chứa toàn văn sách. Các ấn bản cũ chỉ dùng làm nền tảng và phải được đối chiếu với hướng dẫn hiện hành.",
  books: [
    {
      id: "cosmeceuticals",
      title: "Cosmeceuticals and Cosmetic Ingredients",
      edition: "Ấn bản thứ nhất",
      year: 2015,
      filename: "Cosmeceuticals and Cosmetic Ingredients.txt",
      topics: ["hóa mỹ phẩm", "INCI và tuyên bố sản phẩm", "hoạt chất", "mụn", "dưỡng ẩm"],
      chapters: [
        "Ch. 1–5: phân loại da, hóa mỹ phẩm, cách ghi tên thành phần, tuyên bố sản phẩm và cấu trúc da.",
        "Ch. 75–79: tổng quan mụn, benzoyl peroxide, salicylic acid và retinoid."
      ],
      note: "Nguồn tham khảo về thành phần và sản phẩm; không xem nội dung quảng bá thành phần là bằng chứng độc lập cho hiệu quả của công thức.",
      curriculumMap: [
        { session: 1, references: ["Ch. 1–5: phân loại da và cấu trúc da."] },
        { session: 3, references: ["Ch. 2–5: hóa mỹ phẩm, tên thành phần và tuyên bố sản phẩm."] },
        { session: 5, references: ["Các chương về retinoid và chất chống oxy hóa; chỉ đối chiếu cơ chế, không hứa hẹn trẻ hóa."] },
        { session: 7, references: ["Ch. 75–79: mụn và một số thành phần thường gặp."] }
      ]
    },
    {
      id: "draelos-products",
      title: "Cosmetic Dermatology: Products and Procedures",
      edition: "Ấn bản thứ hai",
      year: 2016,
      filename: "Cosmetic Dermatology - Products and Procedures by Draelos, 2nd Edition (2016).txt",
      topics: ["hàng rào da", "lão hóa do ánh nắng", "sắc tố", "da nhạy cảm", "sản phẩm và quy trình thẩm mỹ"],
      chapters: [
        "Ch. 1: Epidermal Barrier (tr. 3); Ch. 2: Photoaging (tr. 13).",
        "Ch. 3: Pigmentation and Skin of Color (tr. 23); Ch. 4: Sensitive Skin and the Somatosensory System (tr. 33).",
        "Ch. 5–8: đánh giá sản phẩm không xâm lấn, viêm da tiếp xúc, phân phối hoạt chất và kem/thuốc mỡ (tr. 42–75)."
      ],
      note: "Sách chuyên ngành đã xuất bản năm 2016; nội dung về sản phẩm và thủ thuật được dùng để đặt câu hỏi học thuật, không làm hướng dẫn thực hiện.",
      curriculumMap: [
        { session: 1, references: ["Ch. 1: Epidermal Barrier."] },
        { session: 2, references: ["Ch. 5: các phương pháp không xâm lấn để đánh giá sản phẩm."] },
        { session: 3, references: ["Ch. 6–8: tác nhân bôi, phân phối hoạt chất và dạng bào chế."] },
        { session: 4, references: ["Ch. 1 và 6: hàng rào da, da nhạy cảm và viêm da tiếp xúc."] },
        { session: 8, references: ["Ch. 3–4: sắc tố, tông da và da nhạy cảm."] },
        { session: 9, references: ["Ch. 3: sắc tố và da màu."] },
        { session: 12, references: ["Các phần về quy trình thẩm mỹ chỉ dùng ở mức tổng quan rủi ro và bằng chứng."] }
      ]
    },
    {
      id: "textbook-cosmetic",
      title: "Textbook of Cosmetic Dermatology",
      edition: "Ấn bản thứ năm",
      year: 2017,
      filename: "Textbook of Cosmetic Dermatology.txt",
      topics: ["sinh lý da", "mất nước qua da", "da nhạy cảm", "retinoid", "acid hữu cơ", "chất chống oxy hóa"],
      chapters: [
        "Ch. 1–4: sinh lý da, ảnh hưởng khí hậu, mất nước qua da và sự thấm qua móng (tr. 3–32).",
        "Ch. 5–14: da nhạy cảm, acid hữu cơ, retinoid, chất chống oxy hóa và ceramide (tr. 45–123)."
      ],
      note: "Ấn bản năm 2017; hữu ích cho nền tảng sản phẩm và sinh lý, nhưng không thay cho tổng quan hoặc hướng dẫn mới hơn.",
      curriculumMap: [
        { session: 1, references: ["Ch. 1–3: sinh lý da và mất nước qua da."] },
        { session: 3, references: ["Ch. 6–14: acid, retinoid, chất chống oxy hóa và ceramide."] },
        { session: 4, references: ["Ch. 5 và 14: da nhạy cảm và lipid hàng rào."] },
        { session: 5, references: ["Ch. 7–10: retinoid và các chủ đề liên quan đến quang lão hóa."] },
        { session: 7, references: ["Các chương về acid và retinoid là bối cảnh thành phần; không thay hướng dẫn điều trị mụn."] }
      ]
    },
    {
      id: "principles-practice",
      title: "Cosmetic Dermatology: Principles and Practice",
      edition: "Ấn bản thứ hai",
      year: 2009,
      filename: "Cosmetic Dermatology - Principles and Practice.txt",
      topics: ["sinh học da", "mụn", "rosacea", "lão hóa", "chống nắng", "thành phần", "sẹo", "laser"],
      chapters: [
        "Ch. 1–6: thượng bì, trung bì, miễn dịch da, lão hóa và quang lão hóa (tr. 3–34).",
        "Ch. 15–20: mụn, rosacea, viêm da tiếp xúc, nếp nhăn và peel (tr. 121–148).",
        "Ch. 24 và 26: laser/thiết bị ánh sáng và chỉnh sửa sẹo mặt (tr. 212–227).",
        "Ch. 28–33: quy định mỹ phẩm/thuốc, chống nắng, retinoid, làm sạch, dưỡng ẩm và thành phần làm sáng (tr. 241–279)."
      ],
      note: "Ấn bản cũ (2009), gồm nội dung thủ thuật và phân loại sản phẩm có thể không còn phù hợp. Chỉ dùng để định hướng chủ đề, không dùng làm khuyến nghị điều trị hiện nay.",
      curriculumMap: [
        { session: 1, references: ["Ch. 1–4: cấu trúc và miễn dịch da."] },
        { session: 3, references: ["Ch. 27–33: sản phẩm, quy định và nhóm thành phần."] },
        { session: 5, references: ["Ch. 6, 19–20 và 29: quang lão hóa, peel và chống nắng."] },
        { session: 7, references: ["Ch. 15: Acne."] },
        { session: 8, references: ["Ch. 16: Rosacea."] },
        { session: 9, references: ["Ch. 33: Depigmenting Agents; cần đối chiếu bằng chứng hiện hành."] },
        { session: 10, references: ["Ch. 26: Facial Scar Revision; chỉ bàn về mục tiêu và giới hạn."] },
        { session: 12, references: ["Ch. 24: Lasers and Light Devices; không sử dụng thông số vận hành."] },
        { session: 14, references: ["Ch. 28: Cosmetic and Drug Regulation; quy định được trình bày theo bối cảnh của sách."] }
      ]
    },
    {
      id: "problem-based-cosmetics",
      title: "Cosmetics and Dermatological Problems and Solutions: A Problem-Based Approach",
      edition: "Ấn bản thứ ba",
      year: 2011,
      filename: "Cosmetics and Dermatological Problems and Solutions - A Problem-Based Approach.txt",
      topics: ["mụn", "rosacea", "eczema", "viêm da tiếp xúc", "lão hóa", "da màu", "sẹo", "chống nắng"],
      chapters: [
        "Phần I: mụn, rosacea, dưỡng ẩm trong eczema, da nhạy cảm/viêm da tiếp xúc, lão hóa, sẹo mặt, sắc tố và chống nắng.",
        "Phần II: vệ sinh cá nhân, chất làm sạch, khô da, dưỡng ẩm và phản ứng với hương liệu."
      ],
      note: "Cách tiếp cận theo vấn đề hữu ích cho ca giả lập; các lựa chọn sản phẩm và xử trí trong sách không thay thế đánh giá y khoa hiện hành.",
      curriculumMap: [
        { session: 4, references: ["Phần I, Ch. 3–4: eczema, da nhạy cảm và viêm da tiếp xúc."] },
        { session: 7, references: ["Phần I, Ch. 1: Acne and cosmetics."] },
        { session: 8, references: ["Phần I, Ch. 2: Rosacea and cosmetics."] },
        { session: 9, references: ["Phần I, Ch. 7 và 9: sắc tố da màu và quang bảo vệ mặt."] },
        { session: 10, references: ["Phần I, Ch. 6: sẹo mặt và che phủ."] },
        { session: 14, references: ["Phần I, Ch. 14 và Phần II: thành phần có vấn đề, làm sạch và vệ sinh."] }
      ]
    },
    {
      id: "fitzpatrick",
      title: "Fitzpatrick's Dermatology in General Medicine",
      edition: "Ấn bản thứ tám",
      year: 2012,
      filename: "Fitzpatrick's Dermatology in General Medicine (8th Edition).txt",
      topics: ["da liễu tổng quát", "đọc bằng chứng", "sinh học da", "sắc tố và tông da"],
      chapters: [
        "Ch. 2: Evidence-Based Dermatology (tr. 9).",
        "Ch. 7: Development and Structure of Skin (tr. 58); Ch. 9: Racial Considerations: Skin of Color (tr. 91)."
      ],
      note: "Giáo trình da liễu tổng quát đã xuất bản năm 2012. Dùng để củng cố khái niệm y khoa và tư duy bằng chứng; không dùng như phác đồ hiện hành.",
      curriculumMap: [
        { session: 1, references: ["Ch. 7 và 9: cấu trúc da và chủ đề da màu."] },
        { session: 2, references: ["Ch. 2: Evidence-Based Dermatology, làm nền cho phân biệt quan sát và kết luận."] },
        { session: 9, references: ["Ch. 9: chủ đề da màu; không suy luận chẩn đoán từ màu da."] },
        { session: 11, references: ["Phần về da liễu tổng quát dùng để nhấn mạnh rằng tổn thương cần được bác sĩ đánh giá."] },
        { session: 14, references: ["Ch. 2: đọc và giới hạn của bằng chứng da liễu."] }
      ]
    },
    {
      id: "lasers",
      title: "Lasers in Dermatology and Medicine: Dermatologic Applications",
      edition: "Ấn bản thứ hai",
      year: 2018,
      filename: "Lasers in Dermatology and Medicine - Dermatologic Applications by Keyvan Nouri.txt",
      topics: ["tương tác laser-mô", "an toàn laser", "tổn thương sắc tố", "sẹo", "tái tạo bề mặt", "trẻ hóa bằng năng lượng"],
      chapters: [
        "Ch. 1: Laser-Tissue Interactions (tr. 1); Ch. 2: Laser Safety (tr. 37).",
        "Ch. 3–4: tổn thương mạch máu và sẹo (tr. 49–63); Ch. 6: tổn thương sắc tố (tr. 83).",
        "Ch. 9–12: tái tạo bề mặt, fractional photothermolysis và trẻ hóa/thắt chặt da bằng ánh sáng (tr. 137–213)."
      ],
      note: "Nguồn chuyên ngành về thiết bị năng lượng, đã xuất bản năm 2018. Nội dung chỉ dùng để học cơ chế, bằng chứng, nguy cơ và chuyển tuyến; không đưa thông số hay hướng dẫn thao tác.",
      curriculumMap: [
        { session: 9, references: ["Ch. 6: điều trị tổn thương sắc tố bằng laser; chỉ thảo luận rủi ro và giới hạn."] },
        { session: 10, references: ["Ch. 4: laser cho sẹo; không hướng dẫn thực hiện."] },
        { session: 12, references: ["Ch. 1–2 và 9–10: tương tác mô, an toàn, tái tạo bề mặt và fractional photothermolysis."] },
        { session: 13, references: ["Ch. 12: thiết bị ánh sáng/trẻ hóa không xâm lấn; không suy diễn sang hiệu quả HIFU."] }
      ]
    },
    {
      id: "skin-care-beyond-basics",
      title: "Skin Care: Beyond the Basics",
      edition: "Ấn bản thứ tư",
      year: 2012,
      filename: "Skin Care - Beyond the Basics, 4th Edition.txt",
      topics: ["kiến thức chăm sóc da", "vệ sinh", "miễn dịch", "bệnh lây truyền", "an toàn trong môi trường thẩm mỹ"],
      chapters: [
        "Ch. 1–2: nền tảng giải phẫu/sinh lý và vệ sinh, làm sạch/khử khuẩn trong thực hành chăm sóc da.",
        "Ch. 3–5: hệ miễn dịch, bệnh truyền nhiễm và hormone."
      ],
      note: "Sách hướng tới bối cảnh chăm sóc da/thẩm mỹ và đã xuất bản năm 2012. Nội dung vệ sinh được xem là nền tảng giáo dục, không thay thế quy định kiểm soát nhiễm khuẩn hiện hành.",
      curriculumMap: [
        { session: 1, references: ["Ch. 1: giải phẫu và sinh lý da."] },
        { session: 2, references: ["Các phần về giới hạn vai trò và giao tiếp trong bối cảnh chăm sóc da."] },
        { session: 14, references: ["Ch. 2–4: vệ sinh, miễn dịch và bệnh truyền nhiễm; đối chiếu hướng dẫn kiểm soát nhiễm khuẩn hiện hành."] }
      ]
    },
    {
      id: "art-skin-health",
      title: "The Art of Skin Health Restoration and Rejuvenation: The Science of Clinical Practice",
      edition: "Ấn bản thứ hai",
      year: 2015,
      filename: "The Art of Skin Health Restoration and Rejuvenation - The Science of Clinical Practice.txt",
      topics: ["sinh lý da", "tác nhân bôi", "trẻ hóa", "sắc tố", "peel", "biến chứng", "nguồn năng lượng"],
      chapters: [
        "Ch. 1–4: giải phẫu/sinh lý, mục tiêu phục hồi da, tác nhân bôi và hệ thống phân loại riêng của tác giả.",
        "Ch. 5–7: trẻ hóa, rối loạn viêm liên quan bã nhờn, sắc tố và quang tổn thương.",
        "Ch. 8–12: peel, biến chứng tái tạo bề mặt và laser/nguồn năng lượng."
      ],
      note: "Một số nội dung phản ánh hệ thống phân loại và thực hành riêng của tác giả; không xem đó là chuẩn đồng thuận. Các chương thủ thuật chỉ dùng ở mức khái niệm, nguy cơ và giới hạn bằng chứng.",
      curriculumMap: [
        { session: 1, references: ["Ch. 1–2: giải phẫu/sinh lý và mục tiêu phục hồi hàng rào."] },
        { session: 3, references: ["Ch. 3: tác nhân bôi; đối chiếu tuyên bố với bằng chứng độc lập."] },
        { session: 5, references: ["Ch. 5 và 8–9: trẻ hóa và peel; chỉ bàn về mục tiêu, nguy cơ và bằng chứng."] },
        { session: 7, references: ["Ch. 6: rối loạn viêm liên quan bã nhờn, dùng như bối cảnh chứ không thay guideline mụn."] },
        { session: 9, references: ["Ch. 7: vấn đề sắc tố và quang tổn thương."] },
        { session: 10, references: ["Ch. 11: phản ứng và biến chứng của tái tạo bề mặt."] },
        { session: 12, references: ["Ch. 12: laser và nguồn năng lượng; không dùng thông số vận hành."] },
        { session: 13, references: ["Ch. 12: nguồn năng lượng; không xem đây là bằng chứng riêng cho HIFU."] }
      ]
    }
  ]
};
