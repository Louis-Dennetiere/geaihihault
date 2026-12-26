
// LISTE DES ARTICLES DU BLOG

const articles = [
    {
        title: "Quel est le prix d'un site internet ?",
        description: "Découvrez les facteurs qui influencent le coût d'un site internet : conception, développement, hébergement et maintenance.",
        url: "articles/prix-site-internet.html",
        category: "Création web"
    },
    {
        title: "Freelance ou agence web : que choisir ?",
        description: "Découvrez les différences entre un développeur freelance et une agence web pour choisir la solution adaptée à votre projet.",
        url: "articles/freelance-ou-agence.html",
        category: "Développement web"
    },
    {
        title: "Pourquoi créer un site responsive ?",
        description: "Comprenez l'importance d'un site adapté aux mobiles, tablettes et ordinateurs.",
        url: "articles/site-responsive.html",
        category: "Web design"
    }
];


// SÉLECTION DES ÉLÉMENTS HTML

const articlesList = document.getElementById("articles-list");
const articlesCount = document.getElementById("articles-count");
const noArticles = document.getElementById("no-articles");


// GÉNÉRATION AUTOMATIQUE DES CARTES

if (articlesList) {

    articlesList.innerHTML = articles.map(article => `
        <a href="${article.url}" class="article-card">

            <div class="article-card-content">

                <span class="article-category">
                    ${article.category}
                </span>

                <h3>${article.title}</h3>

                <p>${article.description}</p>

                <span class="article-link">
                    Lire l'article →
                </span>

            </div>

        </a>
    `).join("");

    // NOMBRE D'ARTICLES

    articlesCount.textContent = `${articles.length} articles`;

    // MESSAGE SI AUCUN ARTICLE

    if (articles.length === 0) {
        noArticles.hidden = false;
    }

}
