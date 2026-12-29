/* Du plus ancien au plus récent. « source » décrit ce qui nourrira le personnage. */
export type Figure = {
  id: string;
  nom: string;
  dates: string;
  role: string;
  source: string;
  image: string;
  note?: string;
};

export const FIGURES: Figure[] = [
  { id: "cesar", nom: "Jules César", dates: "100 à 44 av. J.-C.", role: "Général et homme d’État romain", source: "La Guerre des Gaules et La Guerre civile.", image: "Buste de Jules César" },
  { id: "cleopatre", nom: "Cléopâtre", dates: "69 à 30 av. J.-C.", role: "Reine d’Égypte", source: "Elle n’a laissé aucun texte. Le personnage s’appuiera sur Plutarque et les auteurs antiques, et le dira.", image: "Buste identifié à Cléopâtre, Altes Museum, Berlin" },
  { id: "jeanne", nom: "Jeanne d’Arc", dates: "Vers 1412 à 1431", role: "Cheffe de guerre", source: "Les minutes de son procès, tenu à Rouen en 1431.", image: "Miniature des Archives nationales, sans doute peinte à la fin du XIXe siècle", note: "Aucun portrait fait d’après nature n’est connu." },
  { id: "vinci", nom: "Léonard de Vinci", dates: "1452 à 1519", role: "Peintre et ingénieur", source: "Ses carnets, dans des traductions du domaine public.", image: "Sanguine conservée à Turin", note: "Longtemps vue comme un autoportrait, ce que des historiens discutent." },
  { id: "napoleon", nom: "Napoléon Ier", dates: "1769 à 1821", role: "Empereur des Français", source: "Sa correspondance et ses proclamations.", image: "Jacques-Louis David, 1812" },
  { id: "austen", nom: "Jane Austen", dates: "1775 à 1817", role: "Romancière", source: "Ses romans et ses lettres, dans des traductions du domaine public.", image: "Dessin de sa sœur Cassandra, vers 1810" },
  { id: "balzac", nom: "Honoré de Balzac", dates: "1799 à 1850", role: "Romancier", source: "La Comédie humaine et sa correspondance.", image: "Daguerréotype de Louis-Auguste Bisson, 1842" },
  { id: "dumas", nom: "Alexandre Dumas", dates: "1802 à 1870", role: "Romancier et dramaturge", source: "Ses romans et Mes Mémoires.", image: "Photographie de Nadar, 1855" },
  { id: "hugo", nom: "Victor Hugo", dates: "1802 à 1885", role: "Écrivain et homme politique", source: "Ses œuvres, ses discours et sa correspondance.", image: "Photographie prise dans ses dernières années" },
  { id: "baudelaire", nom: "Charles Baudelaire", dates: "1821 à 1867", role: "Poète et critique d’art", source: "Les Fleurs du mal, ses Salons et ses lettres.", image: "Photographie d’Étienne Carjat, vers 1862" },
  { id: "dostoievski", nom: "Fiodor Dostoïevski", dates: "1821 à 1881", role: "Romancier", source: "Ses romans et son Journal d’un écrivain, dans des traductions du domaine public.", image: "Vassili Perov, 1872, galerie Tretiakov" },
  { id: "flaubert", nom: "Gustave Flaubert", dates: "1821 à 1880", role: "Romancier", source: "Ses romans et sa correspondance.", image: "Photographie de Nadar, vers 1865" },
  { id: "tolstoi", nom: "Léon Tolstoï", dates: "1828 à 1910", role: "Romancier", source: "Ses romans et ses essais, dans des traductions du domaine public.", image: "Photographie de F. W. Taylor, 1897" },
  { id: "zola", nom: "Émile Zola", dates: "1840 à 1902", role: "Romancier et journaliste", source: "Les Rougon-Macquart, J’accuse et ses chroniques.", image: "Photographie de Nadar" },
  { id: "monet", nom: "Claude Monet", dates: "1840 à 1926", role: "Peintre", source: "Ses lettres et les entretiens publiés de son vivant.", image: "Photographie de Nadar, 1899" },
  { id: "nietzsche", nom: "Friedrich Nietzsche", dates: "1844 à 1900", role: "Philosophe", source: "Ses livres et ses lettres, dans des traductions du domaine public.", image: "Photographie de Gustav Schultze, 1882" },
  { id: "vangogh", nom: "Vincent van Gogh", dates: "1853 à 1890", role: "Peintre", source: "Ses lettres à son frère Théo.", image: "Autoportrait, 1889, musée d’Orsay" },
];
