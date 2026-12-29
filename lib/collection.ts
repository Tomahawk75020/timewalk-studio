/* De la naissance la plus récente à la plus ancienne. « source » décrit ce qui nourrira le personnage,
   « film » renvoie au projet correspondant sur le site des Productions du Capitaine Ferber. */
export type Figure = {
  id: string;
  nom: string;
  /** Année de naissance, négative avant notre ère. */
  an: number;
  dates: string;
  role: string;
  source: string;
  image: string;
  note?: string;
  film?: string;
};

export const FIGURES: Figure[] = [
  { id: "continsouza", nom: "Pierre-Victor Continsouza", an: 1872, dates: "1872 à 1944", role: "Mécanicien et industriel du cinéma, à Belleville", source: "Ses brevets, ses appareils et les archives de Pathé. Nous cherchons des lettres et des témoignages.", image: "Réclame de 1924 pour le Pathé-Baby, l’appareil qu’il a mis au point", note: "Nous n’avons pas encore trouvé de portrait libre de droits. Si vous en connaissez un, écrivez-nous.", film: "continsouza" },
  { id: "curie", nom: "Marie Curie", an: 1867, dates: "1867 à 1934", role: "Physicienne et chimiste", source: "Sa thèse, ses conférences et le livre qu’elle a consacré à Pierre Curie.", image: "Photographie d’Henri Manuel, vers 1920", film: "marie-curie" },
  { id: "ferber", nom: "Capitaine Ferber", an: 1862, dates: "1862 à 1909", role: "Officier d’artillerie et pionnier de l’aviation", source: "Son livre de 1908, L’Aviation, ses débuts, son développement, et ses lettres à Octave Chanute.", image: "Photographie de l’agence Rol, 1907, BnF", note: "Il a donné son nom à une rue du 20e arrondissement, puis à notre label de cinéma.", film: "capitaine-ferber" },
  { id: "vangogh", nom: "Vincent van Gogh", an: 1853, dates: "1853 à 1890", role: "Peintre", source: "Ses lettres à son frère Théo.", image: "Autoportrait, 1889, musée d’Orsay" },
  { id: "nietzsche", nom: "Friedrich Nietzsche", an: 1844, dates: "1844 à 1900", role: "Philosophe", source: "Ses livres et ses lettres, dans des traductions du domaine public.", image: "Photographie de Gustav Schultze, 1882" },
  { id: "monet", nom: "Claude Monet", an: 1840, dates: "1840 à 1926", role: "Peintre", source: "Ses lettres et les entretiens publiés de son vivant.", image: "Photographie de Nadar, 1899" },
  { id: "zola", nom: "Émile Zola", an: 1840, dates: "1840 à 1902", role: "Romancier et journaliste", source: "Les Rougon-Macquart, J’accuse et ses chroniques.", image: "Photographie de Nadar" },
  { id: "tolstoi", nom: "Léon Tolstoï", an: 1828, dates: "1828 à 1910", role: "Romancier", source: "Ses romans et ses essais, dans des traductions du domaine public.", image: "Photographie de F. W. Taylor, 1897" },
  { id: "flaubert", nom: "Gustave Flaubert", an: 1821, dates: "1821 à 1880", role: "Romancier", source: "Ses romans et sa correspondance.", image: "Photographie de Nadar, vers 1865" },
  { id: "dostoievski", nom: "Fiodor Dostoïevski", an: 1821, dates: "1821 à 1881", role: "Romancier", source: "Ses romans et son Journal d’un écrivain, dans des traductions du domaine public.", image: "Vassili Perov, 1872, galerie Tretiakov" },
  { id: "baudelaire", nom: "Charles Baudelaire", an: 1821, dates: "1821 à 1867", role: "Poète et critique d’art", source: "Les Fleurs du mal, ses Salons et ses lettres.", image: "Photographie d’Étienne Carjat, vers 1862" },
  { id: "sand", nom: "George Sand", an: 1804, dates: "1804 à 1876", role: "Romancière et journaliste", source: "Ses romans, Histoire de ma vie et sa correspondance.", image: "Photographie de Nadar, 1864", film: "george-sand" },
  { id: "dumas", nom: "Alexandre Dumas", an: 1802, dates: "1802 à 1870", role: "Romancier et dramaturge", source: "Ses romans et Mes Mémoires.", image: "Photographie de Nadar, 1855" },
  { id: "hugo", nom: "Victor Hugo", an: 1802, dates: "1802 à 1885", role: "Écrivain et homme politique", source: "Ses œuvres, ses discours et sa correspondance.", image: "Photographie prise dans ses dernières années", film: "victor-hugo" },
  { id: "balzac", nom: "Honoré de Balzac", an: 1799, dates: "1799 à 1850", role: "Romancier", source: "La Comédie humaine et sa correspondance.", image: "Daguerréotype de Louis-Auguste Bisson, 1842" },
  { id: "austen", nom: "Jane Austen", an: 1775, dates: "1775 à 1817", role: "Romancière", source: "Ses romans et ses lettres, dans des traductions du domaine public.", image: "Dessin de sa sœur Cassandra, vers 1810" },
  { id: "napoleon", nom: "Napoléon Ier", an: 1769, dates: "1769 à 1821", role: "Empereur des Français", source: "Sa correspondance et ses proclamations.", image: "Jacques-Louis David, 1812" },
  { id: "louverture", nom: "Toussaint Louverture", an: 1743, dates: "Vers 1743 à 1803", role: "Général et gouverneur de Saint-Domingue", source: "La Constitution de 1801, ses lettres et les mémoires écrits au fort de Joux.", image: "Tableau signé Girardin, Nantes, an XIII (1804 ou 1805)", note: "Peint après sa mort. Son apparence exacte reste discutée.", film: "toussaint-louverture" },
  { id: "dupin", nom: "Louise Dupin", an: 1706, dates: "1706 à 1799", role: "Femme de lettres, à Chenonceau", source: "Les manuscrits de son ouvrage sur les femmes, que Rousseau a mis au propre, et ses textes sur le bonheur.", image: "Portrait par Jean-Marc Nattier, château de Chenonceau", film: "louise-dupin" },
  { id: "vinci", nom: "Léonard de Vinci", an: 1452, dates: "1452 à 1519", role: "Peintre et ingénieur", source: "Ses carnets, dans des traductions du domaine public.", image: "Sanguine conservée à Turin", note: "Longtemps vue comme un autoportrait, ce que des historiens discutent." },
  { id: "jeanne", nom: "Jeanne d’Arc", an: 1412, dates: "Vers 1412 à 1431", role: "Cheffe de guerre", source: "Les minutes de son procès, tenu à Rouen en 1431.", image: "Miniature des Archives nationales, sans doute peinte à la fin du XIXe siècle", note: "Aucun portrait fait d’après nature n’est connu." },
  { id: "cleopatre", nom: "Cléopâtre", an: -69, dates: "69 à 30 av. J.-C.", role: "Reine d’Égypte", source: "Elle n’a laissé aucun texte. Le personnage s’appuiera sur Plutarque et les auteurs antiques, et le dira.", image: "Buste identifié à Cléopâtre, Altes Museum, Berlin" },
  { id: "cesar", nom: "Jules César", an: -100, dates: "100 à 44 av. J.-C.", role: "Général et homme d’État romain", source: "La Guerre des Gaules et La Guerre civile.", image: "Buste de Jules César" },
];
