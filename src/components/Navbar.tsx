import * as React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuIcon from "@mui/icons-material/Menu";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";
import { useState } from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import Paper from "@mui/material/Paper";
import CssBaseline from "@mui/material/CssBaseline";
import { styled, alpha } from "@mui/material/styles";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import HomeIcon from "@mui/icons-material/Home";
import { NavLink, useNavigate } from "react-router-dom";
import CategoryIcon from "@mui/icons-material/Category";
import { productContext } from "../context/ProductContext";
// import AccountBoxIcon from "@mui/icons-material/AccountBox";
const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  "&:hover": {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: "100%",
  [theme.breakpoints.up("sm")]: {
    marginLeft: theme.spacing(1),
    width: "auto",
  },
}));

const SearchIconWrapper = styled("div")(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: "100%",
  position: "absolute",
  pointerEvents: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: "inherit",
  width: "100%",
  "& .MuiInputBase-input": {
    padding: theme.spacing(1, 1, 1, 0),
    // vertical padding + font size from searchIcon
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create("width"),
    [theme.breakpoints.up("sm")]: {
      width: "12ch",
      "&:focus": {
        width: "20ch",
      },
    },
  },
}));

const Navbar = () => {
  const pages = ["Home", "Category", "Blog"];
  const navigate = useNavigate();
  const [value, setValue] = React.useState(0);
  const ref = React.useRef<HTMLDivElement>(null);
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };
  const [searchInput, setSearchInput] = useState("");
  const handleSearch = () => {
    if (!searchInput.trim()) {
      return;
    }
    navigate(`/search?q=${searchInput}`);
  };

  // const {states}=React.useContext(productContext)!
  //   console.log(states.cart.length)
  // let length=states.cart.length

  return (
    <>
      <AppBar position="static">
        <Container
          maxWidth={false}
          sx={{
            width: "100%",
            zIndex: 50,
            position: "fixed",
            backgroundColor: "blue",
          }}
        >
          <Toolbar disableGutters>
            <Typography
              variant="h6"
              noWrap
              component="a"
              // href="#app-bar-with-responsive-menu"
              sx={{
                mr: 2,
                display: { xs: "none", md: "flex" },
                fontFamily: "monospace",
                fontWeight: 700,
                letterSpacing: ".3rem",
                color: "inherit",
                textDecoration: "none",
              }}
            >
              SHOPCART
            </Typography>
            <Box
              sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}
              className="hidden"
            >
              <IconButton
                size="large"
                aria-label="account of current user"
                aria-controls="menu-appbar"
                aria-haspopup="true"
                onClick={handleOpenNavMenu}
                color="inherit"
              >
                <MenuIcon />
              </IconButton>
              <Menu
                id="menu-appbar"
                anchorEl={anchorElNav}
                anchorOrigin={{
                  vertical: "bottom",
                  horizontal: "left",
                }}
                keepMounted
                transformOrigin={{
                  vertical: "top",
                  horizontal: "left",
                }}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{ display: { xs: "block", md: "none" } }}
              >
                {pages.map((page) => (
                  <MenuItem key={page} onClick={handleCloseNavMenu}>
                    <Typography sx={{ textAlign: "center" }}>{page}</Typography>
                  </MenuItem>
                ))}
              </Menu>
            </Box>
            <Typography
              variant="h5"
              noWrap
              component="a"
              // href="#app-bar-with-responsive-menu"
              sx={{
                mr: 2,
                display: { xs: "flex", md: "none" },
                flexGrow: 1,
                fontFamily: "monospace",
                fontWeight: 700,
                fontSize: {
                  xs: "1rem",
                  sm: "1.5rem",
                },
                letterSpacing: {
                  xs: ".15rem",
                  md: ".30rem",
                },
                color: "inherit",
                textDecoration: "none",
              }}
            >
              SHOPCART
            </Typography>
            <Box sx={{ flexGrow: 9, display: { xs: "none", md: "flex" } }}>
              <Button
                onClick={handleCloseNavMenu}
                to="/"
                component={NavLink}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                Home
              </Button>
              <Button
                onClick={handleCloseNavMenu}
                to="/category"
                component={NavLink}
                sx={{ my: 2, color: "white", display: "block" }}
              >
                Category
              </Button>
            </Box>
            <Box sx={{ m: 2, width: { xs: "50%", md: "40%" } }}>
              <Search>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder="Search…"
                  onChange={(e) =>{ 
                    handleSearch()
                    setSearchInput(e?.target?.value)
                  
                  }}
                  // onKeyDown={(e) => {
                  //   if (e.key == "Enter") {
                  //     handleSearch();
                  //   }
                  // }}
                  inputProps={{ "aria-label": "search" }}
                />
              </Search>
            </Box>
            <Box
              sx={{ display: { xs: "none", md: "flex" } }}
              to="/cart"
              component={NavLink}
            >
              <ShoppingCartIcon className="m-4 text-white text-3xl" />
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      <Box sx={{ pb: 7, zIndex: 50, position: "fixed" }} ref={ref}>
        <CssBaseline />
        <Paper
          sx={{
            position: "fixed",
            bottom: 0,
            left: 0,
            right: 0,
            display: { md: "none" },
          }}
          elevation={4}
        >
          <BottomNavigation
            showLabels
            value={value}
            onChange={(event, newValue) => {
              setValue(newValue);
            }}
          >
            <BottomNavigationAction
              to="/"
              component={NavLink}
              label="Home"
              icon={<HomeIcon />}
            />
            <BottomNavigationAction
              to="/category"
              component={NavLink}
              label="Category"
              icon={<CategoryIcon />}
            />
            <BottomNavigationAction
              to="/cart"
              component={NavLink}
              label="Cart"
              icon={<ShoppingCartIcon />}
            />
            {/* <BottomNavigationAction
              to="/order"
              component={NavLink}
              label="Orders"
              icon={<AccountBoxIcon />}
            /> */}
          </BottomNavigation>
        </Paper>
      </Box>
    </>
  );
};

export default Navbar;
