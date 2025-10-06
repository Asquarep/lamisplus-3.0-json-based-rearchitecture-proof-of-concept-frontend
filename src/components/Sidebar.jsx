// import React from "react";
// import { Drawer, List, ListItemButton, ListItemText } from "@mui/material";

// const Sidebar = ({ modules, onSelect }) => (
//   <Drawer
//         sx={{
//           width: "300px",
//           flexShrink: 0,
//           '& .MuiDrawer-paper': {
//             width: "300px",
//             boxSizing: 'border-box',
//           },
//         }}
//         variant="permanent"
//         anchor="left"
//       >
//     <List>
//       {modules.map((m) => (
//         <ListItemButton key={m.name} onClick={() => onSelect(m)}>
//           <ListItemText primary={m.name} />
//         </ListItemButton>
//       ))}
//     </List>
//   </Drawer>
// );

// export default Sidebar;

import * as React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import { useNavigate } from 'react-router-dom';
import { Home } from '@mui/icons-material';

const drawerWidth = 240;

export default function Sidebar({ modules }) {

    const navigate = useNavigate();
    
  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            LAMISPlus
          </Typography>
        </Toolbar>
      </AppBar>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box',
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Toolbar />
        <Divider />
        <List>
            <ListItem key={'home'} disablePadding onClick={() => navigate(`/`)}>
              <ListItemButton>
                <ListItemIcon>
                  <Home />
                </ListItemIcon>
                <ListItemText primary={'Home'} />
              </ListItemButton>
            </ListItem>
          {modules.map((eachModule, index) => (
            <ListItem key={eachModule.id} disablePadding onClick={() => navigate(`/module`, { state: eachModule })}>
              <ListItemButton>
                <ListItemIcon>
                  {index % 2 === 0 ? <InboxIcon /> : <MailIcon />}
                </ListItemIcon>
                <ListItemText primary={eachModule.name} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </Box>
  );
}

