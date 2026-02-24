"use client";

import { useState, useEffect, useCallback } from "react";

interface TocItem {
    id: string;
    title: string;
    level: number;
}

const tocItems: TocItem[] = [
    { id: "dan-nhap", title: "Dẫn Nhập", level: 1 },
    { id: "chuong-1", title: "1. Nền Tảng Kinh Thánh", level: 1 },
    { id: "chuong-1-1", title: "1.1. Lễ Vượt Qua & Anamnesis", level: 2 },
    { id: "chuong-1-2", title: "1.2. Diễn Từ Bánh Hằng Sống", level: 2 },
    { id: "chuong-2", title: "2. Bản Chất Tín Lý", level: 1 },
    { id: "chuong-2-1", title: "2.1. Sự Hiện Diện Đích Thực", level: 2 },
    { id: "chuong-2-2", title: "2.2. Bữa Tiệc, Hy Tế, Tưởng Niệm", level: 2 },
    { id: "chuong-3", title: "3. Cấu Trúc Giáo Hội Học", level: 1 },
    { id: "chuong-3-1", title: "3.1. Thiên Chúa Ba Ngôi", level: 2 },
    { id: "chuong-3-2", title: "3.2. Hiệp Thông Dọc & Ngang", level: 2 },
    { id: "chuong-4", title: "4. Thách Đố & Phục Hưng", level: 1 },
    { id: "chuong-4-1", title: "4.1. Xói Mòn Đức Tin", level: 2 },
    { id: "chuong-4-2", title: "4.2. Phong Trào Phục Hưng", level: 2 },
    { id: "chuong-4-3", title: "4.3. Đại Hội 2024", level: 2 },
    { id: "chuong-5", title: "5. Phụng Vụ & Thực Hành", level: 1 },
    { id: "chuong-5-1", title: "5.1. Cử Hành Thánh Lễ", level: 2 },
    { id: "chuong-5-2", title: "5.2. Chầu Thánh Thể", level: 2 },
    { id: "chuong-5-3", title: "5.3. Rước Lễ Thiêng Liêng", level: 2 },
    { id: "chuong-6", title: "6. Hệ Luận Xã Hội", level: 1 },
    { id: "chuong-6-1", title: "6.1. Bác Ái & Công Lý", level: 2 },
    { id: "chuong-6-2", title: "6.2. Loan Báo Tin Mừng VN", level: 2 },
    { id: "ket-luan", title: "Kết Luận", level: 1 },
    { id: "nguon-trich-dan", title: "Nguồn Trích Dẫn", level: 1 },
];

export default function TableOfContents() {
    const [activeId, setActiveId] = useState<string>("");
    const [isOpen, setIsOpen] = useState(false);
    const [progress, setProgress] = useState(0);

    const handleScroll = useCallback(() => {
        // Reading progress
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        setProgress(Math.min(scrollPercent, 100));

        // Active section detection
        const sections = tocItems
            .map((item) => {
                const el = document.getElementById(item.id);
                if (!el) return null;
                return { id: item.id, top: el.getBoundingClientRect().top };
            })
            .filter(Boolean) as { id: string; top: number }[];

        // Find the section closest to top of viewport (with offset)
        const offset = 120;
        let current = sections[0]?.id || "";
        for (const section of sections) {
            if (section.top <= offset) {
                current = section.id;
            }
        }
        setActiveId(current);
    }, []);

    useEffect(() => {
        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener("scroll", handleScroll);
    }, [handleScroll]);

    const handleClick = (id: string) => {
        setIsOpen(false);
        const el = document.getElementById(id);
        if (el) {
            el.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <>
            {/* Reading Progress Bar */}
            <div className="reading-progress" style={{ width: `${progress}%` }} />

            {/* Toggle Button (mobile) */}
            <button
                className="toc-toggle"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Mục lục"
            >
                <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                >
                    {isOpen ? (
                        <>
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </>
                    ) : (
                        <>
                            <line x1="8" y1="6" x2="21" y2="6" />
                            <line x1="8" y1="12" x2="21" y2="12" />
                            <line x1="8" y1="18" x2="21" y2="18" />
                            <line x1="3" y1="6" x2="3.01" y2="6" />
                            <line x1="3" y1="12" x2="3.01" y2="12" />
                            <line x1="3" y1="18" x2="3.01" y2="18" />
                        </>
                    )}
                </svg>
            </button>

            {/* Overlay */}
            <div
                className={`toc-overlay ${isOpen ? "visible" : ""}`}
                onClick={() => setIsOpen(false)}
            />

            {/* Sidebar */}
            <nav className={`toc-sidebar ${isOpen ? "open" : ""}`} aria-label="Mục lục">
                <div className="toc-title">Mục Lục</div>
                {tocItems.map((item) => (
                    <a
                        key={item.id}
                        className={`toc-link ${item.level === 2 ? "sub" : ""} ${activeId === item.id ? "active" : ""
                            }`}
                        href={`#${item.id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            handleClick(item.id);
                        }}
                    >
                        {item.title}
                    </a>
                ))}
            </nav>
        </>
    );
}
