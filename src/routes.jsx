import { BrowserRouter, Routes, Route } from "react-router-dom"

import Dashboard from "./pages/Dashboard"
import Contacts from "./pages/Contacts"
import SendCampaign from "./pages/SendCampaign"
import Campaigns from "./pages/Campaigns"

import MainLayout from "./layout/MainLayout"

function Router() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/contacts" element={<Contacts />} />
          <Route path="/send" element={<SendCampaign />} />
          <Route path="/campaigns" element={<Campaigns />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default Router