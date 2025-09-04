import "../../libs/shim/urijs.js";

postman[Symbol.for("define")]({
  name: "Get Calendar",
  id: "bc2aac83-5ef2-4ab0-b38a-6551df4ecf0d",
  method: "GET",
  address:
    "{{baseUrl}}/api/x_ingg2_lcm_snapi/lcm/lcm_calendar/actionable_items/:id?limit=4709&cursor=in%20ullamc",
  headers: {
    Accept: "application/json"
  }
});
