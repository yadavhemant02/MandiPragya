
import React from "react";
import { Box, styled } from "@mui/material";
import { Outlet } from "react-router-dom";
import SellerSideBar from '../SellerSideBar'
import SellerAppBar from '../SellerAppBar'

const LayoutRoot = styled(Box)({
  display: "flex",
  height: "100vh",
  overflow: "hidden",
  width: "100%%",
});

const LayoutContent = styled(Box)({
  display: "flex",
  flexDirection: "column",
  flex: "1 1 auto",
  // height: '102vh',
  overflow: "hidden",
});

const MainContent = styled(Box)({
  flex: "1 1 auto",
  // height: '100vh',
  overflow: "auto",
  background: 'rgb(244, 255, 249)',
  padding: "32px",
});

const SellerLayout = () => {
  return (
    <LayoutRoot>
      <SellerSideBar />
      <LayoutContent>
        <SellerAppBar />
        <MainContent>
          <Outlet />
        </MainContent>
      </LayoutContent>
    </LayoutRoot>
  );
};

export default SellerLayout;





