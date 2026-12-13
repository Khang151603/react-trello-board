import React from 'react';
import { DragDropContext, Droppable, type DropResult } from 'react-beautiful-dnd';

import Hero from './assets/hero.png';
import SimpleList from './components/SimpleList';
import { data } from './mock/data';

function App() {
  const [trello, setTrello] = React.useState(data)
    
  const onDragEnd = (result: DropResult) => {
    const { type, draggableId, source, destination } = result;

    if (!destination) return;
    
    const { index: sourceIndex, droppableId: sourceDroppableId } = source;
    const { index: destinationIndex, droppableId: destinationDroppableId } = destination;

    // TODO: drag & drop list
    if (type === 'LIST') {
      // code logic ....
      console.log('drag drop list')
      return;
    }

    // TODO: drag & drop card same list
    if (sourceDroppableId === destinationDroppableId) {
      console.log('drag drop card same list')

      return;
    }

    // TODO: drag & drop card different list
    console.log('drag drop card different list')

  };

  return (
    <>
      <header>
        <div className="header__container">
          <div className="dashboard" style={{ width: 30, flexShrink: 0 }}>
            <span
              role="img"
              aria-label="bar-chart"
              size={15}
              className="anticon anticon-bar-chart"
            >
              <svg
                viewBox="64 64 896 896"
                focusable="false"
                data-icon="bar-chart"
                width="1em"
                height="1em"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M888 792H200V168c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v688c0 4.4 3.6 8 8 8h752c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm-600-80h56c4.4 0 8-3.6 8-8V560c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v144c0 4.4 3.6 8 8 8zm152 0h56c4.4 0 8-3.6 8-8V384c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v320c0 4.4 3.6 8 8 8zm152 0h56c4.4 0 8-3.6 8-8V462c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v242c0 4.4 3.6 8 8 8zm152 0h56c4.4 0 8-3.6 8-8V304c0-4.4-3.6-8-8-8h-56c-4.4 0-8 3.6-8 8v400c0 4.4 3.6 8 8 8z" />
              </svg>
            </span>
          </div>
          <div className="header__logo" style={{ cursor: "pointer" }} />
          <div className="header__right">
            <div className="header__avatar">
              <img src={Hero} alt="Avatar" />
            </div>
          </div>
        </div>
      </header>

      <main className='container'>
        <DragDropContext
          onDragEnd={onDragEnd}
        >
          <Droppable droppableId="all-lists" type="LIST" direction='horizontal'>
            {(provided) => (
              <div
                ref={provided.innerRef}
                // style={{ backgroundColor: snapshot.isDraggingOver ? 'blue' : 'grey' }}
                className="listContainer"
                {...provided.droppableProps}
              >
                {trello.columns.map((listId, listIndex) => {
                  const listItem = trello.list[listId] || {};
                  const cards = listItem.cards?.map(cardId => trello.card[cardId]) || []

                  return (
                    <SimpleList 
                      key={listId}
                      index={listIndex} 
                      listItem={listItem}
                      cards={cards}
                    />
                  )
                })}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </main>

    </>
  )
}

export default App
