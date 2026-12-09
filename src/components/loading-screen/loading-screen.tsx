'use client';

import type { BoxProps } from '@mui/material/Box';

import Box from '@mui/material/Box';
import { useTheme } from '@mui/material';
import Portal from '@mui/material/Portal';
import LinearProgress from '@mui/material/LinearProgress';

// ----------------------------------------------------------------------

type Props = BoxProps & {
  portal?: boolean;
};

export function LoadingScreen({ portal, sx, ...other }: Props) {
  const theme = useTheme();
  const content = (
    <Box
      sx={{
        // px: 5,
        // width: 1,
        flexGrow: 1,
        minHeight: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // height:10,
        // background:'red',
        width: '100%',
        ...sx,
      }}
      {...other}
    >
      <LinearProgress
        sx={{
          width: '100%',
          color: theme.palette.mode === 'dark' ? 'primary.light' : 'primary.main',
        }}
      />
    </Box>
  );

  if (portal) {
    return <Portal>{content}</Portal>;
  }

  return content;
}
