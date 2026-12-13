import { Card, Button, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import { Draggable, Droppable } from 'react-beautiful-dnd';

import SimpleCard from './SimpleCard';
import type { ICardItem, IListItem } from '../types';

interface SimpleListProps {
  index: number;
  listItem: IListItem;
  cards: ICardItem[];
}


function SimpleList({ index, listItem, cards }: SimpleListProps) {
  return (
    <Draggable draggableId={String(listItem.id)} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
        >
          <Droppable droppableId={String(listItem.id)} type="CARD" direction='vertical'>
            {(provided) => (
              <Card 
                title={listItem.title}
                className='cardList'
                extra={
                  <>
                    <Tooltip title="Add Card">
                      <Button shape="circle" icon={<PlusOutlined />} style={{ marginRight: 5 }} />
                    </Tooltip>

                    <Tooltip title="Delete">
                      <Button shape="circle" icon={<DeleteOutlined />} />
                    </Tooltip>
                  </>
                }
              >
                <div
                  ref={provided.innerRef}
                  // style={{ backgroundColor: snapshot.isDraggingOver ? 'blue' : 'grey' }}
                  {...provided.droppableProps}
                >
                  {cards.map((card, cardIndex) => {
                    return (
                      <SimpleCard key={card.id} index={cardIndex} card={card} />
                    )
                  })}
                  {provided.placeholder}
                </div>
              </Card>
            )}
          </Droppable>
          
        </div>
      )}
      
    </Draggable>
    
  )
}

export default SimpleList