import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import Typography from '@mui/material/Typography'
import { Table } from 'antd'
import ClientTable from './ClientTable'

const { Column, ColumnGroup } = Table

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
]

const ClientCard = () => (
	<Card
		sx={{
			width: '40%',
			borderRadius: 3,
			boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
			border: '1px solid #e2e8f0',
		}}
	>
		<CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
			<Box className='flex items-center justify-between mb-5'>
				<Box>
					<Typography variant='h6' fontWeight={700}>
						Clients
					</Typography>
					<Typography
						variant='body2'
						color='text.secondary'
						sx={{ mt: 0.25 }}
					>
						Manage your clients and information
					</Typography>
				</Box>

				<Button
					variant='contained'
					sx={{
						borderRadius: 1,
						textTransform: 'none',
						px: 1,
						boxShadow: '0 6px 16px rgba(59, 130, 246, 0.22)',
						whiteSpace: 'nowrap',
						fontSize: '0.675rem',
					}}
				>
					+ Add Client
				</Button>
			</Box>
           <ClientTable/>
			{/* <Table
				dataSource={data}
				rowKey='key'
				size='middle'
				bordered={false}
				pagination={false}
			>
				<ColumnGroup title='Name'>
					<Column
						title='First Name'
						dataIndex='firstName'
						key='firstName'
						width={80}
						ellipsis
					/>
					<Column
						title='Last Name'
						dataIndex='lastName'
						key='lastName'
						width={80}
						ellipsis
					/>
				</ColumnGroup>

				<Column
					title='Age'
					dataIndex='age'
					key='age'
					width={45}
					align='center'
				/>

				<Column
					title='Address'
					dataIndex='address'
					key='address'
					width={120}
					ellipsis
				/>

				<Column
					title='Tags'
					dataIndex='tags'
					key='tags'
					render={(tags) => (
						<Flex gap='small' wrap>
							{tags.map((tag) => (
								<Tag
									color={tag === 'kawaii' ? 'volcano' : 'geekblue'}
									key={tag}
								>
									{tag.toUpperCase()}
								</Tag>
							))}
						</Flex>
					)}
				/>

				<Column
					title='Action'
					key='action'
					render={() => (
						<Space size='middle'>
							<a className='text-blue-600 hover:text-blue-800'>Invite</a>
							<a className='text-red-500 hover:text-red-700'>Delete</a>
						</Space>
					)}
				/>
			</Table> */}
		</CardContent>
	</Card>
)

export default ClientCard
