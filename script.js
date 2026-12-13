document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const contentArea = document.querySelector('.content');

    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            const week = item.dataset.week;
            loadContent(week);
        });
    });

    function loadContent(week) {
        // Burada, hafta içeriğini yüklemek için AJAX veya fetch API kullanabilirsiniz.
        // Şimdilik, basit bir örnek olarak, içeriği doğrudan JavaScript'te tanımlayalım.
        let content = '';
        switch (week) {
            case '1':
                content = '<p>Hafta 1 içeriği: SQL’e giriş, temel kavramlar...</p>';
                break;
            case '2':
                content = '<p>Hafta 2 içeriği: SELECT sorguları, filtreleme...</p>';
                break;
            // Diğer haftaların içerikleri...
            case '14':
                content = '<p>Hafta 14 içeriği: Proje sunumları ve değerlendirme kriterleri...</p>';
                break;
            default:
                content = '<p>İçerik bulunamadı.</p>';
        }
        contentArea.innerHTML = content;
    }
});
