export type SeedBook = {
  title: string;
  author: string;
  genre: string;
  cost: string;
  description: string;
  coverFile: string;
  pg_count: number;
  date_published: string;
  quantity: number;
  age_group: string;
};

export const bookData: SeedBook[] = [
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    genre: 'Romance',
    cost: '14.99',
    description:
      'Elizabeth Bennet navigates love, family expectations, and social conventions in Regency England while reconsidering her first impressions of the reserved Mr. Darcy.',
    coverFile: 'pride-and-prejudice.png',
    pg_count: 279,
    date_published: '1813-01-28',
    quantity: 15,
    age_group: 'Adult'
  },
  {
    title: 'Little Women',
    author: 'Louisa May Alcott',
    genre: 'Coming-of-age',
    cost: '12.99',
    description:
      'Four sisters grow up together in New England, discovering their ambitions, navigating hardships, and learning the enduring importance of family.',
    coverFile: 'little-women.png',
    pg_count: 449,
    date_published: '1868-09-30',
    quantity: 12,
    age_group: 'Young Adult'
  },
  {
    title: 'The Secret Garden',
    author: 'Frances Hodgson Burnett',
    genre: "Children's Fiction",
    cost: '11.99',
    description:
      'A lonely young girl discovers a neglected garden at her uncle’s estate, where friendship and nature transform the lives of those around her.',
    coverFile: 'the-secret-garden.png',
    pg_count: 331,
    date_published: '1911-08-01',
    quantity: 8,
    age_group: 'Children'
  },
  {
    title: 'Dracula',
    author: 'Bram Stoker',
    genre: 'Horror',
    cost: '15.99',
    description:
      'A group of unlikely allies confronts a mysterious vampire whose arrival in England threatens their lives and challenges their understanding of the supernatural.',
    coverFile: 'dracula.png',
    pg_count: 418,
    date_published: '1897-05-26',
    quantity: 10,
    age_group: 'Adult'
  },
  {
    title: 'Treasure Island',
    author: 'Robert Louis Stevenson',
    genre: 'Adventure',
    cost: '10.99',
    description:
      'Young Jim Hawkins embarks on a dangerous voyage in search of buried treasure, encountering pirates, betrayal, and unexpected adventures.',
    coverFile: 'treasure-island.png',
    pg_count: 240,
    date_published: '1883-11-14',
    quantity: 0,
    age_group: 'Young Adult'
  },

  {
    title: 'Jane Eyre',
    author: 'Charlotte Brontë',
    genre: 'Romance',
    cost: '15.99',
    description:
      'An orphaned young woman seeks independence, love, and a sense of belonging while uncovering the dark secrets of Thornfield Hall.',
    coverFile: 'jane-eyre.png',
    pg_count: 532,
    date_published: '1847-10-16',
    quantity: 9,
    age_group: 'Adult'
  },
  {
    title: 'Wuthering Heights',
    author: 'Emily Brontë',
    genre: 'Gothic Romance',
    cost: '13.99',
    description:
      'Love, resentment, and revenge shape the intertwined lives of two families on the isolated Yorkshire moors.',
    coverFile: 'wuthering-heights.png',
    pg_count: 342,
    date_published: '1847-12-01',
    quantity: 6,
    age_group: 'Adult'
  },
  {
    title: 'Sense and Sensibility',
    author: 'Jane Austen',
    genre: 'Romance',
    cost: '14.99',
    description:
      'Two sisters with contrasting temperaments navigate heartbreak, financial uncertainty, and the expectations of English society.',
    coverFile: 'sense-and-sensibility.png',
    pg_count: 352,
    date_published: '1811-10-30',
    quantity: 11,
    age_group: 'Adult'
  },
  {
    title: 'Anne of Green Gables',
    author: 'L. M. Montgomery',
    genre: 'Coming-of-age',
    cost: '12.99',
    description:
      'An imaginative orphan brings unexpected joy and adventure to a quiet farming community on Prince Edward Island.',
    coverFile: 'anne-of-green-gables.png',
    pg_count: 320,
    date_published: '1908-06-01',
    quantity: 14,
    age_group: 'Young Adult'
  },
  {
    title: 'A Little Princess',
    author: 'Frances Hodgson Burnett',
    genre: "Children's Fiction",
    cost: '10.99',
    description:
      'A generous young girl relies on imagination, kindness, and courage when her privileged life suddenly changes.',
    coverFile: 'a-little-princess.png',
    pg_count: 240,
    date_published: '1905-01-01',
    quantity: 7,
    age_group: 'Children'
  },
  {
    title: 'Frankenstein',
    author: 'Mary Shelley',
    genre: 'Gothic Fiction',
    cost: '13.99',
    description:
      'An ambitious scientist creates life and must confront the devastating consequences of his ambition and rejection of his creation.',
    coverFile: 'frankenstein.png',
    pg_count: 280,
    date_published: '1818-01-01',
    quantity: 18,
    age_group: 'Adult'
  },
  {
    title: 'The Picture of Dorian Gray',
    author: 'Oscar Wilde',
    genre: 'Gothic Fiction',
    cost: '12.99',
    description:
      'A beautiful young man pursues pleasure and eternal youth while a mysterious portrait reveals the consequences of his choices.',
    coverFile: 'the-picture-of-dorian-gray.png',
    pg_count: 254,
    date_published: '1890-07-01',
    quantity: 4,
    age_group: 'Adult'
  },
  {
    title: 'The Strange Case of Dr. Jekyll and Mr. Hyde',
    author: 'Robert Louis Stevenson',
    genre: 'Horror',
    cost: '8.99',
    description:
      'A respected physician conducts a dangerous experiment that exposes the darker aspects of human nature.',
    coverFile: 'jekyll-and-hyde.png',
    pg_count: 112,
    date_published: '1886-01-01',
    quantity: 22,
    age_group: 'Adult'
  },
  {
    title: "Alice's Adventures in Wonderland",
    author: 'Lewis Carroll',
    genre: 'Fantasy',
    cost: '11.99',
    description:
      'A curious young girl follows a white rabbit into an extraordinary world filled with peculiar characters and imaginative adventures.',
    coverFile: 'alice-in-wonderland.png',
    pg_count: 192,
    date_published: '1865-11-01',
    quantity: 20,
    age_group: 'Children'
  },
  {
    title: 'The Wonderful Wizard of Oz',
    author: 'L. Frank Baum',
    genre: 'Fantasy',
    cost: '10.99',
    description:
      'Swept away to a magical land, Dorothy and her unlikely companions embark on a journey in search of courage, wisdom, love, and home.',
    coverFile: 'the-wonderful-wizard-of-oz.png',
    pg_count: 224,
    date_published: '1900-05-17',
    quantity: 13,
    age_group: 'Children'
  },
  {
    title: 'Peter and Wendy',
    author: 'J. M. Barrie',
    genre: 'Fantasy',
    cost: '11.99',
    description:
      'Three siblings travel to Neverland, where a boy who refuses to grow up introduces them to mermaids, pirates, and extraordinary adventures.',
    coverFile: 'peter-and-wendy.png',
    pg_count: 240,
    date_published: '1911-10-11',
    quantity: 0,
    age_group: 'Children'
  },
  {
    title: 'The Adventures of Sherlock Holmes',
    author: 'Arthur Conan Doyle',
    genre: 'Mystery',
    cost: '16.99',
    description:
      'The brilliant detective Sherlock Holmes and his loyal companion Dr. Watson investigate a collection of puzzling mysteries.',
    coverFile: 'the-adventures-of-sherlock-holmes.png',
    pg_count: 307,
    date_published: '1892-10-14',
    quantity: 25,
    age_group: 'Adult'
  },
  {
    title: 'The Hound of the Baskervilles',
    author: 'Arthur Conan Doyle',
    genre: 'Mystery',
    cost: '12.99',
    description:
      'Sherlock Holmes investigates a mysterious death and an ancient family legend involving a terrifying creature on the English moors.',
    coverFile: 'the-hound-of-the-baskervilles.png',
    pg_count: 256,
    date_published: '1902-03-25',
    quantity: 10,
    age_group: 'Adult'
  },
  {
    title: 'The Time Machine',
    author: 'H. G. Wells',
    genre: 'Science Fiction',
    cost: '9.99',
    description:
      'An inventor travels into the distant future and discovers a transformed civilization that challenges his understanding of humanity and progress.',
    coverFile: 'the-time-machine.png',
    pg_count: 128,
    date_published: '1895-05-01',
    quantity: 2,
    age_group: 'Young Adult'
  },
  {
    title: 'The War of the Worlds',
    author: 'H. G. Wells',
    genre: 'Science Fiction',
    cost: '12.99',
    description:
      'Humanity struggles to survive when technologically advanced invaders from Mars descend upon England.',
    coverFile: 'the-war-of-the-worlds.png',
    pg_count: 288,
    date_published: '1898-01-01',
    quantity: 16,
    age_group: 'Young Adult'
  }
];