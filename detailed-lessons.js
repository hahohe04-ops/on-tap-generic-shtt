const DETAILED_LESSONS = [
  {
    id: 'bai-2', number: '02', title: 'Bài 2: Quyền sở hữu trí tuệ',
    description: 'Từ khái niệm tài sản trí tuệ đến quyền tác giả, sở hữu công nghiệp và những cách phân biệt dễ gặp trong đề.',
    minutes: 25, source: ['bai', 1],
    sections: [
      { id: 'muc-tieu', title: '1. Học xong bài này, bạn cần nắm gì?', page: 1, blocks: [
        { kind: 'text', text: 'Bài học đặt ra hai mục tiêu: hiểu **khái niệm và cách phân loại sở hữu trí tuệ**, sau đó **so sánh quyền tác giả với quyền sở hữu công nghiệp**. Thay vì học thuộc rời rạc, hãy luôn tự hỏi: đề đang nói đến tác phẩm, giải pháp kỹ thuật hay dấu hiệu dùng trong kinh doanh?' },
        { kind: 'important', text: 'Ba nhóm lớn: **quyền tác giả và quyền liên quan** · **quyền sở hữu công nghiệp** · **quyền đối với giống cây trồng**.' },
        { kind: 'tip', text: 'Nhớ bằng ba từ khóa: **TÁC PHẨM – CÔNG NGHIỆP – CÂY TRỒNG**. Nếu câu hỏi nhắc bài báo, nghĩ đến tác giả; nhắc sáng chế, nghĩ đến sở hữu công nghiệp.' }
      ]},
      { id: 'khai-niem', title: '2. Sở hữu trí tuệ là gì và vì sao cần bảo hộ?', page: 3, blocks: [
        { kind: 'text', text: '**Tài sản trí tuệ** gắn với thành quả hoạt động trí tuệ hoặc uy tín kinh doanh. Khác với quyển sách giấy có thể cầm nắm, nội dung sáng tạo trong sách là yếu tố vô hình. Quyền sở hữu trí tuệ là các quyền của tổ chức, cá nhân đối với những đối tượng đó theo pháp luật.' },
        { kind: 'example', text: 'Một công ty làm ra hộp thuốc: hình thức bài giới thiệu do người viết sáng tạo có thể liên quan đến quyền tác giả; tên dùng để phân biệt thuốc có thể là nhãn hiệu; giải pháp kỹ thuật đáp ứng điều kiện có thể được xem xét là sáng chế. **Một sản phẩm có thể chứa nhiều đối tượng quyền.**' },
        { kind: 'text', text: 'Bảo hộ giúp ghi nhận quyền của chủ thể, khuyến khích sáng tạo và tạo cơ sở xử lý hành vi xâm phạm. Đồng thời, thông tin công bố về công nghệ cũng giúp người khác tìm hiểu tình trạng kỹ thuật và định hướng nghiên cứu.' },
        { kind: 'trap', text: 'Không phải cứ có ý tưởng hay hoặc công sức đầu tư là tự động được cấp mọi loại văn bằng. Mỗi đối tượng có **điều kiện, căn cứ xác lập và phạm vi bảo hộ riêng**.' }
      ]},
      { id: 'phan-loai', title: '3. Ba nhóm quyền: nhận diện bằng ví dụ', page: 5, blocks: [
        { kind: 'table', headers: ['Nhóm quyền', 'Đối tượng thường gặp', 'Từ khóa trong đề'], rows: [
          ['Quyền tác giả và quyền liên quan', 'Bài viết, sách, tác phẩm khoa học; cuộc biểu diễn, bản ghi âm/ghi hình.', 'Tác phẩm · hình thức thể hiện · bản ghi'],
          ['Quyền sở hữu công nghiệp', 'Sáng chế, kiểu dáng công nghiệp, nhãn hiệu, tên thương mại, chỉ dẫn địa lý, bí mật kinh doanh, thiết kế bố trí.', 'Giải pháp · hình dáng · dấu hiệu'],
          ['Quyền đối với giống cây trồng', 'Giống cây trồng được chọn tạo hoặc phát hiện và phát triển theo điều kiện bảo hộ.', 'Giống · vật liệu nhân giống · thu hoạch']
        ] },
        { kind: 'example', text: 'Đề hỏi: “Bài báo khoa học có phải đối tượng sở hữu công nghiệp không?” → **Không**. Bài báo là tác phẩm; nhãn hiệu, sáng chế và kiểu dáng mới là những ví dụ điển hình của sở hữu công nghiệp.' },
        { kind: 'tip', text: 'Gặp câu “**ngoại trừ**”, phân loại từng phương án trước. Đừng chọn theo tên môn học hay theo việc đối tượng đó có giá trị kinh tế.' }
      ]},
      { id: 'tac-gia', title: '4. Quyền tác giả và quyền liên quan', page: 11, blocks: [
        { kind: 'text', text: '**Quyền tác giả** gắn với tác phẩm do tác giả sáng tạo hoặc do chủ sở hữu nắm quyền. Tác phẩm có thể thuộc lĩnh vực văn học, nghệ thuật, khoa học. Quyền này bảo hộ **hình thức thể hiện có tính nguyên gốc**, không bảo hộ một ý tưởng trừu tượng chỉ vì ý tưởng đó xuất hiện trước.' },
        { kind: 'example', text: 'Hai người cùng có ý tưởng viết về một hiệu thuốc. Nếu mỗi người độc lập viết nội dung của riêng mình thì chỉ việc cùng chọn chủ đề chưa đủ để kết luận sao chép. Cần xem cách thể hiện và hành vi sử dụng cụ thể.' },
        { kind: 'text', text: '**Quyền liên quan** gắn với cuộc biểu diễn, bản ghi âm, ghi hình, chương trình phát sóng và đối tượng liên quan được luật quy định. Ví dụ: một bài hát có thể đồng thời liên quan đến người sáng tác, người biểu diễn và bản ghi âm.' },
        { kind: 'important', text: 'Quyền tác giả phát sinh khi tác phẩm **được sáng tạo và thể hiện dưới hình thức vật chất nhất định**; không phụ thuộc vào việc đã đăng ký hay chưa. Giấy chứng nhận đăng ký hữu ích cho việc chứng minh quyền.' },
        { kind: 'trap', text: '**Tác giả** là người trực tiếp sáng tạo; **chủ sở hữu quyền tác giả** là chủ thể nắm quyền theo trường hợp tương ứng. Hai vai trò có thể thuộc cùng một người hoặc khác nhau.' }
      ]},
      { id: 'nhan-than-tai-san', title: '5. Quyền nhân thân, quyền tài sản và thời hạn', page: 13, blocks: [
        { kind: 'text', text: 'Quyền tác giả gồm hai nhóm: **quyền nhân thân** gắn với mối liên hệ giữa tác giả và tác phẩm; **quyền tài sản** gắn với việc khai thác tác phẩm. Hãy đọc chính xác quyền cụ thể trước khi trả lời thời hạn.' },
        { kind: 'list', items: ['Theo giáo trình, các quyền nhân thân như đặt tên, đứng tên và bảo vệ sự toàn vẹn tác phẩm được nêu trong nhóm bảo hộ vô thời hạn.', 'Quyền công bố tác phẩm và quyền tài sản có thời hạn; cách xác định phụ thuộc loại tác phẩm và thời điểm liên quan.', 'Với nhiều tác phẩm khác nhóm có thời hạn riêng, tài liệu nêu mốc suốt cuộc đời tác giả và 50 năm tiếp theo sau năm tác giả mất; nếu là đồng tác giả thì xét tác giả cuối cùng qua đời.'] },
        { kind: 'important', text: 'Bẫy hay gặp: **quyền công bố** không được xếp chung một cách máy móc với mọi quyền nhân thân được nêu là vô thời hạn.' },
        { kind: 'tip', text: 'Nhớ: **TÊN – ĐỨNG TÊN – TOÀN VẸN** là ba từ khóa của nhóm vô thời hạn trong bài; gặp **CÔNG BỐ** thì dừng lại, xem quy tắc thời hạn.' },
        { kind: 'trap', text: 'Các mốc là cách ôn theo giáo trình; thời hạn của từng loại tác phẩm, ngoại lệ và quy định hiện hành cần được đối chiếu khi áp dụng thực tế.' }
      ]},
      { id: 'so-sanh', title: '6. So sánh quyền tác giả và sở hữu công nghiệp', page: 6, blocks: [
        { kind: 'table', headers: ['Tiêu chí', 'Quyền tác giả', 'Quyền sở hữu công nghiệp'], rows: [
          ['Đối tượng', 'Tác phẩm văn học, nghệ thuật, khoa học.', 'Sáng chế, kiểu dáng, nhãn hiệu và các đối tượng khác.'],
          ['Điểm trọng tâm', 'Hình thức thể hiện nguyên gốc của tác phẩm.', 'Tùy đối tượng: giải pháp kỹ thuật, hình dáng hoặc dấu hiệu kinh doanh.'],
          ['Căn cứ phát sinh/xác lập', 'Phát sinh khi tác phẩm được sáng tạo và thể hiện dưới hình thức vật chất nhất định.', 'Tùy đối tượng: có trường hợp cần đăng ký; có trường hợp dựa vào sử dụng hoặc giữ bí mật hợp pháp.'],
          ['Đăng ký', 'Không phải điều kiện phát sinh quyền.', 'Phải xét riêng: không phải mọi đối tượng đều có cùng cơ chế xác lập.']
        ] },
        { kind: 'example', text: 'Một thiết kế thời trang có thể liên quan đến **quyền tác giả đối với tác phẩm tạo hình** và cũng có thể được xem xét **bảo hộ kiểu dáng công nghiệp** nếu đáp ứng điều kiện tương ứng. Cùng một sản phẩm nhưng mỗi quyền bảo vệ một khía cạnh.' },
        { kind: 'tip', text: 'Hỏi “**bảo hộ cái gì?**” trước “**phát sinh bằng cách nào?**”. Tác giả → cách thể hiện tác phẩm; công nghiệp → xác định chính xác từng đối tượng.' }
      ]},
      { id: 'nhan-hieu', title: '7. Nhãn hiệu, thương hiệu và khả năng phân biệt', page: 18, blocks: [
        { kind: 'text', text: '**Nhãn hiệu** là dấu hiệu dùng để phân biệt hàng hóa, dịch vụ của các chủ thể khác nhau. Giáo trình giải thích khả năng phân biệt bằng hai ý dễ nhớ: **khác biệt** và **không thông dụng**.' },
        { kind: 'text', text: '**Thương hiệu** là khái niệm thương mại rộng hơn, gắn với hình ảnh và nhận thức về sản phẩm hoặc doanh nghiệp. Nhãn hiệu là một dấu hiệu có thể được bảo hộ theo cơ chế pháp lý; đừng dùng hai từ như thể luôn đồng nghĩa.' },
        { kind: 'example', text: 'Giả sử một cơ sở dùng tên riêng và hình biểu trưng để người mua nhận ra hàng hóa của mình: tên/hình đó có thể được xem xét là nhãn hiệu. Còn uy tín, trải nghiệm và hình ảnh mà khách hàng ghi nhớ thuộc bức tranh thương hiệu rộng hơn.' },
        { kind: 'important', text: 'Trong câu hỏi phân biệt: **nhãn hiệu → hàng hóa, dịch vụ**; **tên thương mại → chủ thể kinh doanh**; **chỉ dẫn địa lý → nguồn gốc địa lý gắn với danh tiếng/chất lượng/đặc tính**.' },
        { kind: 'trap', text: 'Tên mô tả thông thường, dấu hiệu trùng hoặc tương tự gây nhầm lẫn có thể gặp trở ngại khi đăng ký. Kết luận cụ thể cần xem toàn bộ dấu hiệu và hàng hóa, dịch vụ liên quan.' }
      ]},
      { id: 'vi-du-va-tu-kiem', title: '8. Tình huống minh họa và tự kiểm tra', page: 1, blocks: [
        { kind: 'example', text: 'Giáo trình dùng ví dụ xe DREAM II để giải thích rủi ro khi kiểu dáng đã đưa ra thị trường mà chưa được xem xét đăng ký bảo hộ thích hợp. Bài học rút ra: cần cân nhắc **tính mới, thời điểm công bố và phạm vi lãnh thổ**; không chỉ nhìn việc sản phẩm có nổi tiếng hay không.' },
        { kind: 'question', question: 'Viết xong một bài báo khoa học thì phải có giấy chứng nhận mới phát sinh quyền tác giả?', answer: 'Không. Quyền phát sinh khi tác phẩm được sáng tạo và thể hiện dưới hình thức vật chất nhất định; đăng ký có thể hỗ trợ chứng minh quyền.' },
        { kind: 'question', question: 'Tên thương mại và nhãn hiệu cùng dùng để phân biệt “hàng hóa, dịch vụ” đúng không?', answer: 'Không hoàn toàn. Nhãn hiệu phân biệt hàng hóa, dịch vụ; tên thương mại phân biệt chủ thể kinh doanh theo phạm vi liên quan.' },
        { kind: 'question', question: 'Vì sao cùng một thiết kế có thể liên quan tới hai nhóm quyền?', answer: 'Vì từng quyền xem xét một khía cạnh khác nhau. Mỗi cơ chế vẫn có điều kiện riêng, không phải có một quyền thì tự động có quyền còn lại.' }
      ]}
    ]
  },
  {
    id: 'bai-3', number: '03', title: 'Bài 3: Luật sở hữu trí tuệ',
    description: 'Hiểu phạm vi điều chỉnh, điều kiện bảo hộ từng đối tượng, thủ tục xác lập quyền và các mốc dễ nhầm.',
    minutes: 35, source: ['bai', 20],
    sections: [
      { id: 'pham-vi', title: '1. Phạm vi và đối tượng của Luật sở hữu trí tuệ', page: 20, blocks: [
        { kind: 'text', text: 'Trang mở đầu của giáo trình giới thiệu Luật sở hữu trí tuệ và mục tiêu tìm hiểu quy định về sở hữu trí tuệ, điều kiện bảo hộ và cách xác lập quyền sở hữu công nghiệp.' },
        { kind: 'important', text: 'Phạm vi điều chỉnh gồm: **quyền tác giả, quyền liên quan; quyền sở hữu công nghiệp; quyền đối với giống cây trồng; và việc bảo hộ các quyền đó**.' },
        { kind: 'example', text: 'Nếu đề hỏi “chỉ dẫn địa lý có nằm ngoài Luật sở hữu trí tuệ không?”, hãy nhớ chỉ dẫn địa lý là **một đối tượng của sở hữu công nghiệp**, nên thuộc phạm vi được nhắc trong luật.' },
        { kind: 'trap', text: 'Trang học bám giáo trình và bộ đề đã cung cấp. Khi vận dụng thực tế, cần đối chiếu văn bản pháp luật đang có hiệu lực và quy định cụ thể của trường hợp.' }
      ]},
      { id: 'thuat-ngu', title: '2. Các thuật ngữ phải phân biệt', page: 21, blocks: [
        { kind: 'table', headers: ['Thuật ngữ', 'Hiểu ngắn gọn', 'Từ khóa nhận diện'], rows: [
          ['Sáng chế', 'Giải pháp kỹ thuật dưới dạng sản phẩm hoặc quy trình để giải quyết một vấn đề xác định.', 'Giải pháp kỹ thuật · sản phẩm/quy trình'],
          ['Kiểu dáng công nghiệp', 'Hình dáng bên ngoài sản phẩm thể hiện bằng hình khối, đường nét, màu sắc hoặc kết hợp.', 'Hình dáng bên ngoài'],
          ['Nhãn hiệu', 'Dấu hiệu phân biệt hàng hóa, dịch vụ của các chủ thể.', 'Phân biệt hàng hóa/dịch vụ'],
          ['Tên thương mại', 'Tên gọi dùng trong kinh doanh để phân biệt chủ thể kinh doanh.', 'Phân biệt chủ thể'],
          ['Chỉ dẫn địa lý', 'Dấu hiệu chỉ sản phẩm có nguồn gốc từ khu vực địa lý xác định, gắn với đặc tính/danh tiếng/chất lượng.', 'Nơi xuất xứ + mối liên hệ địa lý'],
          ['Bí mật kinh doanh', 'Thông tin có giá trị kinh doanh, không dễ có và được giữ bí mật.', 'Giá trị · bí mật · biện pháp bảo mật']
        ] },
        { kind: 'tip', text: '**GIẢI PHÁP → sáng chế; DÁNG → kiểu dáng; HÀNG → nhãn hiệu; CHỦ THỂ → tên thương mại; NƠI → chỉ dẫn địa lý.**' },
        { kind: 'example', text: 'Một chai thuốc có thể có kiểu dáng bên ngoài, mang một nhãn hiệu và được sản xuất bằng giải pháp kỹ thuật. Hãy đọc đề xem họ đang hỏi **khía cạnh nào**, không chọn theo toàn bộ chai thuốc.' }
      ]},
      { id: 'can-cu-xac-lap', title: '3. Quyền phát sinh hoặc được xác lập bằng cách nào?', page: 24, blocks: [
        { kind: 'text', text: 'Không có một cách xác lập giống nhau cho mọi loại quyền. Với những đối tượng công nghiệp như sáng chế, kiểu dáng công nghiệp và nhiều nhãn hiệu, giáo trình nhấn mạnh cơ chế **đăng ký và cấp văn bằng** hoặc công nhận đăng ký theo điều kiện áp dụng.' },
        { kind: 'list', items: ['Quyền tác giả: phát sinh khi tác phẩm được sáng tạo và thể hiện dưới hình thức vật chất nhất định.', 'Tên thương mại: gắn với việc sử dụng hợp pháp trong hoạt động kinh doanh.', 'Bí mật kinh doanh: gắn với việc có được thông tin hợp pháp và thực hiện các biện pháp bảo mật.', 'Nhãn hiệu nổi tiếng: giáo trình nhắc cơ chế xác lập dựa trên sử dụng; cần đối chiếu điều kiện cụ thể.'] },
        { kind: 'important', text: 'Phát biểu “**mọi quyền sở hữu công nghiệp đều chỉ phát sinh sau đăng ký**” là quá rộng. Phải xác định đối tượng cụ thể.' },
        { kind: 'tip', text: 'Nhớ theo động từ: **tác phẩm được tạo**, **tên được dùng**, **bí mật được giữ**; với sáng chế/kiểu dáng, chú ý **đăng ký**.' }
      ]},
      { id: 'sang-che', title: '4. Điều kiện bảo hộ sáng chế và giải pháp hữu ích', page: 26, blocks: [
        { kind: 'text', text: 'Để được xem xét cấp **bằng độc quyền sáng chế**, bộ tài liệu yêu cầu ba điều kiện: tính mới, trình độ sáng tạo và khả năng áp dụng công nghiệp.' },
        { kind: 'table', headers: ['Điều kiện', 'Hiểu theo cách dễ nhớ', 'Dấu hiệu nhận diện'], rows: [
          ['Tính mới', 'Giải pháp chưa bị bộc lộ công khai theo tiêu chí và thời điểm được xem xét.', 'Mới so với thông tin đã công khai'],
          ['Trình độ sáng tạo', 'Là bước tiến sáng tạo, không thể được tạo ra một cách dễ dàng bởi người có hiểu biết trung bình trong lĩnh vực tương ứng.', 'Không dễ suy ra'],
          ['Khả năng áp dụng công nghiệp', 'Có thể chế tạo, sản xuất hàng loạt hoặc áp dụng lặp lại quy trình và đạt kết quả ổn định.', 'Lặp lại được · kết quả ổn định']
        ] },
        { kind: 'important', text: '**Sáng chế: MỚI + TRÌNH ĐỘ SÁNG TẠO + ÁP DỤNG CÔNG NGHIỆP.** Thiếu một điều kiện trong bộ ba thì không chọn đáp án nói đã đáp ứng đủ.' },
        { kind: 'text', text: 'Với **bằng độc quyền giải pháp hữu ích**, giáo trình nêu: không phải hiểu biết thông thường, có tính mới và có khả năng áp dụng công nghiệp. Đề thường cố tình đổi cụm “trình độ sáng tạo” giữa hai loại bằng để gây nhầm.' },
        { kind: 'example', text: 'Một quy trình có thể chạy thử nhiều lần và luôn cho kết quả ổn định: dữ kiện này thể hiện **khả năng áp dụng công nghiệp**; nó chưa đủ để kết luận giải pháp chắc chắn mới hoặc có trình độ sáng tạo.' },
        { kind: 'trap', text: 'Phát minh, lý thuyết khoa học, phương pháp toán học hoặc phương pháp phòng ngừa, chẩn đoán và chữa bệnh cho người/động vật được giáo trình liệt kê trong nhóm không bảo hộ với danh nghĩa sáng chế. Phân biệt nhóm đối tượng với giải pháp kỹ thuật cụ thể.' }
      ]},
      { id: 'kieu-dang', title: '5. Điều kiện bảo hộ kiểu dáng công nghiệp', page: 28, blocks: [
        { kind: 'text', text: 'Kiểu dáng công nghiệp tập trung vào **hình dáng bên ngoài**. Ba điều kiện trong giáo trình là **tính mới, tính sáng tạo và khả năng áp dụng công nghiệp**.' },
        { kind: 'list', items: ['Tính mới: kiểu dáng khác biệt đáng kể với kiểu dáng đã bị bộc lộ công khai theo điều kiện xem xét.', 'Tính sáng tạo: không dễ dàng tạo ra đối với người có hiểu biết trung bình trong lĩnh vực tương ứng, căn cứ các kiểu dáng đã công khai.', 'Khả năng áp dụng công nghiệp: có thể dùng làm mẫu để chế tạo hàng loạt sản phẩm bằng phương pháp công nghiệp hoặc thủ công nghiệp.'] },
        { kind: 'example', text: 'Hai chai có hình dáng chỉ khác chi tiết rất nhỏ, khó nhận biết và khó ghi nhớ: chưa thể tự động coi là **khác biệt đáng kể**. Trái lại, một thay đổi dễ nhận biết cần tiếp tục được xét theo các điều kiện còn lại.' },
        { kind: 'tip', text: 'Sáng chế: **trình độ sáng tạo**. Kiểu dáng: **tính sáng tạo**. Cả hai cùng phải chú ý tính mới và khả năng áp dụng công nghiệp.' },
        { kind: 'trap', text: 'Giáo trình nêu hình dáng bắt buộc do đặc tính kỹ thuật, hình dáng công trình xây dựng và hình dáng không nhìn thấy trong quá trình sử dụng là các trường hợp cần chú ý; không suy diễn rằng cứ đẹp là được bảo hộ.' }
      ]},
      { id: 'thiet-ke', title: '6. Thiết kế bố trí mạch tích hợp bán dẫn', page: 29, blocks: [
        { kind: 'text', text: 'Đây là đối tượng riêng của sở hữu công nghiệp, không phải tên thương mại hay bản thân một chương trình máy tính. Bộ tài liệu nêu hai điều kiện chính: **tính nguyên gốc** và **tính mới thương mại**.' },
        { kind: 'list', items: ['Nguyên gốc: là kết quả lao động sáng tạo của chính tác giả và chưa được biết đến rộng rãi trong giới liên quan tại thời điểm tạo ra theo tiêu chí của luật.', 'Mới thương mại: xem việc thiết kế đã được khai thác thương mại trước thời điểm nộp đơn hay chưa và các ngoại lệ áp dụng.'] },
        { kind: 'tip', text: 'Thiết kế bố trí: **NGUYÊN GỐC + MỚI THƯƠNG MẠI**. Đừng lấy bộ ba điều kiện của sáng chế gán sang.' },
        { kind: 'trap', text: 'Giáo trình có nhắc ngoại lệ về thời gian kể từ khai thác thương mại lần đầu; không nên suy từ ngoại lệ này thành quy tắc chung cho mọi đối tượng.' }
      ]},
      { id: 'nhan-ten-dia-ly', title: '7. Nhãn hiệu, tên thương mại, chỉ dẫn địa lý và bí mật kinh doanh', page: 31, blocks: [
        { kind: 'table', headers: ['Đối tượng', 'Điểm cần hiểu', 'Bẫy thường gặp'], rows: [
          ['Nhãn hiệu', 'Dấu hiệu phải có khả năng phân biệt hàng hóa/dịch vụ của các chủ thể.', 'Không phải mọi tên mô tả thông thường đều mặc nhiên có khả năng phân biệt.'],
          ['Tên thương mại', 'Tên dùng để phân biệt chủ thể kinh doanh trong lĩnh vực và khu vực liên quan.', 'Đừng nhầm chức năng phân biệt chủ thể với phân biệt hàng hóa.'],
          ['Chỉ dẫn địa lý', 'Sản phẩm có nguồn gốc từ khu vực địa lý và có danh tiếng, chất lượng hoặc đặc tính do điều kiện địa lý quyết định.', 'Chỉ có tên địa phương thôi chưa đủ; phải có mối liên hệ với sản phẩm.'],
          ['Bí mật kinh doanh', 'Thông tin không phổ biến, có lợi thế kinh doanh và được chủ thể bảo mật.', 'Thông tin đã công khai rộng rãi khó đáp ứng yêu cầu bí mật.']
        ] },
        { kind: 'example', text: 'Một công thức sản xuất được tiếp cận hợp pháp, có giá trị và được kiểm soát người biết có thể được xem xét là bí mật kinh doanh. Nếu chính chủ thể công bố công thức rộng rãi, điều kiện bí mật có thể không còn.' },
        { kind: 'tip', text: 'Bí mật kinh doanh cần đủ ý: **KHÔNG DỄ BIẾT – CÓ LỢI THẾ – ĐƯỢC GIỮ KÍN**.' }
      ]},
      { id: 'dang-ky', title: '8. Nộp đơn và nguyên tắc nộp đơn đầu tiên', page: 37, blocks: [
        { kind: 'text', text: 'Trước khi đăng ký, cần xác định **ai có quyền nộp đơn**, đối tượng nào được yêu cầu bảo hộ và tài liệu chứng minh liên quan. Người trực tiếp tạo ra đối tượng, người đầu tư và chủ sở hữu không phải lúc nào cũng là cùng một người; còn phụ thuộc hoàn cảnh và thỏa thuận.' },
        { kind: 'text', text: 'Khi có nhiều đơn trùng hoặc tương đương thuộc trường hợp áp dụng nguyên tắc nộp đơn đầu tiên, thứ tự **ngày nộp đơn hoặc ngày ưu tiên** có ý nghĩa trong việc xem xét đơn đáp ứng điều kiện. Đây không có nghĩa mọi đơn nộp sớm đều tự động được cấp.' },
        { kind: 'important', text: 'Cần phân biệt: **quyền nộp đơn** là quyền yêu cầu cơ quan xem xét; **văn bằng** là kết quả được cấp nếu đơn đáp ứng điều kiện.' },
        { kind: 'example', text: 'Hai cơ sở nộp đơn cho cùng một giải pháp: không chỉ so ai có ý tưởng trước. Hãy xem đơn nào hợp lệ, ngày nộp/ngày ưu tiên và các điều kiện áp dụng khác.' },
        { kind: 'tip', text: 'Nhớ: **NỘP SỚM có ý nghĩa, nhưng NỘP SỚM không thay thế ĐỦ ĐIỀU KIỆN.**' }
      ]},
      { id: 'hieu-luc', title: '9. Văn bằng bảo hộ và các mốc cần nhớ', page: 41, blocks: [
        { kind: 'text', text: 'Văn bằng ghi nhận đối tượng, phạm vi, chủ thể quyền và các thông tin tương ứng. Các mốc dưới đây được trình bày theo **giáo trình đã cung cấp** để ôn tập; cần kiểm tra tình trạng duy trì, gia hạn và quy định áp dụng cho tình huống thực tế.' },
        { kind: 'table', headers: ['Đối tượng / văn bằng', 'Mốc trong giáo trình', 'Cách ghi nhớ'], rows: [
          ['Bằng độc quyền sáng chế', 'Hiệu lực từ ngày cấp đến hết 20 năm tính từ ngày nộp đơn.', '20 năm · tính từ ngày nộp'],
          ['Bằng độc quyền giải pháp hữu ích', 'Hiệu lực từ ngày cấp đến hết 10 năm tính từ ngày nộp đơn.', '10 năm · tính từ ngày nộp'],
          ['Bằng độc quyền kiểu dáng công nghiệp', 'Hiệu lực từ ngày cấp đến hết 5 năm tính từ ngày nộp đơn; có thể gia hạn hai lần liên tiếp, mỗi lần 5 năm.', '5 + 5 + 5'],
          ['Giấy chứng nhận đăng ký nhãn hiệu', 'Hiệu lực từ ngày cấp đến hết 10 năm tính từ ngày nộp đơn; có thể gia hạn nhiều lần, mỗi lần 10 năm.', '10 năm · gia hạn tiếp 10'],
          ['Giấy chứng nhận đăng ký chỉ dẫn địa lý', 'Giáo trình nêu hiệu lực vô thời hạn kể từ ngày cấp.', 'Vô thời hạn theo giáo trình; vẫn phải xem điều kiện duy trì quyền.']
        ] },
        { kind: 'important', text: '**Ngày bắt đầu hiệu lực: ngày cấp. Mốc 5, 10 hoặc 20 năm trong các ví dụ trên: tính từ ngày nộp đơn.** Đây là hai mốc khác nhau.' },
        { kind: 'example', text: 'Đơn giải pháp hữu ích nộp năm 2010, cấp năm 2011: theo cách tính trong đề, văn bằng có hiệu lực từ năm 2011 và kết thúc ở mốc 10 năm tính từ ngày nộp đơn, không tự động là năm 2021.' },
        { kind: 'tip', text: '**SÁNG 20 – ÍCH 10 – DÁNG 5+5+5 – NHÃN 10 nối tiếp.** Sau đó luôn hỏi: mốc tính từ ngày nào?' }
      ]},
      { id: 'thu-tuc', title: '10. Quy trình xử lý đơn: hiểu từng bước', page: 45, blocks: [
        { kind: 'text', text: 'Đây là sơ đồ khái quát để học trình tự; từng loại đơn có thể có yêu cầu bổ sung và mốc xử lý khác nhau.' },
        { kind: 'list', items: ['1. Nộp và tiếp nhận: nộp đơn cùng các tài liệu cần thiết; cơ quan có thẩm quyền xem xét tiếp nhận.', '2. Thẩm định hình thức: kiểm tra đơn có đáp ứng yêu cầu hình thức, tài liệu và các điều kiện tiếp nhận tương ứng.', '3. Công bố đơn: công bố theo quy định đối với từng loại đơn; cần lưu ý không phải đơn nào cũng có cùng thời điểm công bố.', '4. Thẩm định nội dung: đánh giá đối tượng có đáp ứng các điều kiện bảo hộ hay không; với sáng chế cần chú ý yêu cầu thẩm định nội dung theo quy định.', '5. Quyết định cấp hoặc từ chối: đơn đáp ứng điều kiện và thực hiện nghĩa vụ liên quan có thể được cấp; trường hợp từ chối có thông báo và thủ tục tương ứng.'] },
        { kind: 'tip', text: '**NỘP → HÌNH THỨC → CÔNG BỐ → NỘI DUNG → CẤP/TỪ CHỐI.** Hình thức hỏi “hồ sơ có đúng không?”; nội dung hỏi “đối tượng có đủ điều kiện không?”.' },
        { kind: 'trap', text: 'Sơ đồ trên rút gọn để học; không thay thế yêu cầu, thời hạn, trình tự riêng cho từng đối tượng hoặc từng hồ sơ.' }
      ]},
      { id: 'moc-thoi-gian', title: '11. Mốc xử lý đơn được ghi trong giáo trình', page: 51, blocks: [
        { kind: 'text', text: 'Trang cuối của phần Bài 3 trong PDF ghi các mốc sau để ôn theo tài liệu. **Đây là số liệu của giáo trình, không khẳng định là thời hạn xử lý hiện hành cho mọi trường hợp.**' },
        { kind: 'table', headers: ['Bước / đối tượng', 'Mốc được ghi trong giáo trình', 'Lưu ý về điểm tính'], rows: [
          ['Thẩm định hình thức đơn sở hữu công nghiệp', '01 tháng', 'Tính từ ngày nộp đơn.'],
          ['Thẩm định nội dung: sáng chế', 'Không quá 18 tháng', 'Từ ngày công bố đơn nếu yêu cầu thẩm định được nộp trước/cùng ngày công bố; nếu nộp sau thì từ ngày nhận yêu cầu.'],
          ['Thẩm định nội dung: nhãn hiệu', 'Không quá 09 tháng', 'Theo trang giáo trình: kể từ ngày công bố đơn.'],
          ['Thẩm định nội dung: kiểu dáng công nghiệp', 'Không quá 07 tháng', 'Theo trang giáo trình: kể từ ngày công bố đơn.'],
          ['Thẩm định nội dung: chỉ dẫn địa lý', 'Không quá 06 tháng', 'Theo trang giáo trình: kể từ ngày công bố đơn.']
        ] },
        { kind: 'tip', text: 'Theo trang 51 của PDF: **SÁNG 18 – NHÃN 9 – DÁNG 7 – ĐỊA LÝ 6** tháng; trước đó hình thức **1 tháng**. Nhớ kèm điều kiện tính mốc của sáng chế.' },
        { kind: 'trap', text: 'Không đánh đồng **thời hạn thẩm định** với **thời hạn bảo hộ văn bằng**. Hai nhóm số trả lời hai câu hỏi khác nhau.' }
      ]},
      { id: 'tong-ket', title: '12. Tự kiểm tra trước khi làm đề', page: 20, blocks: [
        { kind: 'question', question: 'Đề mô tả “có thể áp dụng lặp đi lặp lại quy trình và thu được kết quả ổn định”. Đây là tính mới hay khả năng áp dụng công nghiệp?', answer: 'Khả năng áp dụng công nghiệp. Để kết luận đủ điều kiện sáng chế còn phải xem tính mới và trình độ sáng tạo.' },
        { kind: 'question', question: 'Một kiểu dáng nộp năm 2016 và được cấp năm 2019: thời gian 5 năm ban đầu tính từ năm nào?', answer: 'Theo mốc trong giáo trình, tính từ ngày nộp đơn năm 2016; văn bằng bắt đầu có hiệu lực từ ngày cấp năm 2019. Cần xét ngày cụ thể và việc gia hạn.' },
        { kind: 'question', question: 'Tên phân biệt cơ sở kinh doanh khác với dấu hiệu phân biệt sản phẩm thế nào?', answer: 'Tên phân biệt chủ thể kinh doanh là tên thương mại; dấu hiệu phân biệt hàng hóa, dịch vụ là nhãn hiệu.' },
        { kind: 'question', question: 'Thông tin chưa ai biết nhưng không được giữ kín và không tạo lợi thế kinh doanh có tự động là bí mật kinh doanh được bảo hộ?', answer: 'Không. Phải xem đầy đủ điều kiện về tính không dễ biết, giá trị/lợi thế kinh doanh và các biện pháp giữ bí mật.' },
        { kind: 'important', text: 'Chiến lược làm bài: **xác định đối tượng → gạch từ phủ định → tìm điều kiện hoặc mốc thời gian → đối chiếu ngoại lệ**.' }
      ]}
    ]
  }
];
