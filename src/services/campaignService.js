import api from "./api"

export const campaignService = {

  async sendCampaign(data) {
    const response = await api.post("/send-campaign", data)
    return response.data
  },

  async getCampaigns() {
    const response = await api.get("/campaigns")
    return response.data
  },

  async deleteCampaign(id) {
    const response = await api.delete(`/campaigns/${id}`)
    return response.data
  }

}