let cards = [];


export const getAll = () => cards;


export const getById = (id) => {
  return cards.find(card => card.id === id);
};


export const create = (card) => {
  cards.push(card);
  return card;
};


export const update = (id, updatedData) => {
  const index = cards.findIndex(card => card.id === id);

  if (index === -1) return null;

  cards[index] = { ...cards[index], ...updatedData };
  return cards[index];
};


export const remove = (id) => {
  const index = cards.findIndex(card => card.id === id);

  if (index === -1) return null;

  const deleted = cards[index];
  cards.splice(index, 1);

  return deleted;
};
