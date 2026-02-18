import {
  getAll,
  getById,
  create,
  update,
  remove
} from "../models/card.model.js";


// Pagination logic
export const getPaginatedCards = (page = 1, limit = 10) => {
  const cards = getAll();

  const startIndex = (page - 1) * limit;
  const endIndex = page * limit;

  const paginatedCards = cards.slice(startIndex, endIndex);

  const totalCards = cards.length;
  const totalPages = Math.ceil(totalCards / limit);

  return {
    totalCards,
    totalPages,
    currentPage: page,
    limit,
    cards: paginatedCards,
    next: page < totalPages ? { page: page + 1, limit } : null,
    previous: page > 1 ? { page: page - 1, limit } : null
  };
};


// Create card
export const createCard = (data) => {
  const newCard = {
    id: Date.now(),
    ...data
  };

  return create(newCard);
};


// Get one card
export const getCardById = (id) => {
  return getById(id);
};


// Update card
export const updateCard = (id, updatedData) => {
  return update(id, updatedData);
};


// Delete card
export const deleteCard = (id) => {
  return remove(id);
};
