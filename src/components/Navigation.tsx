import React, { useEffect, useState } from "react";
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import Toolbar from '@mui/material/Toolbar';

// Update this path to match your actual logo file in assets
import logo from '../assets/thumb/thumb4.png';

const drawerWidth = 280;
const navItems = [
  ['Expertise', 'expertise'],
  ['History', 'history'],
  ['Projects', 'projects'],
  ['Contact', 'contact'],
];

function Navigation({ parentToChild }: any) {
  const { mode } = parentToChild;

  const [mobileOpen, setMobileOpen] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('');

  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.getElementById("navigation");
      if (navbar) {
        setScrolled(window.scrollY > navbar.clientHeight);
      }

      const sections = navItems.map(item => document.getElementById(item[1]));
      sections.forEach((section) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section.id);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (section: string) => {
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(section);
    }
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        height: '100%',
        background: mode === 'dark'
          ? 'linear-gradient(160deg, #0d0d0d 0%, #1a1a2e 100%)'
          : 'linear-gradient(160deg, #fafafa 0%, #f0f0f5 100%)',
        display: 'flex',
        flexDirection: 'column',
        padding: '0',
      }}
    >
      {/* Mobile Drawer Header */}
      <Box sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 3,
        py: 2,
        borderBottom: `1px solid ${mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
      }}>
        <img
          src={logo}
          alt="Logo"
          style={{ height: '32px', width: 'auto', objectFit: 'contain' }}
        />
        <CloseIcon sx={{
          fontSize: '1.2rem',
          color: mode === 'dark' ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.4)',
          cursor: 'pointer',
        }} />
      </Box>

      {/* Nav Links */}
      <List sx={{ px: 2, pt: 2, flex: 1 }}>
        {navItems.map((item, index) => (
          <ListItem key={item[0]} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: '10px',
                px: 2,
                py: 1.5,
                transition: 'all 0.2s ease',
                background: activeSection === item[1]
                  ? mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.05)'
                  : 'transparent',
                '&:hover': {
                  background: mode === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
                  pl: 3,
                },
              }}
              onClick={() => scrollToSection(item[1])}
            >
              <span style={{
                fontFamily: "'DM Mono', 'Courier New', monospace",
                fontSize: '0.7rem',
                color: mode === 'dark' ? 'rgba(255,255,255,0.3)' : 'rgba(0,0,0,0.3)',
                marginRight: '12px',
                userSelect: 'none',
              }}>
                0{index + 1}
              </span>
              <ListItemText
                primary={item[0]}
                primaryTypographyProps={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontWeight: activeSection === item[1] ? 700 : 500,
                  fontSize: '1.15rem',
                  color: mode === 'dark'
                    ? activeSection === item[1] ? '#fff' : 'rgba(255,255,255,0.7)'
                    : activeSection === item[1] ? '#111' : 'rgba(0,0,0,0.55)',
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=DM+Mono:wght@300;400&display=swap');

        #navigation {
          transition: background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease, border-color 0.4s ease;
        }

        #navigation.scrolled {
          box-shadow: 0 1px 0 rgba(255,255,255,0.06), 0 8px 32px rgba(0,0,0,0.18) !important;
        }

        .nav-item-btn {
          position: relative;
          overflow: hidden;
        }

        .nav-item-btn::after {
          content: '';
          position: absolute;
          bottom: 4px;
          left: 50%;
          transform: translateX(-50%) scaleX(0);
          width: calc(100% - 16px);
          height: 1.5px;
          background: currentColor;
          transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: center;
          border-radius: 99px;
        }

        .nav-item-btn:hover::after,
        .nav-item-btn.active::after {
          transform: translateX(-50%) scaleX(1);
        }

        .nav-item-btn.active {
          opacity: 1 !important;
        }
      `}</style>

      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <AppBar
          component="nav"
          id="navigation"
          elevation={0}
          sx={{
            background: scrolled
              ? mode === 'dark'
                ? 'rgba(10,10,16,0.82)'
                : 'rgba(255,255,255,0.82)'
              : 'transparent',
            backdropFilter: scrolled ? 'blur(18px) saturate(180%)' : 'none',
            WebkitBackdropFilter: scrolled ? 'blur(18px) saturate(180%)' : 'none',
            borderBottom: scrolled
              ? `1px solid ${mode === 'dark' ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.07)'}`
              : '1px solid transparent',
            boxShadow: 'none',
          }}
        >
          <Toolbar
            sx={{
              maxWidth: '1200px',
              width: '100%',
              mx: 'auto',
              px: { xs: 2, sm: 3 },
              minHeight: { xs: '60px', sm: '68px' },
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            {/* Logo from assets */}
            <Box
              component="img"
              src={logo}
              alt="Logo"
              sx={{
                height: { xs: '30px', sm: '36px' },
                width: 'auto',
                objectFit: 'contain',
                cursor: 'pointer',
                // Inverts logo to white when over a dark/hero background before scrolling.
                // Remove this filter if your logo already works on all backgrounds.
                filter: !scrolled && mode !== 'dark' ? 'brightness(0) invert(1)' : 'none',
                transition: 'filter 0.3s ease',
              }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            />

            {/* Desktop nav */}
            <Box sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              gap: 0.5,
            }}>
              {navItems.map((item) => (
                <Button
                  key={item[0]}
                  onClick={() => scrollToSection(item[1])}
                  className={`nav-item-btn${activeSection === item[1] ? ' active' : ''}`}
                  disableRipple
                  sx={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 500,
                    fontSize: '0.92rem',
                    letterSpacing: '0.02em',
                    textTransform: 'none',
                    color: mode === 'dark'
                      ? activeSection === item[1] ? '#fff' : 'rgba(255,255,255,0.6)'
                      : scrolled
                        ? activeSection === item[1] ? '#111' : 'rgba(0,0,0,0.5)'
                        : activeSection === item[1] ? '#fff' : 'rgba(255,255,255,0.7)',
                    px: 1.5,
                    py: 0.75,
                    minWidth: 'unset',
                    transition: 'color 0.2s ease',
                    '&:hover': {
                      background: 'transparent',
                      color: mode === 'dark' ? '#fff' : scrolled ? '#111' : '#fff',
                    },
                  }}
                >
                  {item[0]}
                </Button>
              ))}
            </Box>

            {/* Mobile hamburger */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{
                display: { sm: 'none' },
                color: mode === 'dark' ? 'rgba(255,255,255,0.8)' : scrolled ? '#111' : '#fff',
              }}
            >
              <MenuIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

        {/* Mobile Drawer */}
        <nav>
          <Drawer
            variant="temporary"
            anchor="right"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              display: { xs: 'block', sm: 'none' },
              '& .MuiDrawer-paper': {
                boxSizing: 'border-box',
                width: drawerWidth,
                border: 'none',
              },
            }}
          >
            {drawer}
          </Drawer>
        </nav>
      </Box>
    </>
  );
}

export default Navigation;
