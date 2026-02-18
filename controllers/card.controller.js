import {
  getPaginatedCards,
  createCard as createCardService,
  getCardById,
  updateCard as updateCardService,
  deleteCard as deleteCardService
} from "../services/card.service.js";


export const getCards = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const result = getPaginatedCards(page, limit);
  res.json(result);
};


export const getCard = (req, res) => {
  const id = parseInt(req.params.id);
  const card = getCardById(id);

  if (!card) {
    return res.status(404).json({ message: "Card not found" });
  }

  res.json(card);
};


export const createCard = (req, res) => {
  const { suit, value, collection } = req.body;

  if (!suit || !value || !collection) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const newCard = createCardService(req.body);
  res.status(201).json(newCard);
};


export const updateCard = (req, res) => {
  const id = parseInt(req.params.id);
  const updatedCard = updateCardService(id, req.body);

  if (!updatedCard) {
    return res.status(404).json({ message: "Card not found" });
  }

  res.json(updatedCard);
};


export const deleteCard = (req, res) => {
  const id = parseInt(req.params.id);
  const deleted = deleteCardService(id);

  if (!deleted) {
    return res.status(404).json({ message: "Card not found" });
  }

  res.json({ message: "Card deleted successfully" });
};
