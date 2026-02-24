import SectionDivider from "./SectionDivider";

export default function HeroSection() {
    return (
        <header className="hero-section">
            <span className="hero-cross">☩</span>
            <h1>
                Bí Tích Thánh Thể Trong Đời Sống Ki-tô Hữu
            </h1>
            <p className="hero-subtitle">
                &ldquo;Nguồn mạch và chóp đỉnh của toàn bộ đời sống Ki-tô giáo&rdquo;
            </p>

            {/* Abstract Section added below title */}
            <div className="abstract-box">
                <div className="abstract-title">Tóm tắt nghiên cứu</div>
                <p>
                    Bí tích Thánh Thể không chỉ là trung tâm của đời sống phụng vụ mà còn là nền
                    tảng cho toàn bộ hệ thống thần học, giáo hội học và mục vụ Công giáo. Nghiên cứu
                    này phân tích tiến trình từ các nền tảng Kinh Thánh (Lễ Vượt Qua, Diễn từ Bánh
                    Hằng Sống) đến các định tín về sự Hiện Diện Đích Thực (Biến thể). Đặc biệt,
                    trong bối cảnh khủng hoảng niềm tin đương đại, bài viết đánh giá tác động của
                    phong trào Phục Hưng Thánh Thể Quốc Gia (Hoa Kỳ, 2022-2025) và các định hướng mục vụ
                    gần đây (2024-2025) của Hội đồng Giám mục Việt Nam, nhằm khẳng định vai trò của Thánh
                    Thể trong việc kiến tạo sự hiệp thông Giáo hội và thúc đẩy sứ vụ bác ái, loan báo
                    Tin Mừng.
                </p>
            </div>
        </header>
    );
}

export function DanNhap() {
    return (
        <section id="dan-nhap">
            <h2>Dẫn Nhập: Trung Tâm Điểm Của Đời Sống Và Sứ Vụ Ki-tô Giáo</h2>
            <p className="drop-cap">
                Trong toàn bộ kho tàng đức tin, tín lý và thực hành phụng vụ của Giáo
                hội Công giáo, Bí tích Thánh Thể luôn được xưng tụng và định tín là
                &ldquo;nguồn mạch và chóp đỉnh của toàn bộ đời sống Ki-tô
                giáo&rdquo;.<sup className="cite">1</sup> Khái niệm này, được Công đồng
                Vatican II long trọng khẳng định, không chỉ là một cách nói mang tính tu
                từ học, mà phản ánh một thực tại thần học sâu xa: mọi bí tích khác, mọi
                thừa tác vụ trong Giáo hội, và mọi hoạt động tông đồ đều gắn liền và
                quy hướng trọn vẹn về Bí tích Thánh Thể, bởi lẽ Thánh Thể chứa đựng
                chính mầu nhiệm cốt lõi là Đức Giêsu Ki-tô.
                <sup className="cite">1</sup> Bản thân thuật ngữ &ldquo;Thánh
                Thể&rdquo; xuất phát từ tiếng Hy Lạp <em>eucharistia</em>, có nghĩa là
                &ldquo;tạ ơn&rdquo;, diễn tả hành vi thờ phượng hoàn hảo nhất mà thụ
                tạo có thể dâng lên Thiên Chúa.<sup className="cite">2</sup>
            </p>
            <p>
                Tuy nhiên, trong bối cảnh đương đại, nhân loại đang bước vào một kỷ
                nguyên được đặc trưng bởi những khuynh hướng phức tạp như thời kỳ hậu
                Ki-tô giáo, hậu vô thần, và sự trỗi dậy của các ngẫu tượng mới cùng
                chủ nghĩa tương đối.<sup className="cite">5</sup> Sự đảo lộn các giá
                trị truyền thống đã tạo ra những thách đố to lớn đối với đời sống đức
                tin của người tín hữu, đặc biệt là sự suy giảm niềm tin vào mầu nhiệm
                &ldquo;Hiện Diện Đích Thực&rdquo; (Real Presence) của Chúa Ki-tô trong
                hình bánh và rượu.<sup className="cite">5</sup> Khi ý thức về sự hiện
                diện thiêng liêng này bị phai nhạt, đời sống đạo đức của Ki-tô hữu dễ
                dàng rơi vào trạng thái giữ luật hình thức, tham dự Phụng vụ vì thói
                quen thay vì một cuộc gặp gỡ cá vị biến đổi tâm hồn.
                <sup className="cite">7</sup>
            </p>
            <p>
                Do đó, việc nghiên cứu một cách toàn diện, kiên định và thấu đáo về Bí
                tích Thánh Thể là một đòi hỏi cấp thiết. Bản báo cáo này được thiết lập
                nhằm phân tích tường tận các nền tảng Kinh Thánh, bản chất tín lý, cấu
                trúc giáo hội học, cũng như những thực hành mục vụ và hệ luận xã hội của
                Bí tích Thánh Thể. Thông qua việc tổng hợp các giáo huấn từ Sách Giáo
                lý Hội thánh Công giáo, các thông điệp và tông huấn của các Đức Giáo
                hoàng (như <em>Ecclesia de Eucharistia</em> và{" "}
                <em>Sacramentum Caritatis</em>), các định hướng mục vụ của Hội đồng Giám
                mục Hoa Kỳ (USCCB) và Hội đồng Giám mục Việt Nam (HĐGMVN), báo cáo
                cung cấp một cái nhìn chuyên sâu, giúp định hình lại nhận thức và khôi
                phục lòng sùng kính đối với mầu nhiệm trung tâm này trong đời sống cộng
                đoàn Dân Chúa.
            </p>
            <SectionDivider />
        </section>
    );
}
