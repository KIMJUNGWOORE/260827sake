// 마지막으로 학습을 요청한 사케 카드의 ID를 저장할 변수
    let activeSakeCardId = '';

    function openStudy(sakeId) {
        // 복귀 위치 파악을 위해 활성화된 사케 기록
        activeSakeCardId = 'card-' + sakeId;

        // 메인 화면 숨기기
        document.getElementById('main-page').style.display = 'none';

        // 모든 학습 화면 숨기기
        const studyPages = document.querySelectorAll('.study-page');
        studyPages.forEach(page => page.style.display = 'none');

        // 선택한 사케의 학습 화면 표시 및 최상단 스크롤
        document.getElementById('study-' + sakeId).style.display = 'block';
        window.scrollTo({ top: 0 });
    }

    function openBasics() {
        // 돌아가기 시 첫 번째 사케 카드 위치로 복귀시킨다. (개발 업데이트 2차 §1.7)
        const firstCard = document.querySelector('.sake-card');
        activeSakeCardId = firstCard ? firstCard.id : '';

        // 메인 화면 및 모든 서브 페이지(학습/기본상식) 숨기기
        document.getElementById('main-page').style.display = 'none';
        document.querySelectorAll('.study-page').forEach(page => page.style.display = 'none');

        // 기본 상식 페이지 표시 및 최상단 스크롤
        document.getElementById('basics-view').style.display = 'block';
        window.scrollTo({ top: 0 });
    }

    function goBack() {
        // 모든 학습 화면 숨기기
        const studyPages = document.querySelectorAll('.study-page');
        studyPages.forEach(page => page.style.display = 'none');

        // 메인 화면 표시
        document.getElementById('main-page').style.display = 'block';

        // 해당 사케의 카드 위치로 스무스 스크롤 이동
        if (activeSakeCardId) {
            const targetElement = document.getElementById(activeSakeCardId);
            if (targetElement) {
                // 모바일 가독성을 고려하여 화면 중앙 레이아웃으로 포커싱 정렬
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }
