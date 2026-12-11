import { Card, Button, Tooltip } from 'antd';
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons';
import SimpleCard from './SimpleCard';

function SimpleList() {
  return (
    <Card 
      title="List 1" 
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
      <SimpleCard />
    </Card>
  )
}

export default SimpleList