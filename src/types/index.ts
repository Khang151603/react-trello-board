
export interface IListItem {
  id: string,
  title: string,
  description: string,
  cards: string[]
}

export interface IList {
  [key: string]: IListItem
}

export interface ICardItem {
  id: string,
  title: string,
  description: string,
}

export interface ICard {
  [key: string]: ICardItem
}

export interface TrelloBoard {
  columns: string[],
  list: IList,
  card: ICard
}