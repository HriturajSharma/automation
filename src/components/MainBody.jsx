// import Box from '@mui/material/Box';
// import Card from '@mui/material/Card';
// import CardActionArea from '@mui/material/CardActionArea';
// import CardContent from '@mui/material/CardContent';
// import Typography from '@mui/material/Typography';
// import * as React from 'react';

// const cards = [
//   {
//     id: 1,
//     title: 'Plants',
//     description: 'Plants are essential for all life.',
//   },
//   {
//     id: 2,
//     title: 'Animals',
//     description: 'Animals are a part of nature.',
//   },
//   {
//     id: 3,
//     title: 'Humans',
//     description: 'Humans depend on plants and animals for survival.',
//   },
// ];

// function SelectActionCard() {
//   const [selectedCard, setSelectedCard] = React.useState(0);
//   return (
//     <Box
//       sx={{
//         width: '100%',
//         display: 'grid',
//         gridTemplateColumns: 'repeat(auto-fill, minmax(min(200px, 100%), 1fr))',
//         gap: 2,
//       }}
//     >
//       {cards.map((card, index) => (
//         <Card key={card.id}>
//           <CardActionArea
//             onClick={() => setSelectedCard(index)}
//             data-active={selectedCard === index ? '' : undefined}
//             sx={{
//               height: '100%',
//               '&[data-active]': {
//                 backgroundColor: 'action.selected',
//                 '&:hover': {
//                   backgroundColor: 'action.selectedHover',
//                 },
//               },
//             }}
//           >
//             <CardContent sx={{ height: '100%' }}>
//               <Typography variant="h5" component="div">
//                 {card.title}
//               </Typography>
//               <Typography variant="body2" sx={{ color: 'text.secondary' }}>
//                 {card.description}
//               </Typography>
//             </CardContent>
//           </CardActionArea>
//         </Card>
//       ))}
//     </Box>
//   );
// }

// export default SelectActionCard;




import { Flex, Space, Table, Tag } from 'antd';
const { Column, ColumnGroup } = Table;
const data = [
  {
    key: '1',
    firstName: 'John',
    lastName: 'Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
    tags: ['nice', 'developer'],
  },
  {
    key: '2',
    firstName: 'Jim',
    lastName: 'Green',
    age: 42,
    address: 'London No. 1 Lake Park',
    tags: ['kawaii'],
  },
  {
    key: '3',
    firstName: 'Joe',
    lastName: 'Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
    tags: ['cool', 'teacher'],
  },
];
const MainBody = () => (
  <Table dataSource={data}>
    <ColumnGroup title="Name">
      <Column title="First Name" dataIndex="firstName" key="firstName" />
      <Column title="Last Name" dataIndex="lastName" key="lastName" />
    </ColumnGroup>
    <Column title="Age" dataIndex="age" key="age" />
    <Column title="Address" dataIndex="address" key="address" />
    <Column
      title="Tags"
      dataIndex="tags"
      key="tags"
      render={tags => (
        <Flex gap="small" align="center" wrap>
          {tags.map(tag => {
            let color = tag.length > 5 ? 'geekblue' : 'green';
            if (tag === 'kawaii') {
              color = 'volcano';
            }
            return (
              <Tag color={color} key={tag}>
                {tag.toUpperCase()}
              </Tag>
            );
          })}
        </Flex>
      )}
    />
    <Column
      title="Action"
      key="action"
      render={(_, record) => (
        <Space size="medium">
          <a>Invite {record.lastName}</a>
          <a>Delete</a>
        </Space>
      )}
    />
  </Table>
);
export default MainBody;