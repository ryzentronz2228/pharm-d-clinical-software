
// PAGE NAVIGATION

function showPage(pageId) {

    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add('active');
    }

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });

}

// DAILY NEWS TICKER
// Edit the news text in index.html.
// No CSS or JavaScript changes are required.

// INITIAL PAGE
document.addEventListener('DOMContentLoaded', function() {

    showPage('home');

});
