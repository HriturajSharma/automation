import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';

export default function UserAvatar() {
  return (
    <Stack direction="row" spacing={2}>
      {/* <Avatar  className={'bg-red-300'}>T</Avatar> */}
      <Avatar>H</Avatar>
      {/* <Avatar sx={{ bgcolor: deepPurple[500] }}>OP</Avatar> */}
    </Stack>
  );
}