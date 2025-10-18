import { Request, Response } from "express";
import { client } from "../config/mistral";
import { PrismaClient } from "../generated/prisma";

interface responseType {
  question: string;
  answer: string;
}
const prisma = new PrismaClient();

const generateFlashcards = async (
  req: Request<unknown, unknown, { userPrompt: string }>,
  res: Response<responseType[]>
) => {
  const { userPrompt } = req.body;
  const chatResponse = await client.chat.complete({
    model: "mistral-small-2506",
    messages: [
      {
        role: "user",
        content:
          "Can you give me some flashcards about some text? I need them in json format, for example: [{question:answer}]. Here's the text:" +
          userPrompt,
      },
    ],
    responseFormat: { type: "json_object" },
  });
  const raw = chatResponse.choices[0]?.message.content;
  const cards = typeof raw === "string" ? JSON.parse(raw) : null;
  if (cards) res.status(200).json(cards);
};

const saveCards = async (
  req: Request<
    unknown,
    unknown,
    { groupName: string; userId: string; cards: responseType[] }
  >,
  res: Response
) => {
  const { groupName, userId, cards } = req.body;
  try {
    const group = await prisma.card_groups.create({
      data: {
        name: groupName,
        owner: userId,
      },
    });
    const createData = cards.map((item) => ({
      group_id: group.id,
      question: item.question,
      answer: item.answer,
    }));

    await prisma.cards.createMany({
      data: createData,
    });

    return res.status(200).json({ message: "Ok" });
  } catch (error) {
    console.log(error);
    if (error instanceof Error)
      return res.status(500).json({ message: error.message });
  }
};

const getCollections = async (
  req: Request<{ userId: string }, unknown, unknown>,
  res: Response
) => {
  const { userId } = req.params;

  try {
    const collections = await prisma.card_groups.findMany({
      where: { users: { code: userId } },
    });
    return res.status(200).json({ collections });
  } catch (error) {
    if (error instanceof Error)
      return res.status(500).json({ message: error.message });
  }
};

const getCardsFromCollection = async (
  req: Request<{ groupId: number }, unknown, unknown>,
  res: Response
) => {
  const { groupId } = req.params;
  try {
    const cards = await prisma.cards.findMany({
      where: { group_id: Number(groupId) },
    });
    const groupName = await prisma.card_groups.findFirst({
      where: { id: Number(groupId) },
      select: { name: true },
    });
    return res.status(200).json({ groupName: groupName?.name, cards });
  } catch (error) {
    if (error instanceof Error)
      return res.status(500).json({ message: error.message });
  }
};
export default {
  generateFlashcards,
  saveCards,
  getCollections,
  getCardsFromCollection,
};
