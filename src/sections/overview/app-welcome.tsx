import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import { useTheme } from '@mui/material/styles';
import Typography from '@mui/material/Typography';

// ----------------------------------------------------------------------

type Props = {
  title: string;
  description: string;
  action?: React.ReactNode;
  img?: React.ReactNode;
};

export function AppWelcome({ title, description, action, img }: Props) {
  const theme = useTheme();

  return (
    <Box
      sx={{
        p: { xs: 3, md: 5 },
        borderRadius: 2,
        position: 'relative',
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        background: `linear-gradient(135deg, ${theme.vars.palette.grey[900]} 0%, #161C24 100%)`,
        color: 'common.white',
        overflow: 'hidden',
        minHeight: 280,
      }}
    >
      <Box
        sx={{
          zIndex: 1,
          maxWidth: 480,
          textAlign: { xs: 'center', md: 'left' },
          mb: { xs: 3, md: 0 },
        }}
      >
        <Typography
          variant="h4"
          sx={{ whiteSpace: 'pre-line', mb: 2, fontWeight: 'fontWeightBold' }}
        >
          {title}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            opacity: 0.8,
            mb: 3,
            lineHeight: 1.6,
          }}
        >
          {description}
        </Typography>

        {action || (
          <Button variant="contained" color="primary" size="large">
            Go now
          </Button>
        )}
      </Box>

      {img && (
        <Box
          sx={{
            maxWidth: 260,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1,
          }}
        >
          {img}
        </Box>
      )}

      {/* Decorative gradient overlay */}
      <Box
        sx={{
          top: 0,
          left: 0,
          width: 1,
          height: 1,
          position: 'absolute',
          background: `radial-gradient(circle at 80% 20%, ${theme.vars.palette.primary.dark} 0%, transparent 60%)`,
          opacity: 0.4,
          pointerEvents: 'none',
        }}
      />
    </Box>
  );
}
