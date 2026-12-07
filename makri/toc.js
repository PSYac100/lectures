// Populate the sidebar
//
// This is a script, and not included directly in the page, to control the total size of the book.
// The TOC contains an entry for each page, so if each page includes a copy of the TOC,
// the total size of the page becomes O(n**2).
class MDBookSidebarScrollbox extends HTMLElement {
    constructor() {
        super();
    }
    connectedCallback() {
        this.innerHTML = '<ol class="chapter"><li class="chapter-item expanded affix "><a href="index.html">들어가며</a></li><li class="chapter-item expanded affix "><a href="00_guide.html">교육 안내 및 실습자료</a></li><li class="chapter-item expanded affix "><li class="spacer"></li><li class="chapter-item expanded affix "><li class="part-title">기초</li><li class="chapter-item expanded "><a href="ch01_start.html"><strong aria-hidden="true">1.</strong> 1장. QGIS 시작하기 (1.5h)</a></li><li class="chapter-item expanded "><a href="ch02_crs.html"><strong aria-hidden="true">2.</strong> 2장. 좌표체계 설정과 변환 (4h)</a></li><li class="chapter-item expanded affix "><li class="part-title">자료 만들기</li><li class="chapter-item expanded "><a href="ch03_creation.html"><strong aria-hidden="true">3.</strong> 3장. 공간자료 변환: 점 자료 만들기 (2h)</a></li><li class="chapter-item expanded "><a href="ch04_digitizing.html"><strong aria-hidden="true">4.</strong> 3장. 디지타이징: 점·선·폴리곤 만들기 (2.5h)</a></li><li class="chapter-item expanded "><a href="ch05_georef.html"><strong aria-hidden="true">5.</strong> 4장. 지오레퍼런싱: 종이 도면을 좌표로 (2h)</a></li><li class="chapter-item expanded affix "><li class="part-title">자료 분석</li><li class="chapter-item expanded "><a href="ch06_query.html"><strong aria-hidden="true">6.</strong> 5장. 속성 질의와 데이터 정리 (2.5h)</a></li><li class="chapter-item expanded affix "><li class="part-title">결과물 만들기</li><li class="chapter-item expanded "><a href="ch07_visualization.html"><strong aria-hidden="true">7.</strong> 7장. 시각화 (2h)</a></li><li class="chapter-item expanded "><a href="ch08_layout.html"><strong aria-hidden="true">8.</strong> 8장. 인쇄조판과 도면 출력 (1.5h)</a></li><li class="chapter-item expanded affix "><li class="spacer"></li><li class="chapter-item expanded affix "><li class="part-title">부록</li><li class="chapter-item expanded "><a href="appendix_a_data.html"><strong aria-hidden="true">9.</strong> A. 실습자료 명세서</a></li><li class="chapter-item expanded "><a href="appendix_c_troubleshoot.html"><strong aria-hidden="true">10.</strong> B. 자주 하는 실수와 해결</a></li><li class="chapter-item expanded "><a href="appendix_d_expressions.html"><strong aria-hidden="true">11.</strong> C. 표현식·단축키 모음</a></li><li class="chapter-item expanded "><a href="appendix_f_quiz.html"><strong aria-hidden="true">12.</strong> D. 평가 문항</a></li></ol>';
        // Set the current, active page, and reveal it if it's hidden
        let current_page = document.location.href.toString().split("#")[0].split("?")[0];
        if (current_page.endsWith("/")) {
            current_page += "index.html";
        }
        var links = Array.prototype.slice.call(this.querySelectorAll("a"));
        var l = links.length;
        for (var i = 0; i < l; ++i) {
            var link = links[i];
            var href = link.getAttribute("href");
            if (href && !href.startsWith("#") && !/^(?:[a-z+]+:)?\/\//.test(href)) {
                link.href = path_to_root + href;
            }
            // The "index" page is supposed to alias the first chapter in the book.
            if (link.href === current_page || (i === 0 && path_to_root === "" && current_page.endsWith("/index.html"))) {
                link.classList.add("active");
                var parent = link.parentElement;
                if (parent && parent.classList.contains("chapter-item")) {
                    parent.classList.add("expanded");
                }
                while (parent) {
                    if (parent.tagName === "LI" && parent.previousElementSibling) {
                        if (parent.previousElementSibling.classList.contains("chapter-item")) {
                            parent.previousElementSibling.classList.add("expanded");
                        }
                    }
                    parent = parent.parentElement;
                }
            }
        }
        // Track and set sidebar scroll position
        this.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                sessionStorage.setItem('sidebar-scroll', this.scrollTop);
            }
        }, { passive: true });
        var sidebarScrollTop = sessionStorage.getItem('sidebar-scroll');
        sessionStorage.removeItem('sidebar-scroll');
        if (sidebarScrollTop) {
            // preserve sidebar scroll position when navigating via links within sidebar
            this.scrollTop = sidebarScrollTop;
        } else {
            // scroll sidebar to current active section when navigating via "next/previous chapter" buttons
            var activeSection = document.querySelector('#sidebar .active');
            if (activeSection) {
                activeSection.scrollIntoView({ block: 'center' });
            }
        }
        // Toggle buttons
        var sidebarAnchorToggles = document.querySelectorAll('#sidebar a.toggle');
        function toggleSection(ev) {
            ev.currentTarget.parentElement.classList.toggle('expanded');
        }
        Array.from(sidebarAnchorToggles).forEach(function (el) {
            el.addEventListener('click', toggleSection);
        });
    }
}
window.customElements.define("mdbook-sidebar-scrollbox", MDBookSidebarScrollbox);
