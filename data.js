// ============================================================
//  DATA.JS — Toutes les séries de questions
//  Structure de chaque question :
//  { id, text, options:[{text, correct}], explanation,
//    wrongExplanations:{texte: explication}, reference }
// ============================================================

const ALL_SERIES = [

  // ══════════════════════════════════════════════
  //  SÉRIE 1 — Définitions et notions de base
  // ══════════════════════════════════════════════
  {
    id: "serie1",
    name: "Définitions et notions de base",
    icon: "📖",
    questions: [
      {
        id: 1,
        text: "Qu'est-ce que les probabilités ?",
        options: [
          { text: "Une branche des mathématiques qui étudie le caractère probable d'un événement.", correct: true },
          { text: "Une méthode pour calculer la moyenne d'un ensemble de données.", correct: false },
          { text: "Un outil pour mesurer la certitude absolue d'un résultat.", correct: false },
          { text: "Une technique pour compter le nombre d'éléments dans un ensemble.", correct: false }
        ],
        explanation: "Les probabilités viennent du latin « probabilitas », qui est l'opposé de la certitude. C'est la branche des maths qui mesure à quel point un événement a des chances de se produire.",
        wrongExplanations: {
          "Une méthode pour calculer la moyenne d'un ensemble de données.": "C'est la statistique descriptive, non les probabilités.",
          "Un outil pour mesurer la certitude absolue d'un résultat.": "C'est exactement l'inverse : P=1 est le cas extrême, pas la norme.",
          "Une technique pour compter le nombre d'éléments dans un ensemble.": "Compter des éléments relève du dénombrement, qui est un outil utilisé en probabilités, mais ce n'est pas la définition des probabilités."
        },
        reference: "Cours, diapositive 2 — Introduction aux probabilités."
      },
      {
        id: 2,
        text: "Qu'est-ce qu'une expérience aléatoire ?",
        options: [
          { text: "Une expérience dont on ne peut pas connaître le résultat à l'avance.", correct: true },
          { text: "Une expérience dont on connaît toujours le résultat à l'avance.", correct: false },
          { text: "Une expérience qui donne toujours le même résultat.", correct: false },
          { text: "Une expérience dont le résultat est impossible.", correct: false }
        ],
        explanation: "Dans une expérience aléatoire, on ne sait pas à l'avance quel résultat on va obtenir. Exemple : lancer un dé — on ne peut pas prédire si on va obtenir un 3 ou un 6.",
        wrongExplanations: {
          "Une expérience dont on connaît toujours le résultat à l'avance.": "C'est une expérience déterministe, pas aléatoire.",
          "Une expérience qui donne toujours le même résultat.": "Si le résultat est toujours le même, la probabilité est 1 (événement certain), ce n'est plus vraiment aléatoire.",
          "Une expérience dont le résultat est impossible.": "Un résultat impossible a une probabilité de 0, ce qui est différent d'une expérience aléatoire."
        },
        reference: "Cours, diapositive 3 — Terminologies."
      },
      {
        id: 3,
        text: "L'espace échantillonnal (noté S) représente :",
        options: [
          { text: "La somme de TOUS les résultats possibles d'une expérience.", correct: true },
          { text: "Un seul résultat parmi plusieurs possibles.", correct: false },
          { text: "Uniquement les résultats favorables à un événement.", correct: false },
          { text: "Le nombre de fois qu'une expérience est répétée.", correct: false }
        ],
        explanation: "S (ou Ω) est l'univers : il regroupe absolument tous les résultats imaginables. Par exemple, pour lancer un dé : S = {1, 2, 3, 4, 5, 6}.",
        wrongExplanations: {
          "Un seul résultat parmi plusieurs possibles.": "Un seul résultat s'appelle une issue ou un résultat élémentaire.",
          "Uniquement les résultats favorables à un événement.": "C'est la définition d'un événement A, pas de l'espace échantillonnal.",
          "Le nombre de fois qu'une expérience est répétée.": "C'est le nombre d'essais ou d'entrées, non l'espace échantillonnal."
        },
        reference: "Cours, diapositive 3 — Terminologies."
      },
      {
        id: 4,
        text: "Je lance un dé. L'espace échantillonnal est S = {1, 2, 3, 4, 5, 6}. L'événement A « obtenir un chiffre pair » est :",
        options: [
          { text: "A = {2, 4, 6}", correct: true },
          { text: "A = {1, 3, 5}", correct: false },
          { text: "A = {1, 2, 3, 4, 5, 6}", correct: false },
          { text: "A = ∅", correct: false }
        ],
        explanation: "Un événement est un sous-ensemble de S. Les chiffres pairs de S sont 2, 4 et 6. Donc A = {2, 4, 6}.",
        wrongExplanations: {
          "A = {1, 3, 5}": "Ce sont les chiffres impairs, c'est-à-dire A' (le contraire de A).",
          "A = {1, 2, 3, 4, 5, 6}": "C'est l'espace échantillonnal entier S, donc l'événement certain.",
          "A = ∅": "L'ensemble vide correspond à un événement impossible, comme « obtenir un 7 »."
        },
        reference: "Cours, diapositive 3 — L'événement comme sous-ensemble de S."
      },
      {
        id: 5,
        text: "Quelle est la valeur de probabilité d'un événement IMPOSSIBLE ?",
        options: [
          { text: "P = 0", correct: true },
          { text: "P = 1", correct: false },
          { text: "P = 0,5", correct: false },
          { text: "P = −1", correct: false }
        ],
        explanation: "Un événement impossible ne peut jamais se produire, donc P = 0. Exemple : obtenir un 7 en lançant un dé à 6 faces. L'événement est ∅, et sa probabilité est 0.",
        wrongExplanations: {
          "P = 1": "P = 1 correspond à un événement certain, pas impossible.",
          "P = 0,5": "P = 0,5 signifie que l'événement a une chance sur deux de se réaliser (probabilité neutre).",
          "P = −1": "Une probabilité est toujours comprise entre 0 et 1. Une valeur négative est impossible."
        },
        reference: "Cours, diapositive 8 — Événement certain et événement impossible."
      },
      {
        id: 6,
        text: "Quelle est la valeur de probabilité d'un événement CERTAIN ?",
        options: [
          { text: "P = 1", correct: true },
          { text: "P = 0", correct: false },
          { text: "P = 100", correct: false },
          { text: "P = 0,9", correct: false }
        ],
        explanation: "Un événement certain se produit à tous les coups. Exemple : obtenir un chiffre (1 à 6) en lançant un dé à 6 faces. P = 1 ou 100 %.",
        wrongExplanations: {
          "P = 0": "P = 0 correspond à un événement impossible.",
          "P = 100": "On peut exprimer une probabilité en pourcentage (100 %), mais la valeur numérique brute est 1, pas 100.",
          "P = 0,9": "P = 0,9 signifie une probabilité forte, mais pas certaine — il reste 10 % de chances que l'événement ne se réalise pas."
        },
        reference: "Cours, diapositive 8 — Événement certain et événement impossible."
      },
      {
        id: 7,
        text: "Comment note-t-on l'univers (espace échantillonnal) ?",
        options: [
          { text: "S ou Ω (majuscule)", correct: true },
          { text: "a ou b (minuscule)", correct: false },
          { text: "P ou Q", correct: false },
          { text: "n ou N", correct: false }
        ],
        explanation: "Par convention, l'univers est toujours noté S (majuscule) ou Ω. Les événements sont notés par d'autres lettres majuscules (A, B, C…), différentes de S.",
        wrongExplanations: {
          "a ou b (minuscule)": "Les minuscules ne sont pas utilisées pour l'univers ni les événements en probabilités.",
          "P ou Q": "P est la notation de la probabilité elle-même, non de l'univers.",
          "n ou N": "n et N sont utilisés pour le nombre d'objets ou d'entrées dans les formules de dénombrement."
        },
        reference: "Cours, diapositive 6 — La notation en extension."
      },
      {
        id: 8,
        text: "Qu'est-ce que le cardinal d'un événement A (noté card A) ?",
        options: [
          { text: "Le nombre d'éléments dans l'événement A.", correct: true },
          { text: "La probabilité de l'événement A.", correct: false },
          { text: "Le contraire de l'événement A.", correct: false },
          { text: "L'union de A avec un autre événement.", correct: false }
        ],
        explanation: "Le cardinal, c'est simplement combien d'éléments contient un ensemble. Si A = {2, 4, 6}, alors card A = 3. C'est utile pour calculer P(A) = card A / card S.",
        wrongExplanations: {
          "La probabilité de l'événement A.": "La probabilité est P(A) = card A / card S, ce n'est pas le cardinal lui-même.",
          "Le contraire de l'événement A.": "Le contraire de A se note A' et contient tous les éléments de S qui ne sont pas dans A.",
          "L'union de A avec un autre événement.": "L'union AUB combine deux événements, ce n'est pas le cardinal."
        },
        reference: "Cours, diapositive 31 — Le cardinal."
      },
      {
        id: 9,
        text: "L'événement contraire de A (noté A') contient :",
        options: [
          { text: "Tous les éléments de S qui ne sont pas dans A.", correct: true },
          { text: "Tous les éléments qui sont à la fois dans A et dans B.", correct: false },
          { text: "Tous les éléments de A et de B réunis.", correct: false },
          { text: "L'ensemble vide ∅.", correct: false }
        ],
        explanation: "A' est le complément de A. Si A = {2, 4, 6} dans S = {1,2,3,4,5,6}, alors A' = {1, 3, 5}. A et A' sont toujours incompatibles (A ∩ A' = ∅) et leur réunion couvre tout S.",
        wrongExplanations: {
          "Tous les éléments qui sont à la fois dans A et dans B.": "C'est l'intersection A ∩ B.",
          "Tous les éléments de A et de B réunis.": "C'est l'union A ∪ B.",
          "L'ensemble vide ∅.": "L'ensemble vide représente un événement impossible, pas nécessairement le contraire de A."
        },
        reference: "Cours, diapositive 11 — L'événement contraire."
      },
      {
        id: 10,
        text: "Deux événements A et B sont dits INCOMPATIBLES si :",
        options: [
          { text: "Leur intersection est vide : A ∩ B = ∅.", correct: true },
          { text: "Leur union est vide : A ∪ B = ∅.", correct: false },
          { text: "Ils ont exactement les mêmes éléments.", correct: false },
          { text: "La probabilité de A est égale à la probabilité de B.", correct: false }
        ],
        explanation: "Deux événements sont incompatibles (ou mutuellement exclusifs) quand ils ne peuvent pas se produire en même temps. Leur intersection est donc vide. Exemple : « obtenir un chiffre pair » et « obtenir un chiffre impair » sont incompatibles.",
        wrongExplanations: {
          "Leur union est vide : A ∪ B = ∅.": "L'union vide signifierait qu'aucun des deux événements n'a de résultat, ce qui est une situation différente.",
          "Ils ont exactement les mêmes éléments.": "Si A = B, ils sont identiques, pas incompatibles.",
          "La probabilité de A est égale à la probabilité de B.": "Deux événements peuvent avoir la même probabilité sans être incompatibles."
        },
        reference: "Cours, diapositive 12 — Les événements incompatibles."
      },
      {
        id: 11,
        text: "L'union A ∪ B se réalise quand :",
        options: [
          { text: "Au moins l'un des deux événements A ou B est réalisé.", correct: true },
          { text: "Les deux événements A ET B sont réalisés en même temps.", correct: false },
          { text: "Ni A ni B ne se réalise.", correct: false },
          { text: "Seulement A est réalisé, pas B.", correct: false }
        ],
        explanation: "L'union (A ou B) regroupe tous les résultats qui appartiennent à A, à B, ou aux deux à la fois. C'est le « ou » mathématique inclusif.",
        wrongExplanations: {
          "Les deux événements A ET B sont réalisés en même temps.": "C'est l'intersection A ∩ B.",
          "Ni A ni B ne se réalise.": "Ce serait le complément de A ∪ B, soit (A ∪ B)'.",
          "Seulement A est réalisé, pas B.": "Cela correspond à A ∩ B', ce n'est pas l'union."
        },
        reference: "Cours, diapositive 9 — L'union."
      },
      {
        id: 12,
        text: "L'intersection A ∩ B se réalise quand :",
        options: [
          { text: "Les deux événements A ET B sont réalisés simultanément.", correct: true },
          { text: "Au moins un des deux événements se réalise.", correct: false },
          { text: "Aucun des deux événements ne se réalise.", correct: false },
          { text: "Seulement B se réalise.", correct: false }
        ],
        explanation: "L'intersection (A et B) ne contient que les résultats qui sont dans A ET dans B à la fois. C'est la zone commune sur un diagramme de Venn.",
        wrongExplanations: {
          "Au moins un des deux événements se réalise.": "C'est la définition de l'union A ∪ B.",
          "Aucun des deux événements ne se réalise.": "C'est le complément (A ∪ B)'.",
          "Seulement B se réalise.": "Cela correspond à B ∩ A'."
        },
        reference: "Cours, diapositive 10 — L'intersection."
      },
      {
        id: 13,
        text: "La probabilité P d'un événement est toujours :",
        options: [
          { text: "Un nombre compris entre 0 et 1 inclus.", correct: true },
          { text: "Un nombre entier positif.", correct: false },
          { text: "Un nombre compris entre 0 et 100.", correct: false },
          { text: "Un nombre négatif ou nul.", correct: false }
        ],
        explanation: "P est un nombre réel tel que 0 ≤ P ≤ 1. On peut aussi l'exprimer en pourcentage (0 % à 100 %), mais la valeur brute reste entre 0 et 1.",
        wrongExplanations: {
          "Un nombre entier positif.": "Un entier positif serait 1, 2, 3... Une probabilité peut être 0,16 ou 0,5, donc ce n'est pas forcément un entier.",
          "Un nombre compris entre 0 et 100.": "Le pourcentage va de 0 % à 100 %, mais la probabilité en valeur brute (fraction ou décimale) est entre 0 et 1.",
          "Un nombre négatif ou nul.": "Une probabilité ne peut pas être négative."
        },
        reference: "Cours, diapositive 5 — La probabilité."
      },
      {
        id: 14,
        text: "Je lance un dé. Quelle est la probabilité d'obtenir un 6 ?",
        options: [
          { text: "1/6 ≈ 0,17 ou 17 %", correct: true },
          { text: "6/1 = 6", correct: false },
          { text: "1/2 = 0,5 ou 50 %", correct: false },
          { text: "0 %", correct: false }
        ],
        explanation: "P = nombre de cas favorables / nombre de cas possibles = 1/6 ≈ 0,17 ≈ 17 %. Il y a un seul 6 parmi les 6 faces du dé.",
        wrongExplanations: {
          "6/1 = 6": "On ne peut pas inverser la fraction. La probabilité serait supérieure à 1, ce qui est impossible.",
          "1/2 = 0,5 ou 50 %": "1/2 serait correct si l'événement était « pile ou face » sur une pièce de monnaie, pas pour un dé à 6 faces.",
          "0 %": "Un 6 est tout à fait possible sur un dé, donc P ≠ 0."
        },
        reference: "Cours, diapositive 5 — Exemple de calcul de probabilité."
      },
      {
        id: 15,
        text: "La probabilité empirique se base sur :",
        options: [
          { text: "L'expérience réelle ou les statistiques observées.", correct: true },
          { text: "Les formules théoriques uniquement.", correct: false },
          { text: "Une supposition ou une intuition.", correct: false },
          { text: "Le résultat d'une seule expérience.", correct: false }
        ],
        explanation: "La probabilité empirique est calculée à partir de données réelles (statistiques, sondages, observations). Exemple : si 1382 diplômés sur 1453 ont trouvé un emploi, P ≈ 0,95 ou 95 %.",
        wrongExplanations: {
          "Les formules théoriques uniquement.": "Les formules théoriques donnent des probabilités théoriques (ex. : P = 1/6 pour un dé). L'empirique utilise les données réelles.",
          "Une supposition ou une intuition.": "L'empirique est rigoureusement basée sur des faits observés, pas sur des suppositions.",
          "Le résultat d'une seule expérience.": "Une seule expérience ne suffit pas; il faut un nombre suffisant d'observations pour que la probabilité empirique soit fiable."
        },
        reference: "Cours, diapositive 52-53 — Probabilité empirique."
      },
      {
        id: 16,
        text: "Dans un sac, il y a 3 boules rouges et 5 boules vertes. Quelle est la probabilité de tirer une boule rouge ?",
        options: [
          { text: "3/8 ≈ 0,375 ou 37,5 %", correct: true },
          { text: "3/5 = 0,6 ou 60 %", correct: false },
          { text: "5/8 ≈ 0,625 ou 62,5 %", correct: false },
          { text: "1/3 ≈ 0,33 ou 33 %", correct: false }
        ],
        explanation: "P(rouge) = card(rouge) / card(S) = 3 / (3 + 5) = 3/8 ≈ 0,375 ou 37,5 %.",
        wrongExplanations: {
          "3/5 = 0,6 ou 60 %": "On divise par le total des boules (8), pas par le nombre de boules vertes (5).",
          "5/8 ≈ 0,625 ou 62,5 %": "C'est la probabilité de tirer une boule verte, pas rouge.",
          "1/3 ≈ 0,33 ou 33 %": "Il n'y a pas de raison de diviser par 3 ici; le dénominateur est le total (8)."
        },
        reference: "Cours, diapositive 44 — Calcul de probabilité (une entrée)."
      },
      {
        id: 17,
        text: "Quelle formule permet de calculer card(A ∪ B) ?",
        options: [
          { text: "card(A) + card(B) − card(A ∩ B)", correct: true },
          { text: "card(A) × card(B)", correct: false },
          { text: "card(A) + card(B) + card(A ∩ B)", correct: false },
          { text: "card(A) − card(B)", correct: false }
        ],
        explanation: "Pour éviter de compter deux fois les éléments communs, on soustrait l'intersection : card(A ∪ B) = card(A) + card(B) − card(A ∩ B).",
        wrongExplanations: {
          "card(A) × card(B)": "La multiplication s'utilise dans certains dénombrements, pas pour l'union.",
          "card(A) + card(B) + card(A ∩ B)": "On additionne et on devrait soustraire, non ajouter, l'intersection.",
          "card(A) − card(B)": "La soustraction simple n'a pas de sens pour une union."
        },
        reference: "Cours, diapositive 31 — Le cardinal."
      }
    ]
  },

  // ══════════════════════════════════════════════
  //  SÉRIE 2 — Les diagrammes
  // ══════════════════════════════════════════════
  {
    id: "serie2",
    name: "Les diagrammes",
    icon: "🗂️",
    questions: [
      {
        id: 1,
        text: "Quel diagramme utilise-t-on pour une expérience à UNE seule entrée ?",
        options: [
          { text: "Le diagramme de Venn.", correct: true },
          { text: "Le tableau à double entrée.", correct: false },
          { text: "Le diagramme en arbre.", correct: false },
          { text: "Le diagramme en barres.", correct: false }
        ],
        explanation: "Le diagramme de Venn (carré + cercles) représente les événements et leurs relations (union, intersection, contraire) pour les expériences à une seule entrée.",
        wrongExplanations: {
          "Le tableau à double entrée.": "Le tableau à double entrée est réservé aux expériences à exactement deux entrées.",
          "Le diagramme en arbre.": "L'arbre est utilisé pour deux entrées ou plus.",
          "Le diagramme en barres.": "C'est un outil de statistiques descriptives, pas de probabilités."
        },
        reference: "Cours, diapositive 16 — Le diagramme de Venn."
      },
      {
        id: 2,
        text: "Dans un diagramme de Venn, comment est représenté l'univers S ?",
        options: [
          { text: "Par un grand rectangle (carré) englobant tous les cercles.", correct: true },
          { text: "Par un cercle au centre.", correct: false },
          { text: "Par un triangle.", correct: false },
          { text: "Par une flèche.", correct: false }
        ],
        explanation: "Par convention, l'univers S est le grand rectangle (ou carré) et les événements A, B, C… sont représentés par des cercles à l'intérieur.",
        wrongExplanations: {
          "Par un cercle au centre.": "Les cercles représentent les événements, pas l'univers.",
          "Par un triangle.": "Le triangle n'est pas utilisé en probabilités pour représenter l'univers.",
          "Par une flèche.": "Les flèches sont utilisées dans les diagrammes en arbre, pas dans les diagrammes de Venn."
        },
        reference: "Cours, diapositive 16 — Le diagramme de Venn."
      },
      {
        id: 3,
        text: "Le tableau à double entrée est utilisé pour des expériences à :",
        options: [
          { text: "Exactement deux entrées.", correct: true },
          { text: "Une seule entrée.", correct: false },
          { text: "Trois entrées ou plus.", correct: false },
          { text: "N'importe quel nombre d'entrées.", correct: false }
        ],
        explanation: "Le tableau à double entrée (lignes × colonnes) est pratique quand on a deux expériences simultanées, comme lancer deux dés ou tirer deux cartes.",
        wrongExplanations: {
          "Une seule entrée.": "Pour une entrée, on utilise le diagramme de Venn.",
          "Trois entrées ou plus.": "Pour trois entrées ou plus, on utilise le diagramme en arbre.",
          "N'importe quel nombre d'entrées.": "Le tableau devient impraticable au-delà de deux entrées."
        },
        reference: "Cours, diapositive 18 — Le tableau à double entrée."
      },
      {
        id: 4,
        text: "Je lance un dé deux fois. Combien de cases contient le tableau à double entrée ?",
        options: [
          { text: "36 cases (6 × 6).", correct: true },
          { text: "12 cases (6 + 6).", correct: false },
          { text: "6 cases.", correct: false },
          { text: "72 cases (6 × 6 × 2).", correct: false }
        ],
        explanation: "Le tableau a 6 lignes (résultats du 1er dé) × 6 colonnes (résultats du 2e dé) = 36 cases, correspondant aux 36 résultats possibles.",
        wrongExplanations: {
          "12 cases (6 + 6).": "On multiplie les possibilités, on ne les additionne pas.",
          "6 cases.": "6 cases seulement si on ne lançait qu'un seul dé.",
          "72 cases (6 × 6 × 2).": "Le facteur 2 n'a pas lieu d'être; on multiplie les entrées, pas les dés."
        },
        reference: "Cours, diapositive 18 — Le tableau à double entrée."
      },
      {
        id: 5,
        text: "Le diagramme en arbre est particulièrement utile pour :",
        options: [
          { text: "Les expériences avec deux entrées ou plus.", correct: true },
          { text: "Les expériences à une seule entrée uniquement.", correct: false },
          { text: "Représenter uniquement les événements impossibles.", correct: false },
          { text: "Calculer uniquement des probabilités empiriques.", correct: false }
        ],
        explanation: "L'arbre permet de lister systématiquement tous les résultats d'une expérience à plusieurs étapes (tirer 3 boules, lancer 3 fois une pièce…).",
        wrongExplanations: {
          "Les expériences à une seule entrée uniquement.": "Pour une seule entrée, le diagramme de Venn suffit.",
          "Représenter uniquement les événements impossibles.": "L'arbre représente tous les résultats possibles, pas seulement les impossibles.",
          "Calculer uniquement des probabilités empiriques.": "L'arbre est un outil de dénombrement théorique, non empirique."
        },
        reference: "Cours, diapositive 19 — Le diagramme en arbre."
      },
      {
        id: 6,
        text: "J'ai un sac avec 3 boules A, B, C. Je tire 3 boules SANS remise. Combien y a-t-il de résultats dans S ?",
        options: [
          { text: "6 résultats.", correct: true },
          { text: "9 résultats.", correct: false },
          { text: "27 résultats.", correct: false },
          { text: "3 résultats.", correct: false }
        ],
        explanation: "En tirant 3 boules parmi 3 sans remise (ordre important), S = {(A,B,C), (A,C,B), (B,A,C), (B,C,A), (C,A,B), (C,B,A)} = 6 résultats. C'est 3! = 6.",
        wrongExplanations: {
          "9 résultats.": "9 serait le résultat si on tirait 2 boules parmi 3 avec remise (3² = 9).",
          "27 résultats.": "27 = 3³, ce qui correspond à tirer 3 boules avec remise.",
          "3 résultats.": "3 résultats si on tirait seulement 1 boule parmi 3."
        },
        reference: "Cours, diapositive 19 — Diagramme en arbre, tirage sans remise."
      },
      {
        id: 7,
        text: "Je lance une pièce de monnaie deux fois. L'espace S contient :",
        options: [
          { text: "S = {(pile,pile), (pile,face), (face,pile), (face,face)}", correct: true },
          { text: "S = {pile, face}", correct: false },
          { text: "S = {(pile,pile), (face,face)}", correct: false },
          { text: "S = {(pile,face)}", correct: false }
        ],
        explanation: "Pour deux lancers, on a 2 × 2 = 4 résultats possibles. L'ordre compte (pile puis face ≠ face puis pile), donc on note les deux composantes.",
        wrongExplanations: {
          "S = {pile, face}": "C'est S pour un seul lancer, pas deux.",
          "S = {(pile,pile), (face,face)}": "On oublie les résultats mixtes (pile,face) et (face,pile).",
          "S = {(pile,face)}": "C'est un seul résultat parmi quatre, pas tout l'espace."
        },
        reference: "Cours, diapositive 20 — Exercice pièce de monnaie."
      },
      {
        id: 8,
        text: "Dans le diagramme de Venn, la zone colorée commune aux deux cercles A et B représente :",
        options: [
          { text: "A ∩ B (l'intersection de A et B).", correct: true },
          { text: "A ∪ B (l'union de A et B).", correct: false },
          { text: "A' (le contraire de A).", correct: false },
          { text: "L'univers S.", correct: false }
        ],
        explanation: "La zone où les deux cercles se chevauchent contient les éléments qui appartiennent à la fois à A et à B, c'est-à-dire A ∩ B.",
        wrongExplanations: {
          "A ∪ B (l'union de A et B).": "L'union correspond à toute la surface couverte par les deux cercles (la zone commune ET les zones exclusives).",
          "A' (le contraire de A).": "A' est la zone à l'intérieur du rectangle S mais à l'extérieur du cercle A.",
          "L'univers S.": "S est le rectangle complet qui contient tout."
        },
        reference: "Cours, diapositive 10 — L'intersection (diagramme de Venn)."
      },
      {
        id: 9,
        text: "Dans un diagramme de Venn, les éléments situés dans le rectangle mais EN DEHORS des cercles A et B représentent :",
        options: [
          { text: "(A ∪ B)' — les éléments qui n'appartiennent ni à A ni à B.", correct: true },
          { text: "A ∩ B.", correct: false },
          { text: "A ∪ B.", correct: false },
          { text: "A'.", correct: false }
        ],
        explanation: "Ces éléments sont dans S mais hors de A et hors de B. Ils forment le complément de l'union, soit (A ∪ B)'.",
        wrongExplanations: {
          "A ∩ B.": "L'intersection est à l'intérieur des deux cercles, pas à l'extérieur.",
          "A ∪ B.": "L'union recouvre tout ce qui est dans au moins un des deux cercles.",
          "A'.": "A' est tout ce qui n'est pas dans A, y compris les éléments de B qui ne sont pas dans A."
        },
        reference: "Cours, diapositive 12 — Événements incompatibles (Venn)."
      },
      {
        id: 10,
        text: "S = {1,2,3,4,5,6}, A = {2,4,6}, B = {4,5,6}. Que vaut A ∪ B ?",
        options: [
          { text: "{2, 4, 5, 6}", correct: true },
          { text: "{4, 6}", correct: false },
          { text: "{1, 3}", correct: false },
          { text: "{2, 4, 5, 6, 4, 6}", correct: false }
        ],
        explanation: "A ∪ B regroupe tous les éléments de A et de B sans répétition : {2, 4, 6} ∪ {4, 5, 6} = {2, 4, 5, 6}. On ne liste pas 4 et 6 deux fois.",
        wrongExplanations: {
          "{4, 6}": "C'est A ∩ B, non l'union.",
          "{1, 3}": "C'est (A ∪ B)' = les éléments hors de A et B.",
          "{2, 4, 5, 6, 4, 6}": "Dans un ensemble, on n'écrit pas les éléments en double."
        },
        reference: "Cours, diapositive 9 — L'union."
      },
      {
        id: 11,
        text: "S = {1,2,3,4,5,6}, A = {2,4,6}, B = {4,5,6}. Que vaut A ∩ B ?",
        options: [
          { text: "{4, 6}", correct: true },
          { text: "{2, 4, 5, 6}", correct: false },
          { text: "{2, 6}", correct: false },
          { text: "∅", correct: false }
        ],
        explanation: "A ∩ B contient les éléments communs à A et B. A = {2,4,6} et B = {4,5,6} → les communs sont 4 et 6. Donc A ∩ B = {4, 6}.",
        wrongExplanations: {
          "{2, 4, 5, 6}": "C'est A ∪ B.",
          "{2, 6}": "2 n'est pas dans B = {4,5,6}, donc il ne fait pas partie de l'intersection.",
          "∅": "Il y a des éléments communs (4 et 6), donc l'intersection n'est pas vide."
        },
        reference: "Cours, diapositive 10 — L'intersection."
      },
      {
        id: 12,
        text: "Un sac contient 26 billes avec les lettres de l'alphabet. A = {a, e, i, o, u, y} (voyelles), B = {a, b, c, d, e, f, g} (lettres avant H). Que vaut A ∩ B ?",
        options: [
          { text: "{a, e}", correct: true },
          { text: "{a, e, i, o, u, y, b, c, d, f, g}", correct: false },
          { text: "{b, c, d, f, g}", correct: false },
          { text: "∅", correct: false }
        ],
        explanation: "Les éléments communs à A et B sont les voyelles qui arrivent avant H dans l'alphabet : a et e. Donc A ∩ B = {a, e}.",
        wrongExplanations: {
          "{a, e, i, o, u, y, b, c, d, f, g}": "C'est A ∪ B.",
          "{b, c, d, f, g}": "Ces lettres sont dans B mais pas dans A (ce ne sont pas des voyelles).",
          "∅": "Il y a bien des éléments communs (a et e)."
        },
        reference: "Cours, diapositive 17 — Exercice billes alphabet."
      },
      {
        id: 13,
        text: "Je lance deux dés. L'événement A « avoir au moins un 5 » et B « avoir un 1 ». Que vaut A ∩ B ?",
        options: [
          { text: "{(1,5), (5,1)}", correct: true },
          { text: "{(5,5)}", correct: false },
          { text: "{(1,1)}", correct: false },
          { text: "∅", correct: false }
        ],
        explanation: "A ∩ B regroupe les résultats où il y a à la fois un 5 ET un 1 : (1,5) et (5,1). Les autres combinaisons avec 5 mais sans 1 ne font pas partie de B.",
        wrongExplanations: {
          "{(5,5)}": "Il y a deux 5 mais aucun 1, donc (5,5) ∈ A mais pas ∈ B.",
          "{(1,1)}": "Il y a un 1, mais aucun 5, donc (1,1) ∈ B mais pas ∈ A.",
          "∅": "Les résultats (1,5) et (5,1) satisfont les deux conditions."
        },
        reference: "Cours, diapositive 18 — Tableau à double entrée, intersection."
      },
      {
        id: 14,
        text: "Je tire une carte dans un jeu de 52 cartes. A = « une figure » (valet, dame, roi), C = « un carreau ». Que vaut A ∩ C ?",
        options: [
          { text: "Les 3 figures de carreau : valet, dame, roi de carreau.", correct: true },
          { text: "Toutes les 13 cartes de carreau.", correct: false },
          { text: "Les 12 figures (toutes couleurs).", correct: false },
          { text: "∅", correct: false }
        ],
        explanation: "A ∩ C contient les cartes qui sont à la fois une figure ET un carreau, soit le valet, la dame et le roi de carreau (3 cartes).",
        wrongExplanations: {
          "Toutes les 13 cartes de carreau.": "Parmi les 13 carreaux, seulement 3 sont des figures.",
          "Les 12 figures (toutes couleurs).": "Les 12 figures incluent toutes les couleurs, pas seulement carreaux.",
          "∅": "Il existe bien des figures de carreau."
        },
        reference: "Cours, diapositive 14 — Exercice jeu de cartes."
      },
      {
        id: 15,
        text: "Je tire une carte dans un jeu de 52 cartes. B = « un trèfle », C = « un carreau ». Que vaut B ∩ C ?",
        options: [
          { text: "∅ (ensemble vide — événements incompatibles).", correct: true },
          { text: "Les cartes rouges.", correct: false },
          { text: "Les cartes noires.", correct: false },
          { text: "Les 4 as.", correct: false }
        ],
        explanation: "Une carte ne peut pas être à la fois un trèfle ET un carreau. Ces deux couleurs sont distinctes, donc B ∩ C = ∅. B et C sont des événements incompatibles.",
        wrongExplanations: {
          "Les cartes rouges.": "Les cartes rouges sont cœurs et carreaux, pas liées aux trèfles.",
          "Les cartes noires.": "Les cartes noires sont piques et trèfles, pas les carreaux.",
          "Les 4 as.": "Les as appartiennent à chaque couleur, mais une carte reste dans une seule couleur."
        },
        reference: "Cours, diapositive 14 — Exercice jeu de cartes (B ∩ C = ∅)."
      },
      {
        id: 16,
        text: "Parmi les outils suivants, lequel choisit-on pour représenter le tirage de 3 cartes dans un jeu ?",
        options: [
          { text: "Le diagramme en arbre.", correct: true },
          { text: "Le diagramme de Venn.", correct: false },
          { text: "Le tableau à double entrée.", correct: false },
          { text: "Un histogramme.", correct: false }
        ],
        explanation: "Le diagramme en arbre est adapté pour 2 entrées ou plus. Tirer 3 cartes implique 3 étapes, donc l'arbre est le bon choix.",
        wrongExplanations: {
          "Le diagramme de Venn.": "Le Venn est pour une seule entrée.",
          "Le tableau à double entrée.": "Le tableau est pratique pour exactement deux entrées.",
          "Un histogramme.": "L'histogramme est un outil de statistiques descriptives."
        },
        reference: "Cours, diapositive 19 — Le diagramme en arbre."
      }
    ]
  },

  // ══════════════════════════════════════════════
  //  SÉRIE 3 — Permutation et Combinaison
  // ══════════════════════════════════════════════
  {
    id: "serie3",
    name: "Permutation et combinaison",
    icon: "🔢",
    questions: [
      {
        id: 1,
        text: "Dans une PERMUTATION (arrangement), l'ordre des résultats est :",
        options: [
          { text: "Important — deux ordres différents donnent deux résultats différents.", correct: true },
          { text: "Sans importance — seuls les éléments choisis comptent.", correct: false },
          { text: "Toujours identique.", correct: false },
          { text: "Déterminé par la répétition.", correct: false }
        ],
        explanation: "En permutation, (A,B) et (B,A) sont deux résultats distincts. Exemple : le jeu Mastermind tient compte de l'ordre des couleurs.",
        wrongExplanations: {
          "Sans importance — seuls les éléments choisis comptent.": "C'est la définition d'une combinaison.",
          "Toujours identique.": "Si l'ordre était toujours le même, il n'y aurait qu'une seule façon d'arranger.",
          "Déterminé par la répétition.": "La répétition est un autre paramètre (avec/sans remise), indépendant de l'ordre."
        },
        reference: "Cours, diapositive 23 — La permutation."
      },
      {
        id: 2,
        text: "Dans une COMBINAISON, l'ordre des résultats est :",
        options: [
          { text: "Sans importance — (A,B) et (B,A) comptent comme le même résultat.", correct: true },
          { text: "Important — (A,B) et (B,A) sont différents.", correct: false },
          { text: "Toujours croissant.", correct: false },
          { text: "Déterminé par l'alphabet.", correct: false }
        ],
        explanation: "En combinaison, seul le groupe d'éléments choisis compte, pas leur ordre. Exemple : choisir 3 gagnants qui se partagent également un prix — peu importe l'ordre dans lequel ils ont été tirés.",
        wrongExplanations: {
          "Important — (A,B) et (B,A) sont différents.": "C'est la définition d'une permutation.",
          "Toujours croissant.": "L'ordre n'est pas un critère en combinaison.",
          "Déterminé par l'alphabet.": "L'ordre alphabétique n'est pas un critère de dénombrement en probabilités."
        },
        reference: "Cours, diapositive 25 — La combinaison."
      },
      {
        id: 3,
        text: "Que signifie la notation factorielle n! ?",
        options: [
          { text: "Le produit de tous les entiers de 1 à n : n! = 1 × 2 × 3 × … × n.", correct: true },
          { text: "La somme de tous les entiers de 1 à n.", correct: false },
          { text: "n divisé par 2.", correct: false },
          { text: "Le nombre de façons de choisir 1 élément parmi n.", correct: false }
        ],
        explanation: "Par exemple : 4! = 1 × 2 × 3 × 4 = 24. Cas spécial : 0! = 1 (par convention).",
        wrongExplanations: {
          "La somme de tous les entiers de 1 à n.": "La somme de 1 à n = n(n+1)/2, ce n'est pas le factoriel.",
          "n divisé par 2.": "n/2 n'a aucun lien avec la notation factorielle.",
          "Le nombre de façons de choisir 1 élément parmi n.": "Choisir 1 élément parmi n donne n possibilités, pas n!."
        },
        reference: "Cours, diapositive 30 — La notation factorielle."
      },
      {
        id: 4,
        text: "Quelle est la valeur de 0! ?",
        options: [
          { text: "1", correct: true },
          { text: "0", correct: false },
          { text: "Indéfini", correct: false },
          { text: "∞", correct: false }
        ],
        explanation: "Par convention mathématique, 0! = 1. Cela est nécessaire pour que les formules de dénombrement fonctionnent correctement (ex. : combinaison de n parmi n).",
        wrongExplanations: {
          "0": "0! = 1, pas 0. Ce serait une erreur fréquente à éviter.",
          "Indéfini": "0! est défini et vaut 1 par convention.",
          "∞": "0! est un nombre fini égal à 1."
        },
        reference: "Cours, diapositive 30 — Notation factorielle : cas de 0!."
      },
      {
        id: 5,
        text: "Quelle formule utilise-t-on pour la PERMUTATION AVEC répétition (N objets, n entrées) ?",
        options: [
          { text: "N^n (N exposant n)", correct: true },
          { text: "N! / (N−n)!", correct: false },
          { text: "N! / (n! × (N−n)!)", correct: false },
          { text: "(n+N−1)! / (n! × (N−1)!)", correct: false }
        ],
        explanation: "Avec répétition et ordre important : chaque entrée a N possibilités, donc on multiplie N par lui-même n fois → N^n. Exemple : dé à 6 faces lancé 2 fois → 6² = 36.",
        wrongExplanations: {
          "N! / (N−n)!": "C'est la permutation SANS répétition.",
          "N! / (n! × (N−n)!)": "C'est la combinaison SANS répétition.",
          "(n+N−1)! / (n! × (N−1)!)": "C'est la combinaison AVEC répétition."
        },
        reference: "Cours, diapositive 32 — Permutation avec répétition."
      },
      {
        id: 6,
        text: "Quelle formule utilise-t-on pour la PERMUTATION SANS répétition (N objets, n entrées) ?",
        options: [
          { text: "N! / (N−n)!", correct: true },
          { text: "N^n", correct: false },
          { text: "N! / (n! × (N−n)!)", correct: false },
          { text: "(n+N−1)! / (n! × (N−1)!)", correct: false }
        ],
        explanation: "Sans répétition, à chaque tirage il y a un élément de moins disponible. La formule est N! / (N−n)!. Exemple : 4 boules, tirer 2 → 4!/2! = 12.",
        wrongExplanations: {
          "N^n": "C'est la permutation avec répétition.",
          "N! / (n! × (N−n)!)": "C'est la combinaison sans répétition.",
          "(n+N−1)! / (n! × (N−1)!)": "C'est la combinaison avec répétition."
        },
        reference: "Cours, diapositive 36 — Permutation sans répétition."
      },
      {
        id: 7,
        text: "Quelle formule utilise-t-on pour la COMBINAISON SANS répétition (N objets, n entrées) ?",
        options: [
          { text: "N! / (n! × (N−n)!)", correct: true },
          { text: "N^n", correct: false },
          { text: "N! / (N−n)!", correct: false },
          { text: "(n+N−1)! / (n! × (N−1)!)", correct: false }
        ],
        explanation: "La formule de la combinaison sans répétition est NCn = N! / (n! × (N−n)!). Elle est aussi notée C(N,n) ou « N choisir n ».",
        wrongExplanations: {
          "N^n": "C'est la permutation avec répétition.",
          "N! / (N−n)!": "C'est la permutation sans répétition.",
          "(n+N−1)! / (n! × (N−1)!)": "C'est la combinaison avec répétition."
        },
        reference: "Cours, diapositive 40 — Combinaison sans répétition."
      },
      {
        id: 8,
        text: "Pour ouvrir un cadenas à 4 chiffres (de 0 à 9), la formule à utiliser est :",
        options: [
          { text: "Permutation avec répétition : 10^4 = 10 000 possibilités.", correct: true },
          { text: "Combinaison sans répétition.", correct: false },
          { text: "Permutation sans répétition.", correct: false },
          { text: "Combinaison avec répétition.", correct: false }
        ],
        explanation: "L'ordre est important (1234 ≠ 4321) et on peut répéter des chiffres (0000 est possible). C'est donc une permutation avec répétition : 10^4 = 10 000.",
        wrongExplanations: {
          "Combinaison sans répétition.": "L'ordre compte pour un cadenas (c'est pour ça qu'on appelle ça un « code »).",
          "Permutation sans répétition.": "On peut avoir deux fois le même chiffre (ex. : 1122), donc la répétition est permise.",
          "Combinaison avec répétition.": "L'ordre est important pour un cadenas, donc c'est une permutation, pas une combinaison."
        },
        reference: "Cours, diapositive 35 — Exercice cadenas."
      },
      {
        id: 9,
        text: "On tire 3 gagnants parmi 10 personnes et ils se PARTAGENT le prix également. Quelle formule utiliser ?",
        options: [
          { text: "Combinaison sans répétition : C(10,3) = 10!/(3!×7!) = 120.", correct: true },
          { text: "Permutation sans répétition : 10!/(10−3)! = 720.", correct: false },
          { text: "Permutation avec répétition : 10^3 = 1000.", correct: false },
          { text: "Combinaison avec répétition.", correct: false }
        ],
        explanation: "Si le prix est partagé, l'ordre n'a pas d'importance (gagner 1er, 2e ou 3e donne la même somme). On n'admet pas de répétition (une même personne ne peut pas être tirée deux fois). → Combinaison sans répétition.",
        wrongExplanations: {
          "Permutation sans répétition : 10!/(10−3)! = 720.": "La permutation tiendrait compte de l'ordre, or ici l'ordre n'importe pas.",
          "Permutation avec répétition : 10^3 = 1000.": "Une personne ne peut pas gagner deux fois dans le même tirage.",
          "Combinaison avec répétition.": "Sans remise, on ne tire pas la même personne deux fois."
        },
        reference: "Cours, diapositive 28 — Exemples permutation vs combinaison."
      },
      {
        id: 10,
        text: "On tire 2 gagnants parmi 100 personnes. Le 1er gagne 100 000 $ et le 2e gagne 1 000 $. Quelle formule utiliser ?",
        options: [
          { text: "Permutation sans répétition : 100!/(100−2)! = 9 900.", correct: true },
          { text: "Combinaison sans répétition.", correct: false },
          { text: "Permutation avec répétition.", correct: false },
          { text: "Combinaison avec répétition.", correct: false }
        ],
        explanation: "Les deux prix sont différents, donc l'ordre est important (1er ≠ 2e). Sans remise. → Permutation sans répétition : 100! / 98! = 100 × 99 = 9 900.",
        wrongExplanations: {
          "Combinaison sans répétition.": "La combinaison ne tient pas compte de l'ordre, or ici 1er et 2e n'obtiennent pas le même prix.",
          "Permutation avec répétition.": "Une même personne ne peut pas être à la fois 1re et 2e.",
          "Combinaison avec répétition.": "L'ordre est important ET sans remise."
        },
        reference: "Cours, diapositive 28 — Exemples permutation vs combinaison."
      },
      {
        id: 11,
        text: "Je lance un dé à 6 faces deux fois EN TENANT COMPTE DE L'ORDRE. Combien y a-t-il de résultats possibles ?",
        options: [
          { text: "36 (permutation avec répétition : 6² = 36).", correct: true },
          { text: "21 (combinaison avec répétition).", correct: false },
          { text: "15 (combinaison sans répétition).", correct: false },
          { text: "30 (permutation sans répétition).", correct: false }
        ],
        explanation: "L'ordre compte ((1,2) ≠ (2,1)) et la répétition est permise ((1,1) possible). → Permutation avec répétition : N^n = 6² = 36.",
        wrongExplanations: {
          "21 (combinaison avec répétition).": "21 est le résultat si l'ordre ne comptait pas mais la répétition était permise.",
          "15 (combinaison sans répétition).": "15 est le résultat si ni l'ordre ni la répétition ne comptaient.",
          "30 (permutation sans répétition).": "30 serait 6×5 = 6!/(6−2)!, ce qui exclut la répétition."
        },
        reference: "Cours, diapositives 24 et 33 — Permutation avec répétition (dé)."
      },
      {
        id: 12,
        text: "Je fais un sandwich en choisissant 3 ingrédients parmi : jambon, fromage, laitue, tomate, concombre (5 ingrédients). L'ordre dans le sandwich n'a pas d'importance. Combien de combinaisons ?",
        options: [
          { text: "C(5,3) = 5!/(3!×2!) = 10", correct: true },
          { text: "5^3 = 125", correct: false },
          { text: "5!/(5−3)! = 60", correct: false },
          { text: "5! = 120", correct: false }
        ],
        explanation: "L'ordre n'importe pas (jambon+fromage+laitue = laitue+fromage+jambon) et pas de répétition (on ne met pas deux fois le même ingrédient). → Combinaison sans répétition : C(5,3) = 10.",
        wrongExplanations: {
          "5^3 = 125": "Permutation avec répétition — mais ici on ne peut pas mettre deux fois le même ingrédient, et l'ordre ne compte pas.",
          "5!/(5−3)! = 60": "Permutation sans répétition — l'ordre compte pour la permutation, pas ici.",
          "5! = 120": "5! compte tous les arrangements des 5 ingrédients pris 5 à 5, ce n'est pas la situation."
        },
        reference: "Cours, diapositive 28 et 40 — Combinaison sans répétition."
      },
      {
        id: 13,
        text: "Une plaque d'immatriculation québécoise comporte 3 lettres suivies de 3 chiffres (0-9). Combien de plaques différentes peut-on former si les répétitions sont permises ?",
        options: [
          { text: "26^3 × 10^3 = 17 576 000", correct: true },
          { text: "26 × 10 = 260", correct: false },
          { text: "26! / 10!", correct: false },
          { text: "26^3 + 10^3 = 17 576 + 1000 = 18 576", correct: false }
        ],
        explanation: "Il y a 26 lettres et 10 chiffres, avec répétition permise. Pour les lettres : 26^3 = 17 576 façons. Pour les chiffres : 10^3 = 1 000 façons. Total : 17 576 × 1 000 = 17 576 000.",
        wrongExplanations: {
          "26 × 10 = 260": "On oublie qu'on a 3 positions de lettres et 3 positions de chiffres.",
          "26! / 10!": "Cette expression n'a pas de sens dans ce contexte.",
          "26^3 + 10^3 = 17 576 + 1000 = 18 576": "On additionne quand les étapes sont indépendantes ET mutuellement exclusives; ici les 6 positions sont combinées, donc on multiplie."
        },
        reference: "Cours, diapositive 32 — Permutation avec répétition (application codes)."
      },
      {
        id: 14,
        text: "On tire au sort 3 personnes parmi 20 pour former un directeur, un directeur adjoint et un secrétaire. Combien de résultats possibles ?",
        options: [
          { text: "20!/(20−3)! = 6 840 (permutation sans répétition).", correct: true },
          { text: "20!/(3!×17!) = 1 140 (combinaison sans répétition).", correct: false },
          { text: "20^3 = 8 000 (permutation avec répétition).", correct: false },
          { text: "20! = très grand nombre.", correct: false }
        ],
        explanation: "L'ordre est important (directeur ≠ adjoint ≠ secrétaire) et une personne ne peut pas occuper deux postes. → Permutation sans répétition : 20!/(17!) = 20 × 19 × 18 = 6 840.",
        wrongExplanations: {
          "20!/(3!×17!) = 1 140 (combinaison sans répétition).": "La combinaison ignorerait l'ordre, or les trois postes sont différents.",
          "20^3 = 8 000 (permutation avec répétition).": "On ne peut pas attribuer deux postes à la même personne.",
          "20! = très grand nombre.": "20! compte toutes les permutations de 20 personnes, ce qui est excessif pour 3 postes."
        },
        reference: "Cours, diapositive 37 — Exercice permutation sans répétition."
      },
      {
        id: 15,
        text: "Résumé des formules. Associez : « Combinaison avec répétition » ↔ :",
        options: [
          { text: "(n+N−1)! / (n! × (N−1)!)", correct: true },
          { text: "N^n", correct: false },
          { text: "N! / (N−n)!", correct: false },
          { text: "N! / (n! × (N−n)!)", correct: false }
        ],
        explanation: "La combinaison avec répétition utilise la formule (n+N−1)! / (n! × (N−1)!). Exemple de la machine à sous (5 symboles, 3 rouleaux) : (3+5−1)!/(3!×4!) = 7!/(6×24) = 35.",
        wrongExplanations: {
          "N^n": "Permutation avec répétition.",
          "N! / (N−n)!": "Permutation sans répétition.",
          "N! / (n! × (N−n)!)": "Combinaison sans répétition."
        },
        reference: "Cours, diapositive 41 — Tableau récapitulatif des formules."
      },
      {
        id: 16,
        text: "Je lance deux dés EN IGNORANT L'ORDRE et en PERMETTANT la répétition (ex: (2,2) est valide). Combien de résultats possibles ?",
        options: [
          { text: "21 (combinaison avec répétition).", correct: true },
          { text: "36 (permutation avec répétition).", correct: false },
          { text: "15 (combinaison sans répétition).", correct: false },
          { text: "30 (permutation sans répétition).", correct: false }
        ],
        explanation: "L'ordre ne compte pas ((1,2) = (2,1)) et la répétition est permise ((1,1) valide). → Combinaison avec répétition. On peut vérifier en comptant les cases du triangle inférieur du tableau 6×6 (incluant la diagonale) : 6+5+4+3+2+1 = 21.",
        wrongExplanations: {
          "36 (permutation avec répétition).": "36 est quand l'ordre compte (permutation).",
          "15 (combinaison sans répétition).": "15 est quand la répétition est interdite ((1,1) interdit).",
          "30 (permutation sans répétition).": "30 = 6×5, quand l'ordre compte et la répétition interdite."
        },
        reference: "Cours, diapositive 27 — Combinaison avec répétition (dé)."
      }
    ]
  },

  // ══════════════════════════════════════════════
  //  SÉRIE 4 — Calculs de probabilités
  // ══════════════════════════════════════════════
  {
    id: "serie4",
    name: "Calculs de probabilités",
    icon: "🧮",
    questions: [
      {
        id: 1,
        text: "Quelle est la formule générale de la probabilité d'un événement A ?",
        options: [
          { text: "P(A) = card(A) / card(S)", correct: true },
          { text: "P(A) = card(S) / card(A)", correct: false },
          { text: "P(A) = card(A) × card(S)", correct: false },
          { text: "P(A) = card(A) − card(S)", correct: false }
        ],
        explanation: "La probabilité est le rapport entre le nombre de cas favorables (card A) et le nombre total de cas possibles (card S). Résultat : un nombre entre 0 et 1.",
        wrongExplanations: {
          "P(A) = card(S) / card(A)": "On divise les cas favorables par le total, pas l'inverse.",
          "P(A) = card(A) × card(S)": "La multiplication n'a pas de sens ici; on divise.",
          "P(A) = card(A) − card(S)": "La soustraction donnerait un nombre négatif ou nul, pas une probabilité."
        },
        reference: "Cours, diapositive 44 — La probabilité (formule)."
      },
      {
        id: 2,
        text: "Je tire une carte dans un jeu de 52 cartes. Quelle est la probabilité de tirer un as ?",
        options: [
          { text: "4/52 = 1/13 ≈ 7,7 %", correct: true },
          { text: "1/52 ≈ 1,9 %", correct: false },
          { text: "4/13 ≈ 30,8 %", correct: false },
          { text: "13/52 = 1/4 = 25 %", correct: false }
        ],
        explanation: "Il y a 4 as dans un jeu de 52 cartes (un par couleur). P(as) = 4/52 = 1/13 ≈ 7,7 %.",
        wrongExplanations: {
          "1/52 ≈ 1,9 %": "Ce serait la probabilité d'un as spécifique (ex. : as de pique uniquement).",
          "4/13 ≈ 30,8 %": "Le dénominateur est 52 (total des cartes), pas 13.",
          "13/52 = 1/4 = 25 %": "13 cartes est le nombre de cartes par couleur, pas le nombre d'as."
        },
        reference: "Cours, diapositive 44 — Calcul de probabilité (une entrée)."
      },
      {
        id: 3,
        text: "Je tire une carte. Quelle est la probabilité d'obtenir un cœur (C) OU une dame (D) ? (Rappel : il y a 13 cœurs et 4 dames; la dame de cœur appartient aux deux.)",
        options: [
          { text: "P(C ∪ D) = (13 + 4 − 1)/52 = 16/52 ≈ 30,8 %", correct: true },
          { text: "P(C ∪ D) = 13/52 + 4/52 = 17/52", correct: false },
          { text: "P(C ∪ D) = 1/52", correct: false },
          { text: "P(C ∪ D) = 13/52 × 4/52", correct: false }
        ],
        explanation: "P(C ∪ D) = P(C) + P(D) − P(C ∩ D) = 13/52 + 4/52 − 1/52 = 16/52 ≈ 30,8 %. On soustrait la dame de cœur comptée deux fois.",
        wrongExplanations: {
          "P(C ∪ D) = 13/52 + 4/52 = 17/52": "On oublie de soustraire P(C ∩ D) = 1/52 (la dame de cœur comptée deux fois).",
          "P(C ∪ D) = 1/52": "Ce serait la probabilité d'un seul résultat élémentaire.",
          "P(C ∪ D) = 13/52 × 4/52": "La multiplication est pour des événements indépendants consécutifs, non pour une union."
        },
        reference: "Cours, diapositive 45 — Calcul de P(A ∪ B) avec intersection."
      },
      {
        id: 4,
        text: "Quelle est la probabilité de gagner au Lotto Max (5 numéros sur 49, l'ordre n'importe pas, sans répétition) ?",
        options: [
          { text: "1/C(49,5) = 1/1 906 884 ≈ 5,2 × 10⁻⁵ %", correct: true },
          { text: "1/49^5", correct: false },
          { text: "5/49", correct: false },
          { text: "1/49!", correct: false }
        ],
        explanation: "C'est une combinaison sans répétition (l'ordre ne compte pas). C(49,5) = 49!/(5!×44!) = 1 906 884. P(gagner) = 1/1 906 884 ≈ 0,0000524 %.",
        wrongExplanations: {
          "1/49^5": "Ce serait si l'ordre comptait et qu'on pouvait répéter les numéros.",
          "5/49": "Ce serait la probabilité de deviner 1 numéro correct sur un tirage simple.",
          "1/49!": "49! compte toutes les permutations des 49 numéros, ce qui est beaucoup plus grand que nécessaire."
        },
        reference: "Cours, diapositive 46 — Probabilité Lotto (plusieurs entrées)."
      },
      {
        id: 5,
        text: "Je lance deux dés (permutation avec répétition, 36 résultats). Quelle est la probabilité d'obtenir un double 6 ?",
        options: [
          { text: "1/36 ≈ 2,8 %", correct: true },
          { text: "1/6 ≈ 16,7 %", correct: false },
          { text: "2/36 ≈ 5,6 %", correct: false },
          { text: "6/36 ≈ 16,7 %", correct: false }
        ],
        explanation: "Il n'y a qu'un seul résultat (6,6) parmi 36 possibles. P(double 6) = 1/36 ≈ 2,8 %.",
        wrongExplanations: {
          "1/6 ≈ 16,7 %": "C'est la probabilité d'obtenir un 6 sur un seul dé.",
          "2/36 ≈ 5,6 %": "Il n'y a qu'UN résultat (6,6), pas deux.",
          "6/36 ≈ 16,7 %": "Il y a 6 façons d'obtenir un double (1+1, 2+2, …, 6+6), mais la question porte uniquement sur le double 6."
        },
        reference: "Cours, diapositive 24 — Tableau à double entrée, calcul de probabilité."
      },
      {
        id: 6,
        text: "Un jeu de 52 cartes. P(figure) = ? (Les figures sont : valet, dame, roi — 3 par couleur, 4 couleurs.)",
        options: [
          { text: "12/52 = 3/13 ≈ 23,1 %", correct: true },
          { text: "3/52 ≈ 5,8 %", correct: false },
          { text: "4/52 = 1/13 ≈ 7,7 %", correct: false },
          { text: "16/52 ≈ 30,8 %", correct: false }
        ],
        explanation: "Il y a 3 figures × 4 couleurs = 12 figures en tout. P(figure) = 12/52 = 3/13 ≈ 23,1 %.",
        wrongExplanations: {
          "3/52 ≈ 5,8 %": "3 figures par couleur, mais il faut multiplier par 4 couleurs → 12 figures.",
          "4/52 = 1/13 ≈ 7,7 %": "C'est la probabilité d'un as (4 as dans le jeu).",
          "16/52 ≈ 30,8 %": "16 compterait les figures + les as, ce qui est trop."
        },
        reference: "Cours, diapositive 13 — Le jeu de cartes (figures)."
      },
      {
        id: 7,
        text: "P(A') = ? (probabilité du contraire de A)",
        options: [
          { text: "P(A') = 1 − P(A)", correct: true },
          { text: "P(A') = P(A)", correct: false },
          { text: "P(A') = 1 + P(A)", correct: false },
          { text: "P(A') = P(A) / 2", correct: false }
        ],
        explanation: "A et A' couvrent ensemble tout l'univers S, donc P(A) + P(A') = 1. On en tire : P(A') = 1 − P(A). Par exemple, si P(chiffre pair) = 3/6 = 0,5 alors P(chiffre impair) = 1 − 0,5 = 0,5.",
        wrongExplanations: {
          "P(A') = P(A)": "Ce n'est vrai que si P(A) = 0,5 (événements équiprobables complémentaires).",
          "P(A') = 1 + P(A)": "La somme dépasserait 1, ce qui est impossible pour une probabilité.",
          "P(A') = P(A) / 2": "Diviser par 2 n'a pas de fondement ici."
        },
        reference: "Cours, diapositive 45 — Probabilité du contraire."
      },
      {
        id: 8,
        text: "Un sac contient 26 billes (lettres). A = voyelles (6 billes). Quelle est P(A') ?",
        options: [
          { text: "20/26 ≈ 76,9 %", correct: true },
          { text: "6/26 ≈ 23,1 %", correct: false },
          { text: "1/26 ≈ 3,8 %", correct: false },
          { text: "26/6 ≈ 433 %", correct: false }
        ],
        explanation: "P(A) = 6/26. P(A') = 1 − 6/26 = 20/26 ≈ 76,9 %. Les 20 consonnes forment le contraire des 6 voyelles.",
        wrongExplanations: {
          "6/26 ≈ 23,1 %": "C'est P(A), pas P(A').",
          "1/26 ≈ 3,8 %": "Ce serait la probabilité d'une lettre spécifique.",
          "26/6 ≈ 433 %": "On inverse le rapport et on dépasse 1, ce qui est impossible."
        },
        reference: "Cours, diapositive 45 — Exercice billes alphabet."
      },
      {
        id: 9,
        text: "Dans un tableau de données sur les croisières (extrait du cours), P(C ∩ Ca) = 15,3 %. Que représente cet événement ?",
        options: [
          { text: "Le passager est à la fois croisièriste ET vient du Canada.", correct: true },
          { text: "Le passager est croisièriste OU vient du Canada.", correct: false },
          { text: "Le passager vient du Canada SI il est croisièriste.", correct: false },
          { text: "Le passager n'est pas croisièriste et ne vient pas du Canada.", correct: false }
        ],
        explanation: "L'intersection (∩) signifie « ET ». P(C ∩ Ca) = 15,3 % est la proportion de passagers qui sont à la fois croisièristes ET viennent du Canada.",
        wrongExplanations: {
          "Le passager est croisièriste OU vient du Canada.": "Le OU correspond à l'union P(C ∪ Ca).",
          "Le passager vient du Canada SI il est croisièriste.": "Le SI correspond à la probabilité conditionnelle P(Ca|C).",
          "Le passager n'est pas croisièriste et ne vient pas du Canada.": "C'est le complément (C ∪ Ca)'."
        },
        reference: "Cours, diapositive 51 — Exemple typique d'examen (croisières)."
      },
      {
        id: 10,
        text: "Dans le tableau des croisières : P(C) = 92,1 %, P(Ca) = 15,7 %, P(C ∩ Ca) = 15,3 %. Quelle est P(C ∪ Ca) ?",
        options: [
          { text: "P(C ∪ Ca) = 92,1 + 15,7 − 15,3 = 92,5 %", correct: true },
          { text: "P(C ∪ Ca) = 92,1 + 15,3 = 107,4 %", correct: false },
          { text: "P(C ∪ Ca) = 92,1 × 15,7 %", correct: false },
          { text: "P(C ∪ Ca) = 15,3 %", correct: false }
        ],
        explanation: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 92,1 + 15,7 − 15,3 = 92,5 %. On soustrait l'intersection pour ne pas compter deux fois les passagers canadiens croisièristes.",
        wrongExplanations: {
          "P(C ∪ Ca) = 92,1 + 15,3 = 107,4 %": "On ne peut pas dépasser 100 %. Il faut utiliser P(Ca) = 15,7 %, non P(C∩Ca).",
          "P(C ∪ Ca) = 92,1 × 15,7 %": "La multiplication ne s'applique pas pour l'union.",
          "P(C ∪ Ca) = 15,3 %": "15,3 % est P(C ∩ Ca), l'intersection, pas l'union."
        },
        reference: "Cours, diapositive 51 — Exemple typique d'examen (croisières)."
      },
      {
        id: 11,
        text: "Dans le tableau des croisières, quelle est P(C|Ca) — probabilité d'être croisièriste SI on vient du Canada ?",
        options: [
          { text: "P(C|Ca) = P(C ∩ Ca) / P(Ca) = 15,3/15,7 ≈ 97,5 %", correct: true },
          { text: "P(C|Ca) = P(Ca) / P(C) = 15,7/92,1 ≈ 17 %", correct: false },
          { text: "P(C|Ca) = P(C) = 92,1 %", correct: false },
          { text: "P(C|Ca) = P(C ∩ Ca) = 15,3 %", correct: false }
        ],
        explanation: "P(A|B) = P(A ∩ B) / P(B). Ici : P(C|Ca) = 15,3 % / 15,7 % ≈ 0,9745 ≈ 97,5 %. Parmi les passagers canadiens, presque tous sont croisièristes.",
        wrongExplanations: {
          "P(C|Ca) = P(Ca) / P(C) = 15,7/92,1 ≈ 17 %": "On inverse le numérateur et le dénominateur.",
          "P(C|Ca) = P(C) = 92,1 %": "P(C) est la probabilité sans condition, non la probabilité conditionnelle.",
          "P(C|Ca) = P(C ∩ Ca) = 15,3 %": "P(C ∩ Ca) est le numérateur, mais il faut diviser par P(Ca)."
        },
        reference: "Cours, diapositive 51 — Probabilité conditionnelle (croisières)."
      },
      {
        id: 12,
        text: "La probabilité conditionnelle P(A|B) se lit :",
        options: [
          { text: "« Probabilité de A SACHANT que B est déjà réalisé. »", correct: true },
          { text: "« Probabilité de A ET B simultanément. »", correct: false },
          { text: "« Probabilité de A OU B. »", correct: false },
          { text: "« Probabilité du contraire de A si B est réalisé. »", correct: false }
        ],
        explanation: "La probabilité conditionnelle restreint l'univers de référence à l'événement B déjà réalisé. Formule : P(A|B) = P(A ∩ B) / P(B).",
        wrongExplanations: {
          "« Probabilité de A ET B simultanément. »": "C'est la définition de P(A ∩ B).",
          "« Probabilité de A OU B. »": "C'est P(A ∪ B).",
          "« Probabilité du contraire de A si B est réalisé. »": "Ce serait P(A'|B), pas P(A|B)."
        },
        reference: "Cours, diapositive 49 — Probabilité conditionnelle."
      },
      {
        id: 13,
        text: "Je tire une carte dans un jeu de 52. P(dame | cœur) = ?",
        options: [
          { text: "1/13 ≈ 7,7 %", correct: true },
          { text: "1/4 = 25 %", correct: false },
          { text: "1/52 ≈ 1,9 %", correct: false },
          { text: "4/52 ≈ 7,7 %", correct: false }
        ],
        explanation: "P(dame|cœur) = n(dame ∩ cœur) / n(cœur) = 1/13. Parmi les 13 cœurs, il y a exactement 1 dame. On restreint l'univers aux 13 cœurs.",
        wrongExplanations: {
          "1/4 = 25 %": "Ce serait P(cœur|dame) : parmi les 4 dames, 1 est un cœur.",
          "1/52 ≈ 1,9 %": "C'est la probabilité d'une carte très spécifique sans condition.",
          "4/52 ≈ 7,7 %": "4/52 est P(dame), sans la condition « cœur »."
        },
        reference: "Cours, diapositive 50 — Exemple probabilité conditionnelle (cartes)."
      },
      {
        id: 14,
        text: "En 2011, au Québec, 231 hôtels sur 1762 sont classés 4 étoiles, et 20 sont classés 5 étoiles. Quelle est la probabilité de choisir un hôtel 4 étoiles ou plus au hasard ?",
        options: [
          { text: "(231 + 20)/1762 = 251/1762 ≈ 14,2 %", correct: true },
          { text: "231/1762 ≈ 13,1 %", correct: false },
          { text: "20/1762 ≈ 1,1 %", correct: false },
          { text: "251/231 ≈ 108,7 %", correct: false }
        ],
        explanation: "Les événements « 4 étoiles » et « 5 étoiles » sont incompatibles (un hôtel ne peut pas avoir les deux classements). On additionne : P = (231+20)/1762 = 251/1762 ≈ 14,2 %.",
        wrongExplanations: {
          "231/1762 ≈ 13,1 %": "C'est la probabilité d'un hôtel 4 étoiles uniquement, on oublie les 5 étoiles.",
          "20/1762 ≈ 1,1 %": "C'est la probabilité d'un hôtel 5 étoiles uniquement.",
          "251/231 ≈ 108,7 %": "On divise par le bon total (1762), pas par 231."
        },
        reference: "Cours, diapositive 54 — Exemple 2 (hôtels Québec)."
      },
      {
        id: 15,
        text: "Une étude (2012) montre : 81,5 % des ménages québécois sont branchés à Internet, 23,4 % ont des enfants ET sont branchés, 17,1 % n'ont pas d'enfants ET ne sont pas branchés. Quelle est P(branché OU a des enfants) ?",
        options: [
          { text: "P(B ∪ E) = P(B) + P(E) − P(B ∩ E) = 81,5 + 24,8 − 23,4 = 82,9 %", correct: true },
          { text: "P(B ∪ E) = 81,5 + 23,4 = 104,9 %", correct: false },
          { text: "P(B ∪ E) = 23,4 %", correct: false },
          { text: "P(B ∪ E) = 81,5 %", correct: false }
        ],
        explanation: "P(E) = 1 − P(E') = 1 − (17,1 + 58,1) % = 24,8 %. Puis P(B ∪ E) = 81,5 + 24,8 − 23,4 = 82,9 %.",
        wrongExplanations: {
          "P(B ∪ E) = 81,5 + 23,4 = 104,9 %": "On dépasse 100 % et on ne soustrait pas l'intersection.",
          "P(B ∪ E) = 23,4 %": "C'est P(B ∩ E), l'intersection seule.",
          "P(B ∪ E) = 81,5 %": "C'est P(B) seul, sans tenir compte des ménages avec enfants non branchés."
        },
        reference: "Cours, diapositive 55 — Exercice ménages Internet."
      },
      {
        id: 16,
        text: "Si je joue au Lotto Max (P ≈ 1/1 906 884) chaque jour pendant 10 ans (3 650 billets), quelle est la probabilité approximative de gagner au moins une fois ?",
        options: [
          { text: "Environ 3 650/1 906 884 ≈ 0,19 % — très faible !", correct: true },
          { text: "Environ 50 %.", correct: false },
          { text: "Environ 100 % — on gagne forcément.", correct: false },
          { text: "Environ 3,65 %.", correct: false }
        ],
        explanation: "En achetant 3 650 billets, on a 3 650 chances sur 1 906 884, soit environ 0,19 %. Même jouer chaque jour pendant 10 ans laisse une probabilité infime de gagner.",
        wrongExplanations: {
          "Environ 50 %.": "50 % serait si on avait presque autant de billets que de combinaisons possibles.",
          "Environ 100 % — on gagne forcément.": "Il faudrait acheter tous les billets (près de 2 millions) pour garantir la victoire.",
          "Environ 3,65 %.": "3,65 % serait 10 fois trop élevé par rapport au calcul réel."
        },
        reference: "Cours, diapositive 48 — Exercice Loto Max (probabilité sur 10 ans)."
      }
    ]
  },

  // ══════════════════════════════════════════════
  //  SÉRIE 5 — Jeux de cartes
  // ══════════════════════════════════════════════
  {
    id: "serie5",
    name: "Jeux de cartes",
    icon: "🃏",
    questions: [
      {
        id: 1,
        text: "Un jeu standard comporte combien de cartes ?",
        options: [
          { text: "52 cartes (4 couleurs × 13 valeurs).", correct: true },
          { text: "48 cartes.", correct: false },
          { text: "54 cartes (avec jokers).", correct: false },
          { text: "40 cartes.", correct: false }
        ],
        explanation: "Un jeu standard comporte 4 couleurs (pique, cœur, carreau, trèfle) × 13 valeurs (as, 2 à 10, valet, dame, roi) = 52 cartes.",
        wrongExplanations: {
          "48 cartes.": "48 n'est pas le standard; c'est 52.",
          "54 cartes (avec jokers).": "Le jeu de base est 52 cartes. Les 2 jokers sont parfois ajoutés selon le jeu.",
          "40 cartes.": "40 cartes correspond à certains jeux spéciaux (ex. : jeu espagnol)."
        },
        reference: "Cours, diapositive 13 — Le jeu de cartes."
      },
      {
        id: 2,
        text: "Combien y a-t-il de FIGURES dans un jeu de 52 cartes ?",
        options: [
          { text: "12 figures (3 figures × 4 couleurs : valet, dame, roi).", correct: true },
          { text: "4 figures.", correct: false },
          { text: "16 figures (en incluant l'as).", correct: false },
          { text: "3 figures.", correct: false }
        ],
        explanation: "Les figures sont le valet, la dame et le roi. Il y en a 3 par couleur × 4 couleurs = 12 figures en tout.",
        wrongExplanations: {
          "4 figures.": "Il y a 4 couleurs, mais 3 figures par couleur, donc 12 au total.",
          "16 figures (en incluant l'as).": "L'as n'est pas une figure. Les figures sont uniquement valet, dame et roi.",
          "3 figures.": "3 figures par couleur, mais il y a 4 couleurs → 12 au total."
        },
        reference: "Cours, diapositive 13 — Le jeu de cartes (figures)."
      },
      {
        id: 3,
        text: "Je tire une carte au hasard. Quelle est la probabilité d'obtenir un trèfle ?",
        options: [
          { text: "13/52 = 1/4 = 25 %", correct: true },
          { text: "4/52 = 1/13 ≈ 7,7 %", correct: false },
          { text: "1/52 ≈ 1,9 %", correct: false },
          { text: "3/52 ≈ 5,8 %", correct: false }
        ],
        explanation: "Il y a 13 trèfles dans un jeu de 52. P(trèfle) = 13/52 = 1/4 = 25 %.",
        wrongExplanations: {
          "4/52 = 1/13 ≈ 7,7 %": "C'est la probabilité d'un as (4 as dans le jeu).",
          "1/52 ≈ 1,9 %": "C'est la probabilité d'une carte très précise (ex. : as de pique).",
          "3/52 ≈ 5,8 %": "3/52 serait la probabilité d'une figure d'une couleur spécifique."
        },
        reference: "Cours, diapositive 45 — P(B) pour un trèfle."
      },
      {
        id: 4,
        text: "Je tire une carte. A = « une figure ». P(A') = ?",
        options: [
          { text: "40/52 = 10/13 ≈ 76,9 %", correct: true },
          { text: "12/52 ≈ 23,1 %", correct: false },
          { text: "4/52 ≈ 7,7 %", correct: false },
          { text: "52/12 ≈ 433 %", correct: false }
        ],
        explanation: "P(A) = 12/52. P(A') = 1 − 12/52 = 40/52 ≈ 76,9 %. Les 40 cartes non-figures sont : as + 2 à 10 par couleur (10 × 4 = 40).",
        wrongExplanations: {
          "12/52 ≈ 23,1 %": "C'est P(A), pas P(A').",
          "4/52 ≈ 7,7 %": "C'est la probabilité d'un as.",
          "52/12 ≈ 433 %": "On inverse le rapport, ce qui donne une probabilité invalide."
        },
        reference: "Cours, diapositive 45 — Probabilité du contraire (figures)."
      },
      {
        id: 5,
        text: "Je tire une carte. A = « figure ». B = « trèfle ». Que vaut P(A ∩ B) ?",
        options: [
          { text: "3/52 ≈ 5,8 % (les 3 figures de trèfle).", correct: true },
          { text: "12/52 ≈ 23,1 %", correct: false },
          { text: "13/52 = 25 %", correct: false },
          { text: "1/52 ≈ 1,9 %", correct: false }
        ],
        explanation: "A ∩ B = les cartes qui sont à la fois une figure ET un trèfle. Cela donne : valet, dame et roi de trèfle = 3 cartes. P(A ∩ B) = 3/52.",
        wrongExplanations: {
          "12/52 ≈ 23,1 %": "12/52 est P(A), toutes les figures.",
          "13/52 = 25 %": "13/52 est P(B), tous les trèfles.",
          "1/52 ≈ 1,9 %": "Une seule carte correspondrait à un résultat très précis, ici il y en a 3."
        },
        reference: "Cours, diapositive 14 — Exercice cartes, intersection."
      },
      {
        id: 6,
        text: "Je tire une carte. B = « trèfle ». C = « carreau ». Quel est P(B ∩ C) ?",
        options: [
          { text: "0 % (événements incompatibles : B ∩ C = ∅).", correct: true },
          { text: "26/52 = 50 %", correct: false },
          { text: "13/52 = 25 %", correct: false },
          { text: "2/52 ≈ 3,8 %", correct: false }
        ],
        explanation: "Une carte ne peut être qu'une seule couleur à la fois. Trèfle et carreau sont deux couleurs différentes et incompatibles. P(B ∩ C) = 0.",
        wrongExplanations: {
          "26/52 = 50 %": "26/52 serait P(cartes noires) ou P(cartes rouges).",
          "13/52 = 25 %": "C'est la probabilité d'une couleur (une entrée).",
          "2/52 ≈ 3,8 %": "Il n'existe pas de carte ayant deux couleurs à la fois."
        },
        reference: "Cours, diapositive 14 — Exercice cartes, B ∩ C = ∅."
      },
      {
        id: 7,
        text: "Je tire une carte. A = « figure » (12 cartes). B = « trèfle » (13 cartes). P(A ∪ B) = ?",
        options: [
          { text: "(12 + 13 − 3)/52 = 22/52 ≈ 42,3 %", correct: true },
          { text: "25/52 ≈ 48,1 %", correct: false },
          { text: "12/52 + 13/52 = 25/52", correct: false },
          { text: "3/52 ≈ 5,8 %", correct: false }
        ],
        explanation: "P(A ∪ B) = P(A) + P(B) − P(A ∩ B) = 12/52 + 13/52 − 3/52 = 22/52 ≈ 42,3 %. On soustrait les 3 figures de trèfle comptées deux fois.",
        wrongExplanations: {
          "25/52 ≈ 48,1 %": "25 = 12 + 13 sans soustraire l'intersection.",
          "12/52 + 13/52 = 25/52": "Même erreur : on additionne sans soustraire l'intersection.",
          "3/52 ≈ 5,8 %": "C'est P(A ∩ B), non l'union."
        },
        reference: "Cours, diapositive 45 — P(A ∪ B) avec les cartes."
      },
      {
        id: 8,
        text: "Je tire une carte. C = « cœur » (13 cartes). D = « dame » (4 cartes). P(D|C) = ?",
        options: [
          { text: "P(D|C) = 1/13 ≈ 7,7 %", correct: true },
          { text: "P(D|C) = 1/4 = 25 %", correct: false },
          { text: "P(D|C) = 4/52 ≈ 7,7 %", correct: false },
          { text: "P(D|C) = 13/52 = 25 %", correct: false }
        ],
        explanation: "P(D|C) = n(D ∩ C) / n(C) = 1/13. Parmi les 13 cœurs, il y a 1 dame de cœur. L'univers est réduit aux 13 cœurs.",
        wrongExplanations: {
          "P(D|C) = 1/4 = 25 %": "C'est P(C|D) : parmi les 4 dames, 1 est de cœur.",
          "P(D|C) = 4/52 ≈ 7,7 %": "C'est P(D) sans condition.",
          "P(D|C) = 13/52 = 25 %": "C'est P(C) sans condition."
        },
        reference: "Cours, diapositive 50 — Probabilité conditionnelle (cartes)."
      },
      {
        id: 9,
        text: "Je tire une carte. C = « cœur ». D = « dame ». P(C|D) = ?",
        options: [
          { text: "P(C|D) = 1/4 = 25 %", correct: true },
          { text: "P(C|D) = 1/13 ≈ 7,7 %", correct: false },
          { text: "P(C|D) = 13/52 = 25 %", correct: false },
          { text: "P(C|D) = 4/52 ≈ 7,7 %", correct: false }
        ],
        explanation: "P(C|D) = n(C ∩ D) / n(D) = 1/4. Parmi les 4 dames, 1 est un cœur. L'univers est réduit aux 4 dames.",
        wrongExplanations: {
          "P(C|D) = 1/13 ≈ 7,7 %": "C'est P(D|C) : parmi les 13 cœurs, 1 dame.",
          "P(C|D) = 13/52 = 25 %": "C'est P(C) sans condition.",
          "P(C|D) = 4/52 ≈ 7,7 %": "C'est P(D) sans condition."
        },
        reference: "Cours, diapositive 50 — Probabilité conditionnelle (cartes)."
      },
      {
        id: 10,
        text: "Un jeu de cartes : les cartes ROUGES sont :",
        options: [
          { text: "Les cœurs et les carreaux (26 cartes au total).", correct: true },
          { text: "Les piques et les trèfles (26 cartes).", correct: false },
          { text: "Les dames et les valets (8 cartes).", correct: false },
          { text: "Toutes les figures (12 cartes).", correct: false }
        ],
        explanation: "Dans un jeu standard, les deux couleurs rouges sont le cœur (♥) et le carreau (♦), soit 13 + 13 = 26 cartes.",
        wrongExplanations: {
          "Les piques et les trèfles (26 cartes).": "Piques (♠) et trèfles (♣) sont les deux couleurs NOIRES.",
          "Les dames et les valets (8 cartes).": "Les dames et valets sont des figures, pas une couleur.",
          "Toutes les figures (12 cartes).": "Les figures incluent des cartes rouges et noires."
        },
        reference: "Cours, diapositive 13 — Le jeu de cartes."
      },
      {
        id: 11,
        text: "Je tire 5 cartes d'affilée (sans remise, l'ordre ne compte pas). Combien de mains différentes peut-on avoir ?",
        options: [
          { text: "C(52,5) = 52!/(5!×47!) = 2 598 960", correct: true },
          { text: "52^5 = 380 204 032", correct: false },
          { text: "52!/(52−5)! = 311 875 200", correct: false },
          { text: "5! = 120", correct: false }
        ],
        explanation: "Sans remise, l'ordre ne compte pas (une main de poker est identique quel que soit l'ordre de tirage) → Combinaison sans répétition : C(52,5) = 2 598 960.",
        wrongExplanations: {
          "52^5 = 380 204 032": "Permutation avec répétition — mais sans remise l'ordre ne compte pas.",
          "52!/(52−5)! = 311 875 200": "Permutation sans répétition — l'ordre compte pour la permutation.",
          "5! = 120": "5! est le nombre de façons d'ordonner 5 cartes déjà choisies, pas le nombre de mains."
        },
        reference: "Cours, diapositive 40 — Combinaison sans répétition."
      },
      {
        id: 12,
        text: "Un sac contient les lettres du mot CHEVAL : C, H, E, V, A, L. A = « voyelles » = {E, A}. Quelle est P(A) si on tire une lettre au hasard ?",
        options: [
          { text: "2/6 = 1/3 ≈ 33,3 %", correct: true },
          { text: "4/6 ≈ 66,7 %", correct: false },
          { text: "2/26 ≈ 7,7 %", correct: false },
          { text: "1/6 ≈ 16,7 %", correct: false }
        ],
        explanation: "CHEVAL contient 6 lettres dont 2 voyelles (E et A). P(voyelle) = 2/6 = 1/3 ≈ 33,3 %.",
        wrongExplanations: {
          "4/6 ≈ 66,7 %": "4/6 est la probabilité de tirer une consonne (C, H, V, L).",
          "2/26 ≈ 7,7 %": "Le dénominateur est 6 (lettres du mot CHEVAL), non 26 (alphabet complet).",
          "1/6 ≈ 16,7 %": "C'est la probabilité d'une lettre précise, pas de l'événement « voyelle »."
        },
        reference: "Cours, diapositive 17 — Exercice billes alphabet (CHEVAL)."
      },
      {
        id: 13,
        text: "Je tire 2 cartes au hasard dans un jeu de 52 (sans remise, ordre non important). Combien y a-t-il de paires possibles ?",
        options: [
          { text: "C(52,2) = 52!/(2!×50!) = 1 326", correct: true },
          { text: "52² = 2 704", correct: false },
          { text: "52 × 51 = 2 652", correct: false },
          { text: "52 + 51 = 103", correct: false }
        ],
        explanation: "Sans remise, l'ordre ne compte pas : (as de pique + dame de cœur) = (dame de cœur + as de pique). → Combinaison sans répétition : C(52,2) = (52×51)/(2×1) = 1 326.",
        wrongExplanations: {
          "52² = 2 704": "Permutation avec répétition — mais pas de remise ici.",
          "52 × 51 = 2 652": "Permutation sans répétition — l'ordre compte pour la permutation.",
          "52 + 51 = 103": "On n'additionne pas les possibilités à chaque tirage."
        },
        reference: "Cours, diapositive 40 — Combinaison sans répétition."
      },
      {
        id: 14,
        text: "Je tire une carte. Quelle est la probabilité que ce ne soit PAS un carreau ?",
        options: [
          { text: "39/52 = 3/4 = 75 %", correct: true },
          { text: "13/52 = 25 %", correct: false },
          { text: "1/4 = 25 %", correct: false },
          { text: "52/13 ≈ 400 %", correct: false }
        ],
        explanation: "P(carreau) = 13/52. P(pas carreau) = 1 − 13/52 = 39/52 = 3/4 = 75 %.",
        wrongExplanations: {
          "13/52 = 25 %": "C'est la probabilité d'un carreau, non de son contraire.",
          "1/4 = 25 %": "Identique à 13/52 — c'est P(carreau), pas son complément.",
          "52/13 ≈ 400 %": "On inverse le rapport; la probabilité dépasse 1, ce qui est impossible."
        },
        reference: "Cours, diapositive 45 — P(A') pour les cartes."
      },
      {
        id: 15,
        text: "Je tire une carte. A = « as », B = « rouge ». Ces deux événements sont-ils compatibles ?",
        options: [
          { text: "Oui — A ∩ B = {as de cœur, as de carreau} ≠ ∅.", correct: true },
          { text: "Non — ils sont incompatibles car A ∩ B = ∅.", correct: false },
          { text: "Oui — parce que P(A) = P(B).", correct: false },
          { text: "Non — un as ne peut pas être rouge.", correct: false }
        ],
        explanation: "Il existe des as rouges (as de cœur ♥ et as de carreau ♦). Donc A ∩ B ≠ ∅ et les deux événements sont compatibles (ils peuvent se réaliser simultanément).",
        wrongExplanations: {
          "Non — ils sont incompatibles car A ∩ B = ∅.": "L'intersection n'est pas vide : il y a 2 as rouges.",
          "Oui — parce que P(A) = P(B).": "La compatibilité dépend de l'intersection, non de l'égalité des probabilités.",
          "Non — un as ne peut pas être rouge.": "L'as de cœur et l'as de carreau sont bien des cartes rouges."
        },
        reference: "Cours, diapositive 12 — Événements compatibles et incompatibles."
      },
      {
        id: 16,
        text: "Un jeu contient 52 cartes. Je tire une carte. Quelle est la probabilité d'obtenir un 7 de n'importe quelle couleur ?",
        options: [
          { text: "4/52 = 1/13 ≈ 7,7 %", correct: true },
          { text: "7/52 ≈ 13,5 %", correct: false },
          { text: "1/52 ≈ 1,9 %", correct: false },
          { text: "4/13 ≈ 30,8 %", correct: false }
        ],
        explanation: "Il y a un 7 par couleur × 4 couleurs = 4 cartes numérotées 7. P(7) = 4/52 = 1/13 ≈ 7,7 %.",
        wrongExplanations: {
          "7/52 ≈ 13,5 %": "Le chiffre 7 est la valeur, pas le nombre de cartes portant cette valeur.",
          "1/52 ≈ 1,9 %": "C'est la probabilité d'une carte précise (ex. : 7 de pique uniquement).",
          "4/13 ≈ 30,8 %": "Le dénominateur est 52 (total), pas 13 (cartes par couleur)."
        },
        reference: "Cours, diapositive 13 — Le jeu de cartes."
      }
    ]
  },

  // ══════════════════════════════════════════════
  //  SÉRIE 6 — Lancers de dés et pièces
  // ══════════════════════════════════════════════
  {
    id: "serie6",
    name: "Dés et pièces de monnaie",
    icon: "🎲",
    questions: [
      {
        id: 1,
        text: "Je lance un dé à 6 faces. Quelle est la probabilité d'obtenir un chiffre STRICTEMENT supérieur à 3 ?",
        options: [
          { text: "3/6 = 1/2 = 50 % (A = {4,5,6})", correct: true },
          { text: "4/6 ≈ 66,7 %", correct: false },
          { text: "3/6 (A = {3,4,5})", correct: false },
          { text: "1/6 ≈ 16,7 %", correct: false }
        ],
        explanation: "Strictement supérieur à 3 signifie > 3, donc {4, 5, 6}. card(A) = 3. P(A) = 3/6 = 1/2 = 50 %.",
        wrongExplanations: {
          "4/6 ≈ 66,7 %": "Ce serait « supérieur ou égal à 3 » (≥ 3 → {3,4,5,6}).",
          "3/6 (A = {3,4,5})": "3 n'est pas strictement supérieur à 3.",
          "1/6 ≈ 16,7 %": "C'est la probabilité d'un résultat précis, ex. : P(5)."
        },
        reference: "Cours, diapositive 6 — Exemple dé, strictement supérieur à 3."
      },
      {
        id: 2,
        text: "Je lance deux dés. Quelle est la probabilité d'obtenir une somme égale à 7 ?",
        options: [
          { text: "6/36 = 1/6 ≈ 16,7 %", correct: true },
          { text: "7/36 ≈ 19,4 %", correct: false },
          { text: "1/36 ≈ 2,8 %", correct: false },
          { text: "6/12 = 50 %", correct: false }
        ],
        explanation: "Les paires donnant une somme de 7 : (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 paires sur 36. P = 6/36 = 1/6.",
        wrongExplanations: {
          "7/36 ≈ 19,4 %": "Le chiffre 7 n'est pas le nombre de façons d'obtenir cette somme.",
          "1/36 ≈ 2,8 %": "1/36 est la probabilité d'un résultat précis, comme (1,6).",
          "6/12 = 50 %": "Le dénominateur est 36 (total des résultats), pas 12."
        },
        reference: "Cours, diapositive 18 — Tableau à double entrée (somme)."
      },
      {
        id: 3,
        text: "Je lance un dé deux fois. Quelle est la probabilité d'obtenir le même chiffre (un double) ?",
        options: [
          { text: "6/36 = 1/6 ≈ 16,7 %", correct: true },
          { text: "1/36 ≈ 2,8 %", correct: false },
          { text: "12/36 ≈ 33,3 %", correct: false },
          { text: "6/12 = 50 %", correct: false }
        ],
        explanation: "Les doubles sont (1,1),(2,2),(3,3),(4,4),(5,5),(6,6) = 6 résultats sur 36. P(double) = 6/36 = 1/6.",
        wrongExplanations: {
          "1/36 ≈ 2,8 %": "C'est la probabilité d'un double spécifique, ex. : (6,6).",
          "12/36 ≈ 33,3 %": "Il y a 6 doubles, pas 12.",
          "6/12 = 50 %": "Le dénominateur est 36, pas 12."
        },
        reference: "Cours, diapositive 18 — Tableau à double entrée."
      },
      {
        id: 4,
        text: "Je lance une pièce de monnaie 3 fois. Combien de résultats y a-t-il dans S ?",
        options: [
          { text: "8 résultats (2³ = 8).", correct: true },
          { text: "6 résultats.", correct: false },
          { text: "4 résultats.", correct: false },
          { text: "3 résultats.", correct: false }
        ],
        explanation: "Chaque lancer a 2 résultats (pile ou face). Pour 3 lancers avec répétition et ordre important : 2³ = 8 résultats.",
        wrongExplanations: {
          "6 résultats.": "6 = 2 × 3, ce qui n'a pas de sens ici.",
          "4 résultats.": "4 = 2², c'est le nombre de résultats pour DEUX lancers.",
          "3 résultats.": "3 est le nombre de lancers, pas le nombre de résultats."
        },
        reference: "Cours, diapositive 20 — Pièce de monnaie, diagramme en arbre."
      },
      {
        id: 5,
        text: "Je lance une pièce de monnaie 2 fois. A = « obtenir deux faces différentes ». P(A) = ?",
        options: [
          { text: "2/4 = 1/2 = 50 % (A = {(pile,face),(face,pile)})", correct: true },
          { text: "1/4 = 25 %", correct: false },
          { text: "3/4 = 75 %", correct: false },
          { text: "0 %", correct: false }
        ],
        explanation: "S = {(P,P),(P,F),(F,P),(F,F)}. A = {(P,F),(F,P)} = 2 résultats sur 4. P(A) = 2/4 = 50 %.",
        wrongExplanations: {
          "1/4 = 25 %": "Il y a 2 résultats favorables sur 4, non 1.",
          "3/4 = 75 %": "Ce serait P(A') = P(au moins une fois le même).",
          "0 %": "Il est tout à fait possible d'obtenir pile puis face ou face puis pile."
        },
        reference: "Cours, diapositive 7 — Exercice pièce de monnaie (deux faces différentes)."
      },
      {
        id: 6,
        text: "Je lance un dé à 6 faces. Quelle est la probabilité d'obtenir un chiffre SUPÉRIEUR OU ÉGAL à 4 ?",
        options: [
          { text: "3/6 = 1/2 = 50 % (A = {4,5,6})", correct: true },
          { text: "2/6 ≈ 33,3 % (A = {5,6})", correct: false },
          { text: "4/6 ≈ 66,7 %", correct: false },
          { text: "1/6 ≈ 16,7 %", correct: false }
        ],
        explanation: "≥ 4 inclut 4, 5 et 6. A = {4, 5, 6}, card(A) = 3. P(A) = 3/6 = 50 %.",
        wrongExplanations: {
          "2/6 ≈ 33,3 % (A = {5,6})": "Cela correspondrait à > 4 (strictement supérieur), non ≥ 4.",
          "4/6 ≈ 66,7 %": "4/6 correspond à ≥ 3 → {3,4,5,6}.",
          "1/6 ≈ 16,7 %": "C'est la probabilité d'un résultat précis."
        },
        reference: "Cours, diapositive 6 — Remarque : supérieur > vs supérieur ou égal ≥."
      },
      {
        id: 7,
        text: "Je lance deux dés. A = « avoir un 5 ». B = « avoir un 1 ». A ∩ B = ?",
        options: [
          { text: "{(1,5), (5,1)}", correct: true },
          { text: "{(5,5)}", correct: false },
          { text: "{(1,1)}", correct: false },
          { text: "∅", correct: false }
        ],
        explanation: "A ∩ B regroupe les résultats contenant à la fois un 5 ET un 1. Ce sont (1,5) et (5,1). P(A ∩ B) = 2/36.",
        wrongExplanations: {
          "{(5,5)}": "(5,5) est dans A mais pas dans B (aucun 1).",
          "{(1,1)}": "(1,1) est dans B mais pas dans A (aucun 5).",
          "∅": "Il existe bien des résultats avec 1 et 5 simultanément."
        },
        reference: "Cours, diapositive 18 — Tableau double entrée, A ∩ B."
      },
      {
        id: 8,
        text: "Je lance un dé à 6 faces. A = chiffres pairs {2,4,6}, B = chiffres ≥ 4 → {4,5,6}. Les événements A et B sont-ils incompatibles ?",
        options: [
          { text: "Non — A ∩ B = {4,6} ≠ ∅.", correct: true },
          { text: "Oui — A ∩ B = ∅.", correct: false },
          { text: "Oui — car P(A) ≠ P(B).", correct: false },
          { text: "Non — car A = B.", correct: false }
        ],
        explanation: "A ∩ B = {4, 6} ≠ ∅. Les deux événements peuvent se réaliser en même temps (ex. : obtenir un 4 ou un 6), donc ils sont compatibles.",
        wrongExplanations: {
          "Oui — A ∩ B = ∅.": "L'intersection n'est pas vide; 4 et 6 appartiennent aux deux.",
          "Oui — car P(A) ≠ P(B).": "L'incompatibilité n'a rien à voir avec l'égalité des probabilités.",
          "Non — car A = B.": "A ≠ B : A = {2,4,6} et B = {4,5,6}."
        },
        reference: "Cours, diapositives 9-12 — Union, intersection, incompatibilité."
      },
      {
        id: 9,
        text: "Je lance un dé à 6 faces. A = chiffres pairs. B = chiffres impairs. A et B sont-ils incompatibles ?",
        options: [
          { text: "Oui — A ∩ B = ∅ (un chiffre ne peut pas être pair ET impair).", correct: true },
          { text: "Non — car A ∪ B = S.", correct: false },
          { text: "Non — ils ont le même nombre d'éléments.", correct: false },
          { text: "Oui — car ils ont le même cardinal.", correct: false }
        ],
        explanation: "A = {2,4,6} et B = {1,3,5} n'ont aucun élément en commun. A ∩ B = ∅ → événements incompatibles. De plus, B = A' (contraires), et les contraires sont toujours incompatibles.",
        wrongExplanations: {
          "Non — car A ∪ B = S.": "A ∪ B = S signifie que les deux événements couvrent tout l'espace, mais cela ne les rend pas compatibles.",
          "Non — ils ont le même nombre d'éléments.": "Avoir le même cardinal (3 = 3) n'implique pas la compatibilité.",
          "Oui — car ils ont le même cardinal.": "L'incompatibilité vient de l'intersection vide, non du cardinal égal."
        },
        reference: "Cours, diapositive 12 — Événements incompatibles."
      },
      {
        id: 10,
        text: "Je lance deux dés (36 résultats). Combien de résultats ont une somme strictement supérieure à 10 ?",
        options: [
          { text: "3 résultats : (5,6),(6,5),(6,6).", correct: true },
          { text: "6 résultats.", correct: false },
          { text: "2 résultats.", correct: false },
          { text: "4 résultats.", correct: false }
        ],
        explanation: "Somme > 10 signifie somme = 11 ou 12. Somme 11 : (5,6),(6,5). Somme 12 : (6,6). Total : 3 résultats.",
        wrongExplanations: {
          "6 résultats.": "Il y a 6 résultats pour une somme = 7, non pour > 10.",
          "2 résultats.": "On oublie (6,6) (somme = 12).",
          "4 résultats.": "Il n'y a que 3 résultats satisfaisant somme > 10."
        },
        reference: "Cours, diapositive 18 — Tableau à double entrée."
      },
      {
        id: 11,
        text: "Je lance deux dés. P(somme = 2) = ?",
        options: [
          { text: "1/36 ≈ 2,8 % (seul résultat : (1,1)).", correct: true },
          { text: "2/36 ≈ 5,6 %", correct: false },
          { text: "6/36 ≈ 16,7 %", correct: false },
          { text: "0 %", correct: false }
        ],
        explanation: "La seule façon d'obtenir une somme de 2 est (1,1). P = 1/36 ≈ 2,8 %.",
        wrongExplanations: {
          "2/36 ≈ 5,6 %": "Il n'y a qu'un seul résultat possible, (1,1).",
          "6/36 ≈ 16,7 %": "6/36 est la probabilité d'une somme de 7.",
          "0 %": "La somme 2 est possible avec (1,1)."
        },
        reference: "Cours, diapositive 18 — Tableau à double entrée."
      },
      {
        id: 12,
        text: "Je lance un dé 3 fois. L'ordre est important et la répétition est permise. Combien de résultats possibles ?",
        options: [
          { text: "6³ = 216", correct: true },
          { text: "6 × 5 × 4 = 120", correct: false },
          { text: "3 × 6 = 18", correct: false },
          { text: "6! = 720", correct: false }
        ],
        explanation: "Permutation avec répétition : N^n = 6³ = 216. Chaque lancer a 6 possibilités indépendantes.",
        wrongExplanations: {
          "6 × 5 × 4 = 120": "C'est la permutation sans répétition (P(6,3) = 6!/3! = 120).",
          "3 × 6 = 18": "On multiplie correctement (non additionne), et la puissance, pas le produit direct.",
          "6! = 720": "6! compte toutes les permutations de 6 objets, ce qui est trop grand."
        },
        reference: "Cours, diapositive 32 — Permutation avec répétition."
      },
      {
        id: 13,
        text: "Je lance une pièce de monnaie deux fois. Quelle est la probabilité d'obtenir au moins une face ?",
        options: [
          { text: "3/4 = 75 %", correct: true },
          { text: "1/2 = 50 %", correct: false },
          { text: "1/4 = 25 %", correct: false },
          { text: "100 %", correct: false }
        ],
        explanation: "P(au moins une face) = 1 − P(aucune face) = 1 − P(pile,pile) = 1 − 1/4 = 3/4 = 75 %. Les résultats favorables sont : (P,F),(F,P),(F,F).",
        wrongExplanations: {
          "1/2 = 50 %": "P(face) pour un seul lancer est 1/2, mais pour deux lancers c'est différent.",
          "1/4 = 25 %": "C'est P(deux faces) = P(F,F), non « au moins une face ».",
          "100 %": "Il est possible d'obtenir (pile,pile), donc P ≠ 100 %."
        },
        reference: "Cours, diapositive 7 — Exercice pièce de monnaie."
      },
      {
        id: 14,
        text: "Je lance deux dés. A = « la somme est paire ». Quelle est P(A) ?",
        options: [
          { text: "18/36 = 1/2 = 50 %", correct: true },
          { text: "12/36 ≈ 33,3 %", correct: false },
          { text: "6/36 ≈ 16,7 %", correct: false },
          { text: "24/36 ≈ 66,7 %", correct: false }
        ],
        explanation: "La somme est paire si les deux dés sont tous les deux pairs OU tous les deux impairs. Cas (pair,pair) : 3×3=9 résultats. Cas (impair,impair) : 3×3=9 résultats. Total : 18/36 = 50 %.",
        wrongExplanations: {
          "12/36 ≈ 33,3 %": "Sous-estimation du nombre de cas favorables.",
          "6/36 ≈ 16,7 %": "C'est la probabilité d'une somme spécifique paire (ex. : somme = 7 n'est pas pair).",
          "24/36 ≈ 66,7 %": "Surestimation."
        },
        reference: "Cours, diapositive 18 — Tableau à double entrée."
      },
      {
        id: 15,
        text: "Je lance un dé. Quel est le cardinal de S ?",
        options: [
          { text: "card(S) = 6", correct: true },
          { text: "card(S) = 1", correct: false },
          { text: "card(S) = 0", correct: false },
          { text: "card(S) = ∞", correct: false }
        ],
        explanation: "S = {1,2,3,4,5,6} donc card(S) = 6. Il y a 6 résultats possibles.",
        wrongExplanations: {
          "card(S) = 1": "1 serait le cardinal d'un événement élémentaire, non de tout l'espace.",
          "card(S) = 0": "card = 0 correspond à l'ensemble vide ∅, pas à S.",
          "card(S) = ∞": "L'espace est fini car le dé a 6 faces."
        },
        reference: "Cours, diapositive 31 — Le cardinal."
      },
      {
        id: 16,
        text: "Je lance un dé standard. Quelle est la probabilité d'obtenir un 7 ?",
        options: [
          { text: "0 % — événement impossible (A = ∅).", correct: true },
          { text: "1/7 ≈ 14,3 %", correct: false },
          { text: "7/6", correct: false },
          { text: "1/6 ≈ 16,7 %", correct: false }
        ],
        explanation: "Un dé standard a 6 faces numérotées 1 à 6. Il n'y a pas de 7, donc l'événement est impossible : A = ∅ et P(A) = 0.",
        wrongExplanations: {
          "1/7 ≈ 14,3 %": "Le dénominateur est 6 (faces du dé), non 7.",
          "7/6": "Une probabilité ne peut pas dépasser 1.",
          "1/6 ≈ 16,7 %": "1/6 est la probabilité d'une face existante (ex. : obtenir un 3)."
        },
        reference: "Cours, diapositive 8 — L'événement impossible."
      }
    ]
  },
  
  {
    id: "serie-roulette-russe",
    name: "Roulette russe",
    icon: "🔫",
    questions: [
        {
        id: 1,
        text: "Un revolver possède 6 chambres, dont 1 contient une balle. Si le barillet est bien mélangé, quelle est la probabilité que le premier tir parte ?",
        options: [
            { text: "1/6 ≈ 16,7 %", correct: true },
            { text: "1/5 = 20 %", correct: false },
            { text: "1/2 = 50 %", correct: false },
            { text: "5/6 ≈ 83,3 %", correct: false }
        ],
        explanation: "Il y a 1 issue dangereuse sur 6 issues possibles, donc la probabilité est 1/6.",
        wrongExplanations: {
            "1/5 = 20 %": "Au premier tir, il y a encore 6 chambres possibles, pas 5.",
            "1/2 = 50 %": "Il n'y a pas 2 issues équiprobables, mais 6.",
            "5/6 ≈ 83,3 %": "5/6 correspond à la probabilité que le tir ne parte pas."
        },
        reference: "Probabilité classique : P(A) = card(A) / card(S)."
        },
        {
        id: 2,
        text: "Dans la même situation, quelle est la probabilité que le premier tir ne parte PAS ?",
        options: [
            { text: "5/6 ≈ 83,3 %", correct: true },
            { text: "1/6 ≈ 16,7 %", correct: false },
            { text: "1/5 = 20 %", correct: false },
            { text: "0 %", correct: false }
        ],
        explanation: "Il y a 5 chambres vides sur 6, donc la probabilité de survivre au premier tir est 5/6.",
        wrongExplanations: {
            "1/6 ≈ 16,7 %": "1/6 est la probabilité que la balle parte.",
            "1/5 = 20 %": "Il y a 6 chambres au départ, pas 5.",
            "0 %": "Le premier tir peut très bien ne pas partir."
        },
        reference: "Événement contraire : P(A') = 1 - P(A)."
        },
        {
        id: 3,
        text: "Le premier tir n'est pas parti. Si on NE REMÉLANGE PAS le barillet, quelle est la probabilité que le deuxième tir parte ?",
        options: [
            { text: "1/5 = 20 %", correct: true },
            { text: "1/6 ≈ 16,7 %", correct: false },
            { text: "1/4 = 25 %", correct: false },
            { text: "5/6 ≈ 83,3 %", correct: false }
        ],
        explanation: "Comme une chambre vide a déjà été utilisée et qu'on ne remélange pas, il reste 5 chambres possibles, dont 1 avec la balle. Donc la probabilité est 1/5.",
        wrongExplanations: {
            "1/6 ≈ 16,7 %": "Cette probabilité vaut seulement avant tout premier tir.",
            "1/4 = 25 %": "Après un seul tir raté, il reste 5 chambres, pas 4.",
            "5/6 ≈ 83,3 %": "5/6 serait la probabilité de ne pas tirer la balle au premier coup."
        },
        reference: "Probabilité conditionnelle intuitive sans remise."
        },
        {
        id: 4,
        text: "Le premier tir n'est pas parti. Si on REMÉLANGE complètement le barillet avant le deuxième tir, quelle est la probabilité que le deuxième tir parte ?",
        options: [
            { text: "1/6 ≈ 16,7 %", correct: true },
            { text: "1/5 = 20 %", correct: false },
            { text: "1/3 ≈ 33,3 %", correct: false },
            { text: "5/6 ≈ 83,3 %", correct: false }
        ],
        explanation: "En remélangeant complètement, on revient à la situation de départ : 1 balle parmi 6 chambres, donc 1/6.",
        wrongExplanations: {
            "1/5 = 20 %": "1/5 vaut seulement si on ne remélange pas après un tir raté.",
            "1/3 ≈ 33,3 %": "Il n'y a pas 3 chambres possibles, mais 6 après remélange.",
            "5/6 ≈ 83,3 %": "5/6 est la probabilité complémentaire : ne pas tirer la balle."
        },
        reference: "Situation réinitialisée après remélange."
        },
        {
        id: 5,
        text: "Sans remélanger le barillet, quelle est la probabilité de survivre aux DEUX premiers tirs ?",
        options: [
            { text: "5/6 × 4/5 = 4/6 = 2/3 ≈ 66,7 %", correct: true },
            { text: "5/6 × 5/6 = 25/36 ≈ 69,4 %", correct: false },
            { text: "4/6 ≈ 16,7 %", correct: false },
            { text: "1/6 × 1/5 = 1/30 ≈ 3,3 %", correct: false }
        ],
        explanation: "Survivre aux deux premiers tirs signifie : rater la balle au 1er tir puis encore au 2e sans remélange. Donc 5/6 puis 4/5, ce qui donne 4/6 = 2/3.",
        wrongExplanations: {
            "5/6 × 5/6 = 25/36 ≈ 69,4 %": "Cette multiplication conviendrait si on remélangeait à chaque fois.",
            "4/6 ≈ 16,7 %": "4/6 vaut 2/3, donc environ 66,7 %, pas 16,7 %.",
            "1/6 × 1/5 = 1/30 ≈ 3,3 %": "Cette expression calcule deux tirs mortels successifs, ce qui n'a pas de sens ici."
        },
        reference: "Probabilités successives sans remise."
        },
        {
        id: 6,
        text: "Sans remélanger, quelle est la probabilité que la balle parte AU PLUS TARD au deuxième tir ?",
        options: [
            { text: "2/6 = 1/3 ≈ 33,3 %", correct: true },
            { text: "1/6 ≈ 16,7 %", correct: false },
            { text: "5/6 ≈ 83,3 %", correct: false },
            { text: "1/30 ≈ 3,3 %", correct: false }
        ],
        explanation: "La balle peut partir soit au premier tir, soit au deuxième. Sans remélange, cela revient à 1/6 + 1/5×5/6 = 1/6 + 1/6 = 2/6 = 1/3. On peut aussi voir que la balle doit être dans l'une des 2 premières chambres sur 6.",
        wrongExplanations: {
            "1/6 ≈ 16,7 %": "Cela ne compte que le premier tir.",
            "5/6 ≈ 83,3 %": "5/6 est la probabilité de survivre au premier tir.",
            "1/30 ≈ 3,3 %": "Cette valeur ne correspond pas à l'événement demandé."
        },
        reference: "Union de cas favorables sur les 2 premières positions."
        },
        {
        id: 7,
        text: "Sans remélanger, après deux tirs ratés, quelle est la probabilité que le TROISIÈME tir parte ?",
        options: [
            { text: "1/4 = 25 %", correct: true },
            { text: "1/6 ≈ 16,7 %", correct: false },
            { text: "1/3 ≈ 33,3 %", correct: false },
            { text: "3/4 = 75 %", correct: false }
        ],
        explanation: "Deux chambres vides ont déjà été consommées. Il reste donc 4 chambres possibles, dont 1 avec la balle. La probabilité est 1/4.",
        wrongExplanations: {
            "1/6 ≈ 16,7 %": "Cette probabilité n'est vraie qu'avant le premier tir.",
            "1/3 ≈ 33,3 %": "Après deux tirs ratés, il reste 4 chambres, pas 3.",
            "3/4 = 75 %": "3/4 est la probabilité de survivre au troisième tir."
        },
        reference: "Probabilité conditionnelle intuitive sans remise."
        },
        {
        id: 8,
        text: "Si on remélange avant CHAQUE tir, quelle est la probabilité de survivre à deux tirs successifs ?",
        options: [
            { text: "(5/6)² = 25/36 ≈ 69,4 %", correct: true },
            { text: "5/6 × 4/5 = 2/3 ≈ 66,7 %", correct: false },
            { text: "1/6 × 1/6 = 1/36 ≈ 2,8 %", correct: false },
            { text: "10/12 = 5/6 ≈ 83,3 %", correct: false }
        ],
        explanation: "Avec remélange à chaque fois, chaque tir redevient indépendant avec une probabilité de survie de 5/6. Donc la probabilité de survivre à deux tirs est (5/6)².",
        wrongExplanations: {
            "5/6 × 4/5 = 2/3 ≈ 66,7 %": "Cette formule vaut sans remélange.",
            "1/6 × 1/6 = 1/36 ≈ 2,8 %": "Cela calcule la probabilité que la balle parte deux fois, ce qui n'est pas l'événement demandé.",
            "10/12 = 5/6 ≈ 83,3 %": "Cela ne représente pas deux tirs successifs."
        },
        reference: "Épreuves répétées avec remise."
        },
        {
        id: 9,
        text: "Quelle affirmation est correcte ?",
        options: [
            { text: "Sans remélange, la probabilité de tirer la balle augmente après chaque tir raté.", correct: true },
            { text: "Sans remélange, la probabilité reste toujours 1/6.", correct: false },
            { text: "Avec remélange, la probabilité augmente après chaque tir raté.", correct: false },
            { text: "Avec ou sans remélange, la probabilité devient nulle après un tir raté.", correct: false }
        ],
        explanation: "Sans remélange, chaque tir raté retire une chambre vide, donc la balle représente une plus grande part des chambres restantes. Avec remélange, on revient toujours à 1/6.",
        wrongExplanations: {
            "Sans remélange, la probabilité reste toujours 1/6.": "Faux : après un tir raté, elle passe à 1/5, puis 1/4, etc.",
            "Avec remélange, la probabilité augmente après chaque tir raté.": "Faux : avec remélange, la probabilité redevient 1/6 à chaque fois.",
            "Avec ou sans remélange, la probabilité devient nulle après un tir raté.": "Au contraire, elle reste positive."
        },
        reference: "Différence entre remise et absence de remise."
        },
        {
        id: 10,
        text: "Sans remélanger, quelle est la probabilité de survivre aux TROIS premiers tirs ?",
        options: [
            { text: "5/6 × 4/5 × 3/4 = 3/6 = 1/2 = 50 %", correct: true },
            { text: "(5/6)³ ≈ 57,9 %", correct: false },
            { text: "1/3 ≈ 33,3 %", correct: false },
            { text: "1/2 = 50 % parce qu'on devine au hasard", correct: false }
        ],
        explanation: "Sans remélange, survivre trois fois de suite donne 5/6 puis 4/5 puis 3/4. Le produit se simplifie en 3/6 = 1/2.",
        wrongExplanations: {
            "(5/6)³ ≈ 57,9 %": "Cette formule serait correcte si on remélangeait avant chaque tir.",
            "1/3 ≈ 33,3 %": "1/3 correspond plutôt à la probabilité que la balle soit dans l'une des deux premières chambres.",
            "1/2 = 50 % parce qu'on devine au hasard": "Le résultat 1/2 est juste, mais le raisonnement est faux : il vient du calcul des probabilités successives."
        },
        reference: "Probabilités successives sans remise."
        }
    ]
}
];

// ============================================================
//  RÉSUMÉ DU COURS (affiché sur l'écran résumé)
// ============================================================
const COURSE_SUMMARY = `
<section>
  <h3>📌 Qu'est-ce que les probabilités ?</h3>
  <p>Les probabilités mesurent le <strong>caractère probable</strong> d'un événement. La valeur P est toujours entre 0 et 1 (ou 0 % et 100 %).</p>
  <ul>
    <li>P = 0 → événement <strong>impossible</strong> (ex. : obtenir un 7 avec un dé à 6 faces)</li>
    <li>P = 1 → événement <strong>certain</strong> (ex. : obtenir un chiffre en lançant un dé)</li>
    <li>0 &lt; P &lt; 1 → événement <strong>aléatoire</strong></li>
  </ul>
  <div class="formule">P(A) = card(A) / card(S)</div>
  <div class="exemple">🍁 Exemple canadien : dans un panier de 8 pommes (3 McIntosh, 5 Cortland), P(McIntosh) = 3/8 = 37,5 %.</div>
</section>

<section>
  <h3>📌 Terminologie essentielle</h3>
  <ul>
    <li><strong>Expérience aléatoire</strong> : on ne connaît pas le résultat à l'avance (lancer un dé, tirer une carte…)</li>
    <li><strong>Espace échantillonnal S</strong> : TOUS les résultats possibles</li>
    <li><strong>Événement A, B…</strong> : sous-ensemble de S</li>
    <li><strong>Cardinal (card A)</strong> : nombre d'éléments dans A</li>
  </ul>
  <div class="exemple">🍁 Exemple : je pige un billet de la loterie provinciale. S = tous les billets vendus. A = « mon billet gagne ».</div>
</section>

<section>
  <h3>📌 Opérations sur les événements</h3>
  <p><strong>Union A ∪ B (A OU B)</strong> : tous les éléments dans A, dans B, ou dans les deux.</p>
  <div class="formule">card(A ∪ B) = card(A) + card(B) − card(A ∩ B)</div>
  <p><strong>Intersection A ∩ B (A ET B)</strong> : éléments communs à A et B.</p>
  <p><strong>Contraire A' (NON A)</strong> : tout ce qui n'est pas dans A.</p>
  <div class="formule">P(A') = 1 − P(A)</div>
  <p><strong>Événements incompatibles</strong> : A ∩ B = ∅ (ils ne peuvent pas se produire en même temps).</p>
  <div class="exemple">🍁 Exemple : dans un tournoi de hockey, A = « les Leafs gagnent », B = « les Canadiens gagnent ». A ∩ B = ∅ (incompatibles).</div>
</section>

<section>
  <h3>📌 Les diagrammes</h3>
  <table>
    <tr><th>Outil</th><th>Quand l'utiliser ?</th></tr>
    <tr><td>Diagramme de Venn</td><td>Expérience à <strong>1 entrée</strong></td></tr>
    <tr><td>Tableau à double entrée</td><td>Expérience à <strong>2 entrées exactement</strong></td></tr>
    <tr><td>Diagramme en arbre</td><td>Expérience à <strong>2 entrées ou plus</strong></td></tr>
  </table>
  <div class="exemple">🍁 Exemple : lancer un dé deux fois → tableau (6×6 = 36 cases). Tirer 3 cartes → arbre.</div>
</section>

<section>
  <h3>📌 Permutation vs Combinaison</h3>
  <table>
    <tr><th></th><th>Avec répétition</th><th>Sans répétition</th></tr>
    <tr><td><strong>Permutation</strong> (ordre important)</td><td>N<sup>n</sup></td><td>N! / (N−n)!</td></tr>
    <tr><td><strong>Combinaison</strong> (ordre sans importance)</td><td>(n+N−1)! / (n! × (N−1)!)</td><td>N! / (n! × (N−n)!)</td></tr>
  </table>
  <p><strong>Comment choisir ?</strong></p>
  <ul>
    <li>L'<strong>ordre compte</strong> (1er, 2e place différente) → <strong>Permutation</strong></li>
    <li>L'<strong>ordre ne compte pas</strong> (groupe, équipe) → <strong>Combinaison</strong></li>
    <li><strong>Sans remise</strong> (on ne reprend pas l'élément) → <strong>Sans répétition</strong></li>
    <li><strong>Avec remise</strong> (on peut reprendre le même élément) → <strong>Avec répétition</strong></li>
  </ul>
  <div class="exemple">🍁 Exemples canadiens :<br>
  • Code postal à 6 caractères (ordre important, répétition possible) → Permutation avec répétition.<br>
  • Choisir 4 joueurs parmi 15 pour une équipe (ordre sans importance, sans remise) → Combinaison sans répétition.<br>
  • Choisir 1er et 2e au marathon de Montréal → Permutation sans répétition.</div>
</section>

<section>
  <h3>📌 Probabilité conditionnelle</h3>
  <p>P(A|B) = probabilité de A <strong>sachant que</strong> B est déjà réalisé.</p>
  <div class="formule">P(A|B) = P(A ∩ B) / P(B)   [si P(B) ≠ 0]</div>
  <p>Astuce : les mots <strong>ET</strong> → intersection, <strong>OU</strong> → union, <strong>SI / SACHANT QUE</strong> → conditionnelle.</p>
  <div class="exemple">🍁 Exemple : Dans un vol Air Canada, 60 % des passagers voyagent en économie (E) et 20 % sont des membres Aéroplan (A). 15 % sont à la fois en économie ET membres Aéroplan. P(Aéroplan | Économie) = 15 %/60 % = 25 %.</div>
</section>

<section>
  <h3>📌 Probabilité empirique</h3>
  <p>Basée sur des données réelles observées (sondages, statistiques…).</p>
  <div class="formule">P = (cas favorables observés) / (total des cas observés)</div>
  <div class="exemple">🍁 Exemple : sur 1453 diplômés du cégep en administration au Québec, 1382 ont trouvé un emploi. P(emploi) = 1382/1453 ≈ 95 %.</div>
</section>
`;