import type { TrelloBoard } from "../types";

// hash map
export const data: TrelloBoard = {
  columns: ['list1', 'list2', 'list3'],
  list: {
    list1: {
      id: 'list1',
      title: 'list1',
      description: 'list1',
      cards: ['card1']
    },
    list2: {
      id: 'list2',
      title: 'list2',
      description: 'list2',
      cards: ['card6', 'card7']
    },
    list3: {
      id: 'list3',
      title: 'list3',
      description: 'list3',
      cards: ['card2']
    }
  },
  card: {
    card1: {
      id: 'card1',
      title: 'card1',
      description: 'card1',
    },
    card2: {
      id: 'card2',
      title: 'card2',
      description: 'card2',
    },
    card6: {
      id: 'card6',
      title: 'card6',
      description: 'card6',
    },
    card7: {
      id: 'card7',
      title: 'card7',
      description: 'card7',
    }
  }
}