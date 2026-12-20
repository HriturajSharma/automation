import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { useState } from 'react';

const recentVisits = [
  { id: 1, title: 'Dashboard', clicked: true },
  { id: 2, title: 'Client Management', clicked: false },
  { id: 3, title: 'Automation Reports', clicked: true },
  { id: 4, title: 'Projects', clicked: true },
  { id: 5, title: 'Employees', clicked: true }
];

export default function ActionAreaCard() {
  const [items, setItems] = useState(recentVisits);

  const toggleBookmark = id => {
    setItems(currentItems =>
      currentItems.map(item =>
        item.id === id ? { ...item, clicked: !item.clicked } : item
      )
    );
  };

  return (
    <Box sx={{ width: '100%', maxWidth: 360, mb: 3 }}>
      <Card
        sx={{
          height: 200,
          overflow: 'hidden',
          border: '1px solid #4C8E52',
          background: '#00273C',
          borderRadius: '12px',
          color: '#FFFFFF',
          boxShadow: '4px 4px 8px rgba(71, 108, 129, 0.2)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            height: 330
          }
        }}
      >
        <Box
          sx={{
            height: 60,
            px: 2,
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
          }}
        >
          <AccessTimeIcon sx={{ color: '#B5E48C' }} />
          <Typography className={'font-stretch-50%'}sx={{ fontSize: 16, fontWeight: 700 }}>
            Recent Visits
          </Typography>
        </Box>

        <CardContent sx={{ px: 2.5, pt: 1, pb: 0 }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1}}>
            {items.map(item => (
              <Box
                key={item.id}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1
                }}
              >
                <Box>
                  <Typography sx={{ cursor: 'pointer', fontSize: 14 }}>
                    {item.title}
                  </Typography>
                </Box>

                <IconButton
                  aria-label={item.clicked ? 'Remove bookmark' : 'Add bookmark'}
                  onClick={() => toggleBookmark(item.id)}
                  sx={{ color: '#FFFFFF' }}
                  size='small'
                >
                  {item.clicked ? <BookmarkIcon /> : <BookmarkBorderIcon />}
                </IconButton>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}