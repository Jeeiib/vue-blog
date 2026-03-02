import { ref, watch } from 'vue'

const STORAGE_KEY = 'vue-blog-articles'

const defaultArticles = [
  {
    id: 1,
    titre: "Trump contourne la Cour suprême avec un tarif douanier « provisoire » de 150 jours",
    contenu: "Après que la Cour suprême a jugé inconstitutionnel l'usage de l'IEEPA pour imposer des droits de douane, le président a immédiatement signé un décret invoquant la Section 122 du Trade Act de 1974 pour placer un tarif universel de 10 % sur toutes les importations. « C'est provisoire, 150 jours max », a-t-il assuré avec un clin d'œil appuyé. Les analystes notent que 150 jours nous amènent pile aux midterms. Coïncidence ? Le porte-parole de la Maison Blanche a qualifié cette observation de « complotiste et franchement insultante ». Le tarif représente la plus grosse hausse d'impôts en pourcentage du PIB depuis 1993, soit environ 1 500 dollars par foyer américain. Les partenaires commerciaux mondiaux sont en mode « wait and see », ce qui en diplomatie signifie « on prépare nos représailles en silence ».",
    auteur: "Michel Satirov",
    date: "2026-02-24",
    categorie: "Guerre commerciale",
    image: "/trumpTarifs.jpg"
  },
  {
    id: 2,
    titre: "DOGE : Elon Musk admet que son département n'a été que « moyennement efficace »",
    contenu: "Dans une interview qui restera dans les annales de l'understatement, Elon Musk a qualifié le Department of Government Efficiency de « somewhat successful » et a déclaré qu'il ne le referait pas. Les économies promises d'un trillion de dollars se sont finalement élevées à 215 milliards — soit un taux de réussite de 21,5 %, qu'on appellerait un échec cuisant dans n'importe quel contexte autre que celui d'un milliardaire. Entre-temps, un juge fédéral a ordonné sa déposition sous serment concernant le démantèlement de l'USAID, et les noms de tous les employés DOGE ont été rendus publics par décision de justice. L'efficacité gouvernementale, c'était pourtant son rayon.",
    auteur: "Claire Duparodie",
    date: "2026-02-26",
    categorie: "USA",
    image: "/doge.jpg"
  },
  {
    id: 3,
    titre: "Frappes US-Israël sur l'Iran : le Moyen-Orient retient son souffle (et tout le reste aussi)",
    contenu: "Le 28 février 2026, les États-Unis et Israël ont lancé une opération militaire conjointe sur l'Iran, larguant plus de 1 200 munitions sur 24 des 31 provinces iraniennes. Le Guide suprême Khamenei a été tué, l'Iran a déclaré 40 jours de deuil et 7 jours fériés — une réaction qui mélange le tragique et l'administratif d'une manière très iranienne. En représailles, Téhéran a lancé des missiles sur 27 bases américaines au Moyen-Orient et sur Israël, tandis que le Hezbollah s'est joint à la fête « en vengeance ». Bilan provisoire : 555 morts en Iran, des victimes en Israël et dans les États du Golfe. Le détroit d'Ormuz tremble, le baril de pétrole s'envole, et les diplomates cherchent désespérément un adulte dans la pièce.",
    auteur: "Michel Satirov",
    date: "2026-03-01",
    categorie: "Moyen-Orient",
    image: "/iran.jpg"
  },
  {
    id: 4,
    titre: "Négociations Ukraine-Russie à Genève : tout le monde est d'accord pour ne pas être d'accord",
    contenu: "Quatre ans après l'invasion russe, Ukrainiens, Russes et Américains se sont retrouvés à Genève les 17 et 18 février pour un énième round de négociations. Zelensky a accusé Moscou de « faire traîner en longueur », ce qui est un peu comme accuser l'eau d'être mouillée. La Russie veut le Donbass, l'Ukraine veut des garanties de sécurité, et les Américains veulent que tout le monde arrête de les appeler. Un prochain round est prévu à Abu Dhabi en mars, bien que Moscou n'ait pas encore confirmé sa participation — probablement trop occupée à traîner en longueur. L'Assemblée générale de l'ONU a adopté une résolution pour une « paix durable », un concept aussi concret qu'un château de sable à marée haute.",
    auteur: "Claire Duparodie",
    date: "2026-02-28",
    categorie: "Europe",
    image: "/ukraineRussia.jpg"
  },
  {
    id: 5,
    titre: "La Chine lance son 15e plan quinquennal : « Cette fois on sera vraiment autonomes en semi-conducteurs »",
    contenu: "Xi Jinping a présenté en mars le 15e plan quinquennal de la Chine, mettant l'accent sur l'autosuffisance technologique et industrielle. L'objectif : se libérer des « points d'étranglement contrôlés par les États-Unis », notamment les semi-conducteurs haut de gamme. C'est le troisième plan quinquennal consécutif à promettre l'autonomie en puces, ce qui commence à ressembler à un abonnement annuel à la salle de sport — la promesse est sincère, les résultats sont en option. Les experts notent cependant que la Chine a fait des progrès significatifs dans les puces de milieu de gamme, prouvant qu'avec suffisamment de plans quinquennaux, tout est possible. Ou presque.",
    auteur: "Jean-Pierre Moqueur",
    date: "2026-03-02",
    categorie: "Asie",
    image: "/xiJinping.jpg"
  },
  {
    id: 6,
    titre: "Le Forum de Davos classe la confrontation géoéconomique comme risque n°1 mondial",
    contenu: "Le Global Risks Report 2026 du Forum économique mondial a placé la confrontation géoéconomique — sanctions, tarifs, guerres commerciales — au-dessus des conflits armés, de la désinformation et des catastrophes climatiques comme principal risque mondial. En d'autres termes, ce sont les costards-cravates qui font le plus peur, pas les militaires. 18 % des répondants estiment que c'est le risque le plus susceptible de déclencher une crise mondiale cette année. Le rapport note avec un optimisme tout relatif que « plus de 130 conflits armés sont en cours dans le monde », un record depuis 1945. Mais ne vous inquiétez pas : les vrais experts sont à Davos, en train de manger des canapés au saumon et de chercher des solutions. Ça ne devrait plus tarder.",
    auteur: "Michel Satirov",
    date: "2026-01-15",
    categorie: "Économie mondiale",
    image: "/davos.jpg"
  }
]

const categories = ['Guerre commerciale', 'USA', 'Moyen-Orient', 'Europe', 'Asie', 'Économie mondiale']

function loadArticles() {
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored) {
    return JSON.parse(stored)
  }
  return [...defaultArticles]
}

const articles = ref(loadArticles())

watch(articles, (newVal) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal))
}, { deep: true })

export function useArticles() {
  function getArticleById(id) {
    return articles.value.find(a => a.id === parseInt(id))
  }

  function addArticle(article) {
    const maxId = articles.value.reduce((max, a) => Math.max(max, a.id), 0)
    articles.value.push({
      ...article,
      id: maxId + 1,
      date: new Date().toISOString().split('T')[0]
    })
  }

  function updateArticle(id, data) {
    const index = articles.value.findIndex(a => a.id === parseInt(id))
    if (index !== -1) {
      articles.value[index] = { ...articles.value[index], ...data }
    }
  }

  function deleteArticle(id) {
    articles.value = articles.value.filter(a => a.id !== parseInt(id))
  }

  function searchArticles(query) {
    const q = query.toLowerCase()
    return articles.value.filter(a =>
      a.titre.toLowerCase().includes(q) ||
      a.contenu.toLowerCase().includes(q)
    )
  }

  return {
    articles,
    categories,
    getArticleById,
    addArticle,
    updateArticle,
    deleteArticle,
    searchArticles
  }
}
