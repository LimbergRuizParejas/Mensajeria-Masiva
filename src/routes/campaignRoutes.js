import express from "express"

import {
  sendCampaign,
  getCampaigns,
  deleteCampaign
} from "../controllers/campaignController.js"

const router = express.Router()

/*
--------------------------------
ENVIAR CAMPAÑA
POST /api/campaigns/send
--------------------------------
*/
router.post("/send", sendCampaign)

/*
--------------------------------
LISTAR CAMPAÑAS
GET /api/campaigns
--------------------------------
*/
router.get("/", getCampaigns)

/*
--------------------------------
ELIMINAR CAMPAÑA
DELETE /api/campaigns/:id
--------------------------------
*/
router.delete("/:id", deleteCampaign)

export default router